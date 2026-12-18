const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/full-YKRCOKOB-CLvtqcnH.js","assets/rolldown-runtime-COiEfhsA.js","assets/chunk-XP6XTMTH-D2QxDQO-.js","assets/chunk-LSWL2VF2-DaaHxMKf.js","assets/chunk-6GAUEKMC-BzQ0CZZ_.js","assets/blogPuckConfig-DGL9YFd2.js","assets/jsx-runtime-CldxteV5.js","assets/index-Bsz0aCSY.js","assets/index-LYrB0adw.css","assets/chunk-OT7NKYY4-DsFKCuLH.js","assets/blogPuckConfig-BzpSCAp7.css","assets/chunk-KE7W4DVI-Dic-edCP.js","assets/chunk-GINYEIHX-4AHi_oKO.js","assets/dist-oxNJm6sH.js","assets/dist-B8v94CEI.js","assets/Editor-2JZINCXP-DoBi1kRe.js","assets/chunk-ZOLLDKZQ-pe1M-bac.js","assets/Render-H3USS5FU-CCWq_YYR.js"])))=>i.map(i=>d[i]);
import{i as e,n as t,r as n,t as r}from"./rolldown-runtime-COiEfhsA.js";import{n as i,t as a}from"./jsx-runtime-CldxteV5.js";import{C as o,D as s,S as c,T as l,_ as u,a as d,b as f,c as p,d as m,f as h,g,h as _,i as v,l as y,n as b,o as x,r as S,s as C,t as w,u as T,v as E,w as ee,x as D,y as O}from"./blogPuckConfig-DGL9YFd2.js";import{t as te}from"./chunk-XP6XTMTH-D2QxDQO-.js";import{$ as ne,At as k,B as re,Ct as A,Dt as j,Et as ie,F as ae,Ft as oe,G as se,It as M,J as ce,K as le,L as ue,Lt as de,M as fe,Mt as pe,N as me,Nt as he,Ot as ge,P as _e,Pt as ve,Q as ye,R as be,St as xe,Tt as Se,U as Ce,V as we,W as Te,X as Ee,Y as De,_ as Oe,_t as ke,at as Ae,b as je,c as Me,ct as Ne,d as Pe,dt as Fe,f as Ie,ft as Le,g as Re,gt as ze,h as Be,ht as Ve,it as He,j as Ue,jt as We,k as Ge,kt as Ke,l as qe,lt as Je,mt as Ye,n as Xe,nt as Ze,pt as Qe,rt as $e,st as et,u as tt,ut as nt,v as rt,vt as N,wt as it,x as at,xt as ot,y as st,yt as P,z as ct}from"./chunk-6GAUEKMC-BzQ0CZZ_.js";import{a as F,i as I,n as lt,o as L,r as ut,t as R}from"./chunk-OT7NKYY4-DsFKCuLH.js";import{C as dt,S as ft,c as pt,d as mt,f as ht,g as gt,i as _t,l as vt,m as yt,p as bt,u as xt}from"./index-Bsz0aCSY.js";import"./chunk-LSWL2VF2-DaaHxMKf.js";import"./chunk-KE7W4DVI-Dic-edCP.js";import"./chunk-GINYEIHX-4AHi_oKO.js";var z=e(i(),1),B=a();L();var St=R(`RichTextEditor`,s),Ct=(0,z.memo)(({children:e,menu:t,readOnly:n=!1,field:r,inline:i=!1,editor:a,id:o})=>{let{initialHeight:s}=r,c=N(e=>e.currentRichText?.id===o&&i===e.currentRichText.inline),l=P(),u=(0,z.useCallback)(e=>{var t,n;(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`i`&&(e.stopPropagation(),e.preventDefault(),(n=a==null?void 0:(t=a.commands).toggleItalic)==null||n.call(t)),e.key.toLowerCase()===`backspace`&&e.stopPropagation()},[a]),d=(0,z.useCallback)(e=>{var t;let n=!!((t=e.relatedTarget)?.closest)?.call(t,`[data-puck-rte-menu]`);e.relatedTarget&&!n?l.setState({currentRichText:null}):e.stopPropagation()},[l]);return(0,B.jsxs)(`div`,{className:St({editor:!i,inline:i,isActive:c,disabled:n}),style:i?{}:{height:s??192,overflowY:`auto`},onKeyDownCapture:u,onBlur:d,children:[!i&&(0,B.jsx)(`div`,{className:St(`menu`),children:t}),e]})});Ct.displayName=`EditorInner`,L();var wt=(0,z.lazy)(()=>gt(()=>import(`./full-YKRCOKOB-CLvtqcnH.js`).then(e=>({default:e.LoadedRichTextMenuFull})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]))),Tt=e=>(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(te,F({},e)),children:(0,B.jsx)(wt,F({},e))}),Et=e(dt(),1);function Dt(e,t,n){var r=this,i=(0,z.useRef)(null),a=(0,z.useRef)(0),o=(0,z.useRef)(null),s=(0,z.useRef)([]),c=(0,z.useRef)(),l=(0,z.useRef)(),u=(0,z.useRef)(e),d=(0,z.useRef)(!0);(0,z.useEffect)(function(){u.current=e},[e]);var f=!t&&t!==0&&typeof window<`u`;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var p=!!(n||={}).leading,m=!(`trailing`in n)||!!n.trailing,h=`maxWait`in n,g=h?Math.max(+n.maxWait||0,t):null;return(0,z.useEffect)(function(){return d.current=!0,function(){d.current=!1}},[]),(0,z.useMemo)(function(){var e=function(e){var t=s.current,n=c.current;return s.current=c.current=null,a.current=e,l.current=u.current.apply(n,t)},n=function(e,t){f&&cancelAnimationFrame(o.current),o.current=f?requestAnimationFrame(e):setTimeout(e,t)},_=function(e){if(!d.current)return!1;var n=e-i.current;return!i.current||n>=t||n<0||h&&e-a.current>=g},v=function(t){return o.current=null,m&&s.current?e(t):(s.current=c.current=null,l.current)},y=function e(){var r=Date.now();if(_(r))return v(r);if(d.current){var o=t-(r-i.current);n(e,h?Math.min(o,g-(r-a.current)):o)}},b=function(){var u=Date.now(),f=_(u);if(s.current=[].slice.call(arguments),c.current=r,i.current=u,f){if(!o.current&&d.current)return a.current=i.current,n(y,t),p?e(i.current):l.current;if(h)return n(y,t),e(i.current)}return o.current||n(y,t),l.current};return b.cancel=function(){o.current&&(f?cancelAnimationFrame(o.current):clearTimeout(o.current)),a.current=0,s.current=i.current=c.current=o.current=null},b.isPending=function(){return!!o.current},b.flush=function(){return o.current?v(Date.now()):l.current},b},[p,h,t,g,m,f])}function Ot(e,t){return e===t}function kt(e){return typeof e==`function`?function(){return e}:e}function At(e,t,n){var r,i,a=n&&n.equalityFn||Ot,o=(r=(0,z.useState)(kt(e)),i=r[1],[r[0],(0,z.useCallback)(function(e){return i(kt(e))},[])]),s=o[0],c=o[1],l=Dt((0,z.useCallback)(function(e){return c(e)},[c]),t,n),u=(0,z.useRef)(e);return a(u.current,e)||(l(e),u.current=e),[s,l]}var jt=e=>Symbol.iterator in e,Mt=e=>`entries`in e,Nt=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},Pt=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function Ft(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:jt(e)&&jt(t)?Mt(e)&&Mt(t)?Nt(e,t):Pt(e,t):Nt({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function It(e){let t=z.useRef(void 0);return n=>{let r=e(n);return Ft(t.current,r)?t.current:t.current=r}}var Lt=Symbol.for(`preact-signals`);function Rt(){if(Vt>1)Vt--;else{var e,t=!1;for((function(){var e=Gt;for(Gt=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();Bt!==void 0;){var n=Bt;for(Bt=void 0,Ht++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Xt(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(Ht=0,Vt--,t)throw e}}function V(e){if(Vt>0)return e();Wt=++Ut,Vt++;try{return e()}finally{Rt()}}var zt,H=void 0;function U(e){var t=H,n=zt;H=void 0,zt=void 0;try{return e()}finally{H=t,zt=n}}var Bt=void 0,Vt=0,Ht=0,Ut=0,Wt=0,Gt=void 0,Kt=0;function qt(e){if(H!==void 0){var t=e.n;if(t===void 0||t.t!==H)return t={i:0,S:e,p:H.s,n:void 0,t:H,e:void 0,x:void 0,r:t},H.s!==void 0&&(H.s.n=t),H.s=t,e.n=t,32&H.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=H.s,t.n=void 0,H.s.n=t,H.s=t),t}}function Jt(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}Jt.prototype.brand=Lt,Jt.prototype.h=function(){return!0},Jt.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?U(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},Jt.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&U(function(){var e;(e=t.Z)==null||e.call(t)}))}},Jt.prototype.subscribe=function(e){var t=this;return on(function(){var n=t.value;U(function(){return e(n)})},{name:`sub`})},Jt.prototype.valueOf=function(){return this.value},Jt.prototype.toString=function(){return this.value+``},Jt.prototype.toJSON=function(){return this.value},Jt.prototype.peek=function(){var e=this;return U(function(){return e.value})},Object.defineProperty(Jt.prototype,"value",{get:function(){var e=qt(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(Ht>100)throw Error(`Cycle detected`);(function(e){Vt!==0&&Ht===0&&e.l!==Wt&&(e.l=Wt,Gt={S:e,v:e.v,i:e.i,o:Gt})})(this),this.v=e,this.i++,Kt++,Vt++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{Rt()}}}});function Yt(e,t){return new Jt(e,t)}function Xt(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Zt(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Qt(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function $t(e,t){Jt.call(this,void 0,t),this.x=e,this.s=void 0,this.g=Kt-1,this.f=4}$t.prototype=new Jt,$t.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Kt))return!0;if(this.g=Kt,this.f|=1,this.i>0&&!Xt(this))return this.f&=-2,!0;var e=H;try{Zt(this),H=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return H=e,Qt(this),this.f&=-2,!0},$t.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}Jt.prototype.S.call(this,e)},$t.prototype.U=function(e){if(this.t!==void 0&&(Jt.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},$t.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty($t.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=qt(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function en(e,t){return new $t(e,t)}function tn(e){var t=e.j;if(e.j=void 0,typeof t==`function`){Vt++;var n=H;H=void 0;try{t()}catch(t){throw e.x=void 0,e.f&=-2,e.f|=8,nn(e),t}finally{H=n,Rt()}}}function nn(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.s=void 0,tn(e)}function rn(e){if(H!==this)throw Error(`Out-of-order effect`);Qt(this),H=e,this.f&=-2;try{8&this.f&&nn(this)}finally{Rt()}}function an(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,zt&&zt.push(this)}an.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.j=t)}finally{e()}},an.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,tn(this),Zt(this),Vt++;var e=H;return H=this,rn.bind(this,e)},an.prototype.N=function(){2&this.f||(this.f|=2,this.u=Bt,Bt=this)},an.prototype.d=function(){this.x=void 0,this.f|=8,1&this.f||nn(this)},an.prototype.dispose=function(){this.d()};function on(e,t){var n=new an(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var sn=Object.create,cn=Object.defineProperty,ln=Object.defineProperties,un=Object.getOwnPropertyDescriptor,dn=Object.getOwnPropertyDescriptors,fn=Object.getOwnPropertySymbols,pn=Object.prototype.hasOwnProperty,mn=Object.prototype.propertyIsEnumerable,hn=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),gn=e=>{throw TypeError(e)},_n=(e,t,n)=>t in e?cn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,vn=(e,t)=>{for(var n in t||={})pn.call(t,n)&&_n(e,n,t[n]);if(fn)for(var n of fn(t))mn.call(t,n)&&_n(e,n,t[n]);return e},yn=(e,t)=>ln(e,dn(t)),bn=(e,t)=>cn(e,`name`,{value:t,configurable:!0}),xn=e=>[,,,sn(e?.[hn(`metadata`)]??null)],Sn=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Cn=e=>e!==void 0&&typeof e!=`function`?gn(`Function expected`):e,wn=(e,t,n,r,i)=>({kind:Sn[e],name:t,metadata:r,addInitializer:e=>n._?gn(`Already initialized`):i.push(Cn(e||null))}),Tn=(e,t)=>_n(t,hn(`metadata`),e[3]),En=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Dn=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=Sn[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&un(d<4?i:{get[n](){return An(this,a)},set[n](e){return Mn(this,a,e)}},n));d?p&&d<4&&bn(a,(d>2?`set `:d>1?`get `:``)+n):bn(i,n);for(var y=r.length-1;y>=0;y--)l=wn(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>kn(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?An:Nn)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Mn(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Cn(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?gn(`Object expected`):(Cn(o=s.get)&&(v.get=o),Cn(o=s.set)&&(v.set=o),Cn(o=s.init)&&g.unshift(o));return d||Tn(e,i),v&&cn(i,n,v),p?d^4?a:v:i},On=(e,t,n)=>t.has(e)||gn(`Cannot `+n),kn=(e,t)=>Object(t)===t?e.has(t):gn(`Cannot use the "in" operator on this value`),An=(e,t,n)=>(On(e,t,`read from private field`),n?n.call(e):t.get(e)),jn=(e,t,n)=>t.has(e)?gn(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Mn=(e,t,n,r)=>(On(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Nn=(e,t,n)=>(On(e,t,`access private method`),n);function Pn(e,t){if(t){let n;return en(()=>{let r=e();return r&&n&&t(n,r)?n:(n=r,r)})}return en(e)}function Fn(e,t){if(Object.is(e,t))return!0;if(e===null||t===null)return!1;if(typeof e==`function`&&typeof t==`function`)return e===t;if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}if(Array.isArray(e))return!Array.isArray(t)||e.length!==t.length?!1:!e.some((e,n)=>!Fn(e,t[n]));if(typeof e==`object`&&typeof t==`object`){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&!n.some(n=>!Fn(e[n],t[n]))}return!1}function W({get:e},t){return{init(e){return Yt(e)},get(){return e.call(this).value},set(t){let n=e.call(this);n.peek()!==t&&(n.value=t)}}}function G(e,t){let n=new WeakMap;return function(){let t=n.get(this);return t||(t=Pn(e.bind(this)),n.set(this,t)),t.value}}function In(e=!0){return function(t,n){n.addInitializer(function(){let t=n.kind===`field`||n.static?this:Object.getPrototypeOf(this),r=Object.getOwnPropertyDescriptor(t,n.name);r&&Object.defineProperty(t,n.name,yn(vn({},r),{enumerable:e}))})}}function Ln(...e){let t=e.map(e=>on(e));return()=>t.forEach(e=>e())}var Rn,zn,Bn,Vn,Hn,Un=[W],Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr;Hn=[W],Vn=[W],Bn=[In()],zn=[In()],Rn=[In()];var ir=class{constructor(e,t=Object.is){this.defaultValue=e,this.equals=t,En(Wn,5,this),jn(this,Yn),jn(this,Gn,En(Wn,8,this)),En(Wn,11,this),jn(this,Xn,En(Wn,12,this)),En(Wn,15,this),jn(this,er,En(Wn,16,this)),En(Wn,19,this),this.reset=this.reset.bind(this),this.reset()}get current(){return An(this,Yn,nr)}get initial(){return An(this,Yn,qn)}get previous(){return An(this,Yn,Qn)}set current(e){let t=U(()=>An(this,Yn,nr));e&&t&&this.equals(t,e)||V(()=>{An(this,Yn,qn)||Mn(this,Yn,e,Jn),Mn(this,Yn,t,$n),Mn(this,Yn,e,rr)})}reset(e=this.defaultValue){V(()=>{Mn(this,Yn,void 0,$n),Mn(this,Yn,e,Jn),Mn(this,Yn,e,rr)})}};Wn=xn(null),Gn=new WeakMap,Yn=new WeakSet,Xn=new WeakMap,er=new WeakMap,Kn=Dn(Wn,20,`#initial`,Un,Yn,Gn),qn=Kn.get,Jn=Kn.set,Zn=Dn(Wn,20,`#previous`,Hn,Yn,Xn),Qn=Zn.get,$n=Zn.set,tr=Dn(Wn,20,`#current`,Vn,Yn,er),nr=tr.get,rr=tr.set,Dn(Wn,2,`current`,Bn,ir),Dn(Wn,2,`initial`,zn,ir),Dn(Wn,2,`previous`,Rn,ir),Tn(Wn,ir);function ar(e){return U(()=>{let t={};for(let n in e)t[n]=e[n];return t})}var or,sr=class{constructor(){jn(this,or,new WeakMap)}get(e,t){return e?An(this,or).get(e)?.get(t):void 0}set(e,t,n){if(e)return An(this,or).has(e)||An(this,or).set(e,new Map),An(this,or).get(e)?.set(t,n)}clear(e){return e?An(this,or).get(e)?.clear():void 0}};or=new WeakMap;var cr=Object.create,lr=Object.defineProperty,ur=Object.getOwnPropertyDescriptor,dr=Object.getOwnPropertySymbols,fr=Object.prototype.hasOwnProperty,pr=Object.prototype.propertyIsEnumerable,mr=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),hr=e=>{throw TypeError(e)},gr=Math.pow,_r=(e,t,n)=>t in e?lr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,vr=(e,t)=>{for(var n in t||={})fr.call(t,n)&&_r(e,n,t[n]);if(dr)for(var n of dr(t))pr.call(t,n)&&_r(e,n,t[n]);return e},yr=(e,t)=>lr(e,`name`,{value:t,configurable:!0}),br=e=>[,,,cr(e?.[mr(`metadata`)]??null)],xr=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Sr=e=>e!==void 0&&typeof e!=`function`?hr(`Function expected`):e,Cr=(e,t,n,r,i)=>({kind:xr[e],name:t,metadata:r,addInitializer:e=>n._?hr(`Already initialized`):i.push(Sr(e||null))}),wr=(e,t)=>_r(t,mr(`metadata`),e[3]),Tr=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Er=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=xr[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&ur(d<4?i:{get[n](){return kr(this,a)},set[n](e){return jr(this,a,e)}},n));d?p&&d<4&&yr(a,(d>2?`set `:d>1?`get `:``)+n):yr(i,n);for(var y=r.length-1;y>=0;y--)l=Cr(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Or(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?kr:Mr)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>jr(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Sr(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?hr(`Object expected`):(Sr(o=s.get)&&(v.get=o),Sr(o=s.set)&&(v.set=o),Sr(o=s.init)&&g.unshift(o));return d||wr(e,i),v&&lr(i,n,v),p?d^4?a:v:i},Dr=(e,t,n)=>t.has(e)||hr(`Cannot `+n),Or=(e,t)=>Object(t)===t?e.has(t):hr(`Cannot use the "in" operator on this value`),kr=(e,t,n)=>(Dr(e,t,`read from private field`),n?n.call(e):t.get(e)),Ar=(e,t,n)=>t.has(e)?hr(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),jr=(e,t,n,r)=>(Dr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Mr=(e,t,n)=>(Dr(e,t,`access private method`),n),Nr=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},Pr=class e{constructor(e,t,n,r){this.left=e,this.top=t,this.width=n,this.height=r,this.scale={x:1,y:1}}get inverseScale(){return{x:1/this.scale.x,y:1/this.scale.y}}translate(t,n){let{top:r,left:i,width:a,height:o,scale:s}=this,c=new e(i+t,r+n,a,o);return c.scale=vr({},s),c}get boundingRectangle(){let{width:e,height:t,left:n,top:r,right:i,bottom:a}=this;return{width:e,height:t,left:n,top:r,right:i,bottom:a}}get center(){let{left:e,top:t,right:n,bottom:r}=this;return new Nr((e+n)/2,(t+r)/2)}get area(){let{width:e,height:t}=this;return e*t}equals(t){if(!(t instanceof e))return!1;let{left:n,top:r,width:i,height:a}=this;return n===t.left&&r===t.top&&i===t.width&&a===t.height}containsPoint(e){let{top:t,left:n,bottom:r,right:i}=this;return t<=e.y&&e.y<=r&&n<=e.x&&e.x<=i}intersectionArea(t){return t instanceof e?Fr(this,t):0}intersectionRatio(e){let{area:t}=this,n=this.intersectionArea(e);return n/(e.area+t-n)}get bottom(){let{top:e,height:t}=this;return e+t}get right(){let{left:e,width:t}=this;return e+t}get aspectRatio(){let{width:e,height:t}=this;return e/t}get corners(){return[{x:this.left,y:this.top},{x:this.right,y:this.top},{x:this.left,y:this.bottom},{x:this.right,y:this.bottom}]}static from({top:t,left:n,width:r,height:i}){return new e(n,t,r,i)}static delta(e,t,n={x:`center`,y:`center`}){let r=(e,t)=>{let r=n[t],i=t===`x`?e.left:e.top,a=t===`x`?e.width:e.height;return r==`start`?i:r==`end`?i+a:i+a/2};return Nr.delta({x:r(e,`x`),y:r(e,`y`)},{x:r(t,`x`),y:r(t,`y`)})}static intersectionRatio(t,n){return e.from(t).intersectionRatio(e.from(n))}};function Fr(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),i=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),o=i-r,s=a-n;return r<i&&n<a?o*s:0}var Ir,Lr,Rr,zr,Br,Vr=class extends (Rr=ir,Lr=[G],Ir=[G],Rr){constructor(e){let t=Nr.from(e);super(t,(e,t)=>Nr.equals(e,t)),Tr(Br,5,this),Ar(this,zr,0),this.velocity={x:0,y:0}}get delta(){return Nr.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=Nr.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-kr(this,zr),o=e=>Math.round(e/a*100);V(()=>{jr(this,zr,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(Nr.from(e)),this.velocity={x:0,y:0}}};Br=br(Rr),zr=new WeakMap,Er(Br,2,`delta`,Lr,Vr),Er(Br,2,`direction`,Ir,Vr),wr(Br,Vr);function Hr({x:e,y:t},n){let r=Math.abs(e),i=Math.abs(t);return typeof n==`number`?Math.sqrt(gr(r,2)+gr(i,2))>n:`x`in n&&`y`in n?r>n.x&&i>n.y:`x`in n?r>n.x:`y`in n&&i>n.y}var Ur=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(Ur||{}),Wr=Object.values(Ur),Gr=Object.create,Kr=Object.defineProperty,qr=Object.defineProperties,Jr=Object.getOwnPropertyDescriptor,Yr=Object.getOwnPropertyDescriptors,Xr=Object.getOwnPropertySymbols,Zr=Object.prototype.hasOwnProperty,Qr=Object.prototype.propertyIsEnumerable,$r=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),ei=e=>{throw TypeError(e)},ti=(e,t,n)=>t in e?Kr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ni=(e,t)=>{for(var n in t||={})Zr.call(t,n)&&ti(e,n,t[n]);if(Xr)for(var n of Xr(t))Qr.call(t,n)&&ti(e,n,t[n]);return e},ri=(e,t)=>qr(e,Yr(t)),ii=(e,t)=>Kr(e,`name`,{value:t,configurable:!0}),ai=(e,t)=>{var n={};for(var r in e)Zr.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Xr)for(var r of Xr(e))t.indexOf(r)<0&&Qr.call(e,r)&&(n[r]=e[r]);return n},oi=e=>[,,,Gr(e?.[$r(`metadata`)]??null)],si=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],ci=e=>e!==void 0&&typeof e!=`function`?ei(`Function expected`):e,li=(e,t,n,r,i)=>({kind:si[e],name:t,metadata:r,addInitializer:e=>n._?ei(`Already initialized`):i.push(ci(e||null))}),ui=(e,t)=>ti(t,$r(`metadata`),e[3]),K=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},q=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=si[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Jr(d<4?i:{get[n](){return pi(this,a)},set[n](e){return mi(this,a,e)}},n));d?p&&d<4&&ii(a,(d>2?`set `:d>1?`get `:``)+n):ii(i,n);for(var y=r.length-1;y>=0;y--)l=li(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>fi(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?pi:hi)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>mi(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?ci(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?ei(`Object expected`):(ci(o=s.get)&&(v.get=o),ci(o=s.set)&&(v.set=o),ci(o=s.init)&&g.unshift(o));return d||ui(e,i),v&&Kr(i,n,v),p?d^4?a:v:i},di=(e,t,n)=>t.has(e)||ei(`Cannot `+n),fi=(e,t)=>Object(t)===t?e.has(t):ei(`Cannot use the "in" operator on this value`),pi=(e,t,n)=>(di(e,t,`read from private field`),n?n.call(e):t.get(e)),J=(e,t,n)=>t.has(e)?ei(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),mi=(e,t,n,r)=>(di(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),hi=(e,t,n)=>(di(e,t,`access private method`),n);function gi(e,t){return{plugin:e,options:t}}function _i(e){return t=>gi(e,t)}function vi(e){return typeof e==`function`?{plugin:e,options:void 0}:e}var yi=[W],bi,xi,Si,Ci=class{constructor(e,t){this.manager=e,this.options=t,J(this,xi,K(bi,8,this,!1)),K(bi,11,this),J(this,Si,new Set)}enable(){this.disabled=!1}disable(){this.disabled=!0}isDisabled(){return U(()=>this.disabled)}configure(e){this.options=e}registerEffect(e){let t=on(e.bind(this));return pi(this,Si).add(t),t}destroy(){pi(this,Si).forEach(e=>e())}static configure(e){return gi(this,e)}};bi=oi(null),xi=new WeakMap,Si=new WeakMap,q(bi,4,`disabled`,yi,Ci,xi),ui(bi,Ci);var wi=class extends Ci{},Ti,Ei=class{constructor(e){this.manager=e,this.instances=new Map,J(this,Ti,[])}get values(){return Array.from(this.instances.values())}set values(e){let t=e.map(vi).reduce((e,t)=>{let n=e.find(({plugin:e})=>e===t.plugin);return n?(n.options=t.options,e):[...e,t]},[]),n=t.map(({plugin:e})=>e);for(let e of pi(this,Ti))if(!n.includes(e)){if(e.prototype instanceof wi)continue;this.unregister(e)}for(let{plugin:e,options:n}of t)this.register(e,n);mi(this,Ti,n)}get(e){return this.instances.get(e)}register(e,t){let n=this.instances.get(e);if(n)return n.options!==t&&(n.options=t),n;let r=new e(this.manager,t);return this.instances.set(e,r),r}unregister(e){let t=this.instances.get(e);t&&(t.destroy(),this.instances.delete(e))}destroy(){for(let e of this.instances.values())e.destroy();this.instances.clear()}};Ti=new WeakMap;function Di(e,t){return e.priority===t.priority?e.type===t.type?t.value-e.value:t.type-e.type:t.priority-e.priority}var Oi=[],ki,Ai,ji=class extends Ci{constructor(e){super(e),J(this,ki),J(this,Ai),this.computeCollisions=this.computeCollisions.bind(this),mi(this,Ai,Yt(Oi)),this.destroy=Ln(()=>{let e=this.computeCollisions(),t=U(()=>this.manager.dragOperation.position.current);if(e!==Oi){let e=pi(this,ki);if(mi(this,ki,t),e&&t.x==e.x&&t.y==e.y)return}else mi(this,ki,void 0);pi(this,Ai).value=e},()=>{let{dragOperation:e}=this.manager;e.status.initialized&&this.forceUpdate()})}forceUpdate(e=!0){U(()=>{e?pi(this,Ai).value=this.computeCollisions():mi(this,ki,void 0)})}computeCollisions(e,t){let{registry:n,dragOperation:r}=this.manager,{source:i,shape:a,status:o}=r;if(!o.initialized||!a)return Oi;let s=[],c=[];for(let a of e??n.droppables){if(a.disabled||i&&!a.accepts(i))continue;let e=t??a.collisionDetector;if(!e)continue;c.push(a),a.shape;let n=U(()=>e({droppable:a,dragOperation:r}));n&&(a.collisionPriority!=null&&(n.priority=a.collisionPriority),s.push(n))}return c.length===0?Oi:(s.sort(Di),s)}get collisions(){return pi(this,Ai).value}};ki=new WeakMap,Ai=new WeakMap;var Mi,Ni,Pi=[W],Fi,Ii,Li,Ri,zi,Bi,Vi;Ni=[W],Mi=[W];var Hi=class e{constructor(e,t){J(this,Ri,K(Li,8,this)),K(Li,11,this),J(this,zi),J(this,Bi,K(Li,12,this)),K(Li,15,this),J(this,Vi,K(Li,16,this)),K(Li,19,this);let{effects:n,id:r,data:i={},disabled:a=!1,register:o=!0}=e,s=r;mi(this,zi,Yt(r)),this.manager=t,this.data=i,this.disabled=a,this.effects=()=>[()=>{let{id:e,manager:t}=this;if(e!==s)return s=e,t?.registry.register(this),()=>t?.registry.unregister(this)},...n?.()??[]],this.register=this.register.bind(this),this.unregister=this.unregister.bind(this),this.destroy=this.destroy.bind(this),t&&o&&queueMicrotask(this.register)}get id(){let t=pi(this,zi).value;return e.pendingIdChanges?.get(this)??t}set id(t){t!==(e.pendingIdChanges?.get(this)??pi(this,zi).peek())&&(e.pendingIdChanges||(e.pendingIdChanges=new Map,queueMicrotask(()=>{var t;return hi(t=e,Fi,Ii).call(t)})),e.pendingIdChanges.set(this,t))}register(){return this.manager?.registry.register(this)}unregister(){var e;(e=this.manager)==null||e.registry.unregister(this)}destroy(){var e;(e=this.manager)==null||e.registry.unregister(this)}};Li=oi(null),Fi=new WeakSet,Ii=function(){let e=Hi.pendingIdChanges;Hi.pendingIdChanges=null,e&&V(()=>{for(let[t,n]of e)pi(t,zi).value=n})},Ri=new WeakMap,zi=new WeakMap,Bi=new WeakMap,Vi=new WeakMap,q(Li,4,`manager`,Pi,Hi,Ri),q(Li,4,`data`,Ni,Hi,Bi),q(Li,4,`disabled`,Mi,Hi,Vi),J(Hi,Fi),ui(Li,Hi),Hi.pendingIdChanges=null;var Ui=Hi,Wi=class{constructor(){this.map=Yt(new Map),this.cleanupFunctions=new WeakMap,this.register=(e,t)=>{let n=this.map.peek(),r=n.get(e),i=()=>this.unregister(e,t);if(r===t)return i;r&&r.id===e&&(this.cleanupFunctions.get(r)?.(),this.cleanupFunctions.delete(r));let a=new Map(n);for(let[r,i]of n)if(i===t&&r!==e){a.delete(r);break}a.set(e,t),this.map.value=a;let o=Ln(...t.effects());return this.cleanupFunctions.set(t,o),i},this.unregister=(e,t)=>{let n=this.map.peek();if(n.get(e)!==t)return;this.cleanupFunctions.get(t)?.(),this.cleanupFunctions.delete(t);let r=new Map(n);r.delete(e),this.map.value=r}}[Symbol.iterator](){return this.map.peek().values()}get value(){return this.map.value.values()}has(e){return this.map.value.has(e)}get(e){return this.map.value.get(e)}destroy(){for(let e of this)this.cleanupFunctions.get(e)?.(),e.destroy();this.map.value=new Map}},Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na=class extends (Zi=Ui,Xi=[W],Yi=[W],Ji=[W],qi=[G],Ki=[G],Gi=[G],Zi){constructor(e,t){var n=e,{modifiers:r,type:i,sensors:a,plugins:o,effects:s}=n,c=ai(n,[`modifiers`,`type`,`sensors`,`plugins`,`effects`]);super(ri(ni({},c),{effects:()=>[...s?.()??[],()=>{let{manager:e,plugins:t}=this;if(e&&t)for(let n of t){let{plugin:t}=vi(n);e.registry.plugins.register(t)}}]}),t),K(Qi,5,this),J(this,$i,K(Qi,8,this)),K(Qi,11,this),J(this,ea,K(Qi,12,this)),K(Qi,15,this),J(this,ta,K(Qi,16,this,this.isDragSource?`dragging`:`idle`)),K(Qi,19,this),this.type=i,this.sensors=a,this.modifiers=r,this.alignment=c.alignment,this.plugins=o}pluginConfig(e){if(this.plugins)for(let t of this.plugins){let n=vi(t);if(n.plugin===e)return n.options}}get isDropping(){return this.status===`dropping`&&this.isDragSource}get isDragging(){return this.status===`dragging`&&this.isDragSource}get isDragSource(){return this.manager?.dragOperation.source?.id===this.id}};Qi=oi(Zi),$i=new WeakMap,ea=new WeakMap,ta=new WeakMap,q(Qi,4,`type`,Xi,na,$i),q(Qi,4,`modifiers`,Yi,na,ea),q(Qi,4,`status`,Ji,na,ta),q(Qi,2,`isDropping`,qi,na),q(Qi,2,`isDragging`,Ki,na),q(Qi,2,`isDragSource`,Gi,na),ui(Qi,na);var ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga=class extends (la=Ui,ca=[W],sa=[W],oa=[W],aa=[W],ia=[W],ra=[G],la){constructor(e,t){var n=e,{accept:r,collisionDetector:i,collisionPriority:a,type:o}=n,s=ai(n,[`accept`,`collisionDetector`,`collisionPriority`,`type`]);super(s,t),K(ua,5,this),J(this,da,K(ua,8,this)),K(ua,11,this),J(this,fa,K(ua,12,this)),K(ua,15,this),J(this,pa,K(ua,16,this)),K(ua,19,this),J(this,ma,K(ua,20,this)),K(ua,23,this),J(this,ha,K(ua,24,this)),K(ua,27,this),this.accept=r,this.collisionDetector=i,this.collisionPriority=a,this.type=o}accepts(e){let{accept:t}=this;return t?typeof t==`function`?t(e):e.type?Array.isArray(t)?t.includes(e.type):e.type===t:!1:!0}get isDropTarget(){return this.manager?.dragOperation.target?.id===this.id}};ua=oi(la),da=new WeakMap,fa=new WeakMap,pa=new WeakMap,ma=new WeakMap,ha=new WeakMap,q(ua,4,`accept`,ca,ga,da),q(ua,4,`type`,sa,ga,fa),q(ua,4,`collisionDetector`,oa,ga,pa),q(ua,4,`collisionPriority`,aa,ga,ma),q(ua,4,`shape`,ia,ga,ha),q(ua,2,`isDropTarget`,ra,ga),ui(ua,ga);var _a=class{constructor(){this.registry=new Map}addEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));return r.add(t),n.set(e,r),()=>this.removeEventListener(e,t)}removeEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));r.delete(t),n.set(e,r)}dispatch(e,...t){let{registry:n}=this,r=n.get(e);if(r)for(let e of r)e(...t)}},va=class extends _a{constructor(e){super(),this.manager=e}dispatch(e,t){let n=[t,this.manager];super.dispatch(e,...n)}};function ya(e,t=!0){let n=!1;return ri(ni({},e),{cancelable:t,get defaultPrevented(){return n},preventDefault(){t&&(n=!0)}})}var ba=class extends wi{constructor(e){super(e);let t=(e,t)=>e.map(({id:e})=>e).join(``)===t.map(({id:e})=>e).join(``),n=[];this.destroy=Ln(()=>{let{dragOperation:t,collisionObserver:r}=e;t.status.initializing&&(n=[],r.enable())},()=>{let{collisionObserver:r,monitor:i}=e,{collisions:a}=r;if(r.isDisabled()||Ui.pendingIdChanges)return;let o=ya({collisions:a});if(i.dispatch(`collision`,o),o.defaultPrevented||t(a,n))return;n=a;let[s]=a;U(()=>{s?.id!==e.dragOperation.target?.id&&(r.disable(),e.actions.setDropTarget(s?.id).then(()=>{r.enable()}))})})}},xa=(e=>(e[e.Lowest=0]=`Lowest`,e[e.Low=1]=`Low`,e[e.Normal=2]=`Normal`,e[e.High=3]=`High`,e[e.Highest=4]=`Highest`,e))(xa||{}),Sa=(e=>(e[e.Collision=0]=`Collision`,e[e.ShapeIntersection=1]=`ShapeIntersection`,e[e.PointerIntersection=2]=`PointerIntersection`,e))(Sa||{}),Ca,wa,Ta,Ea,Da,Oa,ka=[W],Aa,ja;Oa=[G],Da=[G],Ea=[G],Ta=[G],wa=[G],Ca=[G];var Ma=class{constructor(){K(Aa,5,this),J(this,ja,K(Aa,8,this,`idle`)),K(Aa,11,this)}get current(){return this.value}get idle(){return this.value===`idle`}get initializing(){return this.value===`initializing`}get initialized(){let{value:e}=this;return e!==`idle`&&e!==`initialization-pending`}get dragging(){return this.value===`dragging`}get dropped(){return this.value===`dropped`}set(e){this.value=e}};Aa=oi(null),ja=new WeakMap,q(Aa,4,`value`,ka,Ma,ja),q(Aa,2,`current`,Oa,Ma),q(Aa,2,`idle`,Da,Ma),q(Aa,2,`initializing`,Ea,Ma),q(Aa,2,`initialized`,Ta,Ma),q(Aa,2,`dragging`,wa,Ma),q(Aa,2,`dropped`,Ca,Ma),ui(Aa,Ma);var Na=class{constructor(e){this.manager=e}setDragSource(e){let{dragOperation:t}=this.manager;t.sourceIdentifier=typeof e==`string`||typeof e==`number`?e:e.id}setDropTarget(e){return U(()=>{let{dragOperation:t}=this.manager,n=e??null;if(t.targetIdentifier===n)return Promise.resolve(!1);t.targetIdentifier=n;let r=ya({operation:t.snapshot()});return t.status.dragging&&this.manager.monitor.dispatch(`dragover`,r),this.manager.renderer.rendering.then(()=>r.defaultPrevented)})}start(e){return U(()=>{let{dragOperation:t}=this.manager;if(e.source!=null&&this.setDragSource(e.source),!t.source)throw Error(`Cannot start a drag operation without a drag source`);if(!t.status.idle)throw Error(`Cannot start a drag operation while another is active`);let n=new AbortController,{event:r,coordinates:i}=e;V(()=>{t.status.set(`initialization-pending`),t.shape=null,t.canceled=!1,t.activatorEvent=r??null,t.position.reset(i)});let a=ya({operation:t.snapshot()});return this.manager.monitor.dispatch(`beforedragstart`,a),a.defaultPrevented?(t.reset(),n.abort(),n):(t.status.set(`initializing`),t.controller=n,this.manager.renderer.rendering.then(()=>{if(n.signal.aborted)return;let{status:e}=t;e.current===`initializing`&&V(()=>{t.status.set(`dragging`),this.manager.monitor.dispatch(`dragstart`,{nativeEvent:r,operation:t.snapshot(),cancelable:!1})})}),n)})}move(e){return U(()=>{let{dragOperation:t}=this.manager,{status:n,controller:r}=t;if(!n.dragging||!r||r.signal.aborted)return;let i=ya({nativeEvent:e.event,operation:t.snapshot(),by:e.by,to:e.to},e.cancelable??!0);(e.propagate??!0)&&this.manager.monitor.dispatch(`dragmove`,i),queueMicrotask(()=>{if(i.defaultPrevented)return;let n=e.to??{x:t.position.current.x+(e.by?.x??0),y:t.position.current.y+(e.by?.y??0)};t.position.current=n})})}stop(e={}){return U(()=>{let{dragOperation:t}=this.manager,{controller:n}=t;if(!n||n.signal.aborted)return;let r,i=()=>{let e={resume:()=>{},abort:()=>{}};return r=new Promise((t,n)=>{e.resume=t,e.abort=n}),e};n.abort();let a=()=>{this.manager.renderer.rendering.then(()=>{t.status.set(`dropped`);let e=U(()=>t.source?.status===`dropping`),r=()=>{t.controller===n&&(t.controller=void 0),t.reset()};if(e){let{source:e}=t,n=on(()=>{e?.status===`idle`&&(n(),r())})}else this.manager.renderer.rendering.then(r)})};t.canceled=e.canceled??!1,this.manager.monitor.dispatch(`dragend`,{nativeEvent:e.event,operation:t.snapshot(),canceled:e.canceled??!1,suspend:i}),r?r.then(a).catch(()=>t.reset()):a()})}},Pa=class extends Ci{constructor(e,t){super(e,t),this.manager=e,this.options=t}},Fa=class extends AbortController{constructor(e,t){super(),this.constraints=e,this.onActivate=t,this.activated=!1;for(let t of e??[])t.controller=this}onEvent(e){if(!this.activated){if(this.constraints?.length)for(let t of this.constraints)t.onEvent(e);else this.activate(e)}}activate(e){this.activated||(this.activated=!0,this.onActivate(e))}abort(e){this.activated=!1,super.abort(e)}},Ia,La=class{constructor(e){this.options=e,J(this,Ia)}set controller(e){mi(this,Ia,e),e.signal.addEventListener(`abort`,()=>this.abort())}activate(e){var t;(t=pi(this,Ia))==null||t.activate(e)}};Ia=new WeakMap;var Ra=class extends Ci{constructor(e,t){super(e,t),this.manager=e,this.options=t}apply(e){return e.transform}},za=class{constructor(e){this.draggables=new Wi,this.droppables=new Wi,this.plugins=new Ei(e),this.sensors=new Ei(e),this.modifiers=new Ei(e)}register(e,t){if(e instanceof na)return this.draggables.register(e.id,e);if(e instanceof ga)return this.droppables.register(e.id,e);if(e.prototype instanceof Ra)return this.modifiers.register(e,t);if(e.prototype instanceof Pa)return this.sensors.register(e,t);if(e.prototype instanceof Ci)return this.plugins.register(e,t);throw Error(`Invalid instance type`)}unregister(e){if(e instanceof Ui)return e instanceof na?this.draggables.unregister(e.id,e):e instanceof ga?this.droppables.unregister(e.id,e):()=>{};if(e.prototype instanceof Ra)return this.modifiers.unregister(e);if(e.prototype instanceof Pa)return this.sensors.unregister(e);if(e.prototype instanceof Ci)return this.plugins.unregister(e);throw Error(`Invalid instance type`)}destroy(){this.draggables.destroy(),this.droppables.destroy(),this.plugins.destroy(),this.sensors.destroy(),this.modifiers.destroy()}},Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja=[G],Ya,Xa,Za,Y,Qa,$a,eo,to,no,ro;qa=[W],Ka=[W],Ga=[W],Wa=[W],Ua=[W],Ha=[G],Va=[G],Ba=[G];var io=class{constructor(e){K(Y,5,this),J(this,Ya),J(this,Xa),J(this,Za,new ir(void 0,(e,t)=>e&&t?e.equals(t):e===t)),this.status=new Ma,J(this,Qa,K(Y,8,this,!1)),K(Y,11,this),J(this,$a,K(Y,12,this,null)),K(Y,15,this),J(this,eo,K(Y,16,this,null)),K(Y,19,this),J(this,to,K(Y,20,this,null)),K(Y,23,this),J(this,no,K(Y,24,this,[])),K(Y,27,this),this.position=new Vr({x:0,y:0}),J(this,ro,{x:0,y:0}),mi(this,Ya,e)}get shape(){let{current:e,initial:t,previous:n}=pi(this,Za);return!e||!t?null:{current:e,initial:t,previous:n}}set shape(e){e?pi(this,Za).current=e:pi(this,Za).reset()}get source(){let e=this.sourceIdentifier;if(e==null)return null;let t=pi(this,Ya).registry.draggables.get(e);return t&&mi(this,Xa,t),t??pi(this,Xa)??null}get target(){let e=this.targetIdentifier;return e==null?null:pi(this,Ya).registry.droppables.get(e)??null}get transform(){let{x:e,y:t}=this.position.delta,n={x:e,y:t};for(let e of this.modifiers)n=e.apply(ri(ni({},this.snapshot()),{transform:n}));return mi(this,ro,n),n}snapshot(){return U(()=>({source:this.source,target:this.target,activatorEvent:this.activatorEvent,transform:pi(this,ro),shape:this.shape?ar(this.shape):null,position:ar(this.position),status:ar(this.status),canceled:this.canceled}))}reset(){V(()=>{this.status.set(`idle`),this.sourceIdentifier=null,this.targetIdentifier=null,pi(this,Za).reset(),this.position.reset({x:0,y:0}),mi(this,ro,{x:0,y:0}),this.modifiers=[]})}};Y=oi(null),Ya=new WeakMap,Xa=new WeakMap,Za=new WeakMap,Qa=new WeakMap,$a=new WeakMap,eo=new WeakMap,to=new WeakMap,no=new WeakMap,ro=new WeakMap,q(Y,2,`shape`,Ja,io),q(Y,4,`canceled`,qa,io,Qa),q(Y,4,`activatorEvent`,Ka,io,$a),q(Y,4,`sourceIdentifier`,Ga,io,eo),q(Y,4,`targetIdentifier`,Wa,io,to),q(Y,4,`modifiers`,Ua,io,no),q(Y,2,`source`,Ha,io),q(Y,2,`target`,Va,io),q(Y,2,`transform`,Ba,io),ui(Y,io);var ao={get rendering(){return Promise.resolve()}};function oo(e,t){return typeof e==`function`?e(t):e??t}var so=class{constructor(e){this.destroy=()=>{this.dragOperation.status.idle||this.actions.stop({canceled:!0}),this.dragOperation.modifiers.forEach(e=>e.destroy()),this.registry.destroy(),this.collisionObserver.destroy()};let t=e??{},n=oo(t.plugins,[]),r=oo(t.sensors,[]),i=oo(t.modifiers,[]),a=t.renderer??ao,o=new va(this),s=new za(this);this.registry=s,this.monitor=o,this.renderer=a,this.actions=new Na(this),this.dragOperation=new io(this),this.collisionObserver=new ji(this),this.plugins=[ba,...n],this.modifiers=i,this.sensors=r;let{destroy:c}=this,l=Ln(()=>{let e=U(()=>this.dragOperation.modifiers),t=this.modifiers;for(let n of e)t.includes(n)||n.destroy();this.dragOperation.modifiers=(this.dragOperation.source?.modifiers)?.map(e=>{let{plugin:t,options:n}=vi(e);return new t(this,n)})??t});this.destroy=()=>{l(),c()}}get plugins(){return this.registry.plugins.values}set plugins(e){this.registry.plugins.values=e}get modifiers(){return this.registry.modifiers.values}set modifiers(e){this.registry.modifiers.values=e}get sensors(){return this.registry.sensors.values}set sensors(e){this.registry.sensors.values=e}},co=e=>{throw TypeError(e)},lo=(e,t,n)=>t.has(e)||co(`Cannot `+n),X=(e,t,n)=>(lo(e,t,`read from private field`),t.get(e)),uo=(e,t,n)=>t.has(e)?co(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),fo=(e,t,n,r)=>(lo(e,t,`write to private field`),t.set(e,n),n),po=(e,t,n)=>(lo(e,t,`access private method`),n);function mo(e){return e?e instanceof KeyframeEffect||`getKeyframes`in e&&typeof e.getKeyframes==`function`:!1}function ho(e,t){let n=e.getAnimations(),r=null;for(let e of n){if(e.playState!==`running`)continue;let{effect:n}=e,i=(mo(n)?n.getKeyframes():[]).filter(t);i.length>0&&(r=[i[i.length-1],e])}return r}function go(e){let{width:t,height:n,top:r,left:i,bottom:a,right:o}=e.getBoundingClientRect();return{width:t,height:n,top:r,left:i,bottom:a,right:o}}function _o(e){let t=Object.prototype.toString.call(e);return t===`[object Window]`||t===`[object global]`}function vo(e){return`nodeType`in e}function yo(e){return e?_o(e)?e:vo(e)?`defaultView`in e?e.defaultView??window:e.ownerDocument?.defaultView??window:window:window}function bo(e){let{Document:t}=yo(e);return e instanceof t||`nodeType`in e&&e.nodeType===Node.DOCUMENT_NODE}function xo(e){return!e||_o(e)?!1:e instanceof yo(e).HTMLElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`html`)}function So(e){return e instanceof yo(e).SVGElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`svg`)}function Co(e){return e?_o(e)?e.document:vo(e)?bo(e)?e:xo(e)||So(e)?e.ownerDocument:document:document:document}function wo(e){let{documentElement:t}=Co(e),n=yo(e).visualViewport,r=n?.width??t.clientWidth,i=n?.height??t.clientHeight,a=n?.offsetTop??0,o=n?.offsetLeft??0;return{top:a,left:o,right:o+r,bottom:a+i,width:r,height:i}}function To(e,t){if(Eo(e)&&e.open===!1)return!1;let{overflow:n,overflowX:r,overflowY:i}=getComputedStyle(e);return n===`visible`&&r===`visible`&&i===`visible`}function Eo(e){return e.tagName===`DETAILS`}function Do(e,t=e.getBoundingClientRect(),n=0){let r=t,{ownerDocument:i}=e,a=i.defaultView??window,o=e.parentElement;for(;o&&o!==i.documentElement;){if(!To(o)){let e=o.getBoundingClientRect(),t=n*(e.bottom-e.top),i=n*(e.right-e.left),a=n*(e.bottom-e.top),s=n*(e.right-e.left);r={top:Math.max(r.top,e.top-t),right:Math.min(r.right,e.right+i),bottom:Math.min(r.bottom,e.bottom+a),left:Math.max(r.left,e.left-s),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top}o=o.parentElement}let s=a.visualViewport,c=s?.offsetTop??0,l=s?.offsetLeft??0,u=s?.width??a.innerWidth,d=s?.height??a.innerHeight,f=n*d,p=n*u;return r={top:Math.max(r.top,c-f),right:Math.min(r.right,l+u+p),bottom:Math.min(r.bottom,c+d+f),left:Math.max(r.left,l-p),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top,r.width<0&&(r.width=0),r.height<0&&(r.height=0),r}function Oo(e){return{x:e.clientX,y:e.clientY}}var ko=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ao(e=document,t=new Set){if(t.has(e))return[];t.add(e);let n=[e];for(let r of Array.from(e.querySelectorAll(`iframe, frame`)))try{let e=r.contentDocument;e&&!t.has(e)&&n.push(...Ao(e,t))}catch{}try{let r=e.defaultView;if(r&&r!==window.top){let i=r.parent;i&&i.document&&i.document!==e&&n.push(...Ao(i.document,t))}}catch{}return n}function jo(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function Mo(){let e=jo()?window.visualViewport:null;return{x:e?.offsetLeft??0,y:e?.offsetTop??0}}function No(e){return!e||!vo(e)?!1:e instanceof yo(e).ShadowRoot}function Po(e){if(e&&vo(e)){let t=e.getRootNode();if(No(t)||t instanceof Document)return t}return Co(e)}function Fo(e){return e.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Io(e){let t=`input, textarea, select, canvas, [contenteditable]`,n=e.cloneNode(!0),r=Array.from(e.querySelectorAll(t));return Array.from(n.querySelectorAll(t)).forEach((e,t)=>{let n=r[t];Lo(e)&&Lo(n)&&(e.type!==`file`&&(e.value=n.value),e.type===`radio`&&e.name&&(e.name=`Cloned__${e.name}`)),Ro(e)&&Ro(n)&&n.width>0&&n.height>0&&e.getContext(`2d`)?.drawImage(n,0,0)}),n}function Lo(e){return`value`in e}function Ro(e){return e.tagName===`CANVAS`}function zo(e,{x:t,y:n}){let r=e.elementFromPoint(t,n);if(Bo(r)){let{contentDocument:e}=r;if(e){let{left:i,top:a}=r.getBoundingClientRect();return zo(e,{x:t-i,y:n-a})}}return r}function Bo(e){return e?.tagName===`IFRAME`}var Vo=new WeakMap;function Ho(e){return!!e.closest(`
      input:not([disabled]),
      select:not([disabled]),
      textarea:not([disabled]),
      button:not([disabled]),
      a[href],
      [contenteditable]:not([contenteditable="false"])
    `)}var Uo=class{constructor(){this.entries=new Set,this.clear=()=>{for(let e of this.entries){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i)}this.entries.clear()}}bind(e,t){let n=Array.isArray(e)?e:[e],r=Array.isArray(t)?t:[t],i=[];for(let e of n)for(let t of r){let{type:n,listener:r,options:a}=t,o=[e,t];e.addEventListener(n,r,a),this.entries.add(o),i.push(o)}let a=this.entries;return function(){for(let e of i){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i),a.delete(e)}}}};function Wo(e){let t=e?.ownerDocument.defaultView;if(t&&t.self!==t.parent)return t.frameElement}function Go(e){let t=new Set,n=Wo(e);for(;n;)t.add(n),n=Wo(n);return t}function Ko(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function qo(e,t){let n=()=>performance.now(),r,i;return function(...a){let o=this;i?(r?.(),r=Ko(()=>{e.apply(o,a),i=n()},t-(n()-i))):(e.apply(o,a),i=n())}}function Jo(e,t){return e===t?!0:!e||!t?!1:e.top==t.top&&e.left==t.left&&e.right==t.right&&e.bottom==t.bottom}function Yo(e,t=e.getBoundingClientRect()){let{width:n,height:r}=Do(e,t);return n>0&&r>0}var Xo=ko?ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},Zo,Qo=class extends Xo{constructor(e){super(t=>{X(this,Zo)?e(t,this):fo(this,Zo,!0)}),uo(this,Zo,!1)}};Zo=new WeakMap;var $o=Array.from({length:100},(e,t)=>t/100),es=75,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs=class{constructor(e,t,n={debug:!1,skipInitial:!1}){this.element=e,this.callback=t,uo(this,ls),this.disconnect=()=>{var e,t,n;fo(this,ss,!0),(e=X(this,rs))==null||e.disconnect(),(t=X(this,is))==null||t.disconnect(),X(this,as).disconnect(),(n=X(this,os))==null||n.remove()},uo(this,ts,!0),uo(this,ns),uo(this,rs),uo(this,is),uo(this,as),uo(this,os),uo(this,ss,!1),uo(this,cs,qo(()=>{var e;let{element:t}=this;if((e=X(this,is))==null||e.disconnect(),X(this,ss)||!X(this,ts)||!t.isConnected)return;let n=t.ownerDocument??document,{innerHeight:r,innerWidth:i}=n.defaultView??window,a=t.getBoundingClientRect(),{top:o,left:s,bottom:c,right:l}=Do(t,a),u=-Math.floor(o),d=-Math.floor(s),f=`${u}px ${-Math.floor(i-l)}px ${-Math.floor(r-c)}px ${d}px`;this.boundingClientRect=a,fo(this,is,new IntersectionObserver(e=>{let[n]=e,{intersectionRect:r}=n;(n.intersectionRatio===1?Pr.intersectionRatio(r,Do(t)):n.intersectionRatio)!==1&&X(this,cs).call(this)},{threshold:$o,rootMargin:f,root:n})),X(this,is).observe(t),po(this,ls,us).call(this)},es)),this.boundingClientRect=e.getBoundingClientRect(),fo(this,ts,Yo(e,this.boundingClientRect));let r=!0;this.callback=e=>{r&&(r=!1,n.skipInitial)||t(e)};let i=e.ownerDocument;n?.debug&&(fo(this,os,document.createElement(`div`)),X(this,os).style.background=`rgba(0,0,0,0.15)`,X(this,os).style.position=`fixed`,X(this,os).style.pointerEvents=`none`,i.body.appendChild(X(this,os))),fo(this,as,new IntersectionObserver(t=>{var n,r;let{boundingClientRect:i,isIntersecting:a}=t[t.length-1],{width:o,height:s}=i,c=X(this,ts);fo(this,ts,a),(o||s)&&(c&&!a?((n=X(this,is))==null||n.disconnect(),this.callback(null),(r=X(this,rs))==null||r.disconnect(),fo(this,rs,void 0),X(this,os)&&(X(this,os).style.visibility=`hidden`)):X(this,cs).call(this),a&&!X(this,rs)&&(fo(this,rs,new Qo(X(this,cs))),X(this,rs).observe(e)))},{threshold:$o,root:i})),X(this,ts)&&!n.skipInitial&&this.callback(this.boundingClientRect),X(this,as).observe(e)}};ts=new WeakMap,ns=new WeakMap,rs=new WeakMap,is=new WeakMap,as=new WeakMap,os=new WeakMap,ss=new WeakMap,cs=new WeakMap,ls=new WeakSet,us=function(){X(this,ss)||(po(this,ls,ds).call(this),Jo(this.boundingClientRect,X(this,ns))||(this.callback(this.boundingClientRect),fo(this,ns,this.boundingClientRect)))},ds=function(){if(X(this,os)){let{top:e,left:t,width:n,height:r}=Do(this.element);X(this,os).style.overflow=`hidden`,X(this,os).style.visibility=`visible`,X(this,os).style.top=`${Math.floor(e)}px`,X(this,os).style.left=`${Math.floor(t)}px`,X(this,os).style.width=`${Math.floor(n)}px`,X(this,os).style.height=`${Math.floor(r)}px`}};var ps=new WeakMap,ms=new WeakMap;function hs(e,t){let n=ps.get(e);return n||={disconnect:new fs(e,t=>{let n=ps.get(e);n&&n.callbacks.forEach(e=>e(t))},{skipInitial:!0}).disconnect,callbacks:new Set},n.callbacks.add(t),ps.set(e,n),()=>{n.callbacks.delete(t),n.callbacks.size===0&&(ps.delete(e),n.disconnect())}}function gs(e,t){let n=new Set;for(let r of e){let e=hs(r,t);n.add(e)}return()=>n.forEach(e=>e())}function _s(e,t){let n=e.ownerDocument;if(!ms.has(n)){let e=new AbortController,t=new Set;document.addEventListener(`scroll`,e=>t.forEach(t=>t(e)),{capture:!0,passive:!0,signal:e.signal}),ms.set(n,{disconnect:()=>e.abort(),listeners:t})}let{listeners:r,disconnect:i}=ms.get(n)??{};return!r||!i?()=>{}:(r.add(t),()=>{r.delete(t),r.size===0&&(i(),ms.delete(n))})}var vs,ys,bs,xs,Ss=class{constructor(e,t,n){this.callback=t,uo(this,vs),uo(this,ys,!1),uo(this,bs),uo(this,xs,qo(e=>{if(!X(this,ys)&&e.target&&`contains`in e.target&&typeof e.target.contains==`function`){for(let t of X(this,bs))if(e.target.contains(t)){this.callback(X(this,vs).boundingClientRect);break}}},es));let r=Go(e),i=gs(r,t),a=_s(e,X(this,xs));fo(this,bs,r),fo(this,vs,new fs(e,t,n)),this.disconnect=()=>{X(this,ys)||(fo(this,ys,!0),i(),a(),X(this,vs).disconnect())}}};vs=new WeakMap,ys=new WeakMap,bs=new WeakMap,xs=new WeakMap;function Cs(e){return`showPopover`in e&&`hidePopover`in e&&typeof e.showPopover==`function`&&typeof e.hidePopover==`function`}function ws(e){try{Cs(e)&&e.isConnected&&e.hasAttribute(`popover`)&&!e.matches(`:popover-open`)&&e.showPopover()}catch{}}function Ts(e){try{Cs(e)&&e.isConnected&&e.hasAttribute(`popover`)&&e.matches(`:popover-open`)&&e.hidePopover()}catch{}}function Es(e){return!ko||!e?!1:e===Co(e).scrollingElement}function Ds(e){let t=yo(e),n=Es(e)?wo(e):go(e),r=t.visualViewport,i=Es(e)?{height:r?.height??t.innerHeight,width:r?.width??t.innerWidth}:{height:e.clientHeight,width:e.clientWidth},a={current:{x:e.scrollLeft,y:e.scrollTop},max:{x:e.scrollWidth-i.width,y:e.scrollHeight-i.height}};return{rect:n,position:a,isTop:a.current.y<=0,isLeft:a.current.x<=0,isBottom:a.current.y>=a.max.y,isRight:a.current.x>=a.max.x}}function Os(e,t){let{isTop:n,isBottom:r,isLeft:i,isRight:a,position:o}=Ds(e),{x:s,y:c}=t??{x:0,y:0},l=!n&&o.current.y+c>0,u=!r&&o.current.y+c<o.max.y,d=!i&&o.current.x+s>0,f=!a&&o.current.x+s<o.max.x;return{top:l,bottom:u,left:d,right:f,x:d||f,y:l||u}}var ks=class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}},As=new ks(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),js=new ks(e=>setTimeout(e,50)),Ms=new Map,Ns=Ms.clear.bind(Ms);function Ps(e,t=!1){if(!t)return Fs(e);let n=Ms.get(e);return n||(n=Fs(e),Ms.set(e,n),js.schedule(Ns),n)}function Fs(e){return yo(e).getComputedStyle(e)}function Is(e,t=Ps(e,!0)){return t.position===`fixed`||t.position===`sticky`}function Ls(e,t=Ps(e,!0)){let n=/(auto|scroll|overlay)/;return[`overflow`,`overflowX`,`overflowY`].some(e=>{let r=t[e];return typeof r==`string`&&n.test(r)})}var Rs={excludeElement:!0,escapeShadowDOM:!0};function zs(e,t=Rs){let{limit:n,excludeElement:r,escapeShadowDOM:i}=t,a=new Set;function o(t){if(n!=null&&a.size>=n||!t)return a;if(bo(t)&&t.scrollingElement!=null&&!a.has(t.scrollingElement))return a.add(t.scrollingElement),a;if(i&&No(t))return o(t.host);if(!xo(t))return So(t)?o(t.parentElement):a;if(a.has(t))return a;let s=Ps(t,!0);if(r&&t===e||Ls(t,s)&&a.add(t),Is(t,s)){let{scrollingElement:e}=t.ownerDocument;return e&&a.add(e),a}return o(t.parentNode)}return e?o(e):a}function Bs(e,t=window.frameElement){let n={x:0,y:0,scaleX:1,scaleY:1};if(!e)return n;let r=Wo(e);for(;r;){if(r===t)return n;let e=go(r),{x:i,y:a}=Vs(r,e);n.x+=e.left,n.y+=e.top,n.scaleX*=i,n.scaleY*=a,r=Wo(r)}return n}function Vs(e,t=go(e)){let n=Math.round(t.width),r=Math.round(t.height);if(xo(e))return{x:n/e.offsetWidth,y:r/e.offsetHeight};let i=Ps(e,!0);return{x:(parseFloat(i.width)||n)/n,y:(parseFloat(i.height)||r)/r}}function Hs(e){if(e===`none`)return null;let t=e.split(` `),n=parseFloat(t[0]),r=parseFloat(t[1]);return isNaN(n)&&isNaN(r)?null:{x:isNaN(n)?r:n,y:isNaN(r)?n:r}}function Us(e){if(e===`none`)return null;let[t,n,r=`0`]=e.split(` `),i={x:parseFloat(t),y:parseFloat(n),z:parseInt(r,10)};return isNaN(i.x)&&isNaN(i.y)?null:{x:isNaN(i.x)?0:i.x,y:isNaN(i.y)?0:i.y,z:isNaN(i.z)?0:i.z}}function Ws(e){let{scale:t,transform:n,translate:r}=e,i=Hs(t),a=Us(r),o=Gs(n);if(!o&&!i&&!a)return null;let s={x:i?.x??1,y:i?.y??1},c={x:a?.x??0,y:a?.y??0},l={x:o?.x??0,y:o?.y??0,scaleX:o?.scaleX??1,scaleY:o?.scaleY??1};return{x:c.x+l.x,y:c.y+l.y,z:a?.z??0,scaleX:s.x*l.scaleX,scaleY:s.y*l.scaleY}}function Gs(e){if(e.startsWith(`matrix3d(`)){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}if(e.startsWith(`matrix(`)){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}var Ks=(e=>(e[e.Idle=0]=`Idle`,e[e.Forward=1]=`Forward`,e[e.Reverse=-1]=`Reverse`,e))(Ks||{}),qs={x:.2,y:.2},Js={x:10,y:10};function Ys(e,t,n,r=25,i=qs,a=Js){let{x:o,y:s}=t,{rect:c,isTop:l,isBottom:u,isLeft:d,isRight:f}=Ds(e),p=Bs(e),m=Ws(Ps(e,!0)),h=m!==null&&m?.scaleX<0,g=m!==null&&m?.scaleY<0,_=new Pr(c.left*p.scaleX+p.x,c.top*p.scaleY+p.y,c.width*p.scaleX,c.height*p.scaleY),v={x:0,y:0},y={x:0,y:0},b={height:_.height*i.y,width:_.width*i.x};return b.height>0&&(!l||g&&!u)&&s<=_.top+b.height&&n?.y!==1&&o>=_.left-a.x&&o<=_.right+a.x?(v.y=g?1:-1,y.y=r*Math.abs((_.top+b.height-s)/b.height)):b.height>0&&(!u||g&&!l)&&s>=_.bottom-b.height&&n?.y!==-1&&o>=_.left-a.x&&o<=_.right+a.x&&(v.y=g?-1:1,y.y=r*Math.abs((_.bottom-b.height-s)/b.height)),b.width>0&&(!f||h&&!d)&&o>=_.right-b.width&&n?.x!==-1&&s>=_.top-a.y&&s<=_.bottom+a.y?(v.x=h?-1:1,y.x=r*Math.abs((_.right-b.width-o)/b.width)):b.width>0&&(!d||h&&!f)&&o<=_.left+b.width&&n?.x!==1&&s>=_.top-a.y&&s<=_.bottom+a.y&&(v.x=h?1:-1,y.x=r*Math.abs((_.left+b.width-o)/b.width)),{direction:v,speed:y}}function Xs(e,{block:t=`nearest`,inline:n=`nearest`}={}){if(!xo(e))return;let r=zs(e),i=[];for(let a of r){if(!xo(a))continue;let{top:r,left:o}=Qs(e,a),s=r,c=o;for(let e of i)s-=e.scrollTop,c-=e.scrollLeft;if(t!==`none`){let n=s<a.scrollTop;n!==s+e.offsetHeight>a.scrollTop+a.clientHeight&&(a.scrollTop=t===`center`?s-a.clientHeight/2+e.offsetHeight/2:n?s:s+e.offsetHeight-a.clientHeight)}if(n!==`none`){let t=c<a.scrollLeft;t!==c+e.offsetWidth>a.scrollLeft+a.clientWidth&&(a.scrollLeft=n===`center`?c-a.clientWidth/2+e.offsetWidth/2:t?c:c+e.offsetWidth-a.clientWidth)}i.push(a)}}function Zs(e){let t=0,n=0,r=e;for(;r;){t+=r.offsetTop,n+=r.offsetLeft;let e=r.offsetParent;if(!xo(e))break;t+=e.clientTop,n+=e.clientLeft,r=e}return{top:t,left:n}}function Qs(e,t){let n=Zs(e),r=Zs(t);return{top:n.top-r.top-t.clientTop,left:n.left-r.left-t.clientLeft}}function $s(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left+a+(1-r)*parseFloat(n),c=e.top+o+(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width*r:e.width,u=i?e.height*i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function ec(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left-a-(1-r)*parseFloat(n),c=e.top-o-(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width/r:e.width,u=i?e.height/i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function tc({element:e,keyframes:t,options:n}){return e.animate(t,n).finished}function nc(e,t=Ps(e).translate,n=!0){if(n){let t=ho(e,e=>`translate`in e);if(t){let{translate:e=``}=t[0];if(typeof e==`string`){let t=Us(e);if(t)return t}}}if(t){let e=Us(t);if(e)return e}return{x:0,y:0,z:0}}var rc=new ks(e=>setTimeout(e,0)),ic=new Map,ac=ic.clear.bind(ic);function oc(e){let t=e.ownerDocument,n=ic.get(t);if(n)return n;n=t.getAnimations(),ic.set(t,n),rc.schedule(ac);let r=n.filter(t=>mo(t.effect)&&t.effect.target===e);return ic.set(e,r),n}function sc(e,t){let n=oc(e).filter(e=>{if(mo(e.effect)){let{target:n}=e.effect;if((n&&t.isValidTarget?.call(t,n))??!0)return e.effect.getKeyframes().some(e=>{for(let n of t.properties)if(e[n])return!0})}}).map(e=>{let{effect:t,currentTime:n}=e,r=t?.getComputedTiming().duration;if(!(e.pending||e.playState===`finished`)&&typeof r==`number`&&typeof n==`number`&&n<r)return e.currentTime=r,()=>{e.currentTime=n}});if(n.length>0)return()=>n.forEach(e=>e?.())}var cc=class extends Pr{constructor(e,t={}){let{frameTransform:n=Bs(e),ignoreTransforms:r,getBoundingClientRect:i=go}=t,a=sc(e,{properties:[`transform`,`translate`,`scale`,`width`,`height`],isValidTarget:t=>(t!==e||jo())&&t.contains(e)}),o=i(e),{top:s,left:c,width:l,height:u}=o,d,f=Ps(e),p=Ws(f),m={x:p?.scaleX??1,y:p?.scaleY??1},h=lc(e,f);a?.(),p&&(d=ec(o,p,f.transformOrigin),(r||h)&&(s=d.top,c=d.left,l=d.width,u=d.height));let g={width:d?.width??l,height:d?.height??u};if(h&&!r&&d){let e=$s(d,h,f.transformOrigin);s=e.top,c=e.left,l=e.width,u=e.height,m.x=h.scaleX,m.y=h.scaleY}n&&(r||(c*=n.scaleX,l*=n.scaleX,s*=n.scaleY,u*=n.scaleY),c+=n.x,s+=n.y),super(c,s,l,u),this.scale=m,this.intrinsicWidth=g.width,this.intrinsicHeight=g.height}};function lc(e,t){let n=e.getAnimations();if(!n.length)return null;let r,i,a,o=!1;for(let e of n){if(e.playState!==`running`)continue;let t=mo(e.effect)?e.effect.getKeyframes():[],n=t[t.length-1];if(!n)continue;let{transform:s,translate:c,scale:l}=n;typeof s==`string`&&s&&(r=s,o=!0),typeof c==`string`&&c&&(i=c,o=!0),typeof l==`string`&&l&&(a=l,o=!0)}return o?Ws({transform:r??t.transform,translate:i??t.translate,scale:a??t.scale}):null}function uc(e){return`style`in e&&typeof e.style==`object`&&e.style!==null&&`setProperty`in e.style&&`removeProperty`in e.style&&typeof e.style.setProperty==`function`&&typeof e.style.removeProperty==`function`}var dc=class{constructor(e){this.element=e,this.initial=new Map}set(e,t=``){let{element:n}=this;if(uc(n))for(let[r,i]of Object.entries(e)){let e=`${t}${r}`;this.initial.has(e)||this.initial.set(e,n.style.getPropertyValue(e)),n.style.setProperty(e,typeof i==`string`?i:`${i}px`)}}remove(e,t=``){let{element:n}=this;if(uc(n))for(let r of e){let e=`${t}${r}`;n.style.removeProperty(e)}}reset(){let{element:e}=this;if(uc(e)){for(let[t,n]of this.initial)e.style.setProperty(t,n);e.getAttribute(`style`)===``&&e.removeAttribute(`style`)}}};function fc(e){return e?e instanceof yo(e).Element||vo(e)&&e.nodeType===Node.ELEMENT_NODE:!1}function pc(e){if(!e)return!1;let{KeyboardEvent:t}=yo(e.target);return e instanceof t}function mc(e){if(!e)return!1;let{PointerEvent:t}=yo(e.target);return e instanceof t}function hc(e){if(!fc(e))return!1;let{tagName:t}=e;return t===`INPUT`||t===`TEXTAREA`||gc(e)}function gc(e){return e.hasAttribute(`contenteditable`)&&e.getAttribute(`contenteditable`)!==`false`}var _c={};function vc(e){let t=_c[e]==null?0:_c[e]+1;return _c[e]=t,`${e}-${t}`}var yc=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Nr.distance(t.shape.center,n),type:Sa.PointerIntersection,priority:xa.High}:null},bc=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=Nr.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:Sa.ShapeIntersection,priority:xa.Normal}}return null},xc=e=>yc(e)??bc(e),Sc=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?Pr.from(r.current.boundingRectangle).corners:void 0,o=Pr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Nr.distance(Nr.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:Sa.Collision,priority:xa.Normal}},Cc=Object.create,wc=Object.defineProperty,Tc=Object.defineProperties,Ec=Object.getOwnPropertyDescriptor,Dc=Object.getOwnPropertyDescriptors,Oc=Object.getOwnPropertySymbols,kc=Object.prototype.hasOwnProperty,Ac=Object.prototype.propertyIsEnumerable,jc=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Mc=e=>{throw TypeError(e)},Nc=(e,t,n)=>t in e?wc(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Pc=(e,t)=>{for(var n in t||={})kc.call(t,n)&&Nc(e,n,t[n]);if(Oc)for(var n of Oc(t))Ac.call(t,n)&&Nc(e,n,t[n]);return e},Fc=(e,t)=>Tc(e,Dc(t)),Ic=(e,t)=>wc(e,`name`,{value:t,configurable:!0}),Lc=(e,t)=>{var n={};for(var r in e)kc.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Oc)for(var r of Oc(e))t.indexOf(r)<0&&Ac.call(e,r)&&(n[r]=e[r]);return n},Rc=e=>[,,,Cc(e?.[jc(`metadata`)]??null)],zc=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Bc=e=>e!==void 0&&typeof e!=`function`?Mc(`Function expected`):e,Vc=(e,t,n,r,i)=>({kind:zc[e],name:t,metadata:r,addInitializer:e=>n._?Mc(`Already initialized`):i.push(Bc(e||null))}),Hc=(e,t)=>Nc(t,jc(`metadata`),e[3]),Uc=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Wc=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=zc[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Ec(d<4?i:{get[n](){return Z(this,a)},set[n](e){return Jc(this,a,e)}},n));d?p&&d<4&&Ic(a,(d>2?`set `:d>1?`get `:``)+n):Ic(i,n);for(var y=r.length-1;y>=0;y--)l=Vc(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Kc(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?Z:Yc)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Jc(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Bc(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?Mc(`Object expected`):(Bc(o=s.get)&&(v.get=o),Bc(o=s.set)&&(v.set=o),Bc(o=s.init)&&g.unshift(o));return d||Hc(e,i),v&&wc(i,n,v),p?d^4?a:v:i},Gc=(e,t,n)=>t.has(e)||Mc(`Cannot `+n),Kc=(e,t)=>Object(t)===t?e.has(t):Mc(`Cannot use the "in" operator on this value`),Z=(e,t,n)=>(Gc(e,t,`read from private field`),n?n.call(e):t.get(e)),qc=(e,t,n)=>t.has(e)?Mc(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Jc=(e,t,n,r)=>(Gc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Yc=(e,t,n)=>(Gc(e,t,`access private method`),n),Xc={role:`button`,roleDescription:`draggable`},Zc=`dnd-kit-description`,Qc=`dnd-kit-announcement`,$c={draggable:`To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel.`},el={dragstart({operation:{source:e}}){if(e)return`Picked up draggable item ${e.id}.`},dragover({operation:{source:e,target:t}}){if(e&&e.id!==t?.id)return t?`Draggable item ${e.id} was moved over droppable target ${t.id}.`:`Draggable item ${e.id} is no longer over a droppable target.`},dragend({operation:{source:e,target:t},canceled:n}){if(e)return n?`Dragging was cancelled. Draggable item ${e.id} was dropped.`:t?`Draggable item ${e.id} was dropped over droppable target ${t.id}`:`Draggable item ${e.id} was dropped.`}};function tl(e){let t=e.tagName.toLowerCase();return[`input`,`select`,`textarea`,`a`,`button`].includes(t)}function nl(e,t){let n=document.createElement(`div`);return n.id=e,n.style.setProperty(`display`,`none`),n.textContent=t,n}function rl(e){let t=document.createElement(`div`);return t.id=e,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),t.setAttribute(`aria-atomic`,`true`),t.style.setProperty(`position`,`fixed`),t.style.setProperty(`width`,`1px`),t.style.setProperty(`height`,`1px`),t.style.setProperty(`margin`,`-1px`),t.style.setProperty(`border`,`0`),t.style.setProperty(`padding`,`0`),t.style.setProperty(`overflow`,`hidden`),t.style.setProperty(`clip`,`rect(0 0 0 0)`),t.style.setProperty(`clip-path`,`inset(100%)`),t.style.setProperty(`white-space`,`nowrap`),t}var il=[`dragover`,`dragmove`],al=class extends Ci{constructor(e,t){super(e);let{id:n,idPrefix:{description:r=Zc,announcement:i=Qc}={},announcements:a=el,screenReaderInstructions:o=$c,debounce:s=500}=t??{},c=n?`${r}-${n}`:vc(r),l=n?`${i}-${n}`:vc(i),u,d,f,p,m=(e=p)=>{f&&e&&f?.nodeValue!==e&&(f.nodeValue=e)},h=()=>As.schedule(m),g=ol(h,s),_=Object.entries(a).map(([e,t])=>this.manager.monitor.addEventListener(e,(n,r)=>{let i=f;if(!i)return;let a=t?.(n,r);a&&i.nodeValue!==a&&(p=a,il.includes(e)?g():(h(),g.cancel()))})),v=()=>{let e=[];u?.isConnected||(u=nl(c,o.draggable),e.push(u)),d?.isConnected||(d=rl(l),f=document.createTextNode(``),d.appendChild(f),e.push(d)),e.length>0&&document.body.append(...e)},y=new Set;function b(){for(let e of y)e()}this.registerEffect(()=>{y.clear();for(let e of this.manager.registry.draggables.value){let t=e.handle??e.element;if(t){u&&d||y.add(v),tl(t)&&!jo()||t.hasAttribute(`tabindex`)||y.add(()=>t.setAttribute(`tabindex`,`0`)),!t.hasAttribute(`role`)&&t.tagName.toLowerCase()!==`button`&&y.add(()=>t.setAttribute(`role`,Xc.role)),t.hasAttribute(`aria-roledescription`)||y.add(()=>t.setAttribute(`aria-roledescription`,Xc.roleDescription)),t.hasAttribute(`aria-describedby`)||y.add(()=>t.setAttribute(`aria-describedby`,c));for(let n of[`aria-pressed`,`aria-grabbed`]){let r=String(e.isDragging);t.getAttribute(n)!==r&&y.add(()=>t.setAttribute(n,r))}let n=String(e.disabled);t.getAttribute(`aria-disabled`)!==n&&y.add(()=>t.setAttribute(`aria-disabled`,n))}}y.size>0&&As.schedule(b)}),this.destroy=()=>{super.destroy(),u?.remove(),d?.remove(),_.forEach(e=>e())}}};function ol(e,t){let n,r=()=>{clearTimeout(n),n=setTimeout(e,t)};return r.cancel=()=>clearTimeout(n),r}var sl=new Map,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl,bl,xl=class extends (fl=wi,dl=[W],ul=[G],ll=[G],cl=[G],fl){constructor(e,t){super(e,t),Uc(ml,5,this),qc(this,gl),qc(this,pl,new Set),qc(this,hl,Uc(ml,8,this,new Set)),Uc(ml,11,this),this.registerEffect(Yc(this,gl,_l))}register(e){return Z(this,pl).add(e),()=>{Z(this,pl).delete(e)}}addRoot(e){return U(()=>{let t=new Set(this.additionalRoots);t.add(e),this.additionalRoots=t}),()=>{U(()=>{let t=new Set(this.additionalRoots);t.delete(e),this.additionalRoots=t})}}get sourceRoot(){let{source:e}=this.manager.dragOperation;return Po(e?.element??null)}get targetRoot(){let{target:e}=this.manager.dragOperation;return Po(e?.element??null)}get roots(){let{status:e}=this.manager.dragOperation;if(e.initializing||e.initialized){let e=[this.sourceRoot,this.targetRoot].filter(e=>e!=null);return new Set([...e,...this.additionalRoots])}return new Set}};ml=Rc(fl),pl=new WeakMap,hl=new WeakMap,gl=new WeakSet,_l=function(){let{roots:e}=this,t=[];for(let n of e)for(let e of Z(this,pl))t.push(Yc(this,gl,vl).call(this,n,e));return()=>{for(let e of t)e()}},vl=function(e,t){let n=sl.get(e);n||(n=new Map,sl.set(e,n));let r=n.get(t);if(!r){let i=bo(e)?Yc(this,gl,yl).call(this,e,n,t):Yc(this,gl,bl).call(this,e,n,t);if(!i)return()=>{};r=i,n.set(t,r)}r.refCount++;let i=!1;return()=>{i||(i=!0,r.refCount--,r.refCount===0&&r.cleanup())}},yl=function(e,t,n){let r=e.createElement(`style`),{nonce:i}=this.options??{};i&&r.setAttribute(`nonce`,i),r.textContent=n,e.head.prepend(r);let a=new MutationObserver(t=>{for(let n of t)for(let t of Array.from(n.removedNodes))if(t===r){e.head.prepend(r);return}});return a.observe(e.head,{childList:!0}),{refCount:0,cleanup:()=>{a.disconnect(),r.remove(),t.delete(n),t.size===0&&sl.delete(e)}}},bl=function(e,t,n){`adoptedStyleSheets`in e&&Array.isArray(e.adoptedStyleSheets);let{CSSStyleSheet:r}=e.ownerDocument.defaultView??{};if(!r)return null;let i=new r;return i.replaceSync(n),e.adoptedStyleSheets.push(i),{refCount:0,cleanup:()=>{if(No(e)&&e.host?.isConnected){let t=e.adoptedStyleSheets.indexOf(i);t!==-1&&e.adoptedStyleSheets.splice(t,1)}t.delete(n),t.size===0&&sl.delete(e)}}},Wc(ml,4,`additionalRoots`,dl,xl,hl),Wc(ml,2,`sourceRoot`,ul,xl),Wc(ml,2,`targetRoot`,ll,xl),Wc(ml,2,`roots`,cl,xl),Hc(ml,xl),xl.configure=_i(xl);var Sl=xl,Cl=class extends Ci{constructor(e,t){super(e,t),this.manager=e;let{cursor:n=`grabbing`}=t??{},r=e.registry.plugins.get(Sl)?.register(`* { cursor: ${n} !important; }`);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}}},wl=`data-dnd-`,Tl=`${wl}dropping`,El=`--dnd-`,Dl=`${wl}dragging`,Ol=`${wl}placeholder`,kl=[Dl,Ol,`popover`,`aria-pressed`,`aria-grabbing`],Al=[`view-transition-name`],jl=`
  :is(:root,:host) [${Dl}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${El}top, 0px) !important;
    left: var(${El}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${El}width, auto);
    max-width: var(${El}width, auto);
    height: var(${El}height, auto);
    max-height: var(${El}height, auto);
    transform: var(${El}transform, none) !important;
    transition: var(${El}transition) !important;
  }

  :is(:root,:host) [${Ol}] {
    transition: none;
  }

  :is(:root,:host) [${Ol}='hidden'] {
    visibility: hidden;
  }

  [${Dl}] * {
    pointer-events: none !important;
  }

  [${Dl}]:not([${Tl}]) {
    translate: var(${El}translate) !important;
  }

  [${Dl}][style*='${El}scale'] {
    scale: var(${El}scale) !important;
    transform-origin: var(${El}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${Dl}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${Dl}]::backdrop, [${wl}overlay]:not([${Dl}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g,` `).replace(/\s+/g,` `).trim();function Ml(e,t=`hidden`){return U(()=>{let{element:n,manager:r}=e;if(!n||!r)return;let i=Nl(n,r.registry.droppables),a=[],o=Io(n),{remove:s}=o;return Pl(i,o,a),Fl(o,t),o.remove=()=>{a.forEach(e=>e()),s.call(o)},o})}function Nl(e,t){let n=new Map;for(let r of t)if(r.element&&(e===r.element||e.contains(r.element))){let e=`${wl}${vc(`dom-id`)}`;r.element.setAttribute(e,``),n.set(r,e)}return n}function Pl(e,t,n){for(let[r,i]of e){if(!r.element)continue;let e=`[${i}]`,a=t.matches(e)?t:t.querySelector(e);if(r.element.removeAttribute(i),!a)continue;let o=r.element;r.proxy=a,a.removeAttribute(i),Vo.set(o,a),n.push(()=>{Vo.delete(o),r.proxy=void 0})}}function Fl(e,t=`hidden`){e.setAttribute(`inert`,`true`),e.setAttribute(`tab-index`,`-1`),e.setAttribute(`aria-hidden`,`true`),e.setAttribute(Ol,t)}function Il(e,t){return e===t||Wo(e)===Wo(t)}function Ll(e){let{target:t}=e;`newState`in e&&e.newState===`closed`&&fc(t)&&t.hasAttribute(`popover`)&&requestAnimationFrame(()=>ws(t))}function Rl(e){return e.tagName===`TR`}function zl(e,t,n){let r=new MutationObserver(r=>{let i=!1;for(let n of r){if(n.target!==e){i=!0;continue}if(n.type!==`attributes`)continue;let r=n.attributeName;if(r.startsWith(`aria-`)||kl.includes(r))continue;let a=e.getAttribute(r);if(r===`style`){if(uc(e)&&uc(t)){let n=e.style;for(let e of Array.from(t.style))n.getPropertyValue(e)===``&&t.style.removeProperty(e);for(let e of Array.from(n)){if(Al.includes(e)||e.startsWith(El))continue;let r=n.getPropertyValue(e);t.style.setProperty(e,r)}}}else a===null?t.removeAttribute(r):t.setAttribute(r,a)}i&&n&&t.replaceChildren(...e.cloneNode(!0).childNodes)});return r.observe(e,{attributes:!0,subtree:!0,childList:!0}),r}function Bl(e,t,n){let r=new MutationObserver(r=>{for(let i of r)if(i.addedNodes.length!==0)for(let r of Array.from(i.addedNodes)){if(r.contains(e)&&e.nextElementSibling!==t){e.insertAdjacentElement(`afterend`,t),ws(n);return}if(r.contains(t)&&t.previousElementSibling!==e){t.insertAdjacentElement(`beforebegin`,e),ws(n);return}}e.isConnected&&t.isConnected&&e.nextElementSibling!==t&&(e.insertAdjacentElement(`afterend`,t),ws(n))});return r.observe(e.ownerDocument.body,{childList:!0,subtree:!0}),r}function Vl(e){return new ResizeObserver(()=>{var t;let n=new cc(e.placeholder,{frameTransform:e.frameTransform,ignoreTransforms:!0}),r=e.transformOrigin??{x:1,y:1},i=(e.width-n.width)*r.x+e.delta.x,a=(e.height-n.height)*r.y+e.delta.y,o=Mo();if(e.styles.set({width:n.width-e.widthOffset,height:n.height-e.heightOffset,top:e.top+a+o.y,left:e.left+i+o.x},El),(t=e.getElementMutationObserver())==null||t.takeRecords(),Rl(e.element)&&Rl(e.placeholder)){let t=Array.from(e.element.cells),n=Array.from(e.placeholder.cells);e.getSavedCellWidths()||e.setSavedCellWidths(t.map(e=>e.style.width));for(let[e,r]of t.entries()){let t=n[e];r.style.width=`${t.getBoundingClientRect().width}px`}}let s=e.getTranslate()??{x:0,y:0},c=e.left+i+o.x+s.x,l=e.top+a+o.y+s.y,u=n.width-e.widthOffset,d=n.height-e.heightOffset,f=e.frameTransform;e.dragOperation.shape=new Pr(c*f.scaleX+f.x,l*f.scaleY+f.y,u*f.scaleX,d*f.scaleY)})}var Hl=250,Ul=`ease`;function Wl(e){var t;let{animation:n}=e;if(typeof n==`function`){let t=n({source:e.source,element:e.element,feedbackElement:e.feedbackElement,placeholder:e.placeholder,translate:e.translate,moved:e.moved});Promise.resolve(t).then(()=>{e.cleanup(),requestAnimationFrame(e.restoreFocus)});return}let{duration:r=Hl,easing:i=Ul}=n??{};ws(e.feedbackElement);let[,a]=ho(e.feedbackElement,e=>`translate`in e)??[];a?.pause();let o=e.placeholder??e.element,s={frameTransform:Il(e.feedbackElement,o)?null:void 0},c=new cc(e.feedbackElement,s),l=Us(Ps(e.feedbackElement).translate)??e.translate,u=new cc(o,s),d=Pr.delta(c,u,e.alignment),f={x:l.x-d.x,y:l.y-d.y},p=Math.round(c.intrinsicHeight)===Math.round(u.intrinsicHeight)?{}:{minHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`],maxHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`]},m=Math.round(c.intrinsicWidth)===Math.round(u.intrinsicWidth)?{}:{minWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`],maxWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`]};e.styles.set({transition:e.transition},El),e.feedbackElement.setAttribute(Tl,``),(t=e.getElementMutationObserver())==null||t.takeRecords(),tc({element:e.feedbackElement,keyframes:Fc(Pc(Pc({},p),m),{translate:[`${l.x}px ${l.y}px 0`,`${f.x}px ${f.y}px 0`]}),options:{duration:Fo(yo(e.feedbackElement))?0:e.moved||e.feedbackElement!==e.element?r:0,easing:i}}).then(()=>{e.feedbackElement.removeAttribute(Tl),a?.finish(),e.cleanup(),requestAnimationFrame(e.restoreFocus)})}var Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql=class extends (Kl=Ci,Gl=[W],Kl){constructor(e,t){super(e,t),qc(this,Yl),qc(this,Jl,Uc(ql,8,this)),Uc(ql,11,this),this.state={initial:{},current:{}};let n=e.registry.plugins.get(Sl),r=n?.register(jl);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}this.registerEffect(Yc(this,Yl,Xl).bind(this,n)),this.registerEffect(Yc(this,Yl,Zl))}};ql=Rc(Kl),Jl=new WeakMap,Yl=new WeakSet,Xl=function(e){let{overlay:t}=this;if(!t||!e)return;let n=Po(t);if(n)return e.addRoot(n)},Zl=function(){let{state:e,manager:t,options:n}=this,{dragOperation:r}=t,{position:i,source:a,status:o}=r;if(o.idle){e.current={},e.initial={};return}if(!a)return;let{element:s}=a,c=a.pluginConfig(Ql),l=c?.feedback??n?.feedback??`default`,u=typeof l==`function`?l(a,t):l;if(!s||u===`none`||!o.initialized||o.initializing)return;let{initial:d}=e,f=this.overlay??s,p=Bs(f),m=Bs(s),h=!Il(s,f),g=new cc(s,{frameTransform:h?m:null,ignoreTransforms:!h}),_={x:m.scaleX/p.scaleX,y:m.scaleY/p.scaleY},{width:v,height:y,top:b,left:x}=g;h&&(v/=_.x,y/=_.y);let S=new dc(f),C=Ps(s),{transition:w,translate:T,boxSizing:E,paddingBlockStart:ee,paddingBlockEnd:D,paddingInlineStart:O,paddingInlineEnd:te,borderInlineStartWidth:ne,borderInlineEndWidth:k,borderBlockStartWidth:re,borderBlockEndWidth:A}=C,j=w.split(`,`).filter(e=>!/^\s*(transform|translate|scale)\b/.test(e)).join(`,`),ie=Ws(C),ae=C.transform,oe=u===`clone`,se=E===`content-box`,M=se?parseInt(O)+parseInt(te)+parseInt(ne)+parseInt(k):0,ce=se?parseInt(ee)+parseInt(D)+parseInt(re)+parseInt(A):0,le=u!==`move`&&!this.overlay?Ml(a,oe?`clone`:`hidden`):null,ue=U(()=>pc(t.dragOperation.activatorEvent));if(!d.translate){if(this.overlay&&ie)d.translate={x:ie.x,y:ie.y};else if(T!==`none`){let e=Us(T);e&&(d.translate=e)}}if(!d.transformOrigin){let e=U(()=>i.current),t=x+(ie?.x??0),n=b+(ie?.y??0);d.transformOrigin={x:(e.x-t*p.scaleX-p.x)/(v*p.scaleX),y:(e.y-n*p.scaleY-p.y)/(y*p.scaleY)}}let{transformOrigin:de}=d,fe=b*p.scaleY+p.y,pe=x*p.scaleX+p.x;if(!d.coordinates&&(d.coordinates={x:pe,y:fe},_.x!==1||_.y!==1)){let{scaleX:e,scaleY:t}=m,{x:n,y:r}=de;d.coordinates.x+=(v*e-v)*n,d.coordinates.y+=(y*t-y)*r}d.dimensions||={width:v,height:y},d.frameTransform||=p;let me={x:d.coordinates.x-pe,y:d.coordinates.y-fe},he={width:(d.dimensions.width*d.frameTransform.scaleX-v*p.scaleX)*de.x,height:(d.dimensions.height*d.frameTransform.scaleY-y*p.scaleY)*de.y},ge={x:me.x/p.scaleX+he.width,y:me.y/p.scaleY+he.height},_e={left:x+ge.x,top:b+ge.y};f.setAttribute(Dl,`true`);let ve=U(()=>r.transform),ye=d.translate??{x:0,y:0},be=ve.x*p.scaleX+ye.x,xe=ve.y*p.scaleY+ye.y,Se=Mo();S.set({width:v-M,height:y-ce,top:_e.top+Se.y,left:_e.left+Se.x,translate:`${be}px ${xe}px 0`,transform:this.overlay?`none`:ae,transition:j?`${j}, translate 0ms linear`:`translate 0ms linear`,scale:h?`${_.x} ${_.y}`:``,"transform-origin":`${de.x*100}% ${de.y*100}%`},El),le&&(s.insertAdjacentElement(`afterend`,le),n?.rootElement&&(typeof n.rootElement==`function`?n.rootElement(a):n.rootElement).appendChild(s)),Cs(f)&&(f.hasAttribute(`popover`)||f.setAttribute(`popover`,`manual`),ws(f),f.addEventListener(`beforetoggle`,Ll));let Ce,we,Te,Ee=Vl({placeholder:le,element:s,feedbackElement:f,frameTransform:p,transformOrigin:de,width:v,height:y,top:b,left:x,widthOffset:M,heightOffset:ce,delta:ge,styles:S,dragOperation:r,getTranslate:()=>e.current.translate,getElementMutationObserver:()=>Ce,getSavedCellWidths:()=>Te,setSavedCellWidths:e=>{Te=e}}),De=new cc(f);U(()=>r.shape=De);let Oe=yo(f),ke=e=>{this.manager.actions.stop({event:e})},Ae=Fo(Oe);ue&&Oe.addEventListener(`resize`,ke),U(()=>a.status)===`idle`&&requestAnimationFrame(()=>a.status=`dragging`),le&&(Ee.observe(le),Ce=zl(s,le,oe),we=Bl(s,le,f));let je=t.dragOperation.source?.id,Me=()=>{if(!ue||je==null)return;let e=t.registry.draggables.get(je),n=e?.handle??e?.element;xo(n)&&n.focus()},Ne=()=>{if(Ce?.disconnect(),we?.disconnect(),Ee.disconnect(),Oe.removeEventListener(`resize`,ke),Cs(f)&&(f.removeEventListener(`beforetoggle`,Ll),f.removeAttribute(`popover`)),f.removeAttribute(Dl),S.reset(),Te&&Rl(s)){let e=Array.from(s.cells);for(let[t,n]of e.entries())n.style.width=Te[t]??``}a.status=`idle`;let t=e.current.translate!=null,n=r.status.dragging;le&&(!n&&t||le.parentElement!==f.parentElement)&&f.isConnected&&le.replaceWith(f),le?.remove()},Pe=n?.dropAnimation,Fe=this,Ie=Ln(()=>{let{transform:t,status:i}=r;if((t.x||t.y||e.current.translate)&&i.dragging){let i=d.translate??{x:0,y:0},a={x:t.x/p.scaleX+i.x,y:t.y/p.scaleY+i.y},o=e.current.translate,s=U(()=>r.modifiers),c=U(()=>r.shape?.current),l=n?.keyboardTransition,u=ue&&!Ae&&l!==null?`${l?.duration??250}ms ${l?.easing??`cubic-bezier(0.25, 1, 0.5, 1)`}`:`0ms linear`;if(S.set({transition:j?`${j}, translate ${u}`:`translate ${u}`,translate:`${a.x}px ${a.y}px 0`},El),Ce?.takeRecords(),c&&c!==De&&o&&!s.length){let e=Nr.delta(a,o);r.shape=Pr.from(c.boundingRectangle).translate(e.x*p.scaleX,e.y*p.scaleY)}else r.shape=new cc(f);e.current.translate=a}},function(){if(r.status.dropped){this.dispose(),a.status=`dropping`;let n=c?.dropAnimation===void 0?Fe.dropAnimation===void 0?Pe:Fe.dropAnimation:c.dropAnimation,r=e.current.translate,i=r!=null;if(!r&&s!==f&&(r={x:0,y:0}),!r||n===null){Ne();return}t.renderer.rendering.then(()=>{Wl({source:a,element:s,feedbackElement:f,placeholder:le,translate:r,moved:i,transition:w,alignment:a.alignment,styles:S,animation:n??void 0,getElementMutationObserver:()=>Ce,cleanup:Ne,restoreFocus:Me})})}});return()=>{Ne(),Ie()}},Wc(ql,4,`overlay`,Gl,Ql,Jl),Hc(ql,Ql),Ql.configure=_i(Ql);var $l=Ql,eu=!0,tu=!1,nu,ru,iu=[W],au=Ks.Forward,ou,su,cu;ru=(nu=[W],Ks.Reverse);var lu=class{constructor(){qc(this,su,Uc(ou,8,this,eu)),Uc(ou,11,this),qc(this,cu,Uc(ou,12,this,eu)),Uc(ou,15,this)}isLocked(e){return e===Ks.Idle?!1:e==null?this[Ks.Forward]===eu&&this[Ks.Reverse]===eu:this[e]===eu}unlock(e){e!==Ks.Idle&&(this[e]=tu)}};ou=Rc(null),su=new WeakMap,cu=new WeakMap,Wc(ou,4,au,iu,lu,su),Wc(ou,4,ru,nu,lu,cu),Hc(ou,lu);var uu=[Ks.Forward,Ks.Reverse],du=class{constructor(){this.x=new lu,this.y=new lu}isLocked(){return this.x.isLocked()&&this.y.isLocked()}},fu=class extends Ci{constructor(e){super(e);let t=Yt(new du),n=null;this.signal=t,on(()=>{let{status:r}=e.dragOperation;if(!r.initialized){n=null,t.value=new du;return}let{delta:i}=e.dragOperation.position;if(n){let e={x:pu(i.x,n.x),y:pu(i.y,n.y)},r=t.peek();V(()=>{for(let t of Wr)for(let n of uu)e[t]===n&&r[t].unlock(n);t.value=r})}n=i})}get current(){return this.signal.peek()}};function pu(e,t){return Math.sign(e-t)}var mu,hu,gu,_u,vu,yu,bu=class extends (hu=wi,mu=[W],hu){constructor(e){super(e),qc(this,_u,Uc(gu,8,this,!1)),Uc(gu,11,this),qc(this,vu),qc(this,yu,()=>{if(!Z(this,vu))return;let{element:e,by:t}=Z(this,vu);t.y&&(e.scrollTop+=t.y),t.x&&(e.scrollLeft+=t.x)}),this.scroll=(e,t)=>{if(this.disabled)return!1;let n=this.getScrollableElements();if(!n)return Jc(this,vu,void 0),!1;let{position:r}=this.manager.dragOperation,i=r?.current;if(i){let{by:r}=e??{},a=r?{x:xu(r.x),y:xu(r.y)}:void 0,o=a?void 0:this.scrollIntentTracker.current;if(o?.isLocked())return!1;for(let e of n){let n=Os(e,r);if(n.x||n.y){let{speed:n,direction:s}=Ys(e,i,a,t?.acceleration,t?.threshold);if(o)for(let e of Wr)o[e].isLocked(s[e])&&(n[e]=0,s[e]=0);if(s.x||s.y){let{x:t,y:i}=r??s,a=t*n.x,o=i*n.y;if(a||o){let t=Z(this,vu)?.by;if(this.autoScrolling&&t&&(t.x&&!a||t.y&&!o))continue;return Jc(this,vu,{element:e,by:{x:a,y:o}}),As.schedule(Z(this,yu)),!0}}}}}return Jc(this,vu,void 0),!1};let t=null,n=null,r=Pn(()=>{let{position:n,source:r}=e.dragOperation;if(!n)return null;let i=zo(Po(r?.element),n.current);return i&&(t=i),i??t}),i=Pn(()=>{let t=r.value,{documentElement:i}=Co(t);if(!t||t===i){let{target:t}=e.dragOperation,r=t?.element;if(r){let e=zs(r,{excludeElement:!1});return n=e,e}}if(t){let e=zs(t,{excludeElement:!1});return this.autoScrolling&&n&&e.size<n?.size?n:(n=e,e)}return n=null,null},Fn);this.getScrollableElements=()=>i.value,this.scrollIntentTracker=new fu(e),this.destroy=e.monitor.addEventListener(`dragmove`,t=>{!this.disabled&&!t.defaultPrevented&&pc(e.dragOperation.activatorEvent)&&t.by&&this.scroll({by:t.by})&&t.preventDefault()})}};gu=Rc(hu),_u=new WeakMap,vu=new WeakMap,yu=new WeakMap,Wc(gu,4,`autoScrolling`,mu,bu,_u),Hc(gu,bu);function xu(e){return e>0?Ks.Forward:e<0?Ks.Reverse:Ks.Idle}var Su=new class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}}(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),Cu=10,wu=class extends Ci{constructor(e,t){super(e,t);let n=e.registry.plugins.get(bu);if(!n)throw Error(`AutoScroller plugin depends on Scroller plugin`);this.destroy=on(()=>{if(this.disabled)return;let{position:t,status:r}=e.dragOperation;if(r.dragging){let e={acceleration:this.options?.acceleration,threshold:typeof this.options?.threshold==`number`?{x:this.options.threshold,y:this.options.threshold}:this.options?.threshold};if(n.scroll(void 0,e)){n.autoScrolling=!0;let t=setInterval(()=>Su.schedule(()=>n.scroll(void 0,e)),Cu);return()=>{clearInterval(t)}}n.autoScrolling=!1}})}};wu.configure=_i(wu);var Tu=wu,Eu={capture:!0,passive:!0},Du,Ou=class extends wi{constructor(e){super(e),qc(this,Du),this.handleScroll=()=>{Z(this,Du)??Jc(this,Du,setTimeout(()=>{this.manager.collisionObserver.forceUpdate(!1),Jc(this,Du,void 0)},50))};let{dragOperation:t}=this.manager;this.destroy=on(()=>{if(t.status.dragging){let e=t.source?.element?.ownerDocument??document;return e.addEventListener(`scroll`,this.handleScroll,Eu),()=>{e.removeEventListener(`scroll`,this.handleScroll,Eu)}}})}};Du=new WeakMap;var ku=`* { user-select: none !important; -webkit-user-select: none !important; }`,Au=class extends Ci{constructor(e){super(e),this.manager=e;let t=e.registry.plugins.get(Sl)?.register(ku);if(this.destroy=on(()=>{let{dragOperation:e}=this.manager;if(e.status.initialized)return ju(),document.addEventListener(`selectionchange`,ju,{capture:!0}),()=>{document.removeEventListener(`selectionchange`,ju,{capture:!0})}}),t){let e=this.destroy.bind(this);this.destroy=()=>{t(),e()}}}};function ju(){var e;(e=document.getSelection())==null||e.removeAllRanges()}var Mu=Object.freeze({offset:10,keyboardCodes:{start:[`Space`,`Enter`],cancel:[`Escape`],end:[`Space`,`Enter`,`Tab`],up:[`ArrowUp`],down:[`ArrowDown`],left:[`ArrowLeft`],right:[`ArrowRight`]},preventActivation(e,t){let n=t.handle??t.element;return e.target!==n}}),Nu,Pu=class extends Pa{constructor(e,t){super(e),this.manager=e,this.options=t,qc(this,Nu,[]),this.listeners=new Uo,this.handleSourceKeyDown=(e,t,n)=>{if(this.disabled||e.defaultPrevented||!fc(e.target)||t.disabled)return;let{keyboardCodes:r=Mu.keyboardCodes,preventActivation:i=Mu.preventActivation}=n??{};r.start.includes(e.code)&&this.manager.dragOperation.status.idle&&(i?.(e,t)||this.handleStart(e,t,n))}}bind(e,t=this.options){return on(()=>{let n=e.handle??e.element,r=n=>{pc(n)&&this.handleSourceKeyDown(n,e,t)};if(n)return n.addEventListener(`keydown`,r),()=>{n.removeEventListener(`keydown`,r)}})}handleStart(e,t,n){let{element:r}=t;if(!r)throw Error(`Source draggable does not have an associated element`);e.preventDefault(),e.stopImmediatePropagation(),Xs(r);let{center:i}=new cc(r);if(this.manager.actions.start({event:e,coordinates:{x:i.x,y:i.y},source:t}).signal.aborted)return this.cleanup();this.sideEffects();let a=Co(r),o=[this.listeners.bind(a,[{type:`keydown`,listener:e=>this.handleKeyDown(e,t,n),options:{capture:!0}}])];Z(this,Nu).push(...o)}handleKeyDown(e,t,n){let{keyboardCodes:r=Mu.keyboardCodes}=n??{};if(Iu(e,[...r.end,...r.cancel])){e.preventDefault();let t=Iu(e,r.cancel);this.handleEnd(e,t)}else Iu(e,r.up)?this.handleMove(`up`,e):Iu(e,r.down)&&this.handleMove(`down`,e),Iu(e,r.left)?this.handleMove(`left`,e):Iu(e,r.right)&&this.handleMove(`right`,e)}handleEnd(e,t){this.manager.actions.stop({event:e,canceled:t}),this.cleanup()}handleMove(e,t){let{shape:n}=this.manager.dragOperation,r=t.shiftKey?5:1,i={x:0,y:0},a=this.options?.offset??Mu.offset;if(typeof a==`number`&&(a={x:a,y:a}),n){switch(e){case`up`:i={x:0,y:-a.y*r};break;case`down`:i={x:0,y:a.y*r};break;case`left`:i={x:-a.x*r,y:0};break;case`right`:i={x:a.x*r,y:0}}(i.x||i.y)&&(t.preventDefault(),this.manager.actions.move({event:t,by:i}))}}sideEffects(){let e=this.manager.registry.plugins.get(Tu);e?.disabled===!1&&(e.disable(),Z(this,Nu).push(()=>{e.enable()}))}cleanup(){Z(this,Nu).forEach(e=>e()),Jc(this,Nu,[])}destroy(){this.cleanup(),this.listeners.clear()}};Nu=new WeakMap,Pu.configure=_i(Pu),Pu.defaults=Mu;var Fu=Pu;function Iu(e,t){return t.includes(e.code)}var Lu,Ru=class extends La{constructor(){super(...arguments),qc(this,Lu)}onEvent(e){switch(e.type){case`pointerdown`:Jc(this,Lu,Oo(e));break;case`pointermove`:if(!Z(this,Lu))return;let{x:t,y:n}=Oo(e),r={x:t-Z(this,Lu).x,y:n-Z(this,Lu).y},{tolerance:i}=this.options;if(i&&Hr(r,i)){this.abort();return}Hr(r,this.options.value)&&this.activate(e);break;case`pointerup`:this.abort()}}abort(){Jc(this,Lu,void 0)}};Lu=new WeakMap;var zu,Bu,Vu=class extends La{constructor(){super(...arguments),qc(this,zu),qc(this,Bu)}onEvent(e){switch(e.type){case`pointerdown`:Jc(this,Bu,Oo(e)),Jc(this,zu,setTimeout(()=>this.activate(e),this.options.value));break;case`pointermove`:if(!Z(this,Bu))return;let{x:t,y:n}=Oo(e);Hr({x:t-Z(this,Bu).x,y:n-Z(this,Bu).y},this.options.tolerance)&&this.abort();break;case`pointerup`:this.abort()}}abort(){Z(this,zu)&&(clearTimeout(Z(this,zu)),Jc(this,Bu,void 0),Jc(this,zu,void 0))}};zu=new WeakMap,Bu=new WeakMap;var Hu=class{};Hu.Delay=Vu,Hu.Distance=Ru;var Uu=Object.freeze({activationConstraints(e,t){let{pointerType:n,target:r}=e;if(n!==`mouse`||!fc(r)||t.handle!==r&&!t.handle?.contains(r))return n===`touch`?[new Hu.Delay({value:250,tolerance:5})]:hc(r)&&!e.defaultPrevented?[new Hu.Delay({value:200,tolerance:0})]:[new Hu.Delay({value:200,tolerance:10}),new Hu.Distance({value:5})]},preventActivation(e,t){let{target:n}=e;return n===t.element||n===t.handle||!fc(n)||t.handle?.contains(n)?!1:Ho(n)}}),Wu,Gu=class extends Pa{constructor(e,t){super(e),this.manager=e,this.options=t,qc(this,Wu,new Set),this.listeners=new Uo,this.latest={event:void 0,coordinates:void 0},this.handleMove=()=>{let{event:e,coordinates:t}=this.latest;e&&t&&this.manager.actions.move({event:e,to:t})},this.handleCancel=this.handleCancel.bind(this),this.handlePointerUp=this.handlePointerUp.bind(this),this.handleKeyDown=this.handleKeyDown.bind(this)}activationConstraints(e,t,n=this.options){let{activationConstraints:r=Uu.activationConstraints}=n??{};return typeof r==`function`?r(e,t):r}bind(e,t=this.options){return on(()=>{let n=new AbortController,{signal:r}=n,i=n=>{mc(n)&&this.handlePointerDown(n,e,t)},a=[e.handle??e.element];t?.activatorElements&&(a=Array.isArray(t.activatorElements)?t.activatorElements:t.activatorElements(e));for(let e of a)e&&(Zu(e.ownerDocument.defaultView),e.addEventListener(`pointerdown`,i,{signal:r}));return()=>n.abort()})}handlePointerDown(e,t,n){if(this.disabled||!e.isPrimary||e.button!==0||!fc(e.target)||t.disabled||qu(e)||!this.manager.dragOperation.status.idle)return;let{preventActivation:r=Uu.preventActivation}=n??{};if(r?.(e,t))return;let{target:i}=e,a=xo(i)&&i.draggable&&i.getAttribute(`draggable`)===`true`,o=Bs(t.element),{x:s,y:c}=Oo(e);this.initialCoordinates={x:s*o.scaleX+o.x,y:c*o.scaleY+o.y};let l=this.activationConstraints(e,t,n);e.sensor=this;let u=new Fa(l,e=>this.handleStart(t,e));u.signal.onabort=()=>this.handleCancel(e),u.onEvent(e),this.controller=u;let d=Ao(),f=this.listeners.bind(d,[{type:`pointermove`,listener:e=>this.handlePointerMove(e,t)},{type:`pointerup`,listener:this.handlePointerUp,options:{capture:!0}},{type:`pointercancel`,listener:this.handleCancel},{type:`dragstart`,listener:a?this.handleCancel:Ju,options:{capture:!0}}]);Z(this,Wu).add(()=>{f(),this.initialCoordinates=void 0})}handlePointerMove(e,t){var n;if(this.controller?.activated===!1)(n=this.controller)==null||n.onEvent(e);else if(this.manager.dragOperation.status.dragging){let n=Oo(e),r=Bs(t.element);n.x=n.x*r.scaleX+r.x,n.y=n.y*r.scaleY+r.y,e.preventDefault(),e.stopPropagation(),this.latest.event=e,this.latest.coordinates=n,As.schedule(this.handleMove)}}handlePointerUp(e){let{status:t}=this.manager.dragOperation;if(!t.idle){e.preventDefault(),e.stopPropagation();let n=!t.initialized;this.manager.actions.stop({event:e,canceled:n})}this.cleanup()}handleKeyDown(e){e.key===`Escape`&&(e.preventDefault(),this.handleCancel(e))}handleStart(e,t){let{manager:n,initialCoordinates:r}=this;if(!r||!n.dragOperation.status.idle||t.defaultPrevented)return;if(n.actions.start({coordinates:r,event:t,source:e}).signal.aborted)return this.cleanup();t.preventDefault();let i=Co(t.target).body;try{i.setPointerCapture(t.pointerId)}catch{this.handleCancel(t);return}let a=fc(t.target)?[t.target,i]:i,o=this.listeners.bind(a,[{type:`touchmove`,listener:Ju,options:{passive:!1}},{type:`click`,listener:Ju},{type:`contextmenu`,listener:Ju},{type:`keydown`,listener:this.handleKeyDown}]);Z(this,Wu).add(o)}handleCancel(e){let{dragOperation:t}=this.manager;t.status.initialized&&this.manager.actions.stop({event:e,canceled:!0}),this.cleanup()}cleanup(){let{controller:e}=this;this.controller=void 0,e&&!e.signal.aborted&&e.abort(),this.latest={event:void 0,coordinates:void 0},Z(this,Wu).forEach(e=>e()),Z(this,Wu).clear()}destroy(){this.cleanup(),this.listeners.clear()}};Wu=new WeakMap,Gu.configure=_i(Gu),Gu.defaults=Uu;var Ku=Gu;function qu(e){return`sensor`in e}function Ju(e){e.preventDefault()}function Yu(){}var Xu=new WeakSet;function Zu(e){e&&!Xu.has(e)&&(e.addEventListener(`touchmove`,Yu,{capture:!1,passive:!1}),Xu.add(e))}var Qu={modifiers:[],plugins:[al,Tu,Cl,$l,Au],sensors:[Ku,Fu]},$u=class extends so{constructor(e={}){let t=oo(e.plugins,Qu.plugins),n=oo(e.sensors,Qu.sensors),r=oo(e.modifiers,Qu.modifiers);super(Fc(Pc({},e),{plugins:[Ou,bu,Sl,...t],sensors:n,modifiers:r}))}},ed,td,nd,rd,id,ad,od=class extends (nd=na,td=[W],ed=[W],nd){constructor(e,t){var n=e,{element:r,effects:i=()=>[],handle:a}=n,o=Lc(n,[`element`,`effects`,`handle`]);super(Pc({effects:()=>[...i(),()=>{let{manager:e}=this;if(!e)return;let t=(this.sensors?.map(vi)??[...e.sensors]).map(t=>{let n=t instanceof Pa?t:e.registry.register(t.plugin),r=t instanceof Pa?void 0:t.options;return n.bind(this,r)});return function(){t.forEach(e=>e())}}]},o),t),qc(this,id,Uc(rd,8,this)),Uc(rd,11,this),qc(this,ad,Uc(rd,12,this)),Uc(rd,15,this),this.element=r,this.handle=a}};rd=Rc(nd),id=new WeakMap,ad=new WeakMap,Wc(rd,4,`handle`,td,od,id),Wc(rd,4,`element`,ed,od,ad),Hc(rd,od);var sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d=class extends (ld=ga,cd=[W],sd=[W],ld){constructor(e,t){var n=e,{element:r,effects:i=()=>[]}=n,a=Lc(n,[`element`,`effects`]);let{collisionDetector:o=xc}=a,s=e=>{let{manager:t,element:n}=this;if(!n||e===null){this.shape=void 0;return}if(!t)return;let r=new cc(n),i=U(()=>this.shape);return r&&i?.equals(r)?i:(this.shape=r,r)},c=Yt(!1);super(Fc(Pc({},a),{collisionDetector:o,effects:()=>[...i(),()=>{let{element:e,manager:t}=this;if(!t)return;let{dragOperation:n}=t,{source:r}=n;c.value=!!(r&&n.status.initialized&&e&&!this.disabled&&this.accepts(r))},()=>{let{element:e}=this;if(c.value&&e){let t=new Ss(e,s);return()=>{t.disconnect(),this.shape=void 0}}},()=>{if(this.manager?.dragOperation.status.initialized)return()=>{this.shape=void 0}}]}),t),qc(this,hd),qc(this,dd,Uc(ud,8,this)),Uc(ud,11,this),qc(this,gd,Uc(ud,12,this)),Uc(ud,15,this),this.element=r,this.refreshShape=()=>s()}set element(e){Jc(this,hd,e,md)}get element(){return this.proxy??Z(this,hd,pd)}};ud=Rc(ld),dd=new WeakMap,hd=new WeakSet,gd=new WeakMap,fd=Wc(ud,20,`#element`,cd,hd,dd),pd=fd.get,md=fd.set,Wc(ud,4,`proxy`,sd,_d,gd),Hc(ud,_d);function vd(e){return typeof e==`object`&&!!e&&`current`in e}function yd(e){if(e!=null)return vd(e)?e.current??void 0:e}var bd=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0?z.useLayoutEffect:z.useEffect;function xd(){let e=(0,z.useState)(0)[1];return(0,z.useCallback)(()=>{e(e=>e+1)},[e])}function Sd(e,t){let n=(0,z.useRef)(new Map),r=xd();return bd(()=>{if(!e)n.current.clear();else return on(()=>{let i=!1,a=!1;for(let r of n.current){let[o]=r,s=U(()=>r[1]),c=e[o];s!==c&&(i=!0,n.current.set(o,c),a=t?.(o,s,c)??!1)}i&&(a?queueMicrotask(()=>(0,Et.flushSync)(r)):r())})},[e]),(0,z.useMemo)(()=>e&&new Proxy(e,{get(e,t){let r=e[t];return n.current.set(t,r),r}}),[e])}function Cd(e,t){e()}function wd(e){let t=(0,z.useRef)(e);return bd(()=>{t.current=e},[e]),t}function Q(e,t,n=z.useEffect,r=Object.is){let i=(0,z.useRef)(e);n(()=>{let n=i.current;r(e,n)||(i.current=e,t(e,n))},[t,e])}function Td(e,t){let n=(0,z.useRef)(yd(e));bd(()=>{let r=yd(e);r!==n.current&&(n.current=r,t(r))})}var Ed=Object.defineProperty,Dd=Object.defineProperties,Od=Object.getOwnPropertyDescriptors,kd=Object.getOwnPropertySymbols,Ad=Object.prototype.hasOwnProperty,jd=Object.prototype.propertyIsEnumerable,Md=(e,t,n)=>t in e?Ed(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Nd=(e,t)=>{for(var n in t||={})Ad.call(t,n)&&Md(e,n,t[n]);if(kd)for(var n of kd(t))jd.call(t,n)&&Md(e,n,t[n]);return e},Pd=(e,t)=>Dd(e,Od(t)),Fd=(e,t)=>{var n={};for(var r in e)Ad.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&kd)for(var r of kd(e))t.indexOf(r)<0&&jd.call(e,r)&&(n[r]=e[r]);return n},Id=new $u,Ld=(0,z.createContext)(Id),Rd=(0,z.memo)((0,z.forwardRef)(({children:e},t)=>{let[n,r]=(0,z.useState)(0),i=(0,z.useRef)(null),a=(0,z.useRef)(null),o=(0,z.useMemo)(()=>({renderer:{get rendering(){return i.current??Promise.resolve()}},trackRendering(e){i.current||=new Promise(e=>{a.current=e}),(0,z.startTransition)(()=>{e(),r(e=>e+1)})}}),[]);return bd(()=>{var e;(e=a.current)==null||e.call(a),i.current=null},[e,n]),(0,z.useImperativeHandle)(t,()=>o),null})),zd=[void 0,Fn];function Bd(e){var t=e,{children:n,onCollision:r,onBeforeDragStart:i,onDragStart:a,onDragMove:o,onDragOver:s,onDragEnd:c}=t,l=Fd(t,[`children`,`onCollision`,`onBeforeDragStart`,`onDragStart`,`onDragMove`,`onDragOver`,`onDragEnd`]);let u=(0,z.useRef)(null),{plugins:d,modifiers:f,sensors:p}=l,m=oo(d,Qu.plugins),h=oo(p,Qu.sensors),g=oo(f,Qu.modifiers),_=wd(i),v=wd(a),y=wd(s),b=wd(o),x=wd(c),S=wd(r),C=Vd(()=>l.manager??new $u(l));return(0,z.useEffect)(()=>{if(!u.current)throw Error(`Renderer not found`);let{renderer:e,trackRendering:t}=u.current,{monitor:n}=C;C.renderer=e;let r=[n.addEventListener(`beforedragstart`,e=>{let n=_.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragstart`,e=>v.current?.call(v,e,C)),n.addEventListener(`dragover`,e=>{let n=y.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragmove`,e=>{let n=b.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragend`,e=>{let n=x.current;n&&t(()=>n(e,C))}),n.addEventListener(`collision`,e=>S.current?.call(S,e,C))];return()=>r.forEach(e=>e())},[C]),Q(m,()=>C&&(C.plugins=m),...zd),Q(h,()=>C&&(C.sensors=h),...zd),Q(g,()=>C&&(C.modifiers=g),...zd),(0,B.jsxs)(Ld.Provider,{value:C,children:[(0,B.jsx)(Rd,{ref:u,children:n}),n]})}function Vd(e){let t=(0,z.useRef)(null);return t.current||=e(),(0,z.useInsertionEffect)(()=>()=>t.current?.destroy(),[]),t.current}function Hd(){return(0,z.useContext)(Ld)}function Ud(e){let t=Hd()??void 0,[n]=(0,z.useState)(()=>e(t));return n.manager!==t&&(n.manager=t),bd(n.register,[t,n]),n}function Wd(e){let{disabled:t,data:n,element:r,handle:i,id:a,modifiers:o,sensors:s,plugins:c}=e,l=Ud(t=>new od(Pd(Nd({},e),{register:!1,handle:yd(i),element:yd(r)}),t)),u=Sd(l,Gd);return Q(a,()=>l.id=a),Td(i,e=>l.handle=e),Td(r,e=>l.element=e),Q(n,()=>n&&(l.data=n)),Q(t,()=>l.disabled=t===!0),Q(s,()=>l.sensors=s),Q(o,()=>l.modifiers=o,void 0,Fn),Q(c,()=>l.plugins=c,void 0,Fn),Q(e.alignment,()=>l.alignment=e.alignment),{draggable:u,get isDragging(){return u.isDragging},get isDropping(){return u.isDropping},get isDragSource(){return u.isDragSource},handleRef:(0,z.useCallback)(e=>{l.handle=e??void 0},[l]),ref:(0,z.useCallback)(e=>{(e||!l.element?.isConnected||l.manager?.dragOperation.status.idle)&&(l.element=e??void 0)},[l])}}function Gd(e,t,n){return!(e!==`isDragSource`||n||!t)}var Kd=Object.create,qd=Object.defineProperty,Jd=Object.getOwnPropertyDescriptor,Yd=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Xd=e=>{throw TypeError(e)},Zd=(e,t,n)=>t in e?qd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Qd=e=>[,,,Kd(e?.[Yd(`metadata`)]??null)],$d=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],ef=e=>e!==void 0&&typeof e!=`function`?Xd(`Function expected`):e,tf=(e,t,n,r,i)=>({kind:$d[e],name:t,metadata:r,addInitializer:e=>n._?Xd(`Already initialized`):i.push(ef(e||null))}),nf=(e,t)=>Zd(t,Yd(`metadata`),e[3]),rf=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)a[i].call(n);return r},af=(e,t,n,r,i,a)=>{for(var o,s,c,l,u=t&7,d=!1,f=!1,p=2,m=$d[u+5],h=e[p]||(e[p]=[]),g=(i=i.prototype,Jd(i,n)),_=r.length-1;_>=0;_--)c=tf(u,n,s={},e[3],h),c.static=d,c.private=f,l=c.access={has:e=>n in e},l.get=e=>e[n],o=(0,r[_])(g[m],c),s._=1,ef(o)&&(g[m]=o);return g&&qd(i,n,g),i},of=(e,t,n)=>t.has(e)||Xd(`Cannot `+n),sf=(e,t,n)=>(of(e,t,`read from private field`),t.get(e)),cf=(e,t,n)=>t.has(e)?Xd(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),lf=(e,t,n,r)=>(of(e,t,`write to private field`),t.set(e,n),n),uf=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},df,ff,pf,mf,hf,gf=class extends (pf=ir,ff=[G],df=[G],pf){constructor(e){let t=uf.from(e);super(t,(e,t)=>uf.equals(e,t)),rf(hf,5,this),cf(this,mf,0),this.velocity={x:0,y:0}}get delta(){return uf.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=uf.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-sf(this,mf),o=e=>Math.round(e/a*100);V(()=>{lf(this,mf,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(uf.from(e)),this.velocity={x:0,y:0}}};hf=Qd(pf),mf=new WeakMap,af(hf,2,`delta`,ff,gf),af(hf,2,`direction`,df,gf),nf(hf,gf);var _f=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(_f||{});Object.values(_f);var vf=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/uf.distance(t.shape.center,n),type:Sa.PointerIntersection,priority:xa.High}:null},yf=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=uf.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:Sa.ShapeIntersection,priority:xa.Normal}}return null},bf=e=>vf(e)??yf(e);function xf(e){let{collisionDetector:t,data:n,disabled:r,element:i,id:a,accept:o,type:s}=e,c=Ud(t=>new _d(Pd(Nd({},e),{register:!1,element:yd(i)}),t)),l=Sd(c);return Q(a,()=>c.id=a),Td(i,e=>c.element=e),Q(o,()=>c.accept=o,void 0,Fn),Q(t,()=>c.collisionDetector=t??bf),Q(n,()=>n&&(c.data=n)),Q(r,()=>c.disabled=r===!0),Q(s,()=>c.type=s),{droppable:l,get isDropTarget(){return l.isDropTarget},ref:(0,z.useCallback)(e=>{(e||!c.element?.isConnected||c.manager?.dragOperation.status.idle)&&(c.element=e??void 0)},[c])}}var Sf=Object.create,Cf=Object.defineProperty,wf=Object.defineProperties,Tf=Object.getOwnPropertyDescriptor,Ef=Object.getOwnPropertyDescriptors,Df=Object.getOwnPropertySymbols,Of=Object.prototype.hasOwnProperty,kf=Object.prototype.propertyIsEnumerable,Af=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),jf=e=>{throw TypeError(e)},Mf=(e,t,n)=>t in e?Cf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Nf=(e,t)=>{for(var n in t||={})Of.call(t,n)&&Mf(e,n,t[n]);if(Df)for(var n of Df(t))kf.call(t,n)&&Mf(e,n,t[n]);return e},Pf=(e,t)=>wf(e,Ef(t)),Ff=(e,t)=>{var n={};for(var r in e)Of.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Df)for(var r of Df(e))t.indexOf(r)<0&&kf.call(e,r)&&(n[r]=e[r]);return n},If=e=>[,,,Sf(null)],Lf=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Rf=e=>e!==void 0&&typeof e!=`function`?jf(`Function expected`):e,zf=(e,t,n,r,i)=>({kind:Lf[e],name:t,metadata:r,addInitializer:e=>n._?jf(`Already initialized`):i.push(Rf(e||null))}),Bf=(e,t)=>Mf(t,Af(`metadata`),e[3]),Vf=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Hf=(e,t,n,r,i,a)=>{for(var o,s,c,l,u,d=t&7,f=!1,p=!1,m=e.length+1,h=Lf[d+5],g=e[m-1]=[],_=e[m]||(e[m]=[]),v=(i=i.prototype,Tf({get[n](){return Wf(this,a)},set[n](e){return Kf(this,a,e)}},n)),y=r.length-1;y>=0;y--)l=zf(d,n,c={},e[3],_),l.static=f,l.private=p,u=l.access={has:e=>n in e},u.get=e=>e[n],u.set=(e,t)=>e[n]=t,s=(0,r[y])({get:v.get,set:v.set},l),c._=1,s===void 0?Rf(s)&&(v[h]=s):typeof s!=`object`||!s?jf(`Object expected`):(Rf(o=s.get)&&(v.get=o),Rf(o=s.set)&&(v.set=o),Rf(o=s.init)&&g.unshift(o));return v&&Cf(i,n,v),i},Uf=(e,t,n)=>t.has(e)||jf(`Cannot `+n),Wf=(e,t,n)=>(Uf(e,t,`read from private field`),t.get(e)),Gf=(e,t,n)=>t.has(e)?jf(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Kf=(e,t,n,r)=>(Uf(e,t,`write to private field`),t.set(e,n),n);function qf(e){return e instanceof Op||e instanceof Dp}var Jf=10,Yf=class extends Ci{constructor(e){super(e);let t=on(()=>{let{dragOperation:t}=e;if(pc(t.activatorEvent)&&qf(t.source)&&t.status.initialized){let t=e.registry.plugins.get(bu);if(t)return t.disable(),()=>t.enable()}}),n=e.monitor.addEventListener(`dragmove`,(e,t)=>{queueMicrotask(()=>{if(this.disabled||e.defaultPrevented||!e.nativeEvent)return;let{dragOperation:n}=t;if(!pc(e.nativeEvent)||!qf(n.source)||!n.shape)return;let{actions:r,collisionObserver:i,registry:a}=t,{by:o}=e;if(!o)return;let s=Xf(o),{source:c,target:l}=n,{center:u}=n.shape.current,d=[],f=[];V(()=>{for(let e of a.droppables){let{id:t}=e;if(!e.accepts(c)||t===l?.id&&qf(e)||!e.element)continue;let n=e.shape,r=new cc(e.element,{getBoundingClientRect:e=>Do(e,void 0,.2)});r.height&&r.width&&(s==`down`&&u.y+Jf<r.center.y||s==`up`&&u.y-Jf>r.center.y||s==`left`&&u.x-Jf>r.center.x||s==`right`&&u.x+Jf<r.center.x)&&(d.push(e),e.shape=r,f.push(()=>e.shape=n))}}),e.preventDefault(),i.disable();let p=i.computeCollisions(d,Sc);V(()=>f.forEach(e=>e()));let[m]=p;if(!m)return;let{id:h}=m,{index:g,group:_}=c.sortable;r.setDropTarget(h).then(()=>{let{source:e,target:t,shape:a}=n;if(!e||!qf(e)||!a)return;let{index:o,group:s,target:c}=e.sortable,l=g!==o||_!==s,u=l?c:t?.element;if(!u)return;Xs(u);let d=new cc(u);if(!d)return;let f=Pr.delta(d,Pr.from(a.current.boundingRectangle),e.alignment);r.move({by:f}),l?r.setDropTarget(e.id).then(()=>i.enable()):i.enable()})})});this.destroy=()=>{n(),t()}}};function Xf(e){let{x:t,y:n}=e;if(t>0)return`right`;if(t<0)return`left`;if(n>0)return`down`;if(n<0)return`up`}var Zf=Object.defineProperty,Qf=Object.defineProperties,$f=Object.getOwnPropertyDescriptors,ep=Object.getOwnPropertySymbols,tp=Object.prototype.hasOwnProperty,np=Object.prototype.propertyIsEnumerable,rp=(e,t,n)=>t in e?Zf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ip=(e,t)=>{for(var n in t||={})tp.call(t,n)&&rp(e,n,t[n]);if(ep)for(var n of ep(t))np.call(t,n)&&rp(e,n,t[n]);return e},ap=(e,t)=>Qf(e,$f(t));function op(e,t,n){if(t===n)return e;let r=e.slice();return r.splice(n,0,r.splice(t,1)[0]),r}function sp(e){return`initialIndex`in e&&typeof e.initialIndex==`number`&&`index`in e&&typeof e.index==`number`}function cp(e,t,n){let{source:r,target:i,canceled:a}=t.operation;if(!r||!i||a)return`preventDefault`in t&&t.preventDefault(),e;let o=(e,t)=>e===t||typeof e==`object`&&`id`in e&&e.id===t;if(Array.isArray(e)){let s=e.findIndex(e=>o(e,r.id)),c=e.findIndex(e=>o(e,i.id));if(s===-1||c===-1){if(sp(r)){let i=r.initialIndex,a=r.index;return i===a||i<0||i>=e.length?(`preventDefault`in t&&t.preventDefault(),e):n(e,i,a)}return e}if(!a&&`index`in r&&typeof r.index==`number`){let t=r.index;if(t!==s)return n(e,s,t)}return n(e,s,c)}let s=Object.entries(e),c=-1,l,u=-1,d;for(let[e,t]of s)if(c===-1&&(c=t.findIndex(e=>o(e,r.id)),c!==-1&&(l=e)),u===-1&&(u=t.findIndex(e=>o(e,i.id)),u!==-1&&(d=e)),c!==-1&&u!==-1)break;if(c===-1&&sp(r)){let i=r.initialGroup,a=r.initialIndex,o=r.group,s=r.index;if(i==null||o==null||!(i in e)||!(o in e)||i===o&&a===s)return`preventDefault`in t&&t.preventDefault(),e;if(i===o)return ap(ip({},e),{[i]:n(e[i],a,s)});let c=e[i][a];return ap(ip({},e),{[i]:[...e[i].slice(0,a),...e[i].slice(a+1)],[o]:[...e[o].slice(0,s),c,...e[o].slice(s)]})}if(!r.manager)return e;let{dragOperation:f}=r.manager,p=f.shape?.current.center??f.position.current;if(d==null&&i.id in e){let t=i.shape&&p.y>i.shape.center.y?e[i.id].length:0;d=i.id,u=t}if(l==null||d==null||l===d&&c===u){if(l!=null&&l===d&&c===u&&sp(r)){let t=r.group!=null&&r.group!==l,i=r.index!==c;if(t||i){let t=r.group??l;if(t in e){if(l===t)return ap(ip({},e),{[l]:n(e[l],c,r.index)});let i=e[l][c];return ap(ip({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[t]:[...e[t].slice(0,r.index),i,...e[t].slice(r.index)]})}}}return`preventDefault`in t&&t.preventDefault(),e}if(l===d)return ap(ip({},e),{[l]:n(e[l],c,u)});let m=i.shape&&Math.round(p.y)>Math.round(i.shape.center.y)?1:0,h=e[l][c];return ap(ip({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[d]:[...e[d].slice(0,u+m),h,...e[d].slice(u+m)]})}function lp(e,t){return cp(e,t,op)}var up=`__default__`,dp=class extends Ci{constructor(e){super(e);let t=()=>{let t=new Map;for(let n of e.registry.droppables)if(n instanceof Op){let{sortable:e}=n,{group:r}=e,i=t.get(r);i||(i=new Set,t.set(r,i)),i.add(e)}for(let[e,n]of t)t.set(e,new Set(mp(n)));return t},n=[e.monitor.addEventListener(`dragover`,(e,n)=>{if(this.disabled)return;let{dragOperation:r}=n,{source:i,target:a}=r;if(!qf(i)||!qf(a)||i.sortable===a.sortable)return;let o=t(),s=i.sortable.group===a.sortable.group,c=o.get(i.sortable.group),l=s?c:o.get(a.sortable.group);c&&l&&queueMicrotask(()=>{e.defaultPrevented||n.renderer.rendering.then(()=>{let r=t();for(let[e,t]of o.entries()){let n=Array.from(t).entries();for(let[t,i]of n)if(i.index!==t||i.group!==e||!r.get(e)?.has(i))return}let u=i.sortable.element,d=a.sortable.element;if(!d||!u||!s&&a.id===i.sortable.group)return;let f=mp(c),p=s?f:mp(l),m=i.sortable.group??up,h=a.sortable.group??up,g={[m]:f,[h]:p},_=lp(g,e);if(g===_)return;let v=_[h].indexOf(i.sortable),y=_[h].indexOf(a.sortable);n.collisionObserver.disable(),fp(u,v,d,y),V(()=>{for(let[e,t]of _[m].entries())t.index=e;if(!s)for(let[e,t]of _[h].entries())t.group=a.sortable.group,t.index=e}),n.actions.setDropTarget(i.id).then(()=>n.collisionObserver.enable())})})}),e.monitor.addEventListener(`dragend`,(e,n)=>{if(!e.canceled)return;let{dragOperation:r}=n,{source:i}=r;qf(i)&&(i.sortable.initialIndex!==i.sortable.index||i.sortable.initialGroup!==i.sortable.group)&&queueMicrotask(()=>{let e=t(),r=e.get(i.sortable.initialGroup);r&&n.renderer.rendering.then(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).entries();for(let[n,r]of e)if(r.index!==n||r.group!==t)return}let t=mp(r),n=i.sortable.element,a=t[i.sortable.initialIndex],o=a?.element;a&&o&&n&&(fp(n,a.index,o,i.index),V(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).values();for(let t of e)t.index=t.initialIndex,t.group=t.initialGroup}}))})})})];this.destroy=()=>{for(let e of n)e()}}};function fp(e,t,n,r){let i=r<t?`afterend`:`beforebegin`;n.insertAdjacentElement(i,e)}function pp(e,t){return e.index-t.index}function mp(e){return Array.from(e).sort(pp)}var hp=[Yf,dp],gp={duration:250,easing:`cubic-bezier(0.25, 1, 0.5, 1)`,idle:!1},_p=new sr,vp,yp=[W],bp,xp,Sp,Cp,wp,Tp;vp=[W];var Ep=class{constructor(e,t){Gf(this,xp,Vf(bp,8,this)),Vf(bp,11,this),Gf(this,Sp),Gf(this,Cp),Gf(this,wp,Vf(bp,12,this)),Vf(bp,15,this),Gf(this,Tp),this.register=()=>(V(()=>{var e,t;(e=this.manager)==null||e.registry.register(this.droppable),(t=this.manager)==null||t.registry.register(this.draggable)}),()=>this.unregister()),this.unregister=()=>{V(()=>{var e,t;(e=this.manager)==null||e.registry.unregister(this.droppable),(t=this.manager)==null||t.registry.unregister(this.draggable)})},this.destroy=()=>{V(()=>{this.droppable.destroy(),this.draggable.destroy()})};var n=e,{effects:r=()=>[],group:i,index:a,sensors:o,type:s,transition:c=gp,plugins:l}=n,u=Ff(n,[`effects`,`group`,`index`,`sensors`,`type`,`transition`,`plugins`]);let d=oo(l,hp);this.droppable=new Op(u,t,this),this.draggable=new Dp(Pf(Nf({},u),{plugins:d,effects:()=>[()=>{let e=this.manager?.dragOperation.status;e?.initializing&&this.id===this.manager?.dragOperation.source?.id&&_p.clear(this.manager),e?.dragging&&_p.set(this.manager,this.id,U(()=>({initialIndex:this.index,initialGroup:this.group})))},()=>{let{index:e,group:t,manager:n}=this,r=Wf(this,Cp),i=Wf(this,Sp);(e!==r||t!==i)&&(Kf(this,Cp,e),Kf(this,Sp,t),this.animate())},()=>{let{target:e}=this,{isDragSource:t}=this.draggable;(this.draggable.pluginConfig($l)?.feedback??`default`)===`move`&&t&&(this.droppable.disabled=!e)},...r()],type:s,sensors:o}),t,this),Kf(this,Tp,u.element),this.manager=t,this.index=a,Kf(this,Cp,a),this.group=i,Kf(this,Sp,i),this.type=s,this.transition=c}get initialIndex(){return _p.get(this.manager,this.id)?.initialIndex??this.index}get initialGroup(){return _p.get(this.manager,this.id)?.initialGroup??this.group}animate(){U(()=>{let{manager:e,transition:t}=this,{shape:n}=this.droppable;if(!e)return;let{idle:r}=e.dragOperation.status;n&&t&&(!r||t.idle)&&e.renderer.rendering.then(()=>{let{element:r}=this;if(!r)return;for(let e of r.getAnimations())`transitionProperty`in e&&(e.transitionProperty===`transform`||e.transitionProperty===`translate`||e.transitionProperty===`scale`)&&e.cancel();let i=this.refreshShape();if(!i)return;let a={x:n.boundingRectangle.left-i.boundingRectangle.left,y:n.boundingRectangle.top-i.boundingRectangle.top},{translate:o}=Ps(r),s=nc(r,o,!1),c=nc(r,o);if(a.x||a.y){let n=Fo(yo(r))?Pf(Nf({},t),{duration:0}):t;tc({element:r,keyframes:{translate:[`${s.x+a.x}px ${s.y+a.y}px ${s.z}`,`${c.x}px ${c.y}px ${c.z}`]},options:n}).then(()=>{e.dragOperation.status.dragging||(this.droppable.shape=void 0)})}})})}get manager(){return this.draggable.manager}set manager(e){V(()=>{this.draggable.manager=e,this.droppable.manager=e})}set element(e){V(()=>{let t=Wf(this,Tp),n=this.droppable.element,r=this.draggable.element;n&&n!==t||(this.droppable.element=e),r&&r!==t||(this.draggable.element=e),Kf(this,Tp,e)})}get element(){let e=Wf(this,Tp);if(e)return Vo.get(e)??e??this.droppable.element}set target(e){this.droppable.element=e}get target(){return this.droppable.element}set source(e){this.draggable.element=e}get source(){return this.draggable.element}get disabled(){return this.draggable.disabled&&this.droppable.disabled}set plugins(e){this.draggable.plugins=oo(e,hp)}set disabled(e){V(()=>{this.droppable.disabled=e,this.draggable.disabled=e})}set data(e){V(()=>{this.droppable.data=e,this.draggable.data=e})}set handle(e){this.draggable.handle=e}set id(e){this.droppable.id=e,this.draggable.id=e}get id(){return this.droppable.id}set sensors(e){this.draggable.sensors=e}set modifiers(e){this.draggable.modifiers=e}set collisionPriority(e){this.droppable.collisionPriority=e}set collisionDetector(e){this.droppable.collisionDetector=e??xc}set alignment(e){this.draggable.alignment=e}get alignment(){return this.draggable.alignment}set type(e){V(()=>{this.droppable.type=e,this.draggable.type=e})}get type(){return this.draggable.type}set accept(e){this.droppable.accept=e}get accept(){return this.droppable.accept}get isDropTarget(){return this.droppable.isDropTarget}get isDragSource(){return this.draggable.isDragSource}get isDragging(){return this.draggable.isDragging}get isDropping(){return this.draggable.isDropping}get status(){return this.draggable.status}refreshShape(){return this.droppable.refreshShape()}accepts(e){return this.droppable.accepts(e)}};bp=If(),xp=new WeakMap,Sp=new WeakMap,Cp=new WeakMap,wp=new WeakMap,Tp=new WeakMap,Hf(bp,4,`index`,yp,Ep,xp),Hf(bp,4,`group`,vp,Ep,wp),Bf(bp,Ep);var Dp=class extends od{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get initialIndex(){return this.sortable.initialIndex}get group(){return this.sortable.group}get initialGroup(){return this.sortable.initialGroup}},Op=class extends _d{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get group(){return this.sortable.group}},kp=Object.defineProperty,Ap=Object.defineProperties,jp=Object.getOwnPropertyDescriptors,Mp=Object.getOwnPropertySymbols,Np=Object.prototype.hasOwnProperty,Pp=Object.prototype.propertyIsEnumerable,Fp=(e,t,n)=>t in e?kp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Ip=(e,t)=>{for(var n in t||={})Np.call(t,n)&&Fp(e,n,t[n]);if(Mp)for(var n of Mp(t))Pp.call(t,n)&&Fp(e,n,t[n]);return e},Lp=(e,t)=>Ap(e,jp(t));function Rp(e){let{accept:t,collisionDetector:n,collisionPriority:r,id:i,data:a,element:o,handle:s,index:c,group:l,disabled:u,modifiers:d,sensors:f,target:p,type:m,plugins:h}=e,g=Ip(Ip({},gp),e.transition),_=Ud(t=>new Ep(Lp(Ip({},e),{transition:g,register:!1,handle:yd(s),element:yd(o),target:yd(p)}),t)),v=Sd(_,zp);return Q(i,()=>_.id=i),bd(()=>{V(()=>{_.group=l,_.index=c})},[_,l,c]),Q(m,()=>_.type=m),Q(t,()=>_.accept=t,void 0,Fn),Q(a,()=>a&&(_.data=a)),Q(c,()=>{_.manager?.dragOperation.status.idle&&g?.idle&&_.refreshShape()},Cd),Td(s,e=>_.handle=e),Td(o,e=>_.element=e),Td(p,e=>_.target=e),Q(u,()=>_.disabled=u===!0),Q(f,()=>_.sensors=f),Q(n,()=>_.collisionDetector=n),Q(r,()=>_.collisionPriority=r),Q(h,()=>_.plugins=h,void 0,Fn),Q(g,()=>_.transition=g,void 0,Fn),Q(d,()=>_.modifiers=d,void 0,Fn),Q(e.alignment,()=>_.alignment=e.alignment),{sortable:v,get isDragging(){return v.isDragging},get isDropping(){return v.isDropping},get isDragSource(){return v.isDragSource},get isDropTarget(){return v.isDropTarget},handleRef:(0,z.useCallback)(e=>{_.handle=e??void 0},[_]),ref:(0,z.useCallback)(e=>{(e||!_.element?.isConnected||_.manager?.dragOperation.status.idle)&&(_.element=e??void 0)},[_]),sourceRef:(0,z.useCallback)(e=>{(e||!_.source?.isConnected||_.manager?.dragOperation.status.idle)&&(_.source=e??void 0)},[_]),targetRef:(0,z.useCallback)(e=>{(e||!_.target?.isConnected||_.manager?.dragOperation.status.idle)&&(_.target=e??void 0)},[_])}}function zp(e,t,n){return!(e!==`isDragSource`||n||!t)}function Bp(e){return typeof e==`object`?e.key:e}function Vp(e,t,n){let r=e.length;return new Proxy(e,{get(e,i,a){if(typeof i==`string`){let a=i.charCodeAt(0);if(a>=48&&a<=57){let a=+i;if(Number.isInteger(a)&&a>=0&&a<r){let r=e[a];if(typeof r!=`object`){let i=t[a*2];r=e[a]={index:a,key:r,start:i,size:t[a*2+1],end:i+t[a*2+1],lane:0},n.push(a)}return r}}if(i===`length`)return r}return Reflect.get(e,i,a)}})}function Hp(e,t,n){let r=n.initialDeps??[],i,a=!0;function o(){let o=e();return(o.length!==r.length||o.some((e,t)=>r[t]!==e))&&(r=o,i=t(...o),n?.onChange&&!(a&&n.skipInitialOnChange)&&n.onChange(i),a=!1),i}return o.updateDeps=e=>{r=e},o}function Up(e,t){if(e===void 0)throw Error(`Unexpected undefined${t?`: ${t}`:``}`);return e}var Wp=(e,t)=>Math.abs(e-t)<1.01,Gp=(e,t,n)=>{let r;return Object.assign(function(...i){e.clearTimeout(r),r=e.setTimeout(()=>t.apply(this,i),n)},{cancel:()=>{e.clearTimeout(r)}})};function Kp({offset:e,isScrolling:t,elementMax:n,holdOffset:r,scrollOffset:i,pendingWrite:a,clampedMaxAtWrite:o,ownWriteAt:s}){return t&&a===null&&e===i?`spurious`:a!==null&&Math.abs(e-a.target)<1.5?`readBack`:a!==null&&!a.smooth&&n!==null&&a.target>n+r+.5&&Math.abs(e-(n+r))<1.5||a!==null&&!a.smooth&&a.lowMaxes?.some(t=>Math.abs(e-t)<1.5)?`clampedReadBack`:o!==null&&Math.abs(e-o)<1.5?`clampedEcho`:!t&&s!==null&&Math.abs(e-s)<1.5?`restEcho`:`external`}var qp=e=>e===`smooth`||e===`smoothFinishing`;function Jp({kind:e,offset:t,command:n,target:r,prevOffset:i,maxOffset:a}){let o,s=()=>o??=r();return e!==`spurious`&&e!==`readBack`&&e!==`clampedReadBack`&&n?.index!=null&&n.phase!==`queued`&&!qp(n.phase)&&!Wp(t,n.lastTargetOffset)&&!Wp(t,s())&&!(i>t&&!Wp(i,t)&&Wp(t,a()))&&(e!==`restEcho`||s()===n.lastTargetOffset)&&e!==`clampedEcho`}var Yp=40;function Xp(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<Yp;)n--;if(n<0)return!1;let r=e[n],i=n-1;for(;i>=0&&r.t-e[i].t<Yp;)i--;if(i<0)return!1;let a=e[i],o=(t.offset-r.offset)/(t.t-r.t),s=(r.offset-a.offset)/(r.t-a.t);return o*s>=0&&Math.abs(o)>=2*Math.abs(s)&&Math.abs(o)-Math.abs(s)>=.8}function Zp(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<Yp;)n--;if(n<0)return!1;let r=e[n];return Math.abs(t.offset-r.offset)/(t.t-r.t)>=.05}var Qp,$p=()=>{if(Qp!==void 0)return Qp;if(typeof navigator>`u`)return Qp=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return Qp=!0;let e=navigator.maxTouchPoints;return Qp=navigator.platform===`MacIntel`&&e!==void 0&&e>0},em,tm=()=>em===void 0?em=$p()&&typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`overflow-anchor: auto`):em,nm=()=>!$p()||tm(),rm,im=()=>{if(rm!==void 0)return rm;if(typeof navigator>`u`)return rm=!1;let e=navigator.userAgent;return rm=/AppleWebKit/.test(e)&&!/Chrome|Chromium|Android|jsdom|HappyDOM/.test(e)},am={capture:!0,passive:!0},om=class{constructor(e){this.host=e,this._touch=null,this.inMotion=()=>this._touch!==null&&this._touch.phase!==`lateFling`,this.dragging=()=>this._touch?.phase===`down`&&this._touch.moved,this.tail=()=>this._touch?.phase===`tail`?this._touch.moved?`fling`:`tap`:null,this.onScroll=({isScrolling:e,ownReadBack:t,moved:n,external:r})=>(e&&this._touch?.phase===`tail`?this._openTail(this._touch.moved||!t,!1):this._touch?.phase===`lateFling`&&(this.host.now()>this._touch.until?this._touch=null:r&&e&&n&&this._openTail(!0,!1)),!t&&e&&n&&this._touch?.phase===`down`?(this._touch.moved=!0,!0):!1),this.touchStart=()=>{this.end(),this._touch={phase:`down`,moved:!1}},this.touchEnd=()=>{let e=this._touch?.phase===`down`&&this._touch.moved;this.end(),this._openTail(e,e)},this.end=()=>{let e=this.host.getWindow();this._touch?.phase===`tail`&&e!=null&&e.clearTimeout(this._touch.timerId),this._touch=null},this.listen=e=>{let t=()=>this.touchStart(),n=()=>this.touchEnd();return e.addEventListener(`touchstart`,t,am),e.addEventListener(`touchend`,n,am),e.addEventListener(`touchcancel`,n,am),()=>{e.removeEventListener(`touchstart`,t,am),e.removeEventListener(`touchend`,n,am),e.removeEventListener(`touchcancel`,n,am),this.end()}},this._openTail=(e,t)=>{let n=this.host.getWindow();if(n==null)return;this.end();let r={phase:`tail`,moved:e,awaitingFling:t,timerId:n.setTimeout(()=>{this.host.tailStillMoving()?this._openTail(r.moved,r.awaitingFling):(this._touch=r.awaitingFling?{phase:`lateFling`,until:this.host.now()+1e3}:null,this.host.onTailClosed())},150)};this._touch=r}}get touch(){return this._touch}},sm=e=>{let{clientWidth:t,clientHeight:n}=e;return{width:t,height:n}},cm=e=>{let t=new Set;return{schedule:n=>{let r=e.requestAnimationFrame(()=>{t.delete(r),n()});t.add(r)},cancel:()=>{t.forEach(t=>e.cancelAnimationFrame(t)),t.clear()}}},lm=e=>e,um=e=>{let t=e.overscan*Math.max(e.lanes??1,1),n=Math.max(e.startIndex-t,0),r=Math.min(e.endIndex+t,e.count-1)-n+1,i=Array(r);for(let e=0;e<r;e++)i[e]=n+e;return i},dm=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=e.targetWindow;if(!r)return;let i=e=>{let{width:n,height:r}=e;t({width:Math.round(n),height:Math.round(r)})};if(i(sm(n)),!r.ResizeObserver)return()=>{};let a=cm(r),o=new r.ResizeObserver(()=>{let t=()=>{i(sm(n))};e.options.useAnimationFrameWithResizeObserver?a.schedule(t):t()});return o.observe(n,{box:`content-box`}),()=>{o.unobserve(n),a.cancel()}},fm={passive:!0},pm=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=()=>{t({width:n.innerWidth,height:n.innerHeight})};return r(),n.addEventListener(`resize`,r,fm),()=>{n.removeEventListener(`resize`,r)}},mm=typeof window>`u`||`onscrollend`in window,hm=(e,t,n)=>{let r=e.scrollElement;if(!r)return;let i=e.targetWindow;if(!i)return;let a=e.options.useScrollendEvent&&mm,o=0,s=a?null:Gp(i,()=>t(n(r),!1),e.options.isScrollingResetDelay),c=e=>()=>{o=n(r),s?.(),t(o,e)},l=c(!0),u=c(!1);return r.addEventListener(`scroll`,l,fm),a&&r.addEventListener(`scrollend`,u,fm),()=>{r.removeEventListener(`scroll`,l),a&&r.removeEventListener(`scrollend`,u),s?.cancel()}},gm=(e,t)=>hm(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollLeft*(r&&-1||1):t.scrollTop}),_m=(e,t)=>hm(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollX*(r&&-1||1):t.scrollY}),vm=(e,t,n)=>{if(n.options.useCachedMeasurements){let t=n.indexFromElement(e),r=n.options.getItemKey(t);return n.itemSizeCache.get(r)??n.options.estimateSize(t)}if(t?.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[n.options.horizontal?`inlineSize`:`blockSize`])}if(!t){let t=n.indexFromElement(e),r=n.options.getItemKey(t),i=n.itemSizeCache.get(r);if(i!==void 0)return i}return e[n.options.horizontal?`offsetWidth`:`offsetHeight`]},ym=(e,{adjustments:t=0,behavior:n},r)=>{var i;let{scrollElement:a,options:o}=r,s=e+t,c=o.horizontal&&o.isRtl;(i=a?.scrollTo)==null||i.call(a,{[o.horizontal?`left`:`top`]:c?-s:s,behavior:n})},bm=ym,xm=ym,Sm=(e,t)=>e===`smooth`?t?`smoothLanded`:`smooth`:`instant`,Cm=e=>e?.phase===`smooth`||e?.phase===`smoothLanded`;function wm(e,t,n,r){if(t===0)return!1;let i=r(0),a=new Set,o=0;for(;o<e;){let e=n(o);if(e===i)break;a.add(e),o++}let s=e-o;if(s===0||s>=t)return!1;for(let e=0;e<s;e++)if(r(e)!==n(o+e))return!1;for(let e=s;e<t;e++)if(a.has(r(e)))return!1;return!0}var Tm=class{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this._scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=new Map,this.elementKeys=new WeakMap,this.itemSizeCacheVersion=0,this.builtMeasurementOptions=null,this.builtItemSizeCacheVersion=-1,this.pendingResizes=[],this.laneAssignments=new Map,this.laneLastIndex=[],this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.initialMeasurementsCacheApplied=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this._holdOffset=0,this._wheelTimer=null,this._edgeFlushFrame=null,this._reportedOverscroll=!1,this._trailing=0,this._drawnListEnd=1/0,this._iosGesture=new om({getWindow:()=>this.targetWindow,now:()=>this.now(),tailStillMoving:()=>{let e=this.scrollState;if(e?.phase!==`queued`||this.pendingWrite!==null)return!1;let t=this._readElementOffset();return t===null||this._lastElementOffset===null||Math.abs(t-this._lastElementOffset)<1?!1:(this._lastElementOffset=t,e.samples=[...e.samples??[],{t:this.now(),offset:t}],!0)},onTailClosed:()=>{let e=this.scrollState;e?.phase===`queued`&&Zp(e.samples??[])&&(this.scrollState=null),this._flushHoldIfReady(!0),this._writeAwaitingCommand(),this._retryClampedAdjustment()}}),this._lastElementOffset=null,this.pendingWrite=null,this._ownWriteAt=null,this._clampedAdjustment=null,this.elementsCache=new Map,this._resizeBatch=null,this._dropQueued=!1,this._remountedNodes=new WeakSet,this._measuringRemount=!1,this.now=()=>{var e;return((e=this.targetWindow?.performance)?.now)?.call(e)??Date.now()},this.observer=(()=>{let e=null,t=null,n=!1,r=!1,i=new Set,a=()=>{if(e)return e;let r=this.targetWindow;if(!r||!r.ResizeObserver)return null;let i=t=cm(r);return e=new r.ResizeObserver(e=>{let t=()=>{let t={sync:!1};this._resizeBatch=t;try{e.forEach(o)}finally{this._resizeBatch=null,t.notify&&(this.notify(t.sync),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment(),this.measureElement(null))}};if(this.options.useAnimationFrameWithResizeObserver)i.schedule(t);else{n=!0;try{t()}finally{n=!1}}})},o=e=>{let t=e.target,n=this.indexFromElement(t);if(!t.isConnected){this.observer.unobserve(t);let e=this.elementKeys.get(t);e!==void 0&&this.elementsCache.get(e)===t&&this.elementsCache.delete(e)}else if(this.isIndexInRange(n)&&this.shouldMeasureDuringScroll(n)){this._measuringRemount=this._remountedNodes.delete(t);try{this.resizeItem(n,this.options.measureElement(t,e,this))}finally{this._measuringRemount=!1}}};return{disconnect:()=>{var n;(n=a())==null||n.disconnect(),t?.cancel(),i.clear(),r=!1,e=null,t=null},observe:o=>{let s=a();s&&(n?(i.add(o),r||(r=!0,t?.schedule(()=>{r=!1,i.forEach(t=>{t.isConnected&&e?.observe(t,{box:`border-box`})}),i.clear()}))):s.observe(o,{box:`border-box`}))},unobserve:e=>{var t;i.delete(e),(t=a())==null||t.unobserve(e)},isDelivering:()=>n,asDelivery:e=>{let t=n;n=!0;try{e()}finally{n=t}}}})(),this.range=null,this.setOptions=e=>{let t={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:lm,rangeExtractor:um,onChange:()=>{},measureElement:vm,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:`data-index`,initialMeasurementsCache:[],lanes:1,anchorTo:`start`,followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:`estimate`,useCachedMeasurements:!1};for(let n in e){let r=e[n];r!==void 0&&(t[n]=r)}let n=this.options,r=null,i=null,a=!1;if(n!==void 0&&n.enabled&&t.enabled&&t.anchorTo===`end`&&this.scrollElement!==null){let e=n.count,o=t.count,s=n.lanes===1&&this.canShiftFromPendingResizes(),c=s?this.measurementsCache:this.getMeasurements(),l=this._singleLaneMeasurements?.items??c,u=e=>Bp(l[e]),d=e>0?u(0):null,f=e>0?u(e-1):null,p=o!==e||e>0&&o>0&&(t.getItemKey(0)!==d||t.getItemKey(o-1)!==f),m=t.paddingStart!==n.paddingStart,h=t.getItemKey!==n.getItemKey&&t.scrollMargin===n.scrollMargin&&this.scrollState===null&&this.pendingScrollAnchor===null&&this._clampedAdjustment===null;if(p||m||h){a=p;let l=e>0?s?this.pendingItemForOffset(this.getScrollOffset()):this.getVirtualItemForOffset(this.getScrollOffset())??c[0]:null;for(;l&&!s&&c[l.index].size===0&&c[l.index+1]?.start===l.start;)l=c[l.index+1];l&&(r=[l.key,this.getScrollOffset()-l.start,l.start,l.index]);let d=t.followOnAppend===!0?`auto`:t.followOnAppend||null;d&&o>0&&(e===0||t.getItemKey(o-1)!==f)&&this.isAtEnd(n.scrollEndThreshold)&&(o>e||wm(e,o,u,t.getItemKey))&&(i=d)}}this.options=t,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let o=null;if(r&&this.scrollOffset!==null&&!this._awaitingCommandReadBack()){let[e,t,n,s]=r,c=this.getMeasurements(),{count:l,getItemKey:u}=this.options,d=s<l&&u(s)===e?s:0;for(;d<l&&u(d)!==e;)d++;if(d<l){let e=c[d];if(e&&(a||Math.abs(e.start-n)>.01)){let n=Math.max(0,e.start+t);!i&&n!==this.scrollOffset&&(o=n-this.scrollOffset,this.scrollOffset=n)}}}i?this.pendingScrollAnchor={kind:`follow`,behavior:i}:o!==null&&(this._canWriteScroll()?this.pendingScrollAnchor={kind:`anchor`,delta:o}:(this._holdOffset+=o,this._followAnchor(o)))},this.notify=e=>{var t,n;(n=(t=this.options).onChange)==null||n.call(t,this,e)},this.maybeNotify=Hp(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{var e;this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.scrollState=null,this.observer.disconnect(),this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),(e=this._momentumStop)==null||e.restore(),this._momentumStop=null,this.isScrolling=!1,this.scrollDirection=null,this._holdOffset=0,this.targetWindow&&(this._wheelTimer!==null&&this.targetWindow.clearTimeout(this._wheelTimer),this._edgeFlushFrame!==null&&this.targetWindow.cancelAnimationFrame(this._edgeFlushFrame)),this._wheelTimer=null,this._edgeFlushFrame=null,this._reportedOverscroll=!1,this._trailing=0,this._clampedAdjustment=null,this.pendingWrite=null,this._ownWriteAt=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{let e=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==e){if(this.cleanup(),!e){this.maybeNotify();return}this.scrollElement=e,this.targetWindow=this.scrollElement&&`ownerDocument`in this.scrollElement?this.scrollElement.ownerDocument.defaultView:this.scrollElement?.window??null,this.elementsCache.forEach(e=>{this.observer.observe(e)});let t=!1;if(this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify(),t&&this.measureElement(null)})),t=!0,this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{let n=t?this._elementMaxScrollOffset():null;this._readTrailing(n);let r=this._reportedOverscroll;this._reportedOverscroll=e<0||n!==null&&e>n+1;let i=e;this._lastElementOffset=i,e=this._toLayoutOffset(e);let a=this._classifyScrollEvent(e,t,n);if(a===`spurious`)return;a===`readBack`?e=this.pendingWrite.target:a===`clampedReadBack`&&this.scrollState?.index!=null&&e<this.getMaxScrollOffset()-1.5?this.scrollState.lastTargetOffset=e:Jp({kind:a,offset:e,command:this.scrollState,target:()=>this.getScrollStateTarget(this.scrollState),prevOffset:this.getScrollOffset(),maxOffset:()=>this.getMaxScrollOffset()})&&(this.scrollState=null),this.pendingWrite=null,a===`readBack`||a===`clampedReadBack`||a===`clampedEcho`?this._ownWriteAt=e:a!==`restEcho`&&(this._ownWriteAt=null),this._clampedAdjustment!==null&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null);let o=this.getScrollOffset(),s=this.scrollDirection;this.scrollDirection=t?o===e?this.scrollDirection:o<e?`forward`:`backward`:null,this.scrollOffset=e,this.isScrolling=t;let c=this.scrollState;if(c?.phase===`queued`&&a===`external`&&t){if(r||this._reportedOverscroll)c.samples=[];else{let e=this.now();c.samples=[...(c.samples??[]).filter(t=>e-t.t<=200),{t:e,offset:i}],(s!==null&&this.scrollDirection!==s||Xp(c.samples))&&(this.scrollState=null)}}this._iosGesture.onScroll({isScrolling:t,ownReadBack:a===`readBack`,moved:e!==o,external:a===`external`&&this.scrollState?.phase!==`smooth`&&this.scrollState?.phase!==`smoothFinishing`})&&this.scrollState?.phase===`queued`&&(this.scrollState=null),this._flushHoldIfReady(!0),this._flushHoldAtTop(),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),`addEventListener`in this.scrollElement){let e=this.scrollElement;if(this.unsubs.push(this._iosGesture.listen(e)),im()){let t=()=>{let e=this.targetWindow;e!==null&&(this._wheelTimer!==null&&e.clearTimeout(this._wheelTimer),this._wheelTimer=e.setTimeout(()=>{this._wheelTimer=null,this._flushHoldIfReady(!0),this._retryClampedAdjustment()},150),this._flushHoldAtTop())};e.addEventListener(`wheel`,t,fm),this.unsubs.push(()=>e.removeEventListener(`wheel`,t))}}this._scrollToOffset(this.getScrollOffset()),this._readTrailing(this._elementMaxScrollOffset()),this.maybeNotify()}this._noteClampMax();let t=this.pendingScrollAnchor;if(this.pendingScrollAnchor=null,t&&this.scrollElement&&this.options.enabled){if(t.kind===`anchor`)this._clampedAdjustment=this._clampedBy(this.getScrollOffset()),this._canWriteScroll()?Cm(this.scrollState)&&!this._landedBeforeAnchor(this.scrollState,t.delta)?this._clampedAdjustment=null:(this._followAnchor(t.delta),this._scrollToOffset(this.getScrollOffset())):(this._holdOffset+=t.delta,this._followAnchor(t.delta),this.notify(!1));else{let e=this.scrollState,n=e?.toEnd?e.onSettled:void 0;e&&n&&(e.onSettled=void 0),this.scrollToEnd({behavior:t.behavior,onSettled:n})}}this._flushHoldIfReady(!1),this._retryClampedAdjustment(!0)},this._classifyScrollEvent=(e,t,n)=>Kp({offset:e,isScrolling:t,elementMax:n,holdOffset:this._holdOffset,scrollOffset:this.scrollOffset,pendingWrite:this.pendingWrite,clampedMaxAtWrite:this._clampedAdjustment?.maxAtWrite??null,ownWriteAt:this._ownWriteAt}),this._retryClampedAdjustment=(e=!1)=>{if(!this.scrollElement||!this.options.enabled||!this._canWriteScroll())return;let t=this._clampedAdjustment;if(t!==null){let{target:e,maxAtWrite:n}=t,r=this.getMaxScrollOffset();if(r>n+.5){this._clampedAdjustment=e>r+.5?{target:e,maxAtWrite:r}:null,this._scrollToOffset(e);return}}let n=t?.target??this.scrollOffset;if(e&&n!==null&&(t!==null||n>0&&this._holdOffset===0)&&this._isUnscrollable()){this._clampedAdjustment=null;let e=this.scrollOffset!==null&&this.scrollOffset>0;e&&(this.scrollOffset=0),this.pendingWrite!==null&&Wp(this.pendingWrite.target,n)&&(this.pendingWrite.target=0),this.scrollState!==null&&this.scrollState.index==null&&(this.scrollState.lastTargetOffset=0),e&&this.notify(!1)}},this._writeAwaitingCommand=()=>{let e=this.scrollState;if(e===null||e.phase!==`queued`)return;let{behavior:t}=e;this.getMeasurements(),e.index!=null&&e.align===`auto`&&(e.autoEdge=this.getAutoEdge(e.index));let n=this.getScrollStateTarget(e);e.lastTargetOffset=n,this._clampedAdjustment=null,e.phase=Sm(t,e.index!=null&&Wp(n,this.getScrollOffset())),this._scrollToOffset(n,{behavior:t}),this.scheduleScrollReconcile()},this._readElementOffset=()=>{let e=this.scrollElement;if(e==null)return null;let{horizontal:t,isRtl:n}=this.options;return typeof e.scrollTop==`number`?t?e.scrollLeft*(n&&-1||1):e.scrollTop:typeof e.scrollY==`number`?t?e.scrollX*(n&&-1||1):e.scrollY:null},this._canWriteScroll=()=>!($p()&&this._iosGesture.inMotion())&&!this._reportedOverscroll&&this._wheelTimer===null,this._holdAtTop=()=>{if(this._holdOffset===0)return!1;let e=this._readElementOffset();return e!==null&&Math.min(e,e+this._holdOffset)<this.options.scrollMargin+1},this._flushHoldAtTop=()=>{let e=this.targetWindow;e!==null&&this._wheelTimer!==null&&this._edgeFlushFrame===null&&this._holdAtTop()&&(this._edgeFlushFrame=e.requestAnimationFrame(()=>{this._edgeFlushFrame=e.requestAnimationFrame(()=>{this._edgeFlushFrame=null,this._wheelTimer!==null&&this._holdAtTop()&&(e.clearTimeout(this._wheelTimer),this._wheelTimer=null,this._flushHoldIfReady(!0),this._retryClampedAdjustment())})}))},this._flushHoldIfReady=e=>{if(this._holdOffset===0||!this.scrollElement||!this.options.enabled||!this._canWriteScroll()||this.scrollState?.phase===`smooth`)return;this._holdOffset=0,this.scrollOffset!==null&&this.scrollOffset<0&&(this.scrollOffset=0),this.notify(e);let t=this.getCommandWrittenOffset()??this.getScrollOffset();this._clampedAdjustment=this._clampedBy(t),this._scrollToOffset(t)},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?`width`:`height`]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset==`function`?this.options.initialOffset(this):this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=Hp(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,n,r,i,a,o,s)=>(this.prevLanes!==void 0&&this.prevLanes!==a&&(this.lanesChangedFlag=!0),this.prevLanes=a,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s}),{key:!1}),this.laneKey=(e,t)=>this.options.laneAssignmentMode===`measured`?t:e,this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=Hp(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],(e,t)=>{let{count:n,paddingStart:r,scrollMargin:i,getItemKey:a,enabled:o,lanes:s,laneAssignmentMode:c,gap:l}=e,u=s===1&&this.pendingResizes.length>0&&this.canShiftFromPendingResizes()&&this.pendingResizes.every(({index:e})=>Bp(this._singleLaneMeasurements.items[e])===a(e))?this.pendingResizes:null;this.builtMeasurementOptions=e,this.builtItemSizeCacheVersion=t,this.pendingResizes=[];let d=this.itemSizeCache;if(!o)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.initialMeasurementsCacheApplied=!1,[];if(c===`estimate`&&this.laneAssignments.size>n)for(let e of this.laneAssignments.keys())typeof e==`number`&&e>=n&&this.laneAssignments.delete(e);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),!this.initialMeasurementsCacheApplied&&this.measurementsCache.length===0&&!this.lanesSettling&&(this.initialMeasurementsCacheApplied=!0,this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size),s>1&&(c===`measured`||e.index>=s)&&e.index<n&&Number.isInteger(e.lane)&&e.lane>=0&&e.lane<s&&a(e.index)===e.key&&this.laneAssignments.set(this.laneKey(e.index,e.key),e.lane)}));let f=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===n&&(this.lanesSettling=!1),s===1&&u){let{flat:e,items:t,built:r}=this._singleLaneMeasurements,i=Array.from(new Set(u.map(e=>e.index))).sort((e,t)=>e-t),a=i.map(n=>{let r=d.get(Bp(t[n])),i=typeof r==`number`?r:this.options.estimateSize(n),a=i-e[n*2+1];return e[n*2+1]=i,a}),o=0;for(let t=0;t<i.length;t++){if(o+=a[t],o===0)continue;let r=t+1<i.length?i[t+1]+1:n;for(let n=i[t]+1;n<r;n++)e[n*2]+=o}let s=0;for(let e of r)e<i[0]?r[s++]=e:t[e]=Bp(t[e]);r.length=s,this._singleLaneMeasurements={flat:e,items:t,built:r};let c=Vp(t,e,r);return this.measurementsCache=c,c}if(s===1){let e=n*2,t=this._singleLaneMeasurements?.flat;if(!t||t.length<e){let n=new Float64Array(e);t&&f>0&&n.set(t.subarray(0,f*2)),t=n}let o=f===0?Array(n):this._singleLaneMeasurements.items.slice(),s;if(f===0)s=r+i;else{let e=f-1;s=t[e*2]+t[e*2+1]+l}for(let e=f;e<n;e++){let n=a(e);o[e]=n;let r=d.get(n),i=typeof r==`number`?r:this.options.estimateSize(e);t[e*2]=s,t[e*2+1]=i,s+=i+l}let c=f===0?[]:this._singleLaneMeasurements.built.filter(e=>e<f);this._singleLaneMeasurements={flat:t,items:o,built:c};let u=Vp(o,t,c);return this.measurementsCache=u,u}let p=this.measurementsCache.slice(0,f),m=Array(s).fill(void 0),h=new Float64Array(s),g=0;for(let e=0;e<f;e++){let t=p[e];t&&(m[t.lane]===void 0&&g++,m[t.lane]=e,h[t.lane]=t.end)}for(let e=f;e<n;e++){let t=a(e),n=this.laneKey(e,t),o=this.laneAssignments.get(n),u,f,_=c===`estimate`||d.has(t);if(o!==void 0&&this.options.lanes>1){u=o;let e=m[u],t=e===void 0?void 0:p[e];f=t?t.end+l:r+i}else if(g===s){let e=0,t=h[0],r=m[0];for(let n=1;n<s;n++){let i=h[n];(i<t||i===t&&m[n]<r)&&(e=n,t=i,r=m[n])}u=e,f=t+l,_&&this.laneAssignments.set(n,u)}else u=m.indexOf(void 0),f=r+i,_&&this.laneAssignments.set(n,u);let v=d.get(t),y=typeof v==`number`?v:this.options.estimateSize(e),b=f+y;p[e]={index:e,start:f,size:y,end:b,key:t,lane:u},m[u]===void 0&&g++,m[u]=e,h[u]=b}return this.measurementsCache=p,this.laneLastIndex=m,p},{key:!1,debug:()=>this.options.debug}),this.calculateRange=Hp(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes,this._getLayoutTotalSize()+this.options.scrollMargin,this._trailing],(e,t,n,r,i,a)=>{if(e.length===0||t===0)return this.range=null,null;let o=Math.max(i+a-t,0);return this.range=Om(e,t,Math.min(n,o),r,r===1&&this._singleLaneMeasurements!==null?this._singleLaneMeasurements.flat:null,this.laneLastIndex),this.range},{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=Hp(()=>{let e=null,t=null,n=this.calculateRange();return n&&(e=n.startIndex,t=n.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t,this.options.lanes]},(e,t,n,r,i,a)=>r===null||i===null?[]:e({startIndex:r,endIndex:i,overscan:t,count:n,lanes:a}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,n=e.getAttribute(t);return n?parseInt(n,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{if(this.scrollState?.phase!==`smooth`)return!0;let t=this.scrollState.index??this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;if(t!==void 0&&this.range){let n=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),r=Math.max(0,t-n),i=Math.min(this.options.count-1,t+n);return e>=r&&e<=i}return!0},this.remeasureMountedRows=()=>{this.elementsCache.forEach(e=>{this.observer.unobserve(e),this.observer.observe(e)})},this.dropDisconnected=()=>{this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))})},this.measureElement=e=>{if(!e){this.dropDisconnected(),this._dropQueued||(this._dropQueued=!0,queueMicrotask(()=>{this._dropQueued=!1,this.dropDisconnected()}));return}if(!e.isConnected&&!e.getAttribute(this.options.indexAttribute)){let t=this.observer.isDelivering();queueMicrotask(()=>{e.getAttribute(this.options.indexAttribute)?t?this.observer.asDelivery(()=>this.measureElement(e)):this.measureElement(e):this.indexFromElement(e)});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let n=this.options.getItemKey(t),r=this.elementsCache.get(n);if(r!==e){r&&this.observer.unobserve(r);let t=this.elementKeys.get(e);t!==void 0&&this.elementsCache.get(t)===e&&(this.elementsCache.delete(t),this.observer.unobserve(e)),this.observer.observe(e),this.elementsCache.set(n,e),this.elementKeys.set(e,n),t===void 0?r===void 0&&this.itemSizeCache.has(n)&&this._remountedNodes.add(e):this._remountedNodes.delete(e)}e.isConnected&&(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.onlyPendingResizesSinceBuild=()=>this.itemSizeCacheVersion===this.builtItemSizeCacheVersion+this.pendingResizes.length,this.canShiftFromPendingResizes=()=>(this.options.lanes===1?this._singleLaneMeasurements!==null:this.options.laneAssignmentMode===`estimate`)&&!this.lanesChangedFlag&&!this.lanesSettling&&this.getMeasurementOptions()===this.builtMeasurementOptions&&this.onlyPendingResizesSinceBuild(),this.callbackItem=(e,t,n,r)=>{let i=this.measurementsCache[e];return i&&i.start===n&&i.size===r?i:{index:e,key:t,start:n,size:r,end:n+r,lane:i?.lane??0}},this.resizeItem=(e,t)=>{var n;if(!this.isIndexInRange(e))return;this.getMeasurementOptions()===this.builtMeasurementOptions&&this.onlyPendingResizesSinceBuild()||this.getMeasurements();let r=0,i=this.options.lanes===1?0:this.measurementsCache[e]?.lane??0,a=this.options.anchorTo===`end`&&this.options.lanes===1&&!Cm(this.scrollState)&&this.canShiftFromPendingResizes(),o=0;if(this._resizeBatch?.sync||a){if(this.canShiftFromPendingResizes())for(let t of this.pendingResizes)t.index<e&&t.lane===i&&(r+=t.delta),o+=t.delta;else this.getMeasurements()}let s,c,l,u=this._singleLaneMeasurements?.flat;if(this.options.lanes===1&&u!=null)l=this.options.getItemKey(e),c=u[e*2]+r,s=u[e*2+1];else{let t=this.measurementsCache[e];if(!t)return;l=t.key,c=t.start+r,s=t.size}let d=this.itemSizeCache.get(l)??s,f=t-d;if(f!==0){let r=a?this.singleLaneTotalSize(o):void 0,s=this.options.anchorTo===`end`&&!Cm(this.scrollState)&&this.getVirtualDistanceFromEnd(r)<=this.options.scrollEndThreshold,u=s?r??this._getLayoutTotalSize():0,p=s&&a?this.singleLaneTotalSize(o+f):void 0,m=this.getScrollOffset(),h=this._measuringRemount||!this.itemSizeCache.has(l)?c<m:c+d<=m&&this.scrollDirection!==`backward`,g=!Cm(this.scrollState)&&(this.shouldAdjustScrollPositionOnItemSizeChange===void 0?h:this.shouldAdjustScrollPositionOnItemSizeChange(this.callbackItem(e,l,c,d),f,this));(this.pendingMin===null||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(l,t),this.itemSizeCacheVersion++,this.pendingResizes.push({index:e,delta:f,lane:i});let _=!1;if(this._awaitingCommandReadBack()||(s?_=this.applyScrollAdjustment((p??this._getLayoutTotalSize())-u):g&&(_=this.applyScrollAdjustment(f))),this._resizeBatch){this._resizeBatch.notify=!0,(n=this._resizeBatch).sync||(n.sync=_);return}this.notify(_),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment()}else if(!this.options.useCachedMeasurements){this.itemSizeCache.has(l)||this.itemSizeCache.set(l,t);let n=this.laneKey(e,l);if(this.options.lanes>1&&!this.laneAssignments.has(n)){let t=this.getMeasurements()[e];t&&this.laneAssignments.set(n,t.lane)}}},this.getVirtualItems=Hp(()=>[this.getVirtualIndexes(),this.getMeasurements(),this._holdOffset],(e,t,n)=>{let r=[];for(let i=0,a=e.length;i<a;i++){let a=t[e[i]];r.push(n===0?a:{...a,start:a.start-n,end:a.end-n})}return r},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(t.length===0)return;let n=this._singleLaneMeasurements?.flat,r=this.options.lanes===1&&n!=null;return Up(t[Em(0,t.length-1,r?e=>n[e*2]:e=>Up(t[e]).start,e)])},this._noteClampMax=()=>{if(!this._awaitingCommandReadBack())return;let e=this._elementMaxScrollOffset();if(e===null)return;let t=this.pendingWrite,n=Math.max(e,0)+this._holdOffset;if(n>=t.target)return;let r=t.lowMaxes??=[];r[r.length-1]!==n&&r.push(n)},this.getMaxScrollOffset=()=>(this._elementMaxScrollOffset()??0)+this._holdOffset,this._toLayoutOffset=e=>{let t=e+this._holdOffset;return this.pendingScrollAnchor?.kind===`anchor`&&(t+=this.pendingScrollAnchor.delta),t},this._readTrailing=e=>{if(e===null)return;let t=e+this.getSize()-this._drawnListEnd;this._trailing=t>0?t:0},this._elementMaxScrollOffset=()=>{let e=this.scrollElement;if(e===null)return null;if(`scrollHeight`in e)return this.options.horizontal?e.scrollWidth-e.clientWidth:e.scrollHeight-e.clientHeight;if(`document`in e){let t=e.document.documentElement;return this.options.horizontal?t.scrollWidth-e.innerWidth:t.scrollHeight-e.innerHeight}return null},this._momentumStop=null,this._stopMomentum=e=>{let t=this.scrollElement,n=this.targetWindow;if(t===null||n===null)return;let r=`document`in t?t.document.scrollingElement:t;if(!r?.style)return;if(this._momentumStop){this._momentumStop.done=e;return}let{style:i}=r,a=this.options.horizontal?`overflow-x`:`overflow-y`,o=i.getPropertyValue(a),s=i.getPropertyPriority(a),c=()=>this.options.horizontal?r.clientHeight:r.clientWidth,l=c();if(i.setProperty(a,`hidden`,`important`),c()!==l){i.setProperty(a,o,s);return}let u={restore:()=>i.getPropertyValue(a)!==`hidden`||i.getPropertyPriority(a)!==`important`?!1:(i.setProperty(a,o,s),!0),done:e};this._momentumStop=u,n.requestAnimationFrame(()=>n.requestAnimationFrame(()=>{this._momentumStop===u&&(this._momentumStop=null,u.restore()&&u.done())}))},this._isUnscrollable=()=>{if(this._getLayoutTotalSize()+this.options.scrollMargin-this.getSize()>0||this._drawnListEnd!==Math.max(this._getLayoutTotalSize()-this._holdOffset,0)+this.options.scrollMargin)return!1;let e=this._elementMaxScrollOffset();return e!==null&&e<=.5},this._clampedBy=e=>{let t=this._elementMaxScrollOffset();if(t===null)return null;let n=t+this._holdOffset;return e>n+.5?{target:e,maxAtWrite:n}:null},this.getVirtualDistanceFromEnd=(e=this._getLayoutTotalSize())=>Math.max(e+this.options.scrollMargin-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,n=0)=>{if(!this.scrollElement)return 0;let r=this.getSize(),i=this.getScrollOffset();t===`auto`&&(t=e>=i+r?`end`:`start`),t===`center`?e+=(n-r)/2:t===`end`&&(e-=r);let a=this.getMaxScrollOffset();return Math.max(Math.min(a,e),0)},this.getOffsetForIndex=(e,t=`auto`)=>this._getOffsetForIndex(e,t),this.scrollToOffset=(e,{align:t=`start`,behavior:n=`auto`,onSettled:r}={})=>{this._startScroll({index:null,align:t},this.getOffsetForAlignment(e,t),n,`absolute`,r)},this.scrollToIndex=(e,{align:t=`auto`,behavior:n=`auto`,onSettled:r}={})=>{e=Math.max(0,Math.min(e,this.options.count-1));let i=this.getOffsetForIndex(e,t);if(!i){r&&queueMicrotask(()=>r(!1));return}let[a]=i,o=t===`auto`?this.getAutoEdge(e):void 0;this._startScroll({index:e,align:t,autoEdge:o},a,n,`absolute`,r)},this.scrollBy=(e,{behavior:t=`auto`,onSettled:n}={})=>{let r=this.getOffsetForAlignment((this.getCommandWrittenOffset()??this.getScrollOffset())+e,`start`);this._startScroll({index:null,align:`start`},r,t,`relative`,n)},this.scrollToEnd=({behavior:e=`auto`,onSettled:t}={})=>{this.options.count>0?this._startScroll({index:this.options.count-1,align:`end`,toEnd:!0},Math.max(this.getMaxScrollOffset(),0),e,`absolute`,t):this._startScroll({index:null,align:`start`,toEnd:!0},this.getOffsetForAlignment(Math.max(this.getTotalSize()-this.getSize(),0),`start`),e,`absolute`,t)},this.cancelScroll=()=>{this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null},this.getTotalSize=()=>{let e=Math.max(this._getLayoutTotalSize()-this._holdOffset,0);return this._drawnListEnd=e+this.options.scrollMargin,e},this.pendingItemForOffset=e=>{let{flat:t,items:n}=this._singleLaneMeasurements,r=e=>{let n=t[e*2];for(let t of this.pendingResizes)t.index<e&&(n+=t.delta);return n},i=Em(0,this.options.count-1,r,e);for(;i+1<this.options.count&&r(i+1)===r(i);)i++;return{key:Bp(n[i]),start:r(i),index:i}},this.singleLaneTotalSize=e=>{let t=this._singleLaneMeasurements.flat,n=this.options.count-1;return Math.max(t[n*2]+t[n*2+1]+e-this.options.scrollMargin+this.options.paddingEnd,0)},this._getLayoutTotalSize=()=>{let e=this.getMeasurements(),t;if(e.length===0)t=this.options.scrollMargin+this.options.paddingStart;else if(this.options.lanes===1){let n=e.length-1,r=this._singleLaneMeasurements?.flat;t=r==null?e[n]?.end??0:r[n*2]+r[n*2+1]}else{t=-1/0;for(let n of this.laneLastIndex)n!==void 0&&(t=Math.max(t,e[n].end))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(this.itemSizeCache.size===0)return e;let t=this.getMeasurements(),n=this.options.lanes===1?this._singleLaneMeasurements?.items:null;for(let r=0;r<t.length;r++){let i=n?Bp(n[r]):t[r].key;if(this.itemSizeCache.has(i)){let n=t[r];e.push({index:n.index,key:n.key,start:n.start,size:n.size,end:n.end,lane:n.lane})}}return e},this._scrollToOffset=(e,{adjustments:t,behavior:n}={})=>{let r={target:e+(t??0),smooth:n===`smooth`};return this.pendingWrite=r,this.options.scrollToFn(e-this._holdOffset,{behavior:n,adjustments:t},this),r},this.getCommandWrittenOffset=()=>this.scrollState!==null&&this.pendingWrite!==null&&!this.pendingWrite.smooth?this.pendingWrite.target:null,this._awaitingCommandReadBack=()=>{let e=this.getCommandWrittenOffset();return!($p()&&this._iosGesture.dragging())&&e!==null&&!Wp(e,this.getScrollOffset())},this._followOffsetTarget=e=>{this.scrollState!==null&&this.scrollState.index==null&&(this.scrollState.lastTargetOffset+=e)},this._landedBeforeAnchor=(e,t)=>e.phase!==`queued`&&(e.stableFrames>0||Wp(this.getScrollOffset()-t,e.lastTargetOffset)),this._followAnchor=e=>{this._followOffsetTarget(e);let t=this.scrollState;t?.index!=null&&!t.toEnd&&this._landedBeforeAnchor(t,e)&&(t.reached=!0,this.scrollState=null)},this.measure=({keepMeasured:e=!1}={})=>{this.pendingMin=null,e||(this.itemSizeCache.clear(),this.laneAssignments.clear()),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}get scrollState(){return this._scrollState}set scrollState(e){let t=this._scrollState;if(this._scrollState=e,t?.phase===`smooth`&&e?.phase!==`smooth`&&this.remeasureMountedRows(),t!==null&&t!==e&&t.onSettled){let{onSettled:e,reached:n=!1}=t;queueMicrotask(()=>e(n))}}get scrollAdjustments(){return 0}applyScrollAdjustment(e,t){if(e===0)return!1;if(this._followOffsetTarget(e),this._canWriteScroll()){let n=this.getScrollOffset();this._clampedAdjustment=this._clampedBy(n+e);let r=this._scrollToOffset(n,{adjustments:e,behavior:t});r.target<0&&(r.target=0);let i=this.scrollState;return i!==null&&i.index==null&&i.lastTargetOffset<0&&(i.lastTargetOffset=0),this.scrollOffset!==null&&(this.pendingWrite===r&&(this.scrollOffset+=e),this.scrollOffset<0&&(this.scrollOffset=0)),!0}return this._holdOffset+=e,this.scrollOffset!==null&&(this.scrollOffset+=e),!0}scheduleScrollReconcile(){this.targetWindow?this.rafId??=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()}):this.scrollState=null}getScrollStateTarget(e){let t=e.index==null?void 0:e.toEnd?[Math.max(this.getMaxScrollOffset(),0)]:this._getOffsetForIndex(e.index,e.align,e.autoEdge);return t?t[0]:e.lastTargetOffset}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.options.count===0&&this.scrollState.index!=null&&!this.scrollState.toEnd||this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}if(this.scrollState.phase===`queued`){this.scheduleScrollReconcile();return}this.scrollState.toEnd&&this.scrollState.index==null&&this.options.count>0&&(this.scrollState.index=this.options.count-1,this.scrollState.align=`end`),this.getMeasurements();let e=this.getScrollStateTarget(this.scrollState),t=this.scrollState.index==null?1:this.options.useAnimationFrameWithResizeObserver?3:2,n=e!==this.scrollState.lastTargetOffset;if(!n&&Wp(e,this.getScrollOffset())){if(this.scrollState.phase===`smooth`?(this.scrollState.phase=`smoothLanded`,this.remeasureMountedRows()):this.scrollState.phase===`smoothFinishing`&&(this.scrollState.phase=`instant`),this.scrollState.stableFrames++,this.scrollState.stableFrames>=t){let t=this.scrollState;t.reached=!0,this.getScrollOffset()!==e&&this._scrollToOffset(e,{behavior:`auto`}),this.scrollState===t&&(this.scrollState=null);return}}else if(this.scrollState.stableFrames=0,n){let t=this.getSize()||600,n=Math.abs(e-this.getScrollOffset()),r=Cm(this.scrollState)&&n>t;this.scrollState.lastTargetOffset=e,r?this.scrollState.phase=`smooth`:this.scrollState.phase===`smooth`?(this.scrollState.phase=`smoothFinishing`,this.remeasureMountedRows()):this.scrollState.phase===`smoothLanded`&&(this.scrollState.phase=`instant`),this._clampedAdjustment=null,this._scrollToOffset(e,{behavior:r?`smooth`:`auto`})}else this.scrollState.index!=null&&this.scrollState.phase===`instant`&&this.pendingWrite===null&&this._canWriteScroll()&&(this._clampedAdjustment=null,this._scrollToOffset(e,{behavior:`auto`}));this.scheduleScrollReconcile()}getAutoEdge(e){let t=this.getMeasurements()[Math.max(0,Math.min(e,this.options.count-1))];if(!t)return;let n=this.getSize(),r=this.getScrollOffset(),i=r+this.options.scrollPaddingStart,a=r+n-this.options.scrollPaddingEnd;if(!(n>0&&t.size>a-i&&t.start<=i&&t.end>=a)){if(t.end>=a)return`end`;if(t.start<=i)return`start`}}_getOffsetForIndex(e,t,n=t===`auto`?this.getAutoEdge(e):void 0){e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getSize(),i=this.getScrollOffset(),a=this.getMeasurements()[e];if(!a)return;if(t===`auto`){if(n===void 0)return[i,t];let e=r<=0||a.size<=r-this.options.scrollPaddingStart-this.options.scrollPaddingEnd;t=n===`end`&&e?`end`:`start`}if(t===`end`&&e===this.options.count-1){let e=this.getMaxScrollOffset(),{lanes:n,paddingEnd:i,scrollMargin:o,scrollPaddingStart:s,scrollPaddingEnd:c}=this.options,l=a.end+c-r,u=e-i+c;if(n>1&&Math.min(u,e)+s>a.start){let e=this._getLayoutTotalSize()+o-i;u=Math.max(u-(e-a.end),l)}return u=Math.min(u,e),u+s>=a.end&&(u=l),[Math.max(Math.min(u,e),0),t]}let o=t===`end`?a.end+this.options.scrollPaddingEnd:a.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(o,t,a.size),t]}_startScroll(e,t,n,r,i){this._wheelTimer!==null&&this.targetWindow&&(this.targetWindow.clearTimeout(this._wheelTimer),this._wheelTimer=null,this.scrollState=null,this._flushHoldIfReady(!0)),this.pendingScrollAnchor=null,this._clampedAdjustment=null;let a=this._iosGesture.tail();if(r===`absolute`&&a!==null){if(a===`fling`&&nm()){this._stopMomentum(()=>{this.scrollState?.phase!==`queued`||this._iosGesture.tail()!==`fling`||this._reportedOverscroll||(this._iosGesture.end(),this._flushHoldIfReady(!0),this._writeAwaitingCommand())}),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,phase:`queued`,behavior:n,samples:[],onSettled:i},this.scheduleScrollReconcile();return}this._iosGesture.end()}t<this._holdOffset&&this._canWriteScroll()&&(this.scrollState=null,this._flushHoldIfReady(!0),this._clampedAdjustment=null,t=Math.min(t,Math.max(this.getMaxScrollOffset(),0))),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,behavior:n,phase:Sm(n,e.index!=null&&Wp(t,this.getScrollOffset())),onSettled:i},this._scrollToOffset(t,{behavior:n}),this.scheduleScrollReconcile()}},Em=(e,t,n,r)=>{for(;e<=t;){let i=(e+t)/2|0,a=n(i);if(a<r)e=i+1;else if(a>r)t=i-1;else return i}return e>0?e-1:0};function Dm(e,t,n){let r=0;for(;r<=t;){let i=(r+t)/2|0,a=e[i*2];if(a<n)r=i+1;else if(a>n)t=i-1;else return i}return r>0?r-1:0}function Om(e,t,n,r,i,a){let o=e.length-1;if(e.length<=r)return{startIndex:0,endIndex:o};if(r===1&&i!==null){let e=Dm(i,o,n),r=e,a=n+t;for(;r<o&&i[r*2]+i[r*2+1]<a;)r++;return{startIndex:e,endIndex:r}}let s=Em(0,o,t=>e[t].start,n),c=s;if(r===1)for(;c<o&&e[c].end<n+t;)c++;else if(r>1){let i=Array(r).fill(0);for(;c<o&&i.some((e,r)=>e<n+t&&(a[r]??-1)>=c);){let t=e[c];i[t.lane]=t.end,c++}let l=Array(r).fill(n+t);for(;s>=0&&l.some(e=>e>=n);){let t=e[s];l[t.lane]=t.start,s--}s=Math.max(0,s-s%r),c=Math.min(o,c+(r-1-c%r))}return{startIndex:s,endIndex:c}}var km=typeof document<`u`?z.useLayoutEffect:z.useEffect;function Am({useFlushSync:e=!0,directDomUpdates:t=!1,directDomUpdatesMode:n=`transform`,...r}){let[,i]=z.useReducer(e=>e+1,0),a=z.useRef(i).current,o=z.useRef({enabled:t,mode:n,container:null,lastSize:null,lastPositions:new WeakMap,renderedRange:null});o.current.enabled=t,o.current.mode=n;let s=z.useRef(!1),c=e=>{let t=o.current;if(!t.enabled||!t.container)return;let n=e.getTotalSize();if(n!==t.lastSize){t.lastSize=n;let r=e.options.horizontal?`width`:`height`;t.container.style[r]=`${n}px`}},l=(e,t,n)=>{let r=o.current,i=!!e.options.horizontal,a=t.start-e.options.scrollMargin;r.lastPositions.get(n)!==a&&(r.lastPositions.set(n,a),r.mode===`transform`?n.style.transform=i?`translate3d(${a}px, 0, 0)`:`translate3d(0, ${a}px, 0)`:n.style[i?`left`:`top`]=`${a}px`)},u=e=>{let t=o.current;if(t.enabled&&t.container){c(e);for(let t of e.getVirtualItems()){let n=e.elementsCache.get(t.key);n&&l(e,t,n)}}},d={...r,onChange:(t,n)=>{var i;let c=o.current,l=!0;if(c.enabled){u(t);let e=t.range,n=c.renderedRange;l=!n||n.isScrolling!==t.isScrolling||n.startIndex!==e?.startIndex||n.endIndex!==e?.endIndex}l&&(e&&n&&!s.current?(0,Et.flushSync)(a):a()),(i=r.onChange)==null||i.call(r,t,n)}},[f]=z.useState(()=>{let e=new Tm(d),t=e.measureElement;return e.measureElement=n=>{s.current=!0;try{t(n)}finally{s.current=!1}let r=o.current;if(n!==null&&r.enabled&&r.container){let t=e.measurementsCache[e.indexFromElement(n)];t&&l(e,t,n)}},Object.assign(e,{containerRef:t=>{let n=o.current;n.container=t,n.lastSize=null,t!==null&&u(e)}})});if(f.setOptions(d),t){let e=f.calculateRange();o.current.renderedRange=e&&{startIndex:e.startIndex,endIndex:e.endIndex,isScrolling:f.isScrolling}}return km(()=>f._didMount(),[]),km(()=>(c(f),f._willUpdate())),km(()=>{u(f)}),f}function jm(e){return Am({observeElementRect:dm,observeElementOffset:gm,scrollToFn:xm,...e})}var Mm=e(r(((e,t)=>{(function(n){var r;typeof e==`object`?t.exports=n():typeof define==`function`&&define.amd?define(n):(typeof window<`u`?r=window:typeof global<`u`?r=global:typeof self<`u`&&(r=self),r.objectHash=n())})(function(){return function e(t,r,i){function a(s,c){if(!r[s]){if(!t[s]){var l=typeof n==`function`&&n;if(!c&&l)return l(s,!0);if(o)return o(s,!0);throw Error(`Cannot find module '`+s+`'`)}c=r[s]={exports:{}},t[s][0].call(c.exports,function(e){var n=t[s][1][e];return a(n||e)},c,c.exports,e,t,r,i)}return r[s].exports}for(var o=typeof n==`function`&&n,s=0;s<i.length;s++)a(i[s]);return a}({1:[function(e,t,n){(function(r,i,a,o,s,c,l,u,d){var f=e(`crypto`);function p(e,t){t=g(e,t);var n;return(n=t.algorithm===`passthrough`?new y:f.createHash(t.algorithm)).write===void 0&&(n.write=n.update,n.end=n.update),v(t,n).dispatch(e),n.update||n.end(``),n.digest?n.digest(t.encoding===`buffer`?void 0:t.encoding):(e=n.read(),t.encoding===`buffer`?e:e.toString(t.encoding))}(n=t.exports=p).sha1=function(e){return p(e)},n.keys=function(e){return p(e,{excludeValues:!0,algorithm:`sha1`,encoding:`hex`})},n.MD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`})},n.keysMD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`,excludeValues:!0})};var m=f.getHashes?f.getHashes().slice():[`sha1`,`md5`],h=(m.push(`passthrough`),[`buffer`,`hex`,`binary`,`base64`]);function g(e,t){var n={};if(n.algorithm=(t||={}).algorithm||`sha1`,n.encoding=t.encoding||`hex`,n.excludeValues=!!t.excludeValues,n.algorithm=n.algorithm.toLowerCase(),n.encoding=n.encoding.toLowerCase(),n.ignoreUnknown=!0===t.ignoreUnknown,n.respectType=!1!==t.respectType,n.respectFunctionNames=!1!==t.respectFunctionNames,n.respectFunctionProperties=!1!==t.respectFunctionProperties,n.unorderedArrays=!0===t.unorderedArrays,n.unorderedSets=!1!==t.unorderedSets,n.unorderedObjects=!1!==t.unorderedObjects,n.replacer=t.replacer||void 0,n.excludeKeys=t.excludeKeys||void 0,e===void 0)throw Error(`Object argument required.`);for(var r=0;r<m.length;++r)m[r].toLowerCase()===n.algorithm.toLowerCase()&&(n.algorithm=m[r]);if(m.indexOf(n.algorithm)===-1)throw Error(`Algorithm "`+n.algorithm+`"  not supported. supported values: `+m.join(`, `));if(h.indexOf(n.encoding)===-1&&n.algorithm!==`passthrough`)throw Error(`Encoding "`+n.encoding+`"  not supported. supported values: `+h.join(`, `));return n}function _(e){if(typeof e==`function`)return/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e))!=null}function v(e,t,n){n||=[];function r(e){return t.update?t.update(e,`utf8`):t.write(e,`utf8`)}return{dispatch:function(t){return this[`_`+((t=e.replacer?e.replacer(t):t)===null?`null`:typeof t)](t)},_object:function(t){var i,o=Object.prototype.toString.call(t),s=/\[object (.*)\]/i.exec(o);if(s=(s=s?s[1]:`unknown:[`+o+`]`).toLowerCase(),0<=(o=n.indexOf(t)))return this.dispatch(`[CIRCULAR:`+o+`]`);if(n.push(t),a!==void 0&&a.isBuffer&&a.isBuffer(t))return r(`buffer:`),r(t);if(s===`object`||s===`function`||s===`asyncfunction`)return o=Object.keys(t),e.unorderedObjects&&(o=o.sort()),!1===e.respectType||_(t)||o.splice(0,0,`prototype`,`__proto__`,`constructor`),e.excludeKeys&&(o=o.filter(function(t){return!e.excludeKeys(t)})),r(`object:`+o.length+`:`),i=this,o.forEach(function(n){i.dispatch(n),r(`:`),e.excludeValues||i.dispatch(t[n]),r(`,`)});if(!this[`_`+s]){if(e.ignoreUnknown)return r(`[`+s+`]`);throw Error(`Unknown object type "`+s+`"`)}this[`_`+s](t)},_array:function(t,i){i=i===void 0?!1!==e.unorderedArrays:i;var a=this;if(r(`array:`+t.length+`:`),!i||t.length<=1)return t.forEach(function(e){return a.dispatch(e)});var o=[],i=t.map(function(t){var r=new y,i=n.slice();return v(e,r,i).dispatch(t),o=o.concat(i.slice(n.length)),r.read().toString()});return n=n.concat(o),i.sort(),this._array(i,!1)},_date:function(e){return r(`date:`+e.toJSON())},_symbol:function(e){return r(`symbol:`+e.toString())},_error:function(e){return r(`error:`+e.toString())},_boolean:function(e){return r(`bool:`+e.toString())},_string:function(e){r(`string:`+e.length+`:`),r(e.toString())},_function:function(t){r(`fn:`),_(t)?this.dispatch(`[native]`):this.dispatch(t.toString()),!1!==e.respectFunctionNames&&this.dispatch(`function-name:`+String(t.name)),e.respectFunctionProperties&&this._object(t)},_number:function(e){return r(`number:`+e.toString())},_xml:function(e){return r(`xml:`+e.toString())},_null:function(){return r(`Null`)},_undefined:function(){return r(`Undefined`)},_regexp:function(e){return r(`regex:`+e.toString())},_uint8array:function(e){return r(`uint8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint8clampedarray:function(e){return r(`uint8clampedarray:`),this.dispatch(Array.prototype.slice.call(e))},_int8array:function(e){return r(`int8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint16array:function(e){return r(`uint16array:`),this.dispatch(Array.prototype.slice.call(e))},_int16array:function(e){return r(`int16array:`),this.dispatch(Array.prototype.slice.call(e))},_uint32array:function(e){return r(`uint32array:`),this.dispatch(Array.prototype.slice.call(e))},_int32array:function(e){return r(`int32array:`),this.dispatch(Array.prototype.slice.call(e))},_float32array:function(e){return r(`float32array:`),this.dispatch(Array.prototype.slice.call(e))},_float64array:function(e){return r(`float64array:`),this.dispatch(Array.prototype.slice.call(e))},_arraybuffer:function(e){return r(`arraybuffer:`),this.dispatch(new Uint8Array(e))},_url:function(e){return r(`url:`+e.toString())},_map:function(t){return r(`map:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_set:function(t){return r(`set:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_file:function(e){return r(`file:`),this.dispatch([e.name,e.size,e.type,e.lastModfied])},_blob:function(){if(e.ignoreUnknown)return r(`[blob]`);throw Error(`Hashing Blob objects is currently not supported
(see https://github.com/puleos/object-hash/issues/26)
Use "options.replacer" or "options.ignoreUnknown"
`)},_domwindow:function(){return r(`domwindow`)},_bigint:function(e){return r(`bigint:`+e.toString())},_process:function(){return r(`process`)},_timer:function(){return r(`timer`)},_pipe:function(){return r(`pipe`)},_tcp:function(){return r(`tcp`)},_udp:function(){return r(`udp`)},_tty:function(){return r(`tty`)},_statwatcher:function(){return r(`statwatcher`)},_securecontext:function(){return r(`securecontext`)},_connection:function(){return r(`connection`)},_zlib:function(){return r(`zlib`)},_context:function(){return r(`context`)},_nodescript:function(){return r(`nodescript`)},_httpparser:function(){return r(`httpparser`)},_dataview:function(){return r(`dataview`)},_signal:function(){return r(`signal`)},_fsevent:function(){return r(`fsevent`)},_tlswrap:function(){return r(`tlswrap`)}}}function y(){return{buf:``,write:function(e){this.buf+=e},end:function(e){this.buf+=e},read:function(){return this.buf}}}n.writeToStream=function(e,t,n){return n===void 0&&(n=t,t={}),v(t=g(e,t),n).dispatch(e)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/fake_9a5aa49d.js`,`/`)},{buffer:3,crypto:5,lYpoI2:11}],2:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){(function(e){var t=typeof Uint8Array<`u`?Uint8Array:Array,n=43,r=47,i=48,a=97,o=65,s=45,c=95;function l(e){return e=e.charCodeAt(0),e===n||e===s?62:e===r||e===c?63:e<i?-1:e<i+10?e-i+26+26:e<o+26?e-o:e<a+26?e-a+26:void 0}e.toByteArray=function(e){var n,r;if(0<e.length%4)throw Error(`Invalid string. Length must be a multiple of 4`);var i=e.length,i=e.charAt(i-2)===`=`?2:+(e.charAt(i-1)===`=`),a=new t(3*e.length/4-i),o=0<i?e.length-4:e.length,s=0;function c(e){a[s++]=e}for(n=0;n<o;n+=4)c((16711680&(r=l(e.charAt(n))<<18|l(e.charAt(n+1))<<12|l(e.charAt(n+2))<<6|l(e.charAt(n+3))))>>16),c((65280&r)>>8),c(255&r);return i==2?c(255&(r=l(e.charAt(n))<<2|l(e.charAt(n+1))>>4)):i==1&&(c((r=l(e.charAt(n))<<10|l(e.charAt(n+1))<<4|l(e.charAt(n+2))>>2)>>8&255),c(255&r)),a},e.fromByteArray=function(e){var t,n,r,i,a=e.length%3,o=``;function s(e){return`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.charAt(e)}for(t=0,r=e.length-a;t<r;t+=3)n=(e[t]<<16)+(e[t+1]<<8)+e[t+2],o+=s((i=n)>>18&63)+s(i>>12&63)+s(i>>6&63)+s(63&i);switch(a){case 1:o=(o+=s((n=e[e.length-1])>>2))+s(n<<4&63)+`==`;break;case 2:o=(o=(o+=s((n=(e[e.length-2]<<8)+e[e.length-1])>>10))+s(n>>4&63))+s(n<<2&63)+`=`}return o}})(n===void 0?this.base64js={}:n)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js`,`/node_modules/gulp-browserify/node_modules/base64-js/lib`)},{buffer:3,lYpoI2:11}],3:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var d=e(`base64-js`),f=e(`ieee754`);function i(e,t,n){if(!(this instanceof i))return new i(e,t,n);var r,a,o,s,c=typeof e;if(t===`base64`&&c==`string`)for(e=(s=e).trim?s.trim():s.replace(/^\s+|\s+$/g,``);e.length%4!=0;)e+=`=`;if(c==`number`)r=te(e);else if(c==`string`)r=i.byteLength(e,t);else{if(c!=`object`)throw Error(`First argument needs to be a number, array or string.`);r=te(e.length)}if(i._useTypedArrays?a=i._augment(new Uint8Array(r)):((a=this).length=r,a._isBuffer=!0),i._useTypedArrays&&typeof e.byteLength==`number`)a._set(e);else if(ne(s=e)||i.isBuffer(s)||s&&typeof s==`object`&&typeof s.length==`number`)for(o=0;o<r;o++)i.isBuffer(e)?a[o]=e.readUInt8(o):a[o]=e[o];else if(c==`string`)a.write(e,0,t);else if(c==`number`&&!i._useTypedArrays&&!n)for(o=0;o<r;o++)a[o]=0;return a}function p(e,t,n,r){return i._charsWritten=j(function(e){for(var t=[],n=0;n<e.length;n++)t.push(255&e.charCodeAt(n));return t}(t),e,n,r)}function m(e,t,n,r){return i._charsWritten=j(function(e){for(var t,n,r=[],i=0;i<e.length;i++)n=e.charCodeAt(i),t=n>>8,n%=256,r.push(n),r.push(t);return r}(t),e,n,r)}function h(e,t,n){var r=``;n=Math.min(e.length,n);for(var i=t;i<n;i++)r+=String.fromCharCode(e[i]);return r}function g(e,t,n,r){r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+1<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(i=e[t],t+1<r&&(i|=e[t+1]<<8)):(i=e[t]<<8,t+1<r&&(i|=e[t+1])),i}function _(e,t,n,r){r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+3<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(t+2<r&&(i=e[t+2]<<16),t+1<r&&(i|=e[t+1]<<8),i|=e[t],t+3<r&&(i+=e[t+3]<<24>>>0)):(t+1<r&&(i=e[t+1]<<16),t+2<r&&(i|=e[t+2]<<8),t+3<r&&(i|=e[t+3]),i+=e[t]<<24>>>0),i}function v(e,t,n,r){if(r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+1<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=g(e,t,n,!0),32768&r?-1*(65535-r+1):r}function y(e,t,n,r){if(r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+3<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=_(e,t,n,!0),2147483648&r?-1*(4294967295-r+1):r}function b(e,t,n,r){return r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t+3<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,23,4)}function x(e,t,n,r){return r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t+7<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,52,8)}function S(e,t,n,r,i){if(i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+1<e.length,`trying to write beyond buffer length`),ae(t,65535)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,2);a<o;a++)e[n+a]=(t&255<<8*(r?a:1-a))>>>8*(r?a:1-a)}function C(e,t,n,r,i){if(i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+3<e.length,`trying to write beyond buffer length`),ae(t,4294967295)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,4);a<o;a++)e[n+a]=t>>>8*(r?a:3-a)&255}function w(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+1<e.length,`Trying to write beyond buffer length`),oe(t,32767,-32768)),e.length<=n||S(e,0<=t?t:65535+t+1,n,r,i)}function T(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+3<e.length,`Trying to write beyond buffer length`),oe(t,2147483647,-2147483648)),e.length<=n||C(e,0<=t?t:4294967295+t+1,n,r,i)}function E(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+3<e.length,`Trying to write beyond buffer length`),se(t,34028234663852886e22,-34028234663852886e22)),e.length<=n||f.write(e,t,n,r,23,4)}function ee(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+7<e.length,`Trying to write beyond buffer length`),se(t,17976931348623157e292,-17976931348623157e292)),e.length<=n||f.write(e,t,n,r,52,8)}n.Buffer=i,n.SlowBuffer=i,n.INSPECT_MAX_BYTES=50,i.poolSize=8192,i._useTypedArrays=function(){try{var e=new Uint8Array(new ArrayBuffer(0));return e.foo=function(){return 42},e.foo()===42&&typeof e.subarray==`function`}catch{return!1}}(),i.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`binary`:case`base64`:case`raw`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},i.isBuffer=function(e){return!(e==null||!e._isBuffer)},i.byteLength=function(e,t){var n;switch(e+=``,t||`utf8`){case`hex`:n=e.length/2;break;case`utf8`:case`utf-8`:n=re(e).length;break;case`ascii`:case`binary`:case`raw`:n=e.length;break;case`base64`:n=A(e).length;break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:n=2*e.length;break;default:throw Error(`Unknown encoding`)}return n},i.concat=function(e,t){if(M(ne(e),`Usage: Buffer.concat(list, [totalLength])
list should be an Array.`),e.length===0)return new i(0);if(e.length===1)return e[0];if(typeof t!=`number`)for(a=t=0;a<e.length;a++)t+=e[a].length;for(var n=new i(t),r=0,a=0;a<e.length;a++){var o=e[a];o.copy(n,r),r+=o.length}return n},i.prototype.write=function(e,t,n,r){isFinite(t)?isFinite(n)||(r=n,n=void 0):(l=r,r=t,t=n,n=l),t=Number(t)||0;var a,o,s,c,l=this.length-t;switch((!n||l<(n=Number(n)))&&(n=l),r=String(r||`utf8`).toLowerCase()){case`hex`:a=function(e,t,n,r){n=Number(n)||0;var a=e.length-n;(!r||a<(r=Number(r)))&&(r=a),M((a=t.length)%2==0,`Invalid hex string`),a/2<r&&(r=a/2);for(var o=0;o<r;o++){var s=parseInt(t.substr(2*o,2),16);M(!isNaN(s),`Invalid hex string`),e[n+o]=s}return i._charsWritten=2*o,o}(this,e,t,n);break;case`utf8`:case`utf-8`:o=this,s=t,c=n,a=i._charsWritten=j(re(e),o,s,c);break;case`ascii`:case`binary`:a=p(this,e,t,n);break;case`base64`:o=this,s=t,c=n,a=i._charsWritten=j(A(e),o,s,c);break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:a=m(this,e,t,n);break;default:throw Error(`Unknown encoding`)}return a},i.prototype.toString=function(e,t,n){var r,i,a,o,s=this;if(e=String(e||`utf8`).toLowerCase(),t=Number(t)||0,(n=n===void 0?s.length:Number(n))===t)return``;switch(e){case`hex`:r=function(e,t,n){var r=e.length;(!t||t<0)&&(t=0),(!n||n<0||r<n)&&(n=r);for(var i=``,a=t;a<n;a++)i+=k(e[a]);return i}(s,t,n);break;case`utf8`:case`utf-8`:r=function(e,t,n){var r=``,i=``;n=Math.min(e.length,n);for(var a=t;a<n;a++)e[a]<=127?(r+=ie(i)+String.fromCharCode(e[a]),i=``):i+=`%`+e[a].toString(16);return r+ie(i)}(s,t,n);break;case`ascii`:case`binary`:r=h(s,t,n);break;case`base64`:i=s,o=n,r=(a=t)===0&&o===i.length?d.fromByteArray(i):d.fromByteArray(i.slice(a,o));break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:r=function(e,t,n){for(var r=e.slice(t,n),i=``,a=0;a<r.length;a+=2)i+=String.fromCharCode(r[a]+256*r[a+1]);return i}(s,t,n);break;default:throw Error(`Unknown encoding`)}return r},i.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}},i.prototype.copy=function(e,t,n,r){if(t||=0,(r=r||r===0?r:this.length)!==(n||=0)&&e.length!==0&&this.length!==0){M(n<=r,`sourceEnd < sourceStart`),M(0<=t&&t<e.length,`targetStart out of bounds`),M(0<=n&&n<this.length,`sourceStart out of bounds`),M(0<=r&&r<=this.length,`sourceEnd out of bounds`),r>this.length&&(r=this.length);var a=(r=e.length-t<r-n?e.length-t+n:r)-n;if(a<100||!i._useTypedArrays)for(var o=0;o<a;o++)e[o+t]=this[o+n];else e._set(this.subarray(n,n+a),t)}},i.prototype.slice=function(e,t){var n=this.length;if(e=O(e,n,0),t=O(t,n,n),i._useTypedArrays)return i._augment(this.subarray(e,t));for(var r=t-e,a=new i(r,void 0,!0),o=0;o<r;o++)a[o]=this[o+e];return a},i.prototype.get=function(e){return console.log(`.get() is deprecated. Access using array indexes instead.`),this.readUInt8(e)},i.prototype.set=function(e,t){return console.log(`.set() is deprecated. Access using array indexes instead.`),this.writeUInt8(e,t)},i.prototype.readUInt8=function(e,t){if(t||(M(e!=null,`missing offset`),M(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return this[e]},i.prototype.readUInt16LE=function(e,t){return g(this,e,!0,t)},i.prototype.readUInt16BE=function(e,t){return g(this,e,!1,t)},i.prototype.readUInt32LE=function(e,t){return _(this,e,!0,t)},i.prototype.readUInt32BE=function(e,t){return _(this,e,!1,t)},i.prototype.readInt8=function(e,t){if(t||(M(e!=null,`missing offset`),M(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return 128&this[e]?-1*(255-this[e]+1):this[e]},i.prototype.readInt16LE=function(e,t){return v(this,e,!0,t)},i.prototype.readInt16BE=function(e,t){return v(this,e,!1,t)},i.prototype.readInt32LE=function(e,t){return y(this,e,!0,t)},i.prototype.readInt32BE=function(e,t){return y(this,e,!1,t)},i.prototype.readFloatLE=function(e,t){return b(this,e,!0,t)},i.prototype.readFloatBE=function(e,t){return b(this,e,!1,t)},i.prototype.readDoubleLE=function(e,t){return x(this,e,!0,t)},i.prototype.readDoubleBE=function(e,t){return x(this,e,!1,t)},i.prototype.writeUInt8=function(e,t,n){n||(M(e!=null,`missing value`),M(t!=null,`missing offset`),M(t<this.length,`trying to write beyond buffer length`),ae(e,255)),t>=this.length||(this[t]=e)},i.prototype.writeUInt16LE=function(e,t,n){S(this,e,t,!0,n)},i.prototype.writeUInt16BE=function(e,t,n){S(this,e,t,!1,n)},i.prototype.writeUInt32LE=function(e,t,n){C(this,e,t,!0,n)},i.prototype.writeUInt32BE=function(e,t,n){C(this,e,t,!1,n)},i.prototype.writeInt8=function(e,t,n){n||(M(e!=null,`missing value`),M(t!=null,`missing offset`),M(t<this.length,`Trying to write beyond buffer length`),oe(e,127,-128)),t>=this.length||(0<=e?this.writeUInt8(e,t,n):this.writeUInt8(255+e+1,t,n))},i.prototype.writeInt16LE=function(e,t,n){w(this,e,t,!0,n)},i.prototype.writeInt16BE=function(e,t,n){w(this,e,t,!1,n)},i.prototype.writeInt32LE=function(e,t,n){T(this,e,t,!0,n)},i.prototype.writeInt32BE=function(e,t,n){T(this,e,t,!1,n)},i.prototype.writeFloatLE=function(e,t,n){E(this,e,t,!0,n)},i.prototype.writeFloatBE=function(e,t,n){E(this,e,t,!1,n)},i.prototype.writeDoubleLE=function(e,t,n){ee(this,e,t,!0,n)},i.prototype.writeDoubleBE=function(e,t,n){ee(this,e,t,!1,n)},i.prototype.fill=function(e,t,n){if(t||=0,n||=this.length,M(typeof(e=typeof(e||=0)==`string`?e.charCodeAt(0):e)==`number`&&!isNaN(e),`value is not a number`),M(t<=n,`end < start`),n!==t&&this.length!==0){M(0<=t&&t<this.length,`start out of bounds`),M(0<=n&&n<=this.length,`end out of bounds`);for(var r=t;r<n;r++)this[r]=e}},i.prototype.inspect=function(){for(var e=[],t=this.length,r=0;r<t;r++)if(e[r]=k(this[r]),r===n.INSPECT_MAX_BYTES){e[r+1]=`...`;break}return`<Buffer `+e.join(` `)+`>`},i.prototype.toArrayBuffer=function(){if(typeof Uint8Array>`u`)throw Error(`Buffer.toArrayBuffer not supported in this browser`);if(i._useTypedArrays)return new i(this).buffer;for(var e=new Uint8Array(this.length),t=0,n=e.length;t<n;t+=1)e[t]=this[t];return e.buffer};var D=i.prototype;function O(e,t,n){return typeof e==`number`?t<=(e=~~e)?t:0<=e||0<=(e+=t)?e:0:n}function te(e){return(e=~~Math.ceil(+e))<0?0:e}function ne(e){return(Array.isArray||function(e){return Object.prototype.toString.call(e)===`[object Array]`})(e)}function k(e){return e<16?`0`+e.toString(16):e.toString(16)}function re(e){for(var t=[],n=0;n<e.length;n++){var r=e.charCodeAt(n);if(r<=127)t.push(e.charCodeAt(n));else for(var i=n,a=(55296<=r&&r<=57343&&n++,encodeURIComponent(e.slice(i,n+1)).substr(1).split(`%`)),o=0;o<a.length;o++)t.push(parseInt(a[o],16))}return t}function A(e){return d.toByteArray(e)}function j(e,t,n,r){for(var i=0;i<r&&!(i+n>=t.length||i>=e.length);i++)t[i+n]=e[i];return i}function ie(e){try{return decodeURIComponent(e)}catch{return`�`}}function ae(e,t){M(typeof e==`number`,`cannot write a non-number as a number`),M(0<=e,`specified a negative value for writing an unsigned value`),M(e<=t,`value is larger than maximum value for type`),M(Math.floor(e)===e,`value has a fractional component`)}function oe(e,t,n){M(typeof e==`number`,`cannot write a non-number as a number`),M(e<=t,`value larger than maximum allowed value`),M(n<=e,`value smaller than minimum allowed value`),M(Math.floor(e)===e,`value has a fractional component`)}function se(e,t,n){M(typeof e==`number`,`cannot write a non-number as a number`),M(e<=t,`value larger than maximum allowed value`),M(n<=e,`value smaller than minimum allowed value`)}function M(e,t){if(!e)throw Error(t||`Failed assertion`)}i._augment=function(e){return e._isBuffer=!0,e._get=e.get,e._set=e.set,e.get=D.get,e.set=D.set,e.write=D.write,e.toString=D.toString,e.toLocaleString=D.toString,e.toJSON=D.toJSON,e.copy=D.copy,e.slice=D.slice,e.readUInt8=D.readUInt8,e.readUInt16LE=D.readUInt16LE,e.readUInt16BE=D.readUInt16BE,e.readUInt32LE=D.readUInt32LE,e.readUInt32BE=D.readUInt32BE,e.readInt8=D.readInt8,e.readInt16LE=D.readInt16LE,e.readInt16BE=D.readInt16BE,e.readInt32LE=D.readInt32LE,e.readInt32BE=D.readInt32BE,e.readFloatLE=D.readFloatLE,e.readFloatBE=D.readFloatBE,e.readDoubleLE=D.readDoubleLE,e.readDoubleBE=D.readDoubleBE,e.writeUInt8=D.writeUInt8,e.writeUInt16LE=D.writeUInt16LE,e.writeUInt16BE=D.writeUInt16BE,e.writeUInt32LE=D.writeUInt32LE,e.writeUInt32BE=D.writeUInt32BE,e.writeInt8=D.writeInt8,e.writeInt16LE=D.writeInt16LE,e.writeInt16BE=D.writeInt16BE,e.writeInt32LE=D.writeInt32LE,e.writeInt32BE=D.writeInt32BE,e.writeFloatLE=D.writeFloatLE,e.writeFloatBE=D.writeFloatBE,e.writeDoubleLE=D.writeDoubleLE,e.writeDoubleBE=D.writeDoubleBE,e.fill=D.fill,e.inspect=D.inspect,e.toArrayBuffer=D.toArrayBuffer,e}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/buffer/index.js`,`/node_modules/gulp-browserify/node_modules/buffer`)},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=4,f=new i(d);f.fill(0),t.exports={hash:function(e,t,n,r){for(var a=t(function(e,t){e.length%d!=0&&(n=e.length+(d-e.length%d),e=i.concat([e,f],n));for(var n,r=[],a=t?e.readInt32BE:e.readInt32LE,o=0;o<e.length;o+=d)r.push(a.call(e,o));return r}(e=i.isBuffer(e)?e:new i(e),r),8*e.length),t=r,o=new i(n),s=t?o.writeInt32BE:o.writeInt32LE,c=0;c<a.length;c++)s.call(o,a[c],4*c,!0);return o}}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],5:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=e(`./sha`),f=e(`./sha256`),p=e(`./rng`),m={sha1:d,sha256:f,md5:e(`./md5`)},h=64,g=new i(h);function _(e,t){var n=m[e||=`sha1`],r=[];return n||v(`algorithm:`,e,`is not yet supported`),{update:function(e){return i.isBuffer(e)||(e=new i(e)),r.push(e),e.length,this},digest:function(e){var a=i.concat(r),a=t?function(e,t,n){i.isBuffer(t)||(t=new i(t)),i.isBuffer(n)||(n=new i(n)),t.length>h?t=e(t):t.length<h&&(t=i.concat([t,g],h));for(var r=new i(h),a=new i(h),o=0;o<h;o++)r[o]=54^t[o],a[o]=92^t[o];return n=e(i.concat([r,n])),e(i.concat([a,n]))}(n,t,a):n(a);return r=null,e?a.toString(e):a}}}function v(){var e=[].slice.call(arguments).join(` `);throw Error([e,`we accept pull requests`,`http://github.com/dominictarr/crypto-browserify`].join(`
`))}g.fill(0),n.createHash=function(e){return _(e)},n.createHmac=_,n.randomBytes=function(e,t){if(!t||!t.call)return new i(p(e));try{t.call(this,void 0,new i(p(e)))}catch(e){t(e)}};var y,b=[`createCredentials`,`createCipher`,`createCipheriv`,`createDecipher`,`createDecipheriv`,`createSign`,`createVerify`,`createDiffieHellman`,`pbkdf2`],x=function(e){n[e]=function(){v(`sorry,`,e,`is not implemented yet`)}};for(y in b)x(b[y],y)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;for(var n=1732584193,r=-271733879,i=-1732584194,a=271733878,o=0;o<e.length;o+=16){var s=n,c=r,l=i,u=a,n=m(n,r,i,a,e[o+0],7,-680876936),a=m(a,n,r,i,e[o+1],12,-389564586),i=m(i,a,n,r,e[o+2],17,606105819),r=m(r,i,a,n,e[o+3],22,-1044525330);n=m(n,r,i,a,e[o+4],7,-176418897),a=m(a,n,r,i,e[o+5],12,1200080426),i=m(i,a,n,r,e[o+6],17,-1473231341),r=m(r,i,a,n,e[o+7],22,-45705983),n=m(n,r,i,a,e[o+8],7,1770035416),a=m(a,n,r,i,e[o+9],12,-1958414417),i=m(i,a,n,r,e[o+10],17,-42063),r=m(r,i,a,n,e[o+11],22,-1990404162),n=m(n,r,i,a,e[o+12],7,1804603682),a=m(a,n,r,i,e[o+13],12,-40341101),i=m(i,a,n,r,e[o+14],17,-1502002290),n=h(n,r=m(r,i,a,n,e[o+15],22,1236535329),i,a,e[o+1],5,-165796510),a=h(a,n,r,i,e[o+6],9,-1069501632),i=h(i,a,n,r,e[o+11],14,643717713),r=h(r,i,a,n,e[o+0],20,-373897302),n=h(n,r,i,a,e[o+5],5,-701558691),a=h(a,n,r,i,e[o+10],9,38016083),i=h(i,a,n,r,e[o+15],14,-660478335),r=h(r,i,a,n,e[o+4],20,-405537848),n=h(n,r,i,a,e[o+9],5,568446438),a=h(a,n,r,i,e[o+14],9,-1019803690),i=h(i,a,n,r,e[o+3],14,-187363961),r=h(r,i,a,n,e[o+8],20,1163531501),n=h(n,r,i,a,e[o+13],5,-1444681467),a=h(a,n,r,i,e[o+2],9,-51403784),i=h(i,a,n,r,e[o+7],14,1735328473),n=g(n,r=h(r,i,a,n,e[o+12],20,-1926607734),i,a,e[o+5],4,-378558),a=g(a,n,r,i,e[o+8],11,-2022574463),i=g(i,a,n,r,e[o+11],16,1839030562),r=g(r,i,a,n,e[o+14],23,-35309556),n=g(n,r,i,a,e[o+1],4,-1530992060),a=g(a,n,r,i,e[o+4],11,1272893353),i=g(i,a,n,r,e[o+7],16,-155497632),r=g(r,i,a,n,e[o+10],23,-1094730640),n=g(n,r,i,a,e[o+13],4,681279174),a=g(a,n,r,i,e[o+0],11,-358537222),i=g(i,a,n,r,e[o+3],16,-722521979),r=g(r,i,a,n,e[o+6],23,76029189),n=g(n,r,i,a,e[o+9],4,-640364487),a=g(a,n,r,i,e[o+12],11,-421815835),i=g(i,a,n,r,e[o+15],16,530742520),n=_(n,r=g(r,i,a,n,e[o+2],23,-995338651),i,a,e[o+0],6,-198630844),a=_(a,n,r,i,e[o+7],10,1126891415),i=_(i,a,n,r,e[o+14],15,-1416354905),r=_(r,i,a,n,e[o+5],21,-57434055),n=_(n,r,i,a,e[o+12],6,1700485571),a=_(a,n,r,i,e[o+3],10,-1894986606),i=_(i,a,n,r,e[o+10],15,-1051523),r=_(r,i,a,n,e[o+1],21,-2054922799),n=_(n,r,i,a,e[o+8],6,1873313359),a=_(a,n,r,i,e[o+15],10,-30611744),i=_(i,a,n,r,e[o+6],15,-1560198380),r=_(r,i,a,n,e[o+13],21,1309151649),n=_(n,r,i,a,e[o+4],6,-145523070),a=_(a,n,r,i,e[o+11],10,-1120210379),i=_(i,a,n,r,e[o+2],15,718787259),r=_(r,i,a,n,e[o+9],21,-343485551),n=v(n,s),r=v(r,c),i=v(i,l),a=v(a,u)}return[n,r,i,a]}function p(e,t,n,r,i,a){return v((t=v(v(t,e),v(r,a)))<<i|t>>>32-i,n)}function m(e,t,n,r,i,a,o){return p(t&n|~t&r,e,t,i,a,o)}function h(e,t,n,r,i,a,o){return p(t&r|n&~r,e,t,i,a,o)}function g(e,t,n,r,i,a,o){return p(t^n^r,e,t,i,a,o)}function _(e,t,n,r,i,a,o){return p(n^(t|~r),e,t,i,a,o)}function v(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}t.exports=function(e){return d.hash(e,f,16)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u;t.exports=u||function(e){for(var t,n=Array(e),r=0;r<e;r++)!(3&r)&&(t=4294967296*Math.random()),n[r]=t>>>((3&r)<<3)&255;return n}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],8:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var n,r,i,a=Array(80),o=1732584193,s=-271733879,c=-1732584194,l=271733878,u=-1009589776,d=0;d<e.length;d+=16){for(var f=o,h=s,g=c,_=l,v=u,y=0;y<80;y++){a[y]=y<16?e[d+y]:m(a[y-3]^a[y-8]^a[y-14]^a[y-16],1);var b=p(p(m(o,5),(b=s,r=c,i=l,(n=y)<20?b&r|~b&i:!(n<40)&&n<60?b&r|b&i|r&i:b^r^i)),p(p(u,a[y]),(n=y)<20?1518500249:n<40?1859775393:n<60?-1894007588:-899497514)),u=l,l=c,c=m(s,30),s=o,o=b}o=p(o,f),s=p(s,h),c=p(c,g),l=p(l,_),u=p(u,v)}return[o,s,c,l,u]}function p(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function m(e,t){return e<<t|e>>>32-t}t.exports=function(e){return d.hash(e,f,20,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){function d(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function f(e,t){var n,r=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],i=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],a=Array(64);e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var o,s,c=0;c<e.length;c+=16){for(var l=i[0],u=i[1],f=i[2],p=i[3],g=i[4],_=i[5],v=i[6],y=i[7],b=0;b<64;b++)a[b]=b<16?e[b+c]:d(d(d((s=a[b-2],m(s,17)^m(s,19)^h(s,10)),a[b-7]),(s=a[b-15],m(s,7)^m(s,18)^h(s,3))),a[b-16]),n=d(d(d(d(y,m(s=g,6)^m(s,11)^m(s,25)),g&_^~g&v),r[b]),a[b]),o=d(m(o=l,2)^m(o,13)^m(o,22),l&u^l&f^u&f),y=v,v=_,_=g,g=d(p,n),p=f,f=u,u=l,l=d(n,o);i[0]=d(l,i[0]),i[1]=d(u,i[1]),i[2]=d(f,i[2]),i[3]=d(p,i[3]),i[4]=d(g,i[4]),i[5]=d(_,i[5]),i[6]=d(v,i[6]),i[7]=d(y,i[7])}return i}var p=e(`./helpers`),m=function(e,t){return e>>>t|e<<32-t},h=function(e,t){return e>>>t};t.exports=function(e){return p.hash(e,f,32,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){n.read=function(e,t,n,r,i){var a,o,s=8*i-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,i=e[t+d];for(d+=f,a=i&(1<<-u)-1,i>>=-u,u+=s;0<u;a=256*a+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;0<u;o=256*o+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else{if(a===c)return o?NaN:1/0*(i?-1:1);o+=2**r,a-=l}return(i?-1:1)*o*2**(a-r)},n.write=function(e,t,n,r,i,a){var o,s,c=8*a-i-1,l=(1<<c)-1,u=l>>1,d=i===23?2**-24-2**-77:0,f=r?0:a-1,p=r?1:-1,a=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=l):(o=Math.floor(Math.log(t)/Math.LN2),t*(r=2**-o)<1&&(o--,r*=2),2<=(t+=1<=o+u?d/r:d*2**(1-u))*r&&(o++,r/=2),l<=o+u?(s=0,o=l):1<=o+u?(s=(t*r-1)*2**i,o+=u):(s=t*2**(u-1)*2**i,o=0));8<=i;e[n+f]=255&s,f+=p,s/=256,i-=8);for(o=o<<i|s,c+=i;0<c;e[n+f]=255&o,f+=p,o/=256,c-=8);e[n+f-p]|=128*a}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/ieee754/index.js`,`/node_modules/gulp-browserify/node_modules/ieee754`)},{buffer:3,lYpoI2:11}],11:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u,d,f;function p(){}(e=t.exports={}).nextTick=(d=typeof window<`u`&&window.setImmediate,f=typeof window<`u`&&window.postMessage&&window.addEventListener,d?function(e){return window.setImmediate(e)}:f?(u=[],window.addEventListener(`message`,function(e){var t=e.source;t!==window&&t!==null||e.data!==`process-tick`||(e.stopPropagation(),0<u.length&&u.shift()())},!0),function(e){u.push(e),window.postMessage(`process-tick`,`*`)}):function(e){setTimeout(e,0)}),e.title=`browser`,e.browser=!0,e.env={},e.argv=[],e.on=p,e.addListener=p,e.once=p,e.off=p,e.removeListener=p,e.removeAllListeners=p,e.emit=p,e.binding=function(e){throw Error(`process.binding is not supported`)},e.cwd=function(){return`/`},e.chdir=function(e){throw Error(`process.chdir is not supported`)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/process/browser.js`,`/node_modules/gulp-browserify/node_modules/process`)},{buffer:3,lYpoI2:11}]},{},[1])(1)})}))(),1);L(),L(),L();var Nm=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Pm=e=>Array.isArray(e)?[...e]:Nm(e)?F({},e):{};function Fm(e,t,n){let r=t.split(`.`),i=F({},e),a=i;for(let e=0;e<r.length;e++){let[t,i]=r[e].replace(`]`,``).split(`[`),o=e===r.length-1;if(i!==void 0){a[t]=Array.isArray(a[t])?[...a[t]]:[];let e=Number(i);if(o){a[t][e]=n;continue}a[t][e]=Pm(a[t][e]),a=a[t][e]}else o?a[t]=n:(a[t]=Pm(a[t]),a=a[t])}return i}L(),L();var Im={Button:`_Button_oe4qj_1`,"Button--medium":`_Button--medium_oe4qj_34`,"Button--large":`_Button--large_oe4qj_62`,"Button-icon":`_Button-icon_oe4qj_89`,"Button--primary":`_Button--primary_oe4qj_93`,"Button--disabled":`_Button--disabled_oe4qj_123`,"Button--secondary":`_Button--secondary_oe4qj_135`,"Button--flush":`_Button--flush_oe4qj_171`,"Button--fullWidth":`_Button--fullWidth_oe4qj_179`,"Button-spinner":`_Button-spinner_oe4qj_184`};L();var Lm=/^(data-.*)$/,Rm=e=>{let t={};for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&Lm.test(n)&&(t[n]=e[n]);return t},zm=R(`Button`,Im),Bm=e=>{var t=e,{children:n,href:r,onClick:i,variant:a=`primary`,type:o,disabled:s,tabIndex:c,newTab:l,fullWidth:u,icon:d,size:f=`medium`,loading:p=!1}=t,m=ut(t,[`children`,`href`,`onClick`,`variant`,`type`,`disabled`,`tabIndex`,`newTab`,`fullWidth`,`icon`,`size`,`loading`]);let[h,g]=(0,z.useState)(p);(0,z.useEffect)(()=>g(p),[p]);let _=r?`a`:o?`button`:`span`,v=Rm(m);return(0,B.jsxs)(_,I(F({className:zm({primary:a===`primary`,secondary:a===`secondary`,disabled:s,fullWidth:u,[f]:!0}),onClick:e=>{i&&(g(!0),Promise.resolve(i(e)).then(()=>{g(!1)}))},type:o,disabled:s||h,tabIndex:c,target:l?`_blank`:void 0,rel:l?`noreferrer`:void 0,href:r},v),{children:[d&&(0,B.jsx)(`div`,{className:zm(`icon`),children:d}),n,h&&(0,B.jsx)(`div`,{className:zm(`spinner`),children:(0,B.jsx)(ue,{size:14})})]}))};L(),L();var Vm={InputWrapper:`_InputWrapper_1e4q5_2`,"Input-label":`_Input-label_1e4q5_21`,"Input-labelIcon":`_Input-labelIcon_1e4q5_33`,"Input-disabledIcon":`_Input-disabledIcon_1e4q5_40`,"Input-labelEndIcon":`_Input-labelEndIcon_1e4q5_45`,"Input-input":`_Input-input_1e4q5_56`,"Input-select":`_Input-select_1e4q5_88`,"Input-selectIcon":`_Input-selectIcon_1e4q5_98`,Input:`_Input_1e4q5_2`,"Input--readOnly":`_Input--readOnly_1e4q5_138`,"Input-radioGroupItems":`_Input-radioGroupItems_1e4q5_177`,"Input-radio":`_Input-radio_1e4q5_177`,"Input-radioInner":`_Input-radioInner_1e4q5_206`,"Input-radioInput":`_Input-radioInput_1e4q5_288`,"Input-checkboxGroupItems":`_Input-checkboxGroupItems_1e4q5_318`,"Input-checkbox":`_Input-checkbox_1e4q5_318`,"Input-checkboxInput":`_Input-checkboxInput_1e4q5_338`},Hm=R(`Input`,Vm),Um=({children:e,icon:t,endIcon:n,label:r,el:i=`label`,readOnly:a,className:o})=>{let s=i,c=A(`field-readonly`);return(0,B.jsxs)(s,{className:o,children:[(0,B.jsxs)(`div`,{className:Hm(`label`),children:[t?(0,B.jsx)(`div`,{className:Hm(`labelIcon`),children:t}):(0,B.jsx)(B.Fragment,{}),r,a&&(0,B.jsx)(`div`,{className:Hm(`disabledIcon`),title:c,children:(0,B.jsx)(be,{size:`12`})}),n?(0,B.jsx)(`div`,{className:Hm(`labelEndIcon`),children:n}):(0,B.jsx)(B.Fragment,{})]}),e]})},Wm=({children:e,icon:t,endIcon:n,label:r,el:i=`label`,readOnly:a})=>{let o=N(e=>e.overrides),s=(0,z.useMemo)(()=>o.fieldLabel||Um,[o]);return r?(0,B.jsx)(s,{label:r,icon:t,endIcon:n,className:Hm({readOnly:a}),readOnly:a,el:i,children:e}):(0,B.jsx)(B.Fragment,{children:e})};L(),L();var Gm=(...e)=>[...e].filter(Boolean).join(` `);L();var Km=()=>{if(z.useId!==void 0)return z.useId();let[e]=(0,z.useState)(pe());return e};L();var qm={"FieldGroup-box":`_FieldGroup-box_gwfyv_1`,"FieldGroup-box--card":`_FieldGroup-box--card_gwfyv_9`,"FieldGroup-fieldset":`_FieldGroup-fieldset_gwfyv_16`,"FieldGroup-box--flush":`_FieldGroup-box--flush_gwfyv_42`,"FieldGroup--collapsed":`_FieldGroup--collapsed_gwfyv_85`,"FieldGroup--expanded":`_FieldGroup--expanded_gwfyv_90`,"FieldGroup-toggle":`_FieldGroup-toggle_gwfyv_94`,"FieldGroup--flush":`_FieldGroup--flush_gwfyv_119`,"FieldGroup-toggleIcon":`_FieldGroup-toggleIcon_gwfyv_138`};L();var Jm=({fieldGroupKey:e,defaultExpanded:t=!1})=>{let n=N(e=>e.dispatch),r=xe(),i=N(t=>t.state.ui.expandedFieldGroups[e]),[a,o]=(0,z.useState)(t);return{expanded:r?i??t:a,toggleExpanded:(0,z.useCallback)(()=>{r?n({type:`setUi`,ui:n=>({expandedFieldGroups:I(F({},n.expandedFieldGroups),{[e]:!(n.expandedFieldGroups[e]??t)})})}):o(e=>!e)},[r,n,e,t]),unsetExpanded:(0,z.useCallback)(()=>{r&&n({type:`setUi`,ui:t=>{let n=F({},t.expandedFieldGroups);return delete n[e],{expandedFieldGroups:n}}})},[r,n,e])}},Ym=R(`FieldGroup`,qm),Xm=R(`FieldGroup-box`,qm),Zm=({variant:e=`flush`,collapsible:t=!1,label:n,icon:r,children:i,Label:a=Wm,readOnly:o,expanded:s=!1,onToggle:c})=>{let l=Km();if(!z.Children.toArray(i).some(e=>typeof e!=`string`||e.trim()!==``))return null;let u=(0,B.jsx)(`div`,{id:l,className:Xm({flush:e===`flush`,card:e===`card`}),children:(0,B.jsx)(`fieldset`,{className:Ym(`fieldset`),children:i})});if(t){let t=(0,B.jsx)(`span`,{className:Ym(`toggleIcon`),children:(0,B.jsx)(Me,{size:16})});return(0,B.jsxs)(`div`,{className:Ym({collapsed:!s,expanded:s,flush:e===`flush`}),"data-puck-field-group-collapsible":!0,children:[(0,B.jsx)(`button`,{type:`button`,className:Ym(`toggle`),"aria-expanded":s,"aria-controls":s?l:void 0,onClick:()=>c?.(!s),children:n?(0,B.jsx)(Wm,{label:n,icon:r,endIcon:t,el:`div`,readOnly:o}):(0,B.jsx)(Um,{label:``,icon:r,endIcon:t,el:`div`,readOnly:o})}),s&&u]})}return(0,B.jsx)(`div`,{className:Ym({flush:e===`flush`}),children:(0,B.jsx)(a,{label:n,icon:r,el:`div`,readOnly:o,children:u})})},Qm=({children:e,className:t,collapsible:n=!1})=>(0,B.jsx)(`div`,{className:Gm(Ym(`item`),t),"data-puck-field-group-collapsible":n||void 0,children:e});L(),L(),L(),L(),L();var $m={ArrayField:`_ArrayField_xob4n_5`,"ArrayField--isDraggingFrom":`_ArrayField--isDraggingFrom_xob4n_30`,"ArrayField-addButton":`_ArrayField-addButton_xob4n_38`,"ArrayField--hasItems":`_ArrayField--hasItems_xob4n_58`,"ArrayField-inner":`_ArrayField-inner_xob4n_93`,ArrayFieldItem:`_ArrayFieldItem_xob4n_101`,"ArrayFieldItem--isDragging":`_ArrayFieldItem--isDragging_xob4n_110`,"ArrayFieldItem--isExpanded":`_ArrayFieldItem--isExpanded_xob4n_114`,"ArrayFieldItem-summary":`_ArrayFieldItem-summary_xob4n_132`,"ArrayFieldItem--noFields":`_ArrayFieldItem--noFields_xob4n_167`,"ArrayField--addDisabled":`_ArrayField--addDisabled_xob4n_176`,"ArrayFieldItem-body":`_ArrayFieldItem-body_xob4n_228`,"ArrayFieldItem-fieldset":`_ArrayFieldItem-fieldset_xob4n_237`,"ArrayFieldItem-rhs":`_ArrayFieldItem-rhs_xob4n_253`,"ArrayFieldItem-actions":`_ArrayFieldItem-actions_xob4n_259`};L(),L();function eh(e,t){let n=(0,z.useContext)(e);if(!n)throw Error(`useContextStore must be used inside context`);return k(n,It(t))}function th(e){return({children:t,value:n})=>{let[r]=(0,z.useState)(()=>We(()=>n));return(0,B.jsx)(e.Provider,{value:r,children:t})}}function nh(e){let t=(0,z.createContext)(We(Ke(()=>e)));return{ctx:t,Provider:th(t)}}var rh=nh({}),ih=()=>(0,z.useContext)(rh.ctx);function ah(e){let t=(0,z.useContext)(rh.ctx);if(!t)throw Error(`useContextStore must be used inside context`);return k(t,It(e))}L(),L();var oh=R(`DragIcon`,{DragIcon:`_DragIcon_5e515_1`,"DragIcon--disabled":`_DragIcon--disabled_5e515_10`}),sh=({isDragDisabled:e})=>(0,B.jsx)(`div`,{className:oh({disabled:e}),children:(0,B.jsx)(`svg`,{viewBox:`0 0 20 20`,width:`12`,fill:`currentColor`,children:(0,B.jsx)(`path`,{d:`M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z`})})});L(),L(),L();var ch=e=>{let{event:t,source:n}=e,r=t?.target??null;return!!(n?.handle&&fc(r)&&n.handle.contains(r))},{Delay:lh,Distance:uh}=Hu,dh=[new lh({value:200,tolerance:10})],fh=[new lh({value:200,tolerance:10}),new uh({value:5})],ph=({other:e=fh,mouse:t,touch:n=dh,activatorElements:r}={touch:dh,other:fh})=>{let[i]=(0,z.useState)(()=>[Ku.configure({activatorElements:r,activationConstraints(r,i){let{pointerType:a}=r;return a===`mouse`&&ch({event:r,source:i})?typeof t==`function`?t(r,i):t:a===`touch`?typeof n==`function`?n(r,i):n:typeof e==`function`?e(r,i):e}})]);return i};L(),L(),L();var mh=`increasing`,hh=(e,t)=>{let{dragOperation:n,droppable:r}=e,{shape:i}=r,{position:a}=n,o=n.shape?.current;if(!o||!i)return null;let s=i.center,c=Math.sqrt((s.x-t.x)**2+(s.y-t.y)**2),l=Math.sqrt((s.x-a.current.x)**2+(s.y-a.current.y)**2);return mh=l===c?mh:l<c?`decreasing`:`increasing`,o.center,r.id.toString(),mh===`decreasing`?{id:r.id,value:1,type:Sa.Collision}:null};L();var gh=(e,t)=>e===`dynamic`?Math.abs(t.y)>Math.abs(t.x)?t.y===0?null:t.y>0?`down`:`up`:t.x===0?null:t.x>0?`right`:`left`:e===`x`?t.x===0?null:t.x>0?`right`:`left`:t.y===0?null:t.y>0?`down`:`up`;L();var _h=(e,t,n,r=0)=>{let i=e.boundingRectangle,a=t.center;if(n===`down`){let e=r*t.boundingRectangle.height;return i.bottom>=a.y+e}if(n===`up`){let e=r*t.boundingRectangle.height;return i.top<a.y-e}if(n===`left`){let e=r*t.boundingRectangle.width;return a.x-e>=i.left}let o=r*t.boundingRectangle.width;return i.right-o>=a.x};L();var vh=10,yh={current:{x:0,y:0},delta:{x:0,y:0},previous:{x:0,y:0},direction:null},bh=(e,t=`dynamic`)=>(yh.current=e,yh.delta={x:e.x-yh.previous.x,y:e.y-yh.previous.y},yh.direction=gh(t,yh.delta)||yh.direction,(Math.abs(yh.delta.x)>vh||Math.abs(yh.delta.y)>vh)&&(yh.previous=Nr.from(e)),yh);L();var xh=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Nr.distance(t.shape.center,n),type:Sa.PointerIntersection,priority:xa.High}:null},Sh=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?Pr.from(r.current.boundingRectangle).corners:void 0,o=Pr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Nr.distance(Nr.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:Sa.Collision,priority:xa.Normal}};L();var Ch=We(()=>({fallbackEnabled:!1})),wh=``,Th=(e,t=.05,n=()=>!1)=>r=>{let{dragOperation:i,droppable:a}=r,{position:o}=i,s=i.shape?.current,{shape:c}=a;if(!s||!c)return null;if(n()&&o?.current){let{x:e,y:t}=s.center,{left:n,top:r,width:i,height:a}=s.boundingRectangle;s=new Pr(n+(o.current.x-e),r+(o.current.y-t),i,a)}let{center:l}=s,{fallbackEnabled:u}=Ch.getState(),d=bh(o.current,e),f={direction:d.direction},{center:p}=c,m=_h(s,c,d.direction,t);if(i.source?.id===a.id){let e=hh(r,d.previous);if(a.id.toString(),e)return I(F({},e),{priority:xa.Highest,data:f})}let h=s.intersectionArea(c),g=h/c.area;if(h&&m){a.id.toString(),d.direction;let e={id:a.id,value:g,priority:xa.High,type:Sa.Collision},t=wh===a.id;return wh=``,I(F({},e),{id:t?`flush`:e.id,data:f})}if(u&&i.source?.id!==a.id){let t=c.boundingRectangle.right>s.boundingRectangle.left&&c.boundingRectangle.left<s.boundingRectangle.right,n=c.boundingRectangle.bottom>s.boundingRectangle.top&&c.boundingRectangle.top<s.boundingRectangle.bottom;if(e===`y`&&t||n){let t=Sh(r);if(t)return f.direction=gh(e,{x:s.center.x-(a.shape?.center.x||0),y:s.center.y-(a.shape?.center.y||0)}),h?(a.id.toString(),wh=a.id,I(F({},t),{priority:xa.Low,data:f})):(a.id.toString(),I(F({},t),{priority:xa.Lowest,data:f}))}}return a.id.toString(),null};L();var Eh=(e,t=`ltr`)=>e===`up`||t===`ltr`&&e===`left`||t===`rtl`&&e===`right`?`before`:`after`,Dh=({position:e,sourceIndex:t,targetIndex:n,isSameZone:r})=>{let i=n;return r&&i>=t&&--i,e===`after`&&(i+=1),i},Oh=({children:e,onDragStart:t,onDragEnd:n,onMove:r})=>{let i=ph({mouse:[new Hu.Distance({value:5})]});return(0,B.jsx)(Bd,{sensors:i,onDragStart:e=>t(e.operation.source?.id.toString()??``),onDragOver:(e,t)=>{e.preventDefault();let{operation:n}=e,{source:i,target:a}=n;if(!i||!a)return;let o=i.data.index,s=a.data.index,c=t.collisionObserver.collisions[0]?.data;o!==s&&i.id!==a.id&&r({source:o,target:Dh({position:Eh(c?.direction),sourceIndex:o,targetIndex:s,isSameZone:!0})})},onDragEnd:()=>{setTimeout(()=>{n()},250)},children:e})},kh=({id:e,index:t,disabled:n,children:r,type:i=`item`})=>{let{ref:a,isDragging:o,isDropping:s,handleRef:c}=Rp({id:e,type:i,index:t,disabled:n,data:{index:t},collisionDetector:Th(`y`)});return r({isDragging:o,isDropping:s,ref:a,handleRef:c})};L();var Ah=(0,z.createContext)({}),jh=()=>{let e=(0,z.useContext)(Ah);return I(F({},e),{readOnlyFields:e.readOnlyFields||{}})},Mh=({children:e,name:t,subName:n,wildcardName:r=t,readOnlyFields:i})=>{let a=`${t}.${n}`,o=`${r}.${n}`,s=(0,z.useMemo)(()=>Object.keys(i).reduce((e,n)=>{if(n.indexOf(a)>-1||n.indexOf(o)>-1){let a=new RegExp(`^(${t}|${r}).`.replace(/\[/g,`\\[`).replace(/\]/g,`\\]`).replace(/\./g,`\\.`).replace(/\*/g,`\\*`)),o=n.replace(a,``);return I(F({},e),{[o]:i[n]})}return e},{}),[t,n,r,i]);return(0,B.jsx)(Ah.Provider,{value:{readOnlyFields:s,localName:n},children:e})};L();var Nh=(e,t)=>t.split(`.`).reduce((e,t)=>{if(!e)return;let[n,r]=t.replace(`]`,``).split(`[`),i=e[n];return r&&i?i[parseInt(r)]:i},e);L(),L();var Ph=(e,t)=>t?e?.[t]===null:!1,Fh=(e,t)=>!t||t.type===`slot`||Ph(e,t.type)?!1:t.visible??!0;L();var Ih=(0,z.memo)(({field:e,id:t,index:n,name:r,subName:i,localName:a,onChange:o,forceReadOnly:s})=>{let c=n===void 0?r:`${r}[${n}]`,l=r?`${c}.${i}`:i,u=n===void 0?a??i:`${a}[${n}]`,d=n===void 0?a:`${a}[*]`,f=`${u}.${i}`,p=`${d}.${i}`,{readOnlyFields:m}=jh(),h=s||(m[l]===void 0?m[p]:m[f]),g=e.label||i;return(0,B.jsx)(Mh,{name:u,wildcardName:d,subName:i,readOnlyFields:m,children:(0,B.jsx)(bg,{name:l,label:g,id:t,readOnly:h,field:I(F({},e),{label:g}),onChange:(e,t)=>{o(e,t,i)}})})}),Lh=R(`ArrayField`,$m),Rh=R(`ArrayFieldItem`,$m),zh=(0,z.memo)(({index:e,originalIndex:t,field:n,name:r})=>{let i=ah(t=>Nh(t,`${[r]}[${e}]`)),a=A(`field-arrayitem-summary`,{index:t});return(0,z.useMemo)(()=>i&&n.getItemSummary?n.getItemSummary(i,e):a,[i,n,t,e,a])}),Bh=(0,z.memo)(({id:e,arrayId:t,index:n,dragIndex:r,originalIndex:i,field:a,onChange:o,onToggleExpand:s,readOnly:c,actions:l,name:u,localName:d})=>{let f=N(e=>e.overrides.fieldTypes),p=N(n=>n.state.ui.arrayState[t]?.openId===e),m=N(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),h=(0,z.useMemo)(()=>a.arrayFields?Object.values(a.arrayFields).some(e=>Fh(f,e)):!1,[a.arrayFields,f]);return(0,B.jsx)(kh,{id:e,index:r,disabled:c,children:({isDragging:t,ref:r,handleRef:f})=>(0,B.jsxs)(`div`,{ref:r,className:Rh({isExpanded:p&&h,isDragging:t,noFields:!h}),children:[(0,B.jsxs)(`div`,{ref:f,onClick:n=>{t||(n.preventDefault(),n.stopPropagation(),h&&s(e,p))},className:Rh(`summary`),children:[(0,B.jsx)(zh,{index:n,originalIndex:i,field:a,name:u}),(0,B.jsxs)(`div`,{className:Rh(`rhs`),children:[!c&&(0,B.jsx)(`div`,{className:Rh(`actions`),children:l}),(0,B.jsx)(`div`,{children:(0,B.jsx)(sh,{})})]})]}),(0,B.jsx)(`div`,{className:Rh(`body`),children:p&&h&&(0,B.jsx)(`fieldset`,{className:Rh(`fieldset`),children:Object.keys(a.arrayFields).map(t=>{let r=a.arrayFields[t];return(0,B.jsx)(Ih,{id:`${e}_${t}`,name:u,index:n,subName:t,localName:d,field:r,onChange:o,forceReadOnly:!m},`${e}_${t}_${n}`)})})})]})})}),Vh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,readOnly:o,Label:s=e=>(0,B.jsx)(`div`,F({},e))})=>{let c=N(e=>e.setUi),u=P(),d=ih(),{localName:f=r}=jh(),p=()=>Nh(d.getState(),r)??[],m=(0,z.useCallback)(()=>{let{state:e}=u.getState(),t=e.ui.arrayState[n];if(t?.items?.length)return t;let r=p();return{items:Array.from(r||[]).map((e,t)=>({_originalIndex:t,_currentIndex:t,_arrayId:`${n}-${t}`})),openId:``}},[u,n,p,r]),h=ah(()=>p().length),_=(0,z.useMemo)(m,[m]),v=N(e=>e.state.ui.arrayState[n]??_),y=P(),b=(0,z.useCallback)(e=>{let t=y.getState().state;return{arrayState:I(F({},t.ui.arrayState),{[n]:F(F({},m()),e)})}},[y]),x=(0,z.useCallback)(()=>m().items.reduce((e,t)=>t._originalIndex>e?t._originalIndex:e,-1),[]),S=(0,z.useCallback)(e=>{let t=x(),r=m(),i=Array.from(e||[]).map((e,i)=>{let a=r.items[i],o={_originalIndex:a?._originalIndex??t+1,_currentIndex:a?._currentIndex??i,_arrayId:r.items[i]?._arrayId||`${n}-${t+1}`};return o._originalIndex>t&&(t=o._originalIndex),o});return I(F({},r),{items:i})},[]),[C,w]=(0,z.useState)(``),T=!!C,E=(0,z.useRef)([]);(0,z.useEffect)(()=>{E.current=p()},[]);let ee=(0,z.useCallback)(t=>{if(e.type!==`array`||!e.arrayFields)return;let n=y.getState().config;return l({value:t,fields:e.arrayFields,mappers:{slot:({value:e})=>e.map(e=>de(e,n,!0))},config:n})},[y,e]),D=(0,z.useCallback)(()=>{let e=m(),t=e.items.map((e,t)=>I(F({},e),{_currentIndex:t})),r=y.getState().state,i={arrayState:I(F({},r.ui.arrayState),{[n]:I(F({},e),{items:t})})};c(i,!1)},[]),O=(0,z.useCallback)(e=>{let n=S(e);c(b(n),!1),t(e)},[S,c,b,t]);(0,z.useEffect)(()=>{let e=S(p());c(b(e),!1)},[h]);let te=A(`field-arrayitem-duplicate`),ne=A(`field-arrayitem-delete`);if(e.type!==`array`||!e.arrayFields)return null;let k=e.max!==void 0&&v?.items.length>=e.max||o;return(0,B.jsx)(s,{label:i||r,icon:a||(0,B.jsx)(_e,{size:16}),el:`div`,readOnly:o,children:(0,B.jsx)(Oh,{onDragStart:e=>{E.current=p(),w(e),D()},onDragEnd:()=>{w(``),t(E.current);let e=d.getState();d.setState(Fm(e,r,E.current)),D()},onMove:e=>{let t=m();if(t.items[e.source]._arrayId!==C)return;let r=Ve(E.current,e.source,e.target),i=Ve(t.items,e.source,e.target),a=y.getState().state,o={arrayState:I(F({},a.ui.arrayState),{[n]:I(F({},t),{items:i})})};c(o,!1),E.current=r},children:(0,B.jsxs)(`div`,{className:Lh({hasItems:h>0,addDisabled:k}),children:[v.items.length>0&&(0,B.jsx)(`div`,{className:Lh(`inner`),"data-dnd-container":!0,children:v.items.map((i,a)=>{let{_arrayId:s=`${n}-${a}`,_originalIndex:l=a,_currentIndex:u=a}=i;return(0,B.jsx)(Bh,{index:u,dragIndex:a,originalIndex:l,arrayId:n,id:s,readOnly:o,field:e,name:r,localName:f,onChange:(e,n,r)=>{let i=p(),o=Array.from(i||[])[a]||{};t(ze(i,a,I(F({},o),{[r]:e})),n)},onToggleExpand:(e,t)=>{c(b(t?{openId:``}:{openId:e}))},actions:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:Rh(`action`),children:(0,B.jsx)(Ge,{type:`button`,disabled:!!k,onClick:e=>{e.stopPropagation();let t=[...p()||[]],n=ee(t[a]);t.splice(a,0,n),O(t)},title:te,children:(0,B.jsx)(Be,{size:16})})}),(0,B.jsx)(`div`,{className:Rh(`action`),children:(0,B.jsx)(Ge,{type:`button`,disabled:e.min!==void 0&&e.min>=v.items.length,onClick:e=>{e.stopPropagation();let t=[...p()||[]];t.splice(a,1),O(t)},title:ne,children:(0,B.jsx)(He,{size:16})})})]})},s)})}),!k&&(0,B.jsx)(`button`,{type:`button`,className:Lh(`addButton`),onClick:()=>{if(T)return;let t=p()||[],n=typeof e.defaultItemProps==`function`?e.defaultItemProps(t.length):e.defaultItemProps??{},r=g(ee(n),e.arrayFields),i=[...t,r];O(i)},children:(0,B.jsx)(le,{size:21})})]})})})};L(),L();var Hh=(e,t=!0)=>ah(n=>t?Nh(n,e):void 0),Uh=R(`Input`,Vm),Wh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let c=Hh(i);if(e.type!==`checkbox`||!e.options)return null;let l=Array.isArray(c)?c:[];return(0,B.jsx)(s,{icon:o||(0,B.jsx)(ae,{size:16}),label:a||i,readOnly:n,el:`div`,children:(0,B.jsx)(`div`,{className:Uh(`checkboxGroupItems`),id:r,children:e.options.map(r=>(0,B.jsxs)(`label`,{className:Uh(`checkbox`),children:[(0,B.jsx)(`input`,{type:`checkbox`,className:Uh(`checkboxInput`),onChange:n=>{t(e.options.filter(e=>e.value===r.value?n.target.checked:l.includes(e.value)).map(e=>e.value))},disabled:n,checked:l.includes(r.value)}),(0,B.jsx)(`span`,{className:Uh(`checkboxLabel`),children:r.label||r.value?.toString()})]},r.label+JSON.stringify(r.value)))})})};L(),L(),L();var Gh=e=>N(t=>t.state.ui.field.focus===e),Kh=(e,t,{tracked:n=!0,fallback:r}={})=>{let i=Hh(e,n),a=Gh(e),[o,s]=(0,z.useState)(i),c=(0,z.useCallback)((e,...n)=>{s(e),t(e,...n)},[t]);return(0,z.useEffect)(()=>{n&&(a||s(i))},[n,a,i]),n?[r!==void 0&&o==null?r:o,c]:[void 0,t]},qh=R(`Input`,Vm),Jh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=Kh(i,t,{fallback:``});return(0,B.jsx)(s,{label:a||i,icon:o||(0,B.jsxs)(B.Fragment,{children:[e.type===`text`&&(0,B.jsx)(Ae,{size:16}),e.type===`number`&&(0,B.jsx)(at,{size:16})]}),readOnly:n,children:(0,B.jsx)(`input`,{className:qh(`input`),autoComplete:`off`,type:e.type,title:a||i,name:i,value:c,onChange:t=>{if(e.type===`number`){let n=Number(t.currentTarget.value);if(e.min!==void 0&&n<e.min||e.max!==void 0&&n>e.max)return;l(n)}else l(t.currentTarget.value)},readOnly:n,tabIndex:n?-1:void 0,id:r,min:e.type===`number`?e.min:void 0,max:e.type===`number`?e.max:void 0,placeholder:e.type===`text`||e.type===`number`?e.placeholder:void 0,step:e.type===`number`?e.step:void 0})})};L(),L(),L();var Yh={"ExternalInput-actions":`_ExternalInput-actions_143vl_1`,"ExternalInput-button":`_ExternalInput-button_143vl_5`,"ExternalInput--dataSelected":`_ExternalInput--dataSelected_143vl_34`,"ExternalInput--readOnly":`_ExternalInput--readOnly_143vl_41`,"ExternalInput-detachButton":`_ExternalInput-detachButton_143vl_48`,ExternalInput:`_ExternalInput_143vl_1`,ExternalInputModal:`_ExternalInputModal_143vl_118`,"ExternalInputModal-grid":`_ExternalInputModal-grid_143vl_128`,"ExternalInputModal--filtersToggled":`_ExternalInputModal--filtersToggled_143vl_139`,"ExternalInputModal-filters":`_ExternalInputModal-filters_143vl_144`,"ExternalInputModal-masthead":`_ExternalInputModal-masthead_143vl_164`,"ExternalInputModal-tableWrapper":`_ExternalInputModal-tableWrapper_143vl_173`,"ExternalInputModal-table":`_ExternalInputModal-table_143vl_173`,"ExternalInputModal-thead":`_ExternalInputModal-thead_143vl_189`,"ExternalInputModal-th":`_ExternalInputModal-th_143vl_189`,"ExternalInputModal-td":`_ExternalInputModal-td_143vl_204`,"ExternalInputModal-tr":`_ExternalInputModal-tr_143vl_210`,"ExternalInputModal-tbody":`_ExternalInputModal-tbody_143vl_217`,"ExternalInputModal--hasData":`_ExternalInputModal--hasData_143vl_244`,"ExternalInputModal-loadingBanner":`_ExternalInputModal-loadingBanner_143vl_248`,"ExternalInputModal--isLoading":`_ExternalInputModal--isLoading_143vl_265`,"ExternalInputModal-searchForm":`_ExternalInputModal-searchForm_143vl_269`,"ExternalInputModal-search":`_ExternalInputModal-search_143vl_269`,"ExternalInputModal-searchIcon":`_ExternalInputModal-searchIcon_143vl_306`,"ExternalInputModal-searchIconText":`_ExternalInputModal-searchIconText_143vl_333`,"ExternalInputModal-searchInput":`_ExternalInputModal-searchInput_143vl_343`,"ExternalInputModal-searchActions":`_ExternalInputModal-searchActions_143vl_358`,"ExternalInputModal-searchActionIcon":`_ExternalInputModal-searchActionIcon_143vl_371`,"ExternalInputModal-footerContainer":`_ExternalInputModal-footerContainer_143vl_375`,"ExternalInputModal-footer":`_ExternalInputModal-footer_143vl_375`,"ExternalInputModal-field":`_ExternalInputModal-field_143vl_388`};L(),L();var Xh=R(`Modal`,{Modal:`_Modal_g5xob_1`,"Modal--isOpen":`_Modal--isOpen_g5xob_15`,"Modal-inner":`_Modal-inner_g5xob_19`}),Zh=({children:e,onClose:t,isOpen:n})=>{let[r,i]=(0,z.useState)(null);return(0,z.useEffect)(()=>{i(document.getElementById(`puck-portal-root`))},[]),r?(0,Et.createPortal)((0,B.jsx)(`div`,{className:Xh({isOpen:n}),onClick:t,children:(0,B.jsx)(`div`,{className:Xh(`inner`),onClick:e=>e.stopPropagation(),children:e})}),r):(0,B.jsx)(`div`,{})};L(),L();var Qh=R(`Heading`,{Heading:`_Heading_97eh4_1`,"Heading--xxxxl":`_Heading--xxxxl_97eh4_12`,"Heading--xxxl":`_Heading--xxxl_97eh4_18`,"Heading--xxl":`_Heading--xxl_97eh4_22`,"Heading--xl":`_Heading--xl_97eh4_26`,"Heading--l":`_Heading--l_97eh4_30`,"Heading--m":`_Heading--m_97eh4_34`,"Heading--s":`_Heading--s_97eh4_38`,"Heading--xs":`_Heading--xs_97eh4_42`}),$h=({children:e,rank:t,size:n=`m`})=>{let r=t?`h${t}`:`span`;return(0,B.jsx)(r,{className:Qh({[n]:!0}),children:e})};L();var eg=R(`ExternalInput`,Yh),$=R(`ExternalInputModal`,Yh),tg=({count:e})=>{let t=A(`field-external-result-singular`,{count:e}),n=A(`field-external-result-plural`,{count:e});return(0,B.jsx)(`span`,{className:$(`footer`),children:e===1?t:n})},ng={},rg=({field:e,onChange:t,value:n=null,name:r,id:i,readOnly:a})=>{let{mapProp:o=e=>e,mapRow:s=e=>e,filterFields:c}=e||{},{enabled:l}=e.cache??{enabled:!0},[u,d]=(0,z.useState)([]),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(!0),g=!!c,[_,v]=(0,z.useState)(e.initialFilters||{}),[y,b]=(0,z.useState)(g),x=(0,z.useMemo)(()=>u.map(s),[u]),S=(0,z.useMemo)(()=>{let e=new Set;for(let t of x)for(let n of Object.keys(t))(typeof t[n]==`string`||typeof t[n]==`number`||(0,z.isValidElement)(t[n]))&&e.add(n);return Array.from(e)},[x]),[C,w]=(0,z.useState)(e.initialQuery||``),T=(0,z.useCallback)((t,n)=>lt(null,null,function*(){h(!0);let r=`${i}-${t}-${JSON.stringify(n)}`,a;a=l&&ng[r]?ng[r]:yield e.fetchList({query:t,filters:n}),a&&(d(a),h(!1),l&&(ng[r]=a))}),[i,e]),E=(0,z.useCallback)(t=>e.renderFooter?e.renderFooter(t):(0,B.jsx)(tg,{count:t.items.length}),[e.renderFooter]);(0,z.useEffect)(()=>{T(C,_)},[]);let ee=A(`field-external-item`),D=A(`field-external-search`),O=A(`field-external-togglefilters`),te=A(`field-external-selectdata`);return(0,B.jsxs)(`div`,{className:eg({dataSelected:!!n,modalVisible:f,readOnly:a}),id:i,children:[(0,B.jsxs)(`div`,{className:eg(`actions`),children:[(0,B.jsx)(`button`,{type:`button`,onClick:()=>p(!0),className:eg(`button`),disabled:a,children:n?e.getItemSummary?e.getItemSummary(n):ee:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(me,{size:`16`}),(0,B.jsx)(`span`,{children:e.placeholder})]})}),n&&(0,B.jsx)(`button`,{type:`button`,className:eg(`detachButton`),onClick:()=>{t(null)},disabled:a,children:(0,B.jsx)(ct,{size:16})})]}),(0,B.jsx)(Zh,{onClose:()=>p(!1),isOpen:f,children:(0,B.jsxs)(`form`,{className:$({isLoading:m,loaded:!m,hasData:x.length>0,filtersToggled:y}),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),T(C,_)},children:[(0,B.jsx)(`div`,{className:$(`masthead`),children:e.showSearch?(0,B.jsxs)(`div`,{className:$(`searchForm`),children:[(0,B.jsxs)(`label`,{className:$(`search`),children:[(0,B.jsx)(`span`,{className:$(`searchIconText`),children:D}),(0,B.jsx)(`div`,{className:$(`searchIcon`),children:(0,B.jsx)(Ee,{size:`18`})}),(0,B.jsx)(`input`,{className:$(`searchInput`),name:`q`,type:`search`,placeholder:e.placeholder,onChange:e=>{w(e.currentTarget.value)},autoComplete:`off`,value:C})]}),(0,B.jsxs)(`div`,{className:$(`searchActions`),children:[(0,B.jsx)(Bm,{type:`submit`,loading:m,fullWidth:!0,children:D}),g&&(0,B.jsx)(`div`,{className:$(`searchActionIcon`),children:(0,B.jsx)(Ge,{type:`button`,title:O,onClick:e=>{e.preventDefault(),e.stopPropagation(),b(!y)},children:(0,B.jsx)(ye,{size:20})})})]})]}):(0,B.jsx)($h,{rank:`2`,size:`xs`,children:e.placeholder||te})}),(0,B.jsxs)(`div`,{className:$(`grid`),children:[g&&(0,B.jsx)(`div`,{className:$(`filters`),children:g&&Object.keys(c).map(e=>{let t=c[e];return(0,B.jsx)(`div`,{className:$(`field`),children:(0,B.jsx)(Um,{label:t.label||e,children:(0,B.jsx)(Sg,{field:t,id:`external_field_${e}_filter`,value:_[e],onChange:t=>{v(n=>{let r=I(F({},n),{[e]:t});return T(C,r),r})}})})},e)})}),(0,B.jsxs)(`div`,{className:$(`tableWrapper`),children:[(0,B.jsxs)(`table`,{className:$(`table`),children:[(0,B.jsx)(`thead`,{className:$(`thead`),children:(0,B.jsx)(`tr`,{className:$(`tr`),children:S.map(e=>(0,B.jsx)(`th`,{className:$(`th`),style:{textAlign:`left`},children:e},e))})}),(0,B.jsx)(`tbody`,{className:$(`tbody`),children:x.map((e,n)=>(0,B.jsx)(`tr`,{style:{whiteSpace:`nowrap`},className:$(`tr`),onClick:()=>{t(o(u[n])),p(!1)},children:S.map(t=>(0,B.jsx)(`td`,{className:$(`td`),children:e[t]},t))},n))})]}),(0,B.jsx)(`div`,{className:$(`loadingBanner`),children:(0,B.jsx)(ue,{size:24})})]})]}),(0,B.jsx)(`div`,{className:$(`footerContainer`),children:(0,B.jsx)(E,{items:x})})]})})]})},ig=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,Label:o,readOnly:s})=>{let c=Hh(r),l=e,u=e,d=A(`field-external-selectdata`);return(0,z.useEffect)(()=>{u.adaptor&&console.error("Warning: The `adaptor` API is deprecated. Please use updated APIs on the `external` field instead. This will be a breaking change in a future release.")},[]),e.type===`external`?(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(me,{size:16}),el:`div`,children:(0,B.jsx)(rg,{name:r,field:I(F({},l),{placeholder:u.adaptor?.name?`Select from ${u.adaptor.name}`:l.placeholder||d,mapProp:u.adaptor?.mapProp||l.mapProp,mapRow:l.mapRow,fetchList:u.adaptor?.fetchList?()=>lt(null,null,function*(){return yield u.adaptor.fetchList(u.adaptorParams)}):l.fetchList}),onChange:t,value:c,id:n,readOnly:s})}):null};L();var ag=R(`Input`,Vm),og=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let c=Hh(i);return e.type!==`radio`||!e.options?null:(0,B.jsx)(s,{icon:o||(0,B.jsx)(Ie,{size:16}),label:a||i,readOnly:n,el:`div`,children:(0,B.jsx)(`div`,{className:ag(`radioGroupItems`),id:r,children:e.options.map(e=>(0,B.jsxs)(`label`,{className:ag(`radio`),children:[(0,B.jsx)(`input`,{type:`radio`,className:ag(`radioInput`),value:JSON.stringify({value:e.value}),name:i,onChange:e=>{t(JSON.parse(e.target.value).value)},disabled:n,checked:c===e.value}),(0,B.jsx)(`div`,{className:ag(`radioInner`),children:e.label||e.value?.toString()})]},e.label+e.value))})})};L();var sg=R(`Input`,Vm),cg=({field:e,onChange:t,label:n,labelIcon:r,Label:i,id:a,name:o=a,readOnly:s})=>{let c=Hh(o);return e.type!==`select`||!e.options?null:(0,B.jsx)(i,{label:n||o,icon:r||(0,B.jsx)(Me,{size:16}),readOnly:s,children:(0,B.jsxs)(`div`,{className:sg(`select`),children:[(0,B.jsx)(`select`,{id:a,title:n||o,className:sg(`input`),disabled:s,onChange:e=>{t(JSON.parse(e.target.value).value)},value:JSON.stringify({value:c}),children:e.options.map(e=>(0,B.jsx)(`option`,{label:e.label,value:JSON.stringify({value:e.value})},e.label+JSON.stringify(e.value)))}),(0,B.jsx)(Me,{size:18,className:sg(`selectIcon`)})]})})};L();var lg=R(`Input`,Vm),ug=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=Kh(i,t,{fallback:``});return(0,B.jsx)(s,{label:a||i,icon:o||(0,B.jsx)(Ae,{size:16}),readOnly:n,children:(0,B.jsx)(`textarea`,{id:r,className:lg(`input`),autoComplete:`off`,name:i,value:c,onChange:e=>l(e.currentTarget.value),readOnly:n,tabIndex:n?-1:void 0,rows:5,placeholder:e.type===`textarea`?e.placeholder:void 0})})};L(),L();var dg=(0,z.memo)(e=>(0,B.jsx)(Ct,I(F({},e),{editor:null,menu:(0,B.jsx)(te,{field:e.field,editor:null,editorState:null,readOnly:e.readOnly??!1}),children:(0,B.jsx)(`div`,{className:`rich-text`,dangerouslySetInnerHTML:{__html:y(e.content,e.field.options)},contentEditable:!0})})));dg.displayName=`EditorFallback`;var fg=(0,z.lazy)(()=>gt(()=>import(`./Editor-2JZINCXP-DoBi1kRe.js`).then(e=>({default:e.Editor})),__vite__mapDeps([15,1,16,9,6,14,5,7,8,10,2,3,4,11,12,13]))),pg=({onChange:e,readOnly:t=!1,id:n,name:r=n,label:i,labelIcon:a,Label:o,field:s})=>{let c={onChange:e,content:Hh(r),readOnly:t,field:s,id:n,name:r};return(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(Ae,{size:16}),readOnly:t,el:`div`,children:(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(dg,F({},c)),children:(0,B.jsx)(fg,F({},c))})})})};L(),L();var mg=(e,t)=>e.type===`object`&&!!e.collapsible&&!t?.object&&Object.values(e.objectFields??{}).some(e=>Fh(t,e)),hg=({field:e,onChange:t,id:n,name:r,label:i,labelIcon:a,Label:o,readOnly:s,expanded:c,onToggle:l})=>{let u=r??n,{localName:d=u}=jh(),f=ih(),p=N(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),m=N(e=>e.overrides.fieldTypes),h=()=>Nh(f.getState(),u)??{};if(e.type!==`object`||!e.objectFields)return null;let g=Object.keys(e.objectFields).filter(t=>Fh(m,e.objectFields[t])),_={label:i||r,icon:a||(0,B.jsx)(Oe,{size:16}),readOnly:s};return g.length===0?(0,B.jsx)(o,I(F({},_),{el:`div`})):(0,B.jsx)(Zm,I(F({},_),{Label:o,variant:e.variant??`card`,collapsible:e.collapsible,expanded:c,onToggle:l,children:g.map(r=>{let i=e.objectFields[r],a=`${d}.${r}`;return(0,B.jsx)(Qm,{collapsible:mg(i,m),children:(0,B.jsx)(Ih,{id:`${n}_${r}`,name:u,subName:r,localName:d,field:i,forceReadOnly:!p,onChange:(e,n,r)=>{let i=h();i[r]!==e&&t(I(F({},i),{[r]:e}),n)}})},a)})}))},gg=R(`Input`,Vm),_g=R(`InputWrapper`,Vm),vg={array:Vh,external:ig,object:hg,select:cg,textarea:ug,radio:og,checkbox:Wh,text:Jh,number:Jh,richtext:pg};function yg(e){let t=N(e=>e.dispatch),n=N(e=>e.overrides),r=N(It(e=>e.selectedItem?.readOnly)),i=(0,z.useContext)(Ah),{id:a,Label:o=Wm}=e,s=e.field,c=s.label,l=s.labelIcon,u=Km(),d=a||u,f=(0,z.useMemo)(()=>I(F({},n.fieldTypes),{custom:n.fieldTypes?.custom,array:n.fieldTypes?.array||vg.array,external:n.fieldTypes?.external||vg.external,object:n.fieldTypes?.object||vg.object,select:n.fieldTypes?.select||vg.select,textarea:n.fieldTypes?.textarea||vg.textarea,radio:n.fieldTypes?.radio||vg.radio,checkbox:n.fieldTypes?.checkbox||vg.checkbox,text:n.fieldTypes?.text||vg.text,number:n.fieldTypes?.number||vg.number,richtext:n.fieldTypes?.richtext||vg.richtext}),[n]),p=s.type===`custom`||!!n.fieldTypes?.[s.type],m=e.name??d,h=ih(),[g,_]=Kh(m,(0,z.useMemo)(()=>p?(t,n)=>{var r;(r=e.onChange)==null||r.call(e,t,n),h.setState(Fm(h.getState(),m,t))}:e.onChange,[p,e.onChange,m,h]),{tracked:p}),v=(0,z.useMemo)(()=>I(F({},e),{field:s,label:c,labelIcon:l,Label:o,id:d,value:g,onChange:_}),[e,s,c,l,o,d,g,_]),y=(0,z.useCallback)(e=>{v.name&&(e.target.nodeName===`INPUT`||e.target.nodeName===`TEXTAREA`)&&(e.stopPropagation(),t({type:`setUi`,ui:{field:{focus:v.name}}}))},[v.name]),b=(0,z.useCallback)(e=>{`name`in e.target&&t({type:`setUi`,ui:{field:{focus:null}}})},[]),x=(0,z.useMemo)(()=>s.type!==`custom`&&s.type!==`slot`?vg[s.type]:e=>null,[s.type]),S=s.type===`custom`?s.key:void 0,C=(0,z.useMemo)(()=>{if(s.type===`custom`&&!f[s.type])return s.render?s.render:null;if(s.type!==`slot`)return f[s.type]},[s.type,S,f]);if(!Fh(n.fieldTypes,s))return null;if(!C)throw Error(`Field type for ${s.type} did not exist.`);return(0,B.jsx)(Ah.Provider,{value:{readOnlyFields:i.readOnlyFields||r||{},localName:i.localName??v.name},children:(0,B.jsx)(`div`,{className:_g(),"data-puck-field-group-collapsible":mg(s,n.fieldTypes)||void 0,onFocus:y,onBlur:b,onClick:e=>{e.stopPropagation()},children:(0,B.jsx)(C,I(F({},v),{children:(0,B.jsx)(x,F({},v))}))})})}function bg(e){let t=N(t=>`${t.selectedItem?.type||`root`}.${e.name}`),n=e.field,{expanded:r,toggleExpanded:i}=Jm({fieldGroupKey:t,defaultExpanded:n.type===`object`?n.defaultExpanded:void 0}),a=F({},e);return n.type===`object`&&(a.expanded=r,a.onToggle=i),(0,B.jsx)(yg,F({},a))}function xg(e){var t=e,{value:n}=t,r=ut(t,[`value`]);let i=(0,z.useMemo)(()=>e=>(0,B.jsx)(`div`,I(F({},e),{className:gg({readOnly:r.readOnly})})),[r.readOnly]),a=ih(),o=r.field,{expanded:s,toggleExpanded:c,unsetExpanded:l}=Jm({fieldGroupKey:r.id,defaultExpanded:o.type===`object`?o.defaultExpanded:void 0});(0,z.useEffect)(()=>()=>l(),[l,r.id]);let u=(0,z.useCallback)(e=>{r.id&&(a.setState({[r.id]:e}),r.onChange(e))},[a,r.onChange,r.id]);(0,z.useEffect)(()=>{r.id&&a.setState({[r.id]:n})},[r.id,n,a]);let d=I(F({},r),{onChange:u,Label:i});return r.field.type===`object`&&(d.expanded=s,d.onToggle=c),(0,B.jsx)(yg,F({},d))}function Sg(e){let t=Km();return e.field.type===`slot`?null:(0,B.jsx)(rh.Provider,{value:{[t]:e.value},children:(0,B.jsx)(xg,I(F({},e),{id:t}))})}L(),L();var Cg=(e,t)=>!!(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING),wg=(e,t)=>e.every((n,r)=>r===0||Cg(t(e[r-1]),t(n)))?e:[...e].sort((e,n)=>Cg(t(e),t(n))?-1:1);L();var Tg=(e,t)=>e instanceof(e.ownerDocument?.defaultView?.Element??Element)&&(e.matches(`[${t}]`)||!!e.querySelector(`[${t}]`));L();var Eg={"Tabs-list":`_Tabs-list_x7mqh_1`,"Tabs-tab":`_Tabs-tab_x7mqh_14`,"Tabs-tab--selected":`_Tabs-tab--selected_x7mqh_32`},Dg=R(`Tabs`,Eg),Og=R(`Tabs-tab`,Eg),kg=(0,z.createContext)(null),Ag=({value:e,onChange:t,children:n})=>{let r=Km(),[i,a]=(0,z.useState)([]),o=(0,z.useRef)([]),s=(0,z.useRef)(null),c=(0,z.useCallback)(e=>(o.current=[...o.current,e],a(t=>wg([...t,e],e=>e.marker)),()=>{o.current=o.current.filter(t=>t!==e),a(t=>t.filter(t=>t!==e))}),[]),l=i.length>1;(0,z.useLayoutEffect)(()=>{if(!l||!s.current)return;let e=new MutationObserver(e=>{e.some(e=>Array.from(e.addedNodes).some(e=>Tg(e,`data-puck-tab-marker`)))&&(0,Et.flushSync)(()=>a(e=>wg(e,e=>e.marker)))});return e.observe(s.current,{childList:!0,subtree:!0}),()=>e.disconnect()},[l]);let u=i.findIndex(t=>t.value===e),d=Math.max(u,0),f=i[d]?.value;(0,z.useLayoutEffect)(()=>{let n=o.current;if(n.length===0||n.some(t=>t.value===e))return;let r=wg(n,e=>e.marker)[0];t(r.value,{reason:`missing`})},[i,e,t]),(0,z.useEffect)(()=>{let e=i.map(e=>e.value);new Set(e).size!==e.length&&console.warn("Each `FieldTab` needs a unique `value`, which defaults to its `label`")},[i]);let p=e=>t(e,{reason:`selected`}),m=e=>{var t;let n=i.length,r={ArrowRight:(d+1)%n,ArrowLeft:(d-1+n)%n,Home:0,End:n-1}[e.key];r!==void 0&&(e.preventDefault(),p(i[r].value),(t=e.currentTarget.querySelectorAll(`[role="tab"]`)[r])==null||t.focus())},h=(0,z.useMemo)(()=>({selected:f,register:c}),[f,c]),g=i.length>0,_=`${r}-panel`,v=e=>`${r}-tab-${e}`;return(0,B.jsxs)(kg.Provider,{value:h,children:[g&&(0,B.jsx)(`div`,{role:`tablist`,"data-puck-tablist":!0,className:Dg(`list`),onKeyDown:m,children:i.map((e,t)=>{let n=t===d;return(0,B.jsx)(`button`,{id:v(t),type:`button`,role:`tab`,"aria-selected":n,"aria-controls":_,tabIndex:n?0:-1,className:Og({selected:n}),onClick:()=>p(e.value),children:e.label},e.value)})}),(0,B.jsx)(`div`,{ref:s,id:_,role:g?`tabpanel`:void 0,"aria-labelledby":g?v(d):void 0,"data-puck-tabpanel":!0,children:n})]})};L(),L(),L(),L();function jg(e){let t={x:0,y:0},n=e;for(;n&&n!==document.documentElement;){let e=n.parentElement;e&&(t.x+=e.scrollLeft,t.y+=e.scrollTop),n=e}return t}L();var Mg=(e,t=[])=>{let n=P();return(0,z.useCallback)(()=>{let t=()=>{},r=n=>{n?e(!1):(setTimeout(()=>{e(!0)},0),t&&t())},i=n.getState().state.ui.isDragging;return r(i),i&&(t=n.subscribe(e=>e.state.ui.isDragging,e=>{r(e)})),t},[n,...t])};L();var Ng=e=>{let t=e;for(;t&&t!==document.documentElement;){if(getComputedStyle(t).position===`fixed`)return!0;t=t.parentElement}return!1};L();function Pg(e,t){typeof e==`function`?e(t):e&&typeof e==`object`&&`current`in e&&(e.current=t)}function Fg(e,t){e.forEach(e=>{Pg(e,t)})}L();var Ig=(0,z.createContext)(null),Lg=(0,z.createContext)(We(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,draggingFromHandle:!1,staticDrag:!1,registerRootVirtualizer:()=>{},unregisterRootVirtualizer:()=>{},scrollToComponent:()=>!1}))),Rg=({children:e,store:t})=>(0,B.jsx)(Lg.Provider,{value:t,children:e}),zg=({children:e,value:t})=>{let n=N(e=>e.dispatch),r=(0,z.useCallback)(e=>{n({type:`registerZone`,zone:e})},[n]),i=(0,z.useMemo)(()=>F({registerZone:r},t),[t]);return(0,B.jsx)(B.Fragment,{children:i&&(0,B.jsx)(Ig.Provider,{value:i,children:e})})};L(),L(),L();var Bg=()=>{if(typeof window>`u`)return;let e=document.querySelector(`#preview-frame`);return e?.tagName===`IFRAME`?e.contentDocument||document:e?.ownerDocument||document};L(),L();var Vg=e=>typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e,Hg=e=>`[data-puck-component="${Vg(e)}"]`,Ug=e=>`[data-puck-dropzone="${Vg(e)}"]`,Wg=`data-puck-drag-handle`,Gg=`[${Wg}]`,Kg={duration:250,easing:`ease`},qg=10,Jg=e=>e.defaultView?.matchMedia(`(prefers-reduced-motion: reduce)`).matches??!1,Yg=(e,{zones:t,itemId:n,targetZone:r,getExpectedOrder:i,initialExpectedOrder:a=[]},o)=>{let s=new Set(a),c=0,l=()=>{let a=e.querySelector(Ug(r)),u=i(),d=n??u.find(e=>!s.has(e)),f=d?a?.querySelector(`:scope > ${Hg(d)}:not([data-dnd-dragging]):not([data-dnd-placeholder])`)??null:null,p=a?Array.from(a.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>e.getAttribute(`data-puck-component`)):[],m=new Set(p),h=u.filter(e=>m.has(e)),g=p.length===h.length&&p.every((e,t)=>e===h[t]),_=t.every(t=>t===r||!d||!e.querySelector(`${Ug(t)} > ${Hg(d)}`));(!f||!g||!_)&&c<qg?(c++,requestAnimationFrame(l)):o(f)};requestAnimationFrame(l)},Xg=(e,t)=>{let n={x:0,y:0,scaleX:1,scaleY:1},r=e.ownerDocument.defaultView?.frameElement;for(;r&&r!==t;){let e=r.getBoundingClientRect(),t=r.offsetWidth?e.width/r.offsetWidth:1,i=r.offsetHeight?e.height/r.offsetHeight:1;n.x+=e.left,n.y+=e.top,n.scaleX*=t,n.scaleY*=i,r=r.ownerDocument.defaultView?.frameElement}return n},Zg=(e,t)=>{let n=e.getBoundingClientRect();if(e.ownerDocument===t)return n;let r=Xg(e,t.defaultView?.frameElement??null);return{left:n.left*r.scaleX+r.x,top:n.top*r.scaleY+r.y,width:n.width*r.scaleX,height:n.height*r.scaleY}},Qg=({element:e,feedbackElement:t,placeholder:n,translate:r})=>{if(Jg(t.ownerDocument))return;let i=n??e,a={frameTransform:t.ownerDocument===i.ownerDocument?null:void 0},o=new cc(t,a),s=new cc(i,a),c=Us(Ps(t).translate)??r,l={x:c.x-(o.center.x-s.center.x),y:c.y-(o.center.y-s.center.y)};return t.setAttribute(`data-dnd-dropping`,``),t.animate({translate:[`${c.x}px ${c.y}px 0`,`${l.x}px ${l.y}px 0`]},Kg).finished.catch(()=>void 0).then(()=>{t.removeAttribute(`data-dnd-dropping`)})},$g=({feedbackElement:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=e.ownerDocument,a=Bg()??i;if(Jg(i))return;let o=e.getBoundingClientRect(),s=r(),c=e.cloneNode(!0);c.removeAttribute(`id`),c.removeAttribute(`popover`),c.removeAttribute(`data-puck-component`),c.removeAttribute(`data-puck-dnd`),c.removeAttribute(`data-dnd-dragging`),c.setAttribute(`inert`,`true`),Object.assign(c.style,{position:`fixed`,left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,height:`${o.height}px`,margin:`0`,overflow:`hidden`,pointerEvents:`none`,transform:`none`,transition:`none`,translate:`none`,zIndex:`2147483647`});let l=a.createElement(`style`);l.textContent=`
    ${t?`${Hg(t)} { visibility: hidden !important; }`:``}
    [data-puck-overlay] { opacity: 0 !important; }
  `,a.head.appendChild(l),i.body.appendChild(c);let u=()=>{c.remove(),l.remove()};Yg(a,{zones:[n],itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:s},e=>{if(!e){u();return}let n=e.getAttribute(`data-puck-component`);!t&&n&&(l.textContent+=`
          ${Hg(n)} { visibility: hidden !important; }
        `);let r=Zg(e,i);c.animate({left:[`${o.left}px`,`${r.left}px`],top:[`${o.top}px`,`${r.top}px`],width:[`${o.width}px`,`${r.width}px`],height:[`${o.height}px`,`${r.height}px`]},I(F({},Kg),{fill:`forwards`})).finished.catch(()=>void 0).then(u)})},e_=(e,t)=>{let n=e.source.manager?.dragOperation;if(!((n?.canceled??!1)||n?.target?.type===`void`)&&t)$g(I(F({},t),{feedbackElement:e.feedbackElement}));else return Qg(e)};L();var t_=(e,t)=>e.indexes.zones[t]?.contentIds??[],n_=(e,t)=>{let n=P();return(0,z.useCallback)(r=>{let i=Object.values(e.getState().previewIndex??{}),a=t?i.find(e=>e?.props.id===t&&!e.ghost):i.find(e=>e?.type===`insert`),o=t?a?.linePlaceholder||a?.type===`insert`:!!a;return e_(r,a&&o?{itemId:a.type===`move`?t:void 0,targetZone:a.zone,getExpectedOrder:()=>t_(n.getState().state,a.zone)}:void 0)},[n,e,t])};L(),L();var r_=({componentRef:e,getComponentStyle:t,draggingFromHandle:n})=>{let r=(0,z.useRef)(null),i=(0,z.useRef)(null),a=(0,z.useCallback)(e=>{var t;(t=i.current)==null||t.removeAttribute(Wg),i.current=e,e?.setAttribute(Wg,``)},[]);return(0,z.useEffect)(()=>{if(!n)return;let i=e?.current,a=i?.ownerDocument.defaultView;if(!i||!a)return;let o=()=>{let e=r.current;if(i.hasAttribute(`data-dnd-dragging`)&&e){let t=i.getBoundingClientRect();Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,height:`${t.height}px`,width:`${t.width}px`,position:`fixed`}),Cs(e)&&(e.setAttribute(`popover`,`manual`),ws(e))}},s=new a.MutationObserver(()=>{o()});return s.observe(i,{attributes:!0,attributeFilter:[`style`,`data-dnd-dropping`]}),o(),()=>{s.disconnect();let e=r.current,n=t();e&&(Ts(e),e.removeAttribute(`popover`)),e&&n&&(Object.assign(e.style,n),e.style.position=n.position??``)}},[t,n,e.current]),{handleRef:i,assignHandleRef:a,overlayRef:r}};L();var i_=()=>{let e=N(e=>e.status),t=(0,z.useRef)(!1);return(0,z.useEffect)(()=>{let e=Bg();if(!e)return;let n=e=>{let n=e.target;t.current=!!(n?.closest)?.call(n,Gg)},r=()=>{t.current=!1},i={capture:!0};return e.addEventListener(`pointerdown`,n,i),e.addEventListener(`pointerup`,r,i),e.addEventListener(`pointercancel`,r,i),()=>{e.removeEventListener(`pointerdown`,n,i),e.removeEventListener(`pointerup`,r,i),e.removeEventListener(`pointercancel`,r,i)}},[e]),{getIsDraggingFromHandle:(0,z.useCallback)(()=>t.current,[])}};L();var a_=R(`DraggableComponent`,{DraggableComponent:`_DraggableComponent_ckmoo_1`,"DraggableComponent-overlayWrapper":`_DraggableComponent-overlayWrapper_ckmoo_19`,"DraggableComponent-overlay":`_DraggableComponent-overlay_ckmoo_19`,"DraggableComponent-loadingOverlay":`_DraggableComponent-loadingOverlay_ckmoo_51`,"DraggableComponent--hover":`_DraggableComponent--hover_ckmoo_67`,"DraggableComponent--isSelected":`_DraggableComponent--isSelected_ckmoo_85`,"DraggableComponent-actionsOverlay":`_DraggableComponent-actionsOverlay_ckmoo_102`,"DraggableComponent-actions":`_DraggableComponent-actions_ckmoo_102`,"DraggableComponent-actionsAction":`_DraggableComponent-actionsAction_ckmoo_124`}),o_=100,s_=8,c_=s_*6.5,l_=-(c_-8),u_=s_,d_=({label:e,children:t,parentAction:n,dragHandle:r})=>(0,B.jsxs)(Xe,{children:[(0,B.jsxs)(Xe.Group,{children:[n,e&&(0,B.jsx)(Xe.Label,{label:e})]}),(0,B.jsx)(Xe.Group,{children:t}),r&&(0,B.jsx)(Xe.Group,{children:r})]}),f_=({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),p_=({children:e,depth:t,componentType:n,id:r,index:i,zoneCompound:a,isLoading:o=!1,isSelected:s=!1,debug:c,label:l,autoDragAxis:u,userDragAxis:d,inDroppableZone:f=!0,itemRef:p})=>{let m=N(e=>e.selectedItem?.props.id===r?e.zoomConfig.zoom:1),h=N(e=>e._experimentalFullScreenCanvas),g=N(e=>e.overrides),_=N(e=>e.dnd?.enableDragHandle??!1),v=N(e=>e.dispatch),y=N(e=>e.iframe),b=(0,z.useRef)(0),x=(0,z.useContext)(Ig),[S,C]=(0,z.useState)({}),w=(0,z.useCallback)((e,t)=>{var n;(n=x?.registerLocalZone)==null||n.call(x,e,t),C(n=>I(F({},n),{[e]:t}))},[C]),T=(0,z.useCallback)(e=>{var t;(t=x?.unregisterLocalZone)==null||t.call(x,e),C(t=>{let n=F({},t);return delete n[e],n})},[C]),E=Object.values(S).filter(Boolean).length>0,ee=N(It(e=>e.state.indexes.nodes[r]?.path)),D=N(It(e=>{let t=he({index:i,zone:a},e.state);return e.permissions.getPermissions({item:t})})),O=(0,z.useContext)(Lg),te=P(),[ne,k]=(0,z.useState)(d||u),re=(0,z.useMemo)(()=>Th(ne,.05,()=>O.getState().staticDrag||O.getState().draggingFromHandle),[ne,O]),j=(0,z.useRef)(null),ie=(0,z.useCallback)(()=>{if(!j.current)return;let e=j.current,t=e.getBoundingClientRect(),n=y.enabled?null:e.closest(`[data-puck-preview]`),r=Ng(e),i=n?.getBoundingClientRect(),a=n?jg(n):{x:0,y:0},o=r?{x:0,y:0}:jg(e),s=r?{x:0,y:0}:{x:o.x-a.x-(i?.left??0),y:o.y-a.y-(i?.top??0)};return{left:`${t.left+s.x}px`,top:`${t.top+s.y}px`,height:`${t.height}px`,width:`${t.width}px`,position:r?`fixed`:void 0}},[y.enabled]),ae=n_(O,r),oe=eh(Lg,e=>e.draggingFromHandle&&e.draggedItem?.id===r),{handleRef:se,assignHandleRef:M,overlayRef:ce}=r_({componentRef:j,getComponentStyle:ie,draggingFromHandle:oe}),{ref:le,isDragging:de,sortable:fe}=Rp({id:r,index:i,handle:se,group:a,type:`component`,data:{areaId:x?.areaId,zone:a,index:i,componentType:n,containsActiveZone:E,depth:t,path:ee||[],inDroppableZone:f},collisionPriority:t,collisionDetector:re,transition:{duration:200,easing:`cubic-bezier(0.2, 0, 0, 1)`},plugins:e=>[...e,$l.configure({feedback:`clone`,dropAnimation:ae})]}),pe=(0,z.useCallback)(e=>{le(e),j.current!==e&&(j.current=e,me(e=>e+1),p&&Fg([p],e))},[p,le]);(0,z.useEffect)(()=>{let e=O.getState().enabledIndex[a];fe.droppable.disabled=!e,fe.draggable.disabled=!D.drag;let t=O.subscribe(e=>{fe.droppable.disabled=!e.enabledIndex[a]});return j.current&&!D.drag?(j.current.setAttribute(`data-puck-disabled`,``),()=>{var e;(e=j.current)==null||e.removeAttribute(`data-puck-disabled`),t()}):t},[D.drag,a]);let[,me]=(0,z.useState)(0),[ge,_e]=(0,z.useState)();(0,z.useEffect)(()=>{_e(y.enabled?j.current?.ownerDocument.body:j.current?.closest(`[data-puck-preview]`)??document.body)},[y.enabled]);let[ve,ye]=(0,z.useState)(),be=(0,z.useRef)(null),xe=(0,z.useRef)(null),Se=(0,z.useCallback)(()=>{ye(ie()),p&&Fg([p],j.current)},[ie,p]),Ce=(0,z.useCallback)(()=>{xe.current??=requestAnimationFrame(()=>{xe.current=null,Se()})},[Se]);(0,z.useEffect)(()=>()=>{xe.current!=null&&(cancelAnimationFrame(xe.current),xe.current=null)},[]),(0,z.useEffect)(()=>{if(j.current){let e=new ResizeObserver(()=>{Ce()});return e.observe(j.current),()=>{e.disconnect()}}},[Ce,p]);let we=N(e=>e.nodes.registerNode),Te=N(e=>e.nodes.unregisterNode),Ee=(0,z.useCallback)(()=>{Ve(!1)},[]),De=(0,z.useCallback)(()=>{Ve(!0)},[]),Oe=(0,z.useRef)({sync:()=>null,hideOverlay:()=>null,showOverlay:()=>null});(0,z.useLayoutEffect)(()=>{Oe.current.sync=Se,Oe.current.hideOverlay=Ee,Oe.current.showOverlay=De},[Ee,De,Se]),(0,z.useEffect)(()=>(we(r,Oe.current),()=>{Te(r)}),[r,we,Te]);let ke=(0,z.useMemo)(()=>g.actionBar||d_,[g.actionBar]),Ae=(0,z.useMemo)(()=>g.componentOverlay||f_,[g.componentOverlay]),je=(0,z.useCallback)(e=>{O.getState().draggedItem||(e.target.closest(`[data-puck-overlay-portal]`)||e.stopPropagation(),v(h?{type:`setUi`,ui:{itemSelector:s?null:{index:i,zone:a}}}:{type:`setUi`,ui:{itemSelector:{index:i,zone:a}}}))},[i,a,r,s,h]),Me=(0,z.useCallback)(()=>{let{nodes:e,zones:t}=te.getState().state.indexes,n=e[r],i=n?.parentId?e[n?.parentId]:null;if(!i||!n.parentId)return;let a=`${i.parentId}:${i.zone}`,o=t[a].contentIds.indexOf(n.parentId);v({type:`setUi`,ui:{itemSelector:{zone:a,index:o}}})},[x,ee]),Ne=(0,z.useCallback)(()=>{v({type:`duplicate`,sourceIndex:i,sourceZone:a})},[i,a]),Pe=(0,z.useCallback)(()=>{v({type:`remove`,index:i,zone:a})},[i,a]),[Fe,Ie]=(0,z.useState)(!1),Le=eh(Lg,e=>e.hoveringComponent===r);(0,z.useEffect)(()=>{if(!j.current)return;let e=j.current,t=e=>{O.getState().draggedItem?Ie(!!de):Ie(!0),e.stopPropagation()},n=e=>{e.stopPropagation(),Ie(!1)};return e.setAttribute(`data-puck-component`,r),e.setAttribute(`data-puck-dnd`,r),e.style.position=`relative`,e.addEventListener(`click`,je),e.addEventListener(`mouseover`,t),e.addEventListener(`mouseout`,n),()=>{e.removeAttribute(`data-puck-component`),e.removeAttribute(`data-puck-dnd`),e.removeEventListener(`click`,je),e.removeEventListener(`mouseover`,t),e.removeEventListener(`mouseout`,n)}},[j.current,je,E,a,r,de,f]);let[ze,Ve]=(0,z.useState)(!1),[Ue,We]=(0,z.useState)(!0),[Ge,Ke]=(0,z.useTransition)();(0,z.useEffect)(()=>{Ke(()=>{Fe||Le||s?(Ce(),Ve(!0),Je(!1)):Ve(!1)})},[Fe,Le,s,y]);let[qe,Je]=(0,z.useState)(!1),Ye=Mg(e=>{e?Ke(()=>{Se(),We(!0)}):We(!1)});(0,z.useEffect)(()=>{de&&Je(!0)},[de]),(0,z.useEffect)(()=>{if(qe)return Ye()},[qe,Ye]),(0,z.useEffect)(()=>{if(!Ue||!(s||de))return;let e=j.current;if(!e)return;let t=e.ownerDocument,n=t.defaultView;if(!n)return;b.current=0,Ce();let r=()=>Ce(),i=()=>Ce();t.addEventListener(`scroll`,r,!0),n.addEventListener(`resize`,i);let a=0,o=e=>{if(e-b.current>=o_){b.current=e;let t=j.current;if(t){let e=t.getBoundingClientRect(),n=be.current;(!n||Math.abs(e.x-n.x)>.5||Math.abs(e.y-n.y)>.5||Math.abs(e.width-n.width)>.5||Math.abs(e.height-n.height)>.5)&&(be.current=e,Ce())}}a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{t.removeEventListener(`scroll`,r,!0),n.removeEventListener(`resize`,i),cancelAnimationFrame(a)}},[Ue,s,de,Ce]);let Ze=(0,z.useCallback)(e=>{if(e&&e.ownerDocument.defaultView){let t=e.getBoundingClientRect(),n=t.x<0,r=t.y<0;n&&(e.style.transformOrigin=`left top`,e.style.left=`0px`),r&&(e.style.top=`12px`,n||(e.style.transformOrigin=`right top`))}},[m]);(0,z.useEffect)(()=>{if(d)k(d);else{if(j.current){let e=window.getComputedStyle(j.current);if(e.display===`inline`||e.display===`inline-block`){k(`x`);return}}k(u)}},[j,d,u]);let Qe=A(`action-selectparent`),$e=A(`action-drag`),et=A(`action-duplicate`),tt=A(`action-delete`),nt=(0,z.useMemo)(()=>x?.areaId&&x?.areaId!==`root`&&(0,B.jsx)(Xe.Action,{onClick:Me,label:Qe,children:(0,B.jsx)(Re,{size:16})}),[x?.areaId,Qe]),rt=(0,z.useMemo)(()=>_&&D.drag?(0,B.jsx)(Xe.DragHandle,{ref:M,label:$e}):void 0,[_,D.drag,M,$e]),it=(0,z.useMemo)(()=>_&&D.drag?M:void 0,[_,D.drag,M]),at=(0,z.useMemo)(()=>I(F({},x),{areaId:r,zoneCompound:a,index:i,depth:t+1,registerLocalZone:w,unregisterLocalZone:T}),[x,r,a,i,t,w,T]),ot=N(e=>e.currentRichText?.inlineComponentId===r?e.currentRichText:null),st=D.duplicate||D.delete;return(0,B.jsxs)(zg,{value:at,children:[(Ue&&ze||oe)&&(0,Et.createPortal)((0,B.jsxs)(`div`,{className:`${a_({isSelected:s||oe,hover:Fe||Le})} notranslate`,style:F({},ve),"data-puck-overlay":!0,translate:`no`,ref:ce,children:[!oe&&(0,B.jsxs)(B.Fragment,{children:[c,o&&(0,B.jsx)(`div`,{className:a_(`loadingOverlay`),children:(0,B.jsx)(ue,{})})]}),(s||oe)&&(0,B.jsx)(`div`,{className:a_(`actionsOverlay`),style:{top:c_/m,pointerEvents:oe?`none`:void 0},children:(0,B.jsx)(`div`,{className:a_(`actions`),style:{transform:`scale(${1/m}`,top:l_/m,right:0,paddingLeft:u_,paddingRight:u_},ref:Ze,children:(0,B.jsxs)(ke,{parentAction:nt,label:l,dragHandle:rt,dragHandleRef:it,children:[ot&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Tt,{editor:ot.editor,field:ot.field,inline:!0,readOnly:!1}),st&&(0,B.jsx)(Xe.Separator,{})]}),D.duplicate&&(0,B.jsx)(Xe.Action,{onClick:Ne,label:et,children:(0,B.jsx)(Be,{className:a_(`actionsAction`)})}),D.delete&&(0,B.jsx)(Xe.Action,{onClick:Pe,label:tt,children:(0,B.jsx)(He,{className:a_(`actionsAction`)})})]})})}),!oe&&(0,B.jsx)(`div`,{className:a_(`overlayWrapper`),children:(0,B.jsx)(Ae,{componentId:r,componentType:n,hover:Fe,isSelected:s,children:(0,B.jsx)(`div`,{className:a_(`overlay`)})})})]}),ge||document.body),e(pe)]})};L();var m_={DropZone:`_DropZone_wc2ks_1`,"DropZone--hasChildren":`_DropZone--hasChildren_wc2ks_11`,"DropZone--isAreaSelected":`_DropZone--isAreaSelected_wc2ks_24`,"DropZone--hoveringOverArea":`_DropZone--hoveringOverArea_wc2ks_25`,"DropZone--isRootZone":`_DropZone--isRootZone_wc2ks_25`,"DropZone-item":`_DropZone-item_wc2ks_39`,"DropZone-linePlaceholder":`_DropZone-linePlaceholder_wc2ks_43`,"DropZone-hitbox":`_DropZone-hitbox_wc2ks_55`,"DropZone--isEnabled":`_DropZone--isEnabled_wc2ks_63`,"DropZone--isAnimating":`_DropZone--isAnimating_wc2ks_74`};L();var h_=(e,{allow:t,disallow:n})=>{if(!e)return!0;let r=new Set(t),i=new Set(n);return n?(i.has(e)&&r.has(e)&&i.delete(e),!i.has(e)):!t||r.has(e)};L(),L();var g_={Drawer:`_Drawer_1jh2z_1`,"Drawer-draggable":`_Drawer-draggable_1jh2z_9`,"DrawerItem-draggable":`_DrawerItem-draggable_1jh2z_13`,"DrawerItem--disabled":`_DrawerItem--disabled_1jh2z_29`,DrawerItem:`_DrawerItem_1jh2z_13`,"Drawer--isDraggingFrom":`_Drawer--isDraggingFrom_1jh2z_39`,"DrawerItem-name":`_DrawerItem-name_1jh2z_63`};L(),L(),L();function __(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function v_(e,t){let n=()=>performance.now(),r,i=0;return function(...a){let o=n(),s=this;o-i>=t?(e.apply(s,a),i=o):(r?.(),r=__(()=>{e.apply(s,a),i=n()},t-(o-i)))}}L();var y_=class{constructor(e,t){this.scaleFactor=1,this.frameEl=null,this.frameRect=null,this.target=e,this.original=t,this.frameEl=document.querySelector(`iframe#preview-frame`),this.frameEl&&(this.frameRect=this.frameEl.getBoundingClientRect(),this.scaleFactor=this.frameRect.width/(this.frameEl.contentWindow?.innerWidth||1))}get x(){return this.original.x}get y(){return this.original.y}get global(){return document!==this.target.ownerDocument&&this.frameRect?{x:this.x*this.scaleFactor+this.frameRect.left,y:this.y*this.scaleFactor+this.frameRect.top}:this.original}get frame(){return document===this.target.ownerDocument&&this.frameRect?{x:(this.x-this.frameRect.left)/this.scaleFactor,y:(this.y-this.frameRect.top)/this.scaleFactor}:this.original}};L();var b_=typeof PointerEvent<`u`?PointerEvent:Event,x_=class extends b_{constructor(e,t){super(e,t),this._originalTarget=null,this.originalTarget=t.originalTarget}set originalTarget(e){this._originalTarget=e}get originalTarget(){return this._originalTarget}},S_=e=>e.sort((e,t)=>{let n=e.data,r=t.data;return n.depth>r.depth?1:r.depth>n.depth?-1:0}),C_=e=>{let t=e?.id;if(!e)return null;if(e.type===`component`){let n=e.data;t=n.containsActiveZone?null:n.zone}else if(e.type===`void`)return`void`;return t},w_=e=>{if(!e)return null;let t=e;return t.nodeType===Node.DOCUMENT_NODE?t.documentElement:t.ownerDocument?e:null},T_=6,E_=(e,t)=>{let n=[],r=e.target.ownerDocument.elementsFromPoint(e.x,e.y),i=r.find(e=>e.getAttribute(`data-puck-preview`)),a=r.find(e=>e.getAttribute(`data-puck-drawer`));if(a&&(r=[a]),i){let t=Bg();t&&(r=t.elementsFromPoint(e.frame.x,e.frame.y))}if(r)for(let i=0;i<r.length;i++){let a=r[i],o=a.getAttribute(`data-puck-dropzone`),s=a.getAttribute(`data-puck-dnd`),c=a.hasAttribute(`data-puck-dnd-void`);if(T_&&(o||s)&&!c){let t=a.getBoundingClientRect(),n={left:t.left+T_,right:t.right-T_,top:t.top+T_,bottom:t.bottom-T_};if(e.frame.x<n.left||e.frame.x>n.right||e.frame.y>n.bottom||e.frame.y<n.top)continue}if(o){let e=t.registry.droppables.get(o);e&&n.push(e)}if(s){let e=t.registry.droppables.get(s);e&&n.push(e)}}return n},D_=(e,t)=>{let n=E_(e,t);if(n.length>0){let e=S_(n),r=t.dragOperation.source,i=e.findIndex(e=>e.id===r?.id),a=r?.id,o=[...e];a&&i>-1&&o.splice(i,1),o=o.filter(e=>{let t=e.data;if(a&&i>-1&&t.path.indexOf(a)>-1)return!1;if(e.type===`dropzone`){let t=e.data;if(!t.isDroppableTarget||t.areaId===a)return!1}else if(e.type===`component`&&!e.data.inDroppableZone)return!1;return!0}),o.reverse();let s=o[0];if(!s)return{zone:null,area:null};let c=s.data,l=`containsActiveZone`in c;return{zone:C_(s),area:l&&c.containsActiveZone?o[0].id:o[0]?.data.areaId}}return{zone:f,area:O}},O_=({onChange:e},t)=>class extends Ci{constructor(n,r){super(n),typeof window<`u`&&this.registerEffect(()=>{let r=v_(r=>{let i=w_(r instanceof x_&&r.originalTarget||r.target);if(!i)return;let a=new y_(i,{x:r.clientX,y:r.clientY});document.elementsFromPoint(a.global.x,a.global.y).some(e=>e.id===t)&&e(D_(a,n),n)},50),i=e=>{r(e)};return document.body.addEventListener(`pointermove`,i,{capture:!0}),()=>{document.body.removeEventListener(`pointermove`,i,{capture:!0})}})}};L();var k_=({zones:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=Bg();if(!i||Jg(i))return()=>{};let a=Array.from(new Set(e)).map(e=>`${Ug(e)} > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`).join(`, `),o=()=>{let e=new Map;return i.querySelectorAll(a).forEach(n=>{let r=n.getAttribute(`data-puck-component`);r&&r!==t&&e.set(r,{el:n,rect:n.getBoundingClientRect()})}),e},s=o(),c=r();return()=>{Yg(i,{zones:e,itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:c},()=>{o().forEach(({el:e,rect:t},n)=>{let r=s.get(n)?.rect;if(!r)return;let i=r.x-t.x,a=r.y-t.y;Math.abs(i)<1&&Math.abs(a)<1||e.animate({translate:[`${i}px ${a}px 0`,`0px 0px 0`]},Kg)})})}};L();var A_=(e,{isDraggingBetweenSlots:t=!1,isNewComponent:n=!1,isDraggingFromHandle:r=!1}={})=>e===`auto`?t||n||r?`static`:`fluid`:e;L(),L(),L();var j_=(e,t)=>{let n=e.indexes.nodes[t];if(!n||n.data.type===`root`||t===`root`)return;let r=`${n.parentId}:${n.zone}`;return{zone:r,index:e.indexes.zones[r].contentIds.indexOf(t)}};function M_(e,t,n=`force`,r=!1,i){return lt(this,null,function*(){let a=yield t().resolveComponentData(e,n);if(!a.didChange&&!r)return;if(a.node.type===`root`||a.node.props.id===`root`){t().dispatch({type:`replaceRoot`,root:ke(a.node),ui:i});return}let s=j_(t().state,a.node.props.id);s?t().dispatch({type:`replace`,data:o(a.node),destinationIndex:s.index,destinationZone:s.zone,ui:i}):console.warn(`Warning: Could not find component with id "${e.props.id}" to resolve its data. Component may have been removed or the id is invalid.`)})}var N_=(e,t,n,r)=>lt(null,null,function*(){let{getState:i}=r,a={type:`insert`,componentType:e,destinationIndex:n,destinationZone:t,id:pe(e)},o=i().state,s=oe(o,a,i()),c=i().dispatch;c(I(F({},a),{recordHistory:!0}));let l={index:n,zone:t};c({type:`setUi`,ui:{itemSelector:l}});let u=he(l,s);u&&(yield M_(u,i,`insert`))});L();var P_=(e,t,n,r)=>lt(null,null,function*(){let i=r.getState().dispatch;i({type:`move`,sourceIndex:t.index,sourceZone:t.zone??f,destinationIndex:n.index,destinationZone:n.zone??f,recordHistory:!1});let a=r.getState().state.indexes.nodes[e]?.data;a&&(yield M_(a,r.getState,`move`))});L();function F_(e){function t(e){return e?e.getAttribute(`dir`)||t(e.parentElement):`ltr`}return e?t(e):`ltr`}L(),L(),L();var I_=(e,t,n)=>Math.max(t,Math.min(n,e)),L_=(e,t)=>{let n=I_(e.x,Math.min(t.x1,t.x2),Math.max(t.x1,t.x2)),r=I_(e.y,Math.min(t.y1,t.y2),Math.max(t.y1,t.y2));return Math.hypot(e.x-n,e.y-r)};L();var R_=e=>{let t=e.replace(/\[[^\]]*\]/g,` `).trim();return t&&t!==`none`?t.split(/\s+/).length:0},z_=(e,t,n=t.getComputedStyle(e))=>{let r=n.display,i=F_(e)===`rtl`;if(r===`flex`||r===`inline-flex`){let e=n.flexDirection;if(e.startsWith(`row`)){let t=e===`row-reverse`;return{axis:`x`,reversed:i?!t:t}}return{axis:`y`,reversed:e===`column-reverse`}}return(r===`grid`||r===`inline-grid`)&&(n.gridAutoFlow.startsWith(`column`)||R_(n.gridTemplateColumns)>1)?{axis:`x`,reversed:i}:{axis:`y`,reversed:!1}},B_=({axis:e,reversed:t})=>{let n=e===`x`,r=t?-1:1;return{horizontal:n,reversed:t,forward:r,start:e=>n?t?e.right:e.left:t?e.bottom:e.top,end:e=>n?t?e.left:e.right:t?e.top:e.bottom,isBefore:(e,t)=>r>0?e<=t:e>=t}},V_=(e,t,n)=>{let r=e.ownerDocument.defaultView;if(!r)return null;let i=new Map(n.map((e,t)=>[e,t])),a=Array.from(e.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>({index:i.get(e.getAttribute(`data-puck-component`)??``)??-1,el:e})).filter(e=>e.index!==-1).sort((e,t)=>e.index-t.index).map(({index:e,el:t})=>({index:e,rect:t.getBoundingClientRect()}));if(a.length===0)return 0;let{horizontal:o,reversed:s,start:c,end:l}=B_(z_(e,r)),u=(e,t,n,r=[n])=>{let i=1/0,a=-1/0;for(let e of r)i=Math.min(i,o?e.top:e.left),a=Math.max(a,o?e.bottom:e.right);return o?{index:e,x1:t,x2:t,y1:n.top,y2:n.bottom,laneStart:i,laneEnd:a}:{index:e,x1:n.left,x2:n.right,y1:t,y2:t,laneStart:i,laneEnd:a}},d=[],f=(e,t,n)=>{let r=n===`before`?c(t):l(t);return u(e,r,t)};for(let e=0;e<=a.length;e++){let t=a[e-1],n=a[e];if(!n)d.push(f(t.index+1,t.rect,`after`));else if(!t)d.push(f(n.index,n.rect,`before`));else if(n.index-t.index>1)d.push(f(t.index+1,t.rect,`after`)),d.push(f(n.index,n.rect,`before`));else if(s?l(t.rect)<c(n.rect):l(t.rect)>c(n.rect))d.push(f(n.index,n.rect,`before`)),d.push(f(n.index,t.rect,`after`));else{let e=(l(t.rect)+c(n.rect))/2;d.push(u(n.index,e,n.rect,[t.rect,n.rect]))}}let p=o?t.y:t.x,m=null,h=1/0,g=null,_=1/0;for(let e of d){let n=L_(t,e);n<h&&(h=n,m=e),p>=e.laneStart&&p<=e.laneEnd&&n<_&&(_=n,g=e)}return(g??m)?.index??null};L();var H_=(e,t)=>{let n=document.querySelector(`iframe#preview-frame`);if(!n||e.ownerDocument!==n.contentDocument)return t;let r=n.getBoundingClientRect(),i=r.width/(n.contentWindow?.innerWidth||1);return i>0?{x:(t.x-r.left)/i,y:(t.y-r.top)/i}:t},U_=e=>{let t=P(),n=(0,z.useRef)(null),r=(0,z.useCallback)(t=>{let n=Bg()?.querySelector(`[data-puck-entry]`);t?n?.setAttribute(`data-puck-line-drag`,`true`):n?.removeAttribute(`data-puck-line-drag`),e.setState({staticDrag:t})},[e]),i=(0,z.useCallback)((e,n)=>{let r=Bg()?.querySelector(Ug(e));return r?V_(r,H_(r,n.dragOperation.position.current),t_(t.getState().state,e)):null},[t]),a=(0,z.useCallback)(n=>{let{previewIndex:r={}}=e.getState(),i=Object.values(r).find(e=>e?.linePlaceholder);if(!i)return;let a=Bg()?.querySelector(Ug(i.zone));if(!a)return;let o=H_(a,n.dragOperation.position.current),s=a.getBoundingClientRect();if(!(o.x>=s.left&&o.x<=s.right&&o.y>=s.top&&o.y<=s.bottom))return;let c=V_(a,o,t_(t.getState().state,i.zone));c!==null&&c!==i.index&&e.setState({previewIndex:I(F({},r),{[i.zone]:I(F({},i),{index:c})})})},[t,e]),o=(0,z.useCallback)(()=>{var e;(e=n.current)==null||e.call(n),n.current=null},[]),s=(0,z.useCallback)(e=>{o();let t=Bg();if(!t)return;let r=null,i=()=>{r===null&&(r=requestAnimationFrame(()=>{r=null,a(e)}))};t.addEventListener(`scroll`,i,{capture:!0,passive:!0}),n.current=()=>{r!==null&&cancelAnimationFrame(r),t.removeEventListener(`scroll`,i,{capture:!0})}},[o,a]);return(0,z.useEffect)(()=>o,[o]),{getTargetIndex:i,setActive:r,startScrollTracking:s,stopScrollTracking:o,update:a}},W_=(0,z.createContext)({dragListeners:{}});function G_(e,t,n=[]){let{setDragListeners:r}=(0,z.useContext)(W_);(0,z.useEffect)(()=>{r&&r(n=>I(F({},n),{[e]:[...n[e]||[],t]}))},n)}var K_=100,q_=e=>{let t=(0,z.useRef)(null);return(0,z.useCallback)(n=>{Ch.setState({fallbackEnabled:!1});let r=pe();t.current=r,setTimeout(()=>{t.current===r&&(Ch.setState({fallbackEnabled:!0}),n.collisionObserver.forceUpdate(!0))},e)},[])},J_=({children:e,disableAutoScroll:t,behavior:n=`auto`})=>{let r=N(e=>e.dispatch),i=N(e=>e.instanceId),a=P(),o=(0,z.useRef)(null),s=q_(100),{getIsDraggingFromHandle:c}=i_(),[l]=(0,z.useState)(()=>{let e=new Map;return We(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,draggingFromHandle:!1,staticDrag:!1,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:(t,n)=>{e.set(t,n)},unregisterRootVirtualizer:t=>{e.delete(t)},scrollToComponent:t=>{let n=Array.from(e.values());if(n.length>0)for(let e of n){let n=e.resolveIndex(t);n<0||e.virtualizer.scrollToIndex(n,{behavior:`auto`,align:`auto`})}else(Bg()?.querySelector(Hg(t)))?.scrollIntoView({behavior:`smooth`})}}))}),u=(0,z.useCallback)(e=>{let{zoneDepthIndex:t={},areaDepthIndex:n={}}=l.getState()||{},r=Object.keys(t).length>0,i=Object.keys(n).length>0,a=!1,o=!1;return(e.zone&&!t[e.zone]||!e.zone&&r)&&(a=!0),(e.area&&!n[e.area]||!e.area&&i)&&(o=!0),{zoneChanged:a,areaChanged:o}},[l]),d=(0,z.useCallback)((e,t)=>{let{zoneChanged:n,areaChanged:r}=u(e);(n||r)&&(l.setState({zoneDepthIndex:e.zone?{[e.zone]:!0}:{},areaDepthIndex:e.area?{[e.area]:!0}:{}}),s(t),setTimeout(()=>{t.collisionObserver.forceUpdate(!0)},50),o.current=null)},[l]),f=Dt(d,K_),p=()=>{f.cancel(),o.current=null};(0,z.useEffect)(()=>{},[]);let[m]=(0,z.useState)(()=>[...t?Qu.plugins.filter(e=>e!==Tu):Qu.plugins,O_({onChange:(e,t)=>{let n=l.getState(),{zoneChanged:r,areaChanged:i}=u(e),a=t.dragOperation.status.dragging;if(i||r){let t={},n={};e.zone&&(t={[e.zone]:!0}),e.area&&(n={[e.area]:!0}),l.setState({nextZoneDepthIndex:t,nextAreaDepthIndex:n})}if(e.zone!==`void`&&n?.zoneDepthIndex.void)d(e,t);else if(i){if(a){let n=o.current;n&&n.area===e.area&&n.zone===e.zone||(p(),f(e,t),o.current=e)}else p(),d(e,t)}else r&&d(e,t),p()}},i)]),h=ph({activatorElements:e=>e.handle&&e.handle!==e.element?[e.element,e.handle]:[e.element],mouse:(e,t)=>ch({event:e,source:t})?[new Hu.Distance({value:5})]:void 0}),[g,_]=(0,z.useState)({}),v=(0,z.useRef)(null),y=(0,z.useRef)(void 0),{getTargetIndex:b,setActive:x,startScrollTracking:S,stopScrollTracking:C,update:w}=U_(l),T=(0,z.useMemo)(()=>({mode:`edit`,areaId:`root`,depth:0}),[]);return(0,B.jsx)(W_.Provider,{value:{dragListeners:g,setDragListeners:_},children:(0,B.jsx)(Bd,{plugins:m,sensors:h,onDragEnd:(e,t)=>{C(),(Bg()?.querySelector(`[data-puck-entry]`))?.removeAttribute(`data-puck-dragging`);let{source:n,target:i}=e.operation;if(!n){x(!1),l.setState({draggedItem:null,draggingFromHandle:!1});return}let{zone:o,index:s}=n.data,{previewIndex:c={}}=l.getState()||{},u=Object.values(c).find(e=>e?.props.id===n.id&&!e.ghost)??null,d=!e.canceled&&i?.type!==`void`&&u?.linePlaceholder?k_({zones:y.current?[y.current.zone,u.zone]:[u.zone],itemId:u.type===`move`?u.props.id:void 0,targetZone:u.zone,getExpectedOrder:()=>t_(a.getState().state,u.zone)}):null,f=()=>{var n,c;if(x(!1),l.setState({draggedItem:null,draggingFromHandle:!1}),e.canceled||i?.type===`void`){l.setState({previewIndex:{}}),(n=g.dragend)==null||n.forEach(n=>{n(e,t)}),r({type:`setUi`,ui:{itemSelector:null,isDragging:!1}});return}let f=u&&u.linePlaceholder&&y.current&&u.zone===y.current.zone&&u.index>y.current.index?u.index-1:u?.index??s;u&&(l.setState({previewIndex:{}}),u.type===`insert`?N_(u.componentType,u.zone,u.index,a):y.current&&P_(u.props.id,y.current,I(F({},u),{index:f}),a),d?.());let p=y.current?.zone!==u?.zone||y.current?.index!==f;r({type:`setUi`,ui:{itemSelector:u?{index:f,zone:u.zone}:{index:s,zone:o},isDragging:!1},recordHistory:p}),(c=g.dragend)==null||c.forEach(n=>{n(e,t)})},p;p=on(()=>{n.status===`idle`&&(f(),p?.())})},onDragMove:(e,t)=>{var n;w(t),(n=g.dragmove)==null||n.forEach(n=>{n(e,t)})},onDragOver:(e,t)=>{var r;if(e.preventDefault(),!l.getState()?.draggedItem)return;p();let{source:i,target:o}=e.operation;if(!o||!i||o.type===`void`)return;let[s]=i.id.split(`:`),[c]=o.id.split(`:`),u=i.data,d=u.zone,f=u.index,m=``,h=0;if(o.type===`component`){let e=o.data;m=e.zone;let n=t.collisionObserver.collisions[0]?.data;h=Dh({position:Eh(n?.direction,F_(o.element)),sourceIndex:f,targetIndex:e.index,isSameZone:d===m})}else m=o.id.toString(),h=0;let _=a.getState().state.indexes.nodes[o.id]?.path||[];if(!(c===s||_.find(e=>{let[t]=e.split(`:`);return t===s}))){if(v.current===`new`){let e=A_(n,{isNewComponent:!0})===`static`;e&&(h=b(m,t)??h),x(e),l.setState({previewIndex:{[m]:{componentType:u.componentType,type:`insert`,index:h,zone:m,element:i.element,props:{id:i.id.toString()},linePlaceholder:e}}})}else{y.current||={zone:u.zone,index:u.index};let e=he(y.current,a.getState().state);if(e){let r=y.current.zone,a=r!==m,o=A_(n,{isDraggingBetweenSlots:a,isDraggingFromHandle:l.getState().draggingFromHandle})===`static`;o&&(h=b(m,t)??h),x(o);let s={[m]:{componentType:u.componentType,type:`move`,index:h,zone:m,props:e.props,element:i.element,linePlaceholder:o}};if(o&&a){let t=l.getState().previewIndex[r],n=y.current.index;t&&!t.linePlaceholder&&(n=t.index),s[r]={componentType:u.componentType,type:`move`,index:n,zone:r,props:e.props,element:i.element,ghost:!0}}l.setState({previewIndex:s})}}(r=g.dragover)==null||r.forEach(n=>{n(e,t)})}},onDragStart:(e,t)=>{var r;n!==`fluid`&&S(t);let{source:i}=e.operation;if(i?.type===`component`){let e=i.data,t={zone:e.zone,index:e.index};y.current=t;let r=he(t,a.getState().state);if(r){let t=A_(n,{isDraggingFromHandle:l.getState().draggingFromHandle})===`static`;x(t),l.setState({previewIndex:{[e.zone]:{componentType:e.componentType,type:`move`,index:e.index,zone:e.zone,props:r.props,element:i.element,linePlaceholder:t}}})}}(r=g.dragstart)==null||r.forEach(n=>{n(e,t)})},onBeforeDragStart:e=>{let t=e.operation.source?.type===`drawer`;v.current=t?`new`:`existing`,y.current=void 0,l.setState({draggedItem:e.operation.source,draggingFromHandle:c()}),a.getState().selectedItem?.props.id===e.operation.source?.id?r({type:`setUi`,ui:{isDragging:!0},recordHistory:!1}):r({type:`setUi`,ui:{itemSelector:null,isDragging:!0},recordHistory:!1}),(Bg()?.querySelector(`[data-puck-entry]`))?.setAttribute(`data-puck-dragging`,`true`),x(!1)},children:(0,B.jsx)(Rg,{store:l,children:(0,B.jsx)(zg,{value:T,children:e})})})})},Y_=({children:e,disableAutoScroll:t,behavior:n})=>N(e=>e.status)===`LOADING`?e:(0,B.jsx)(J_,{disableAutoScroll:t,behavior:n,children:e}),X_=R(`Drawer`,g_),Z_=R(`DrawerItem`,g_),Q_=({children:e,name:t,label:n,dragRef:r,isDragDisabled:i})=>{let a=(0,z.useMemo)(()=>e||(({children:e})=>(0,B.jsx)(`div`,{className:Z_(`default`),children:e})),[e]);return(0,B.jsx)(`div`,{className:Z_({disabled:i}),ref:r,onMouseDown:e=>e.preventDefault(),"data-testid":r?`drawer-item:${t}`:``,"data-puck-drawer-item":!0,children:(0,B.jsx)(a,{name:t,children:(0,B.jsx)(`div`,{className:Z_(`draggableWrapper`),children:(0,B.jsxs)(`div`,{className:Z_(`draggable`),children:[(0,B.jsx)(`div`,{className:Z_(`name`),children:n??t}),(0,B.jsx)(`div`,{className:Z_(`icon`),children:(0,B.jsx)(sh,{})})]})})})})},$_=({children:e,name:t,label:n,id:r,isDragDisabled:i})=>{let a=n_((0,z.useContext)(Lg)),{ref:o}=Wd({id:r,data:{componentType:t},disabled:i,type:`drawer`,plugins:[$l.configure({dropAnimation:a})]});return(0,B.jsx)(`div`,{className:X_(`draggable`),children:(0,B.jsx)(Q_,{name:t,label:n,dragRef:o,isDragDisabled:i,children:e})})},ev=({name:e,children:t,id:n,label:r,index:i,isDragDisabled:a})=>{let o=n||e,[s,c]=(0,z.useState)(pe(o));return i!==void 0&&console.error("Warning: The `index` prop on Drawer.Item is deprecated and no longer required."),G_(`dragend`,()=>{c(pe(o))},[o]),(0,B.jsx)(`div`,{children:(0,B.jsx)($_,{name:e,label:r,id:s,isDragDisabled:a,children:t})},s)},tv=({children:e,droppableId:t,direction:n})=>{t&&console.error("Warning: The `droppableId` prop on Drawer is deprecated and no longer required."),n&&console.error("Warning: The `direction` prop on Drawer is deprecated and no longer required to achieve multi-directional dragging.");let r=Km(),{ref:i}=xf({id:r,type:`void`,collisionPriority:0});return(0,B.jsx)(`div`,{className:X_(),ref:i,"data-puck-dnd":r,"data-puck-drawer":!0,"data-puck-dnd-void":!0,children:e})};tv.Item=ev,L();var nv=(e,t)=>e.getState().state.indexes.zones[t].contentIds.length,rv=({zoneCompound:e,userMinEmptyHeight:t,ref:n})=>{let r=P(),[i,a]=(0,z.useState)(0),[o,s]=(0,z.useState)(!1),{draggedItem:c,isZone:l}=eh(Lg,t=>({draggedItem:t.draggedItem?.data.zone===e?t.draggedItem:null,isZone:t.draggedItem?.data.zone===e})),u=(0,z.useRef)(0),d=Mg(t=>{if(t){let t=nv(r,e);if(a(0),t||u.current===0){s(!1);return}let n=r.getState().selectedItem,i=r.getState().state.indexes.zones,o=r.getState().nodes;o.setOverlayVisible(n?.props.id,!1),setTimeout(()=>{let t=i[e]?.contentIds||[];o.syncNodes(t),n&&setTimeout(()=>{o.syncNode(n.props.id),o.setOverlayVisible(n.props.id,!0)},200),s(!1)},100)}},[r,i,e]);(0,z.useEffect)(()=>{if(c&&n.current&&l){let t=n.current.getBoundingClientRect();return u.current=nv(r,e),a(t.height),s(!0),d()}},[n.current,c,d]);let f=isNaN(Number(t))?t:`${t}px`;return[i?`${i}px`:f,o]};L(),L();function iv(e,t){let n=Hd();return(0,z.useCallback)((...t)=>lt(null,null,function*(){return yield n?.renderer.rendering,e(...t)}),[...t,n])}var av=(e,t)=>{let n=(0,z.useContext)(Lg),r=eh(Lg,e=>e.previewIndex[t]),i=N(e=>e.state.ui.isDragging),[a,o]=(0,z.useState)(e),[s,c]=(0,z.useState)(r),l=iv((e,t,n,r,i,a)=>{(!n||i)&&(t&&!t.linePlaceholder?o(ve(e.filter(e=>e!==t.props.id),t.index,t.props.id)):o(i&&!a?e.filter(e=>e!==r):e),c(t))},[]);return(0,z.useEffect)(()=>{let t=n.getState(),a=t.draggedItem?.id,o=Object.values(t.previewIndex||{}),s=o.length>0,c=o.some(e=>e?.linePlaceholder);l(e,r,i,a,s,c)},[e,r,i]),[a,s]};L();var ov=`dynamic`,sv=`x`,cv=`y`,lv=(e,t)=>{let n=N(e=>e.status),[r,i]=(0,z.useState)(t||cv),a=(0,z.useCallback)(()=>{if(e.current){let t=window.getComputedStyle(e.current);t.display===`grid`?i(ov):t.display===`flex`&&t.flexDirection===`row`?i(sv):i(cv)}},[e.current]);return(0,z.useEffect)(()=>{let e=()=>{a()};return window.addEventListener(`viewportchange`,e),()=>{window.removeEventListener(`viewportchange`,e)}},[]),(0,z.useEffect)(a,[n,t]),[r,a]};L();var uv=({componentId:e,zone:t})=>{let n=N(e=>e.config),r=N(e=>e.metadata),i=N(It(n=>{let r=n.state.indexes;return(r.zones[`${e}:${t}`]?.contentIds??[]).map(e=>r.nodes[e].flatData)}));return(0,B.jsx)(v,{content:i,zone:t,config:n,metadata:r})};L(),L();function dv(e,t,n,r,i){let a=(0,z.useRef)(null),o=(0,z.useRef)(null),s=(0,z.useRef)(t.props),c=(0,z.useMemo)(()=>d(n,r,i),[n,r,i]),l=(0,z.useMemo)(()=>{let n=(t.type===`root`?e.root:e.components?.[t.type])?.fields??{},r=a.current!==c,i,l=!1;if(!o.current||r)for(let e in t.props)n[e]?.type===`slot`&&(l=!0);else{i=[`id`];let e=new Set([...Object.keys(t.props),...Object.keys(o.current)]);for(let r of e)t.props[r]!==o.current[r]&&(i.push(r),n[r]?.type===`slot`&&(l=!0))}let u=E(t,c,e,!1,l,i).props;return o.current=t.props,a.current=c,s.current=i?F(F({},s.current),u):u,s.current},[e,t,c]);return(0,z.useMemo)(()=>F(F({},t.props),l),[t.props,l])}L(),L(),L();var fv=(e,t={})=>{if(!e)return;let{disableDrag:n=!1,disableDragOnFocus:r=!0}=t,i=e=>{e.stopPropagation()};e.addEventListener(`mouseover`,i,{capture:!0});let a=()=>{setTimeout(()=>{e.addEventListener(`pointerdown`,i,{capture:!0})},200)},o=()=>{e.removeEventListener(`pointerdown`,i,{capture:!0})};return n?e.addEventListener(`pointerdown`,i,{capture:!0}):r&&(e.addEventListener(`focus`,a,{capture:!0}),e.addEventListener(`blur`,o,{capture:!0})),e.setAttribute(`data-puck-overlay-portal`,`true`),()=>{e.removeEventListener(`mouseover`,i,{capture:!0}),n?e.removeEventListener(`pointerdown`,i,{capture:!0}):r&&(e.removeEventListener(`focus`,a,{capture:!0}),e.removeEventListener(`blur`,o,{capture:!0})),e.removeAttribute(`data-puck-overlay-portal`)}};L();var pv=R(`InlineTextField`,{InlineTextField:`_InlineTextField_blawx_1`}),mv=(0,z.memo)(({placeholder:e,propPath:t,componentId:n,value:r,isReadOnly:i,opts:a={}})=>{let o=(0,z.useRef)(null),s=P(),c=a.disableLineBreaks??!1;(0,z.useEffect)(()=>{let e=s.getState(),i=e.state.indexes.nodes[n].data;if(!e.getComponentConfig(i.type))throw Error(`InlineTextField Error: No config defined for ${i.type}`);if(o.current){let e=r??``;e&&e===o.current.innerText||o.current.replaceChildren(e);let i=fv(o.current),a=e=>lt(null,null,function*(){let r=s.getState().state.indexes.nodes[n],i=e.target.innerText;c&&(i=i.replaceAll(/\n/gm,``));let a=Fm(r.data.props,t,i);yield M_(I(F({},r.data),{props:a}),s.getState,`replace`,!0)});return o.current.addEventListener(`input`,a),()=>{var e;(e=o.current)==null||e.removeEventListener(`input`,a),i?.()}}},[s,o.current,r,c]);let[l,u]=(0,z.useState)(!1),[d,f]=(0,z.useState)(!1);return(0,B.jsx)(`span`,{className:pv(),"data-placeholder":e,ref:o,contentEditable:l||d?`plaintext-only`:`false`,onClick:e=>{e.preventDefault(),e.stopPropagation()},onClickCapture:e=>{e.preventDefault(),e.stopPropagation();let t=j_(s.getState().state,n);s.getState().setUi({itemSelector:t})},onKeyDown:e=>{e.stopPropagation(),(c&&e.key===`Enter`||i)&&e.preventDefault()},onKeyUp:e=>{e.stopPropagation(),e.preventDefault()},onMouseOverCapture:()=>u(!0),onMouseOutCapture:()=>u(!1),onFocus:()=>f(!0),onBlur:()=>f(!1)})}),hv=()=>({text:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,B.jsx)(mv,{propPath:r,componentId:t,value:e,opts:{disableLineBreaks:!0},isReadOnly:i,placeholder:n.placeholder}):e,textarea:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,B.jsx)(mv,{propPath:r,componentId:t,value:e,isReadOnly:i,placeholder:n.placeholder}):e,custom:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable&&typeof e==`string`?(0,B.jsx)(mv,{propPath:r,componentId:t,value:e,isReadOnly:i}):e});L();var gv=(0,z.lazy)(()=>gt(()=>import(`./Editor-2JZINCXP-DoBi1kRe.js`).then(e=>({default:e.Editor})),__vite__mapDeps([15,1,16,9,6,14,5,7,8,10,2,3,4,11,12,13]))),_v=(0,z.lazy)(()=>gt(()=>import(`./Render-H3USS5FU-CCWq_YYR.js`).then(e=>({default:e.RichTextRender})),__vite__mapDeps([17,1,16,9,6,14,5,7,8,10]))),vv=(0,z.memo)(({value:e,componentId:t,propPath:n,field:r,id:i})=>{let a=(0,z.useRef)(null),o=P(),s=e=>{e.preventDefault(),e.stopPropagation()},c=e=>{e.preventDefault(),e.stopPropagation();let n=j_(o.getState().state,t);o.getState().setUi({itemSelector:n})};(0,z.useEffect)(()=>{if(!a.current)return;let e=fv(a.current,{disableDragOnFocus:!0});return()=>e?.()},[a.current]);let l=(0,z.useCallback)((e,r)=>lt(null,null,function*(){let i=o.getState().state.indexes.nodes[t],a=Fm(i.data.props,n,e);yield M_(I(F({},i.data),{props:a}),o.getState,`replace`,!0,r)}),[o,t,n]),u=(0,z.useCallback)(e=>{o.setState({currentRichText:{inlineComponentId:t,inline:!0,field:r,editor:e,id:i}})},[r,t]);if(!r.contentEditable)return(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(b,{content:e,field:r}),children:(0,B.jsx)(_v,{content:e,field:r})});let d={content:e,onChange:l,field:r,inline:!0,onFocus:u,id:i,name:n};return(0,B.jsx)(`div`,{ref:a,onClick:s,onClickCapture:c,children:(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(dg,F({},d)),children:(0,B.jsx)(gv,F({},d))})})});vv.displayName=`InlineEditorWrapper`;var yv=()=>({richtext:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>{let{contentEditable:a=!0,tiptap:o}=n;if(a===!1||i)return(0,B.jsx)(_v,{content:e,field:n});let s=`${t}_${n.type}_${r}`;return(0,B.jsx)(vv,{value:e,componentId:t,propPath:r,field:n,id:s},s)}}),bv=({component:e})=>{let t=N(e=>e.config),n=N(e=>e.plugins),r=N(e=>e.fieldTransforms),i=e.props.id,a=N(e=>e.componentState[i]?.loadingCount>0),o=N(It(e=>e.state.indexes.nodes[i]?.data.readOnly));return dv(t,e,(0,z.useMemo)(()=>F(F(F(F(F({},C(Pv,e=>(0,B.jsx)(uv,{componentId:i,zone:e.zone}))),hv()),yv()),n.reduce((e,t)=>(t.fieldTransforms&&Object.keys(t.fieldTransforms).forEach(n=>{e[n]=t.fieldTransforms[n]}),e),{})),r),[n,r,i]),o,a)};L(),L();function xv(e,t,n=[]){if(Object.is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;let r=new Set(n),i=Object.keys(e).filter(e=>!r.has(e)),a=Object.keys(t).filter(e=>!r.has(e));if(i.length!==a.length)return!1;for(let n=0;n<i.length;n++){let r=i[n];if(!Object.prototype.hasOwnProperty.call(t,r))return!1;let a=e[r],o=t[r];if(!Object.is(a,o))return!1}return!0}var Sv=(0,z.memo)(({Component:e,componentProps:t})=>(0,B.jsx)(e,F({},t)),(e,t)=>{let n=!0;return`puck`in e.componentProps&&`puck`in t.componentProps&&(n=_(e.componentProps.puck,t.componentProps.puck)),e.Component===t.Component&&xv(e.componentProps,t.componentProps,[`puck`])&&n});L();var Cv=5,wv=320,Tv=new Map,Ev=e=>Tv.get(e)??wv,Dv=(e,t)=>{t<=0||Tv.set(e,t)},Ov=({contentIds:e,zoneCompound:t,renderItem:n})=>{let r=N(e=>e.selectedItem?.props.id??null),i=Bg(),a=(0,z.useContext)(Lg),o=eh(Lg,e=>{let t=e.draggedItem?.id;return t?String(t):null}),s=eh(Lg,e=>{if(e.draggedItem?.id){let[t]=Object.entries(e.previewIndex??{}).find(([,e])=>!e?.ghost)??[];return t?.split(`:`)[0]}return null}),c=i?.defaultView,l=(0,z.useRef)(new Map),u=P(),d=(0,z.useCallback)(t=>{if(!t||t===`root`)return-1;let n=e.indexOf(t);if(n>-1)return n;let r=u.getState().state.indexes.nodes?.[t]?.path??[];for(let t=r.length-1;t>=0;--t){let n=r[t]?.split(`:`)[0];if(!n||n===`root`)continue;let i=e.indexOf(n);if(i>-1)return i}return-1},[u,e]),f=(0,z.useMemo)(()=>{let e=new Set;return[r,o,s].forEach(t=>{let n=d(t);n>-1&&e.add(n)}),Array.from(e).sort((e,t)=>e-t)},[s,o,d,r]),p=(0,z.useCallback)(e=>{let t=um(e);return f.forEach(e=>{t.includes(e)||t.push(e)}),t.sort((e,t)=>e-t),t},[f]),m=jm({count:e.length,getItemKey:t=>e[t],estimateSize:t=>Ev(e[t]),getScrollElement:()=>c??null,overscan:Cv,observeElementRect:(e,t)=>c?pm(e,t):dm(e,t),observeElementOffset:(e,t)=>c?_m(e,t):gm(e,t),scrollToFn:(e,t,n)=>c?bm(e,t,n):xm(e,t,n),rangeExtractor:p,initialOffset:()=>c?c.scrollY:0});(0,z.useEffect)(()=>(a.getState().registerRootVirtualizer(t,{resolveIndex:e=>d(e),virtualizer:m}),()=>{a.getState().unregisterRootVirtualizer(t)}),[d,m,t,a]);let h=(0,z.useCallback)(e=>{let t=l.current.get(e);if(t)return t;let n=t=>{if(!t)return;let n=Math.ceil(t.getBoundingClientRect().height)||wv;typeof n==`number`&&n>0&&Dv(e,n)};return l.current.set(e,n),n},[]);(0,z.useEffect)(()=>{let t=new Set(e);Array.from(l.current.keys()).forEach(e=>{t.has(e)||l.current.delete(e)})},[e]);let g=m.getVirtualItems(),_=m.getTotalSize(),v=(0,z.useMemo)(()=>{let t=[],r=0,i=-1;g.forEach(a=>{if(!a)return;let o=e[a.index],s=Math.max(a.start-r,0);s>0&&t.push((0,B.jsx)(`div`,{style:{height:`${s}px`}},`gap:${i}:${a.index}`)),t.push(n({componentId:o,index:a.index,measureRef:h(o)})),r=a.end,i=a.index});let a=Math.max(_-r,0);return a>0&&t.push((0,B.jsx)(`div`,{style:{height:`${a}px`}},`gap:${i}:end`)),t},[_,g,h]);return(0,B.jsx)(B.Fragment,{children:v})};L();var kv=R(`DropZone`,m_),Av=`var(--puck-line-placeholder-width, 2px)`,jv=({zoneRef:e,contentIds:t,index:n})=>{let[r,i]=(0,z.useState)();return(0,z.useLayoutEffect)(()=>{let r=e.current,a=r?.ownerDocument.defaultView;if(!r||!a)return;let o=e=>e?a.getComputedStyle(e):void 0,s=e=>parseFloat(e??``)||0,c=e=>{let n=t[e];if(n===void 0)return;let i=r.querySelector(`:scope > ${Hg(n)}:not([data-dnd-dragging])`);if(i)return{el:i,rect:i.getBoundingClientRect()}},l=r.getBoundingClientRect(),u=a.getComputedStyle(r),d=c(n-1),f=c(n),p=f??d,{horizontal:m,reversed:h,forward:g,start:_,end:v,isBefore:y}=B_(z_(r,a,u)),b=s(m?u.columnGap:u.rowGap),x=(e,t)=>{let n=t===`start`==!h?m?`marginLeft`:`marginTop`:m?`marginRight`:`marginBottom`;return s(o(e)?.[n])},S=s(u.borderLeftWidth),C=s(u.borderTopWidth),w=s(u.borderRightWidth),T=s(u.borderBottomWidth),E;E=f?d&&y(v(d.rect),_(f.rect))?(v(d.rect)+_(f.rect))/2:_(f.rect)-g*(Math.max(x(f.el,`start`),b)/2):d?v(d.rect)+g*(Math.max(x(d.el,`end`),b)/2):m?h?l.right-w-s(u.paddingRight):l.left+S+s(u.paddingLeft):h?l.bottom-T-s(u.paddingBottom):l.top+C+s(u.paddingTop),i(m?{top:(p?.rect.top??l.top+C+s(u.paddingTop))-l.top+r.scrollTop-C,height:p?.rect.height??l.height-C-T-s(u.paddingTop)-s(u.paddingBottom),left:I_(E-l.left+r.scrollLeft-S,0,r.scrollWidth),width:Av,transform:`translateX(-50%)`}:{left:(p?.rect.left??l.left+S+s(u.paddingLeft))-l.left+r.scrollLeft-S,width:p?.rect.width??l.width-S-w-s(u.paddingLeft)-s(u.paddingRight),top:I_(E-l.top+r.scrollTop-C,0,r.scrollHeight),height:Av,transform:`translateY(-50%)`})},[e,t,n]),r?(0,B.jsx)(`div`,{className:kv(`linePlaceholder`),style:r,"data-puck-line-placeholder":!0}):null},Mv=R(`DropZone`,m_),Nv=({element:e,label:t,override:n})=>e?(0,B.jsx)(`div`,{dangerouslySetInnerHTML:{__html:e.outerHTML}}):(0,B.jsx)(Q_,{name:t,children:n}),Pv=e=>(0,B.jsx)(Iv,F({},e)),Fv=(0,z.memo)(({zoneCompound:e,componentId:t,index:n,dragAxis:r,collisionAxis:i,inDroppableZone:a,itemRef:o})=>{let s=N(e=>e.metadata),{depth:c=1}=(0,z.useContext)(Ig)??{},l=(0,z.useContext)(Lg),d=N(It(e=>e.state.indexes.nodes[t]?.flatData.props)),f=N(e=>e.state.indexes.nodes[t]?.data.type),p=P(),m=(0,z.useMemo)(()=>{if(d)return u({type:f,props:d});let n=l.getState().previewIndex[e];return t===n?.props.id?{type:n.componentType,props:n.props,previewType:n.type,element:n.element}:null},[p,t,e,f,d]),h=N(e=>m?.type?e.config.components[m.type]:null),g=(0,z.useMemo)(()=>({renderDropZone:Pv,isEditing:!0,dragRef:null,metadata:F(F({},s),h?.metadata)}),[s,h?.metadata]),_=N(e=>e.overrides),v=N(e=>e.componentState[t]?.loadingCount>0),y=N(e=>e.selectedItem?.props.id===t||!1),b=A(`label-component`),x=A(`canvas-noconfig`,{type:(m?.type)?.toString()??``}),S=h?.label??m?.type.toString()??b,C=(0,z.useMemo)(()=>I(F(F({},h?.defaultProps),m?.props),{puck:g,editMode:!0}),[h?.defaultProps,m?.props,g]),w=bv({component:(0,z.useMemo)(()=>({type:m?.type??f,props:C}),[m?.type,f,C])});if(!m)return;let T=h?h.render:()=>(0,B.jsx)(`div`,{style:{padding:48,textAlign:`center`},children:x}),E=m.type,ee=`previewType`in m&&m.previewType===`insert`;return(0,B.jsx)(p_,{id:t,componentType:E,zoneCompound:e,depth:c+1,index:n,isLoading:v,isSelected:y,label:S,autoDragAxis:r,userDragAxis:i,inDroppableZone:a,itemRef:o,children:e=>h?.inline&&!ee?(0,B.jsx)(Sv,{Component:T,componentProps:I(F({},w),{puck:I(F({},w.puck),{dragRef:e})})}):(0,B.jsx)(`div`,{ref:e,children:ee?(0,B.jsx)(Nv,{label:S,override:_.componentItem??_.drawerItem,element:`element`in m&&m.element?m.element:void 0}):(0,B.jsx)(Sv,{Component:T,componentProps:w})})})}),Iv=(0,z.forwardRef)(function(e,t){let{props:{zone:n,allow:r,disallow:i,style:a,className:o,minEmptyHeight:s=`128px`,collisionAxis:c,as:l},forwardableProps:u}=x(e),d=(0,z.useContext)(Ig),p=P(),{areaId:m,depth:h=0,registerLocalZone:g,unregisterLocalZone:_}=d??{},v=N(It(e=>m?e.state.indexes.nodes[m]?.path:null)),y=f;m&&n!==`root:default-zone`&&(y=`${m}:${n}`);let b=y===`root:default-zone`||n===`root:default-zone`||m===`root`,S=eh(Lg,e=>e.nextAreaDepthIndex[m||``]),C=N(It(e=>e.state.indexes.zones[y]?.contentIds)),w=N(It(e=>e.state.indexes.zones[y]?.type));(0,z.useEffect)(()=>{(!w||w===`dropzone`)&&d?.registerZone&&d?.registerZone(y)},[w,p]),(0,z.useEffect)(()=>{w===`dropzone`&&y!==`root:default-zone`&&console.warn(`DropZones have been deprecated in favor of slot fields and will be removed in a future version of Puck. Please see the migration guide: https://www.puckeditor.com/docs/guides/migrations/dropzones-to-slots`)},[w]);let T=(0,z.useMemo)(()=>C||[],[C]),E=(0,z.useRef)(null),ee=(0,z.useCallback)(e=>h_(e,{allow:r,disallow:i}),[r,i]),D=eh(Lg,e=>{let t=e.draggedItem?.data.componentType;return ee(t)}),O=S||b,te=eh(Lg,e=>{let t=!0;return t=e.zoneDepthIndex[y]??!1,t&&=D,t});(0,z.useEffect)(()=>(g&&g(y,D||te),()=>{_&&_(y)}),[D,te,y]);let[ne,k]=av(T,y),re=k&&!k.linePlaceholder?1:0,A=ne.length===re,j=te&&A,ie=(0,z.useContext)(Lg);(0,z.useEffect)(()=>{let{enabledIndex:e}=ie.getState();ie.setState({enabledIndex:I(F({},e),{[y]:te})})},[te,ie,y]);let{ref:ae}=xf({id:y,collisionPriority:te?h:0,disabled:!j,collisionDetector:xh,type:`dropzone`,data:{areaId:m,depth:h,isDroppableTarget:D,path:v||[]}}),oe=N(e=>e?.selectedItem&&m===e?.selectedItem.props.id),[se]=lv(E,c),[M,ce]=rv({zoneCompound:y,userMinEmptyHeight:s,ref:E}),le=(0,z.useCallback)(e=>{Fg([E,ae,t],e)},[ae]),ue=N(e=>e._experimentalVirtualization),de=l??`div`,fe=ue&&(m??`root`)===`root`&&h===0;return(0,B.jsxs)(de,I(F({},u),{className:`${Mv({isRootZone:b,hoveringOverArea:O,isEnabled:te,isAreaSelected:oe,hasChildren:T.length>0,isAnimating:ce})}${o?` ${o}`:``}`,ref:le,"data-testid":`dropzone:${y}`,"data-puck-dropzone":y,style:I(F({},a),{"--puck-slot-min-empty-height":M,backgroundColor:a?.backgroundColor}),children:[fe?(0,B.jsx)(Ov,{contentIds:ne,zoneCompound:y,renderItem:e=>(0,B.jsx)(Fv,{zoneCompound:y,componentId:e.componentId,dragAxis:se,index:e.index,collisionAxis:c,inDroppableZone:D,itemRef:e.measureRef},e.componentId)}):ne.map((e,t)=>(0,B.jsx)(Fv,{zoneCompound:y,componentId:e,dragAxis:se,index:t,collisionAxis:c,inDroppableZone:D},e)),k?.linePlaceholder&&(0,B.jsx)(jv,{zoneRef:E,contentIds:T,index:k.index})]}))}),Lv=({config:e,item:t,metadata:n,fieldTransforms:r})=>{let i=e.components[t.type],a=T(e,t,t=>(0,B.jsx)(v,I(F({},t),{config:e,metadata:n,fieldTransforms:r})),r),o=(0,z.useMemo)(()=>({areaId:a.id,depth:1}),[a.id]);return(0,B.jsx)(zg,{value:o,children:(0,B.jsx)(i.render,I(F({},a),{puck:I(F({},a.puck),{renderDropZone:Rv,metadata:F(F({},n),i.metadata)})}))},a.id)},Rv=e=>(0,B.jsx)(zv,F({},e)),zv=(0,z.forwardRef)(function(e,t){let{props:{className:n,style:r,zone:i,as:a},forwardableProps:o}=x(e),s=(0,z.useContext)(Ig),{areaId:l=`root`}=s||{},{config:u,data:d,metadata:f,fieldTransforms:p}=(0,z.useContext)(Hv),m=`${l}:${i}`,h=d?.content||[];(0,z.useEffect)(()=>{h||s?.registerZone&&s?.registerZone(m)},[h]);let g=a??`div`;return!d||!u?null:(m!==`root:default-zone`&&(h=c(d,m).zones[m]),(0,B.jsx)(g,I(F({},o),{className:n,style:r,ref:t,children:h.map(e=>u.components[e.type]?(0,B.jsx)(Lv,{config:u,item:e,metadata:f,fieldTransforms:p},e.props.id):null)})))}),Bv=e=>(0,B.jsx)(Vv,F({},e)),Vv=(0,z.forwardRef)(function(e,t){return(0,z.useContext)(Ig)?.mode===`edit`?(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(Iv,I(F({},e),{ref:t}))}):(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(zv,I(F({},e),{ref:t}))})}),Hv=z.createContext({config:{components:{}},data:{root:{},content:[]},metadata:{}});function Uv({config:e,data:t,metadata:n={},fieldTransforms:r}){let i=r,a=I(F({},t),{root:t.root||{},content:t.content||[]}),o=`props`in a.root?a.root.props:a.root,s=o?.title||``,c=I(F({},o),{puck:{renderDropZone:Bv,isEditing:!1,dragRef:null,metadata:n},title:s,editMode:!1,id:`puck-root`}),l=T(e,{type:`root`,props:c},t=>(0,B.jsx)(S,I(F({},t),{config:e,metadata:n,fieldTransforms:i})),i),u=(0,z.useMemo)(()=>({mode:`render`,depth:0}),[]);return e.root?.render?(0,B.jsx)(Hv.Provider,{value:{config:e,data:a,metadata:n,fieldTransforms:i},children:(0,B.jsx)(zg,{value:u,children:(0,B.jsx)(e.root.render,I(F({},l),{children:(0,B.jsx)(Rv,{zone:D})}))})}):(0,B.jsx)(Hv.Provider,{value:{config:e,data:a,metadata:n,fieldTransforms:i},children:(0,B.jsx)(zg,{value:u,children:(0,B.jsx)(Rv,{zone:D})})})}L(),L();function Wv(e,t,n){return lt(this,null,function*(){let r=t().state.indexes.nodes[e];r?yield M_(r.data,t,n):console.warn(`Warning: Could not find component with id "${e}" to resolve its data. Component may have been removed or the id is invalid.`)})}L();function Gv(e,t,n){return lt(this,null,function*(){let r=he(e,t().state);r?yield M_(o(r),t,n):console.warn(`Warning: Could not find component for selector "${JSON.stringify(e)}" to resolve its data. Component may have been removed or the selector is invalid.`)})}var Kv=(e,t)=>{let n={back:e.history.back,forward:e.history.forward,setHistories:e.history.setHistories,setHistoryIndex:e.history.setHistoryIndex,hasPast:e.history.hasPast(),hasFuture:e.history.hasFuture(),histories:e.history.histories,index:e.history.index},r={appState:M(e.state),config:e.config,dispatch:e.dispatch,getPermissions:e.permissions.getPermissions,refreshPermissions:e.permissions.refreshPermissions,resolveDataById:(e,n)=>Wv(e,t,n),resolveDataBySelector:(e,n)=>Gv(e,t,n),history:n,selectedItem:e.selectedItem||null,getItemBySelector:t=>he(t,e.state),getItemById:t=>e.state.indexes.nodes[t].data,getSelectorForId:t=>j_(e.state,t),getParentById:t=>{let n=e.state.indexes.nodes[t].parentId;if(n===null)return;let r=e.state.indexes.nodes[n];if(r)return r.data},dictionary:e.dictionary};return r.__private={appState:e.state},r},qv=(0,z.createContext)(null),Jv=e=>({state:e.state,config:e.config,dispatch:e.dispatch,permissions:e.permissions,history:e.history,selectedItem:e.selectedItem,dictionary:e.dictionary}),Yv=e=>{let[t]=(0,z.useState)(()=>We(()=>Kv(Jv(e.getState()),e.getState)));return(0,z.useEffect)(()=>e.subscribe(e=>Jv(e),n=>{t.setState(Kv(n,e.getState))}),[]),t};function Xv(){return function(e){let t=(0,z.useContext)(qv);if(!t)throw Error(`usePuck must be used inside <Puck>.`);return k(t,e??(e=>e))}}L(),L(),L(),L(),L();var Zv=R(`ComponentList`,{ComponentList:`_ComponentList_htktj_1`,"ComponentList--isExpanded":`_ComponentList--isExpanded_htktj_5`,"ComponentList-content":`_ComponentList-content_htktj_9`,"ComponentList-title":`_ComponentList-title_htktj_17`,"ComponentList-titleIcon":`_ComponentList-titleIcon_htktj_63`}),Qv=({name:e,label:t})=>{let n=N(e=>e.overrides),r=N(t=>t.permissions.getPermissions({type:e}).insert);return(0,z.useEffect)(()=>{n.componentItem&&console.warn("The `componentItem` override has been deprecated and renamed to `drawerItem`")},[n]),(0,B.jsx)(tv.Item,{label:t,name:e,isDragDisabled:!r,children:n.componentItem??n.drawerItem})},$v=({children:e,title:t,id:n})=>{let r=N(e=>e.config),i=N(e=>e.setUi),a=N(e=>e.state.ui.componentList),{expanded:o=!0}=a[n]||{},s=`puck-drawer-category-${n}`,c=A(`drawer-category-collapse`,{title:t??``}),l=A(`drawer-category-expand`,{title:t??``});return(0,B.jsxs)(`div`,{className:Zv({isExpanded:o}),children:[t&&(0,B.jsxs)(`button`,{type:`button`,className:Zv(`title`),"aria-expanded":o,"aria-controls":s,onClick:()=>i({componentList:I(F({},a),{[n]:I(F({},a[n]),{expanded:!o})})}),title:o?c:l,children:[(0,B.jsx)(`div`,{children:t}),(0,B.jsx)(`div`,{className:Zv(`titleIcon`),children:o?(0,B.jsx)(tt,{size:12}):(0,B.jsx)(Me,{size:12})})]}),(0,B.jsx)(`div`,{className:Zv(`content`),id:s,children:(0,B.jsx)(tv,{children:e||Object.keys(r.components).map(e=>(0,B.jsx)(Qv,{label:r.components[e].label??e,name:e},e))})})]})};$v.Item=Qv;var ey=()=>{let[e,t]=(0,z.useState)(),n=N(e=>e.config),r=N(e=>e.state.ui.componentList),i=A(`drawer-category-other`);return(0,z.useEffect)(()=>{if(Object.keys(r).length>0){let e=[],a;a=Object.entries(r).map(([t,r])=>!r.components||(r.components.forEach(t=>{e.push(t)}),r.visible===!1)?null:(0,B.jsx)($v,{id:t,title:n.categories?.[t]?.title||r.title||t,children:r.components.map((e,t)=>{let r=n.components[e]||{};return(0,B.jsx)($v.Item,{label:r.label??e,name:e,index:t},e)})},t));let o=Object.keys(n.components).filter(t=>e.indexOf(t)===-1);o.length>0&&!r.other?.components&&r.other?.visible!==!1&&a.push((0,B.jsx)($v,{id:`other`,title:r.other?.title||i,children:o.map((e,t)=>{let r=n.components[e]||{};return(0,B.jsx)($v.Item,{name:e,label:r.label??e,index:t},e)})},`other`)),t(a)}},[n.categories,n.components,r,i]),e},ty=()=>{let e=N(e=>e.overrides),t=ey(),n=(0,z.useMemo)(()=>(e.components&&console.warn("The `components` override has been deprecated and renamed to `drawer`"),e.components||e.drawer||`div`),[e]);return(0,B.jsx)(n,{children:t||(0,B.jsx)($v,{id:`all`})})};L();var ny=R(`BlocksPlugin`,{BlocksPlugin:`_BlocksPlugin_9af19_1`}),ry=(e={})=>({name:`blocks`,label:e.label??`Blocks`,render:()=>(0,B.jsx)(`div`,{className:ny(),children:(0,B.jsx)(ty,{})}),icon:e.icon??(0,B.jsx)(je,{})});L(),L(),L();var iy=(e,t)=>Object.keys(e.indexes.zones).filter(e=>e.split(`:`)[0]===t);L(),L(),L(),L(),L(),L(),L();function ay(e,t){if(typeof e!=`string`)throw Error(`Can't get field definition for path (${e}): Path should be a string`);if(!t||typeof t!=`object`)return;let n=e.split(/\.|\[\d+\]/).filter(Boolean),r=t,i;for(let e=0;e<n.length;e++){let t=n[e];if(i=r[t],e===n.length-1)return i;if(!i||(i.type!==`object`||!i.objectFields)&&(i.type!==`array`||!i.arrayFields))return;i.type===`object`&&(r=i.objectFields),i.type===`array`&&(r=i.arrayFields)}}var oy=(e,t,n)=>{let[r,i]=e.split(`:`);if(!i)return;let a=n[r]?.data.type;return ay(i,(a&&a!==`root`?t.components[a]:t.root)?.fields)},sy={},cy=(e,t,n)=>{if(n.zones[e]?.type!==`slot`)return sy;let r=oy(e,t,n.nodes);return r?.type===`slot`?{allow:r.allow,disallow:r.disallow}:sy},ly=`outline-item`,uy=`outline-zone`,dy=(e,t,n)=>{let r=e.get(t);if(r!==void 0)return r;let i=n();return e.set(t,i),i},fy=(e,t,n,r,i)=>dy(e,`zone:${t}`,()=>h_(n,cy(t,r,i))),py=(e,t,n,r,i)=>dy(e,`childZones:${t}`,()=>Object.keys(i.zones).some(a=>a.startsWith(`${t}:`)&&fy(e,a,n,r,i))),my=(e,t,n,r)=>dy(e,`subtree:${t}`,()=>t===n||(r[t]?.path||[]).some(e=>e.split(`:`)[0]===n)),hy=(e,t)=>n=>{if(n.type!==ly)return!1;let r=n.data,i=e.outlineStore.getState().acceptCache,{config:a,state:o}=e.appStore.getState(),s=o.indexes;return my(i,t.kind===`row`?t.itemId:t.zoneCompound.split(`:`)[0],r.itemId,s.nodes)?!1:t.kind===`zone`?fy(i,t.zoneCompound,r.componentType,a,s):fy(i,t.zoneCompound,r.componentType,a,s)||py(i,t.itemId,r.componentType,a,s)};L();var gy=600,_y=()=>{let e=null,t=null,n=()=>{e!==null&&(clearTimeout(e),e=null),t=null};return We((r,i)=>({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map,startDrag:e=>r({status:`dragging`,draggedRow:e,acceptCache:new Map}),setTarget:(e,t)=>{let n=i();(n.indicator?.targetId!==e.targetId||n.indicator?.position!==e.position||n.drop?.zone!==t.zone||n.drop?.index!==t.index)&&r({indicator:e,drop:t})},clearTarget:()=>{(i().indicator!==null||i().drop!==null)&&r({indicator:null,drop:null})},scheduleExpand:(a,o)=>{t===a||i().tempExpandedIds.has(a)||(n(),t=a,r({expandCandidateId:a}),e=setTimeout(()=>{e=null,t=null,r(e=>({tempExpandedIds:new Set(e.tempExpandedIds).add(a),expandCandidateId:null})),o()},gy))},cancelPendingExpand:()=>{n(),i().expandCandidateId!==null&&r({expandCandidateId:null})},endDrag:()=>{n(),r({status:`dropping`,indicator:null,drop:null,expandCandidateId:null})},reset:()=>{n(),r({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map})}}))},vy=(0,z.createContext)(_y()),yy=()=>(0,z.useContext)(vy),by=e=>eh(vy,e),xy=({kind:e,zoneCompound:t})=>{let n=P(),r=yy(),i=`${e}:${t}`,{ref:a}=xf({id:i,type:uy,accept:(0,z.useMemo)(()=>hy({appStore:n,outlineStore:r},{kind:`zone`,zoneCompound:t}),[n,r,t]),collisionDetector:xh,data:{kind:`zone`,zoneCompound:t}}),o=by(e=>e.indicator?.targetId===i);return(0,z.useMemo)(()=>({isDropTarget:o,ref:a}),[o,a])};L(),L();var Sy=R(`DropLine`,{DropLine:`_DropLine_eyz3q_2`,"DropLine--top":`_DropLine--top_eyz3q_12`,"DropLine--bottom":`_DropLine--bottom_eyz3q_16`,"DropLine--outset":`_DropLine--outset_eyz3q_20`}),Cy=({edge:e,outset:t})=>(0,B.jsx)(`div`,{className:Sy({top:e===`top`,bottom:e===`bottom`,outset:!!t})});L(),L(),L(),L();var wy=R(`LayerTree`,{"LayerTree-helper":`_LayerTree-helper_1m7e4_2`,"LayerTree-helperRoot":`_LayerTree-helperRoot_1m7e4_11`}),Ty=({zoneCompound:e})=>{let{ref:t,isDropTarget:n}=xy({kind:`empty`,zoneCompound:e}),r=A(`outline-empty`),[i]=e.split(`:`),a=i===O;return(0,B.jsxs)(`li`,{className:Gm(wy(`helper`),a?wy(`helperRoot`):void 0),"data-puck-drop-target":n||void 0,ref:t,children:[r,n&&(0,B.jsx)(Cy,{edge:`top`})]})};L(),L();var Ey=()=>{let e=(0,z.useRef)(null);return(0,z.useCallback)(t=>{var n;if((n=e.current)==null||n.disconnect(),e.current=null,!t)return;let r=()=>{var n;(n=e.current)==null||n.observe(t,{attributeFilter:[`aria-pressed`]})};e.current=new MutationObserver(()=>{var n;t.getAttribute(`aria-pressed`)!==null&&((n=e.current)==null||n.disconnect(),t.removeAttribute(`aria-pressed`),r())}),r()},[])},Dy=({componentType:e,index:t,itemId:n,zoneCompound:r})=>{let i=P(),a=yy(),o=(0,z.useMemo)(()=>hy({appStore:i,outlineStore:a},{kind:`row`,itemId:n,zoneCompound:r}),[i,a,n,r]),s=(0,z.useMemo)(()=>Th(`y`),[]),{handleRef:c,ref:l,isDragSource:u}=Rp({id:n,index:t,group:r,type:ly,accept:o,data:{kind:`row`,itemId:n,zoneCompound:r,index:t,componentType:e},collisionPriority:1,collisionDetector:s,transition:{duration:0},plugins:e=>[...e,$l.configure({feedback:`clone`,dropAnimation:null})]}),{indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}=by(e=>({indicatorPosition:e.indicator?.targetId===n?e.indicator.position:null,isExpandCandidate:e.expandCandidateId===n,isTempExpanded:e.tempExpandedIds.has(n)})),m=Ey();return{rowRef:(0,z.useCallback)(e=>{l(e),c(e),m(e)},[l,c,m]),isDragSource:u,indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}};L();var Oy={Layer:`_Layer_onfgu_1`,"Layer-inner":`_Layer-inner_onfgu_8`,"Layer--isSortable":`_Layer--isSortable_onfgu_18`,"Layer-content":`_Layer-content_onfgu_22`,"Layer-clickable":`_Layer-clickable_onfgu_29`,"Layer-caret":`_Layer-caret_onfgu_57`,"Layer--containsZone":`_Layer--containsZone_onfgu_68`,"Layer-title":`_Layer-title_onfgu_76`,"Layer-name":`_Layer-name_onfgu_85`,"Layer-icon":`_Layer-icon_onfgu_91`,"Layer-zones":`_Layer-zones_onfgu_101`,"Layer--isExpanded":`_Layer--isExpanded_onfgu_106`,"Layer--isSelected":`_Layer--isSelected_onfgu_115`,"Layer--isExpandCandidate":`_Layer--isExpandCandidate_onfgu_138`,"Layer--isDragSource":`_Layer--isDragSource_onfgu_143`};L(),L();var ky=R(`LayerActions`,{LayerActions:`_LayerActions_d90t9_2`,"LayerActions--visible":`_LayerActions--visible_d90t9_18`}),Ay=({node:e,visible:t})=>{let n=N(e=>e.dispatch),r=yy(),i=N(It(t=>{let n=he({index:e.index,zone:e.zoneCompound},t.state),r=t.permissions.getPermissions({item:n});return{delete:r.delete,duplicate:r.duplicate}})),a=A(`outline-item-duplicate`),o=A(`outline-item-delete`),s=(0,z.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`remove`,index:e.index,zone:e.zoneCompound})},[n,r,e]),c=(0,z.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`duplicate`,sourceIndex:e.index,sourceZone:e.zoneCompound})},[n,r,e.index,e.zoneCompound]);return!i.delete&&!i.duplicate?null:(0,B.jsxs)(`div`,{className:ky({visible:t}),children:[i.duplicate&&(0,B.jsx)(Ge,{onClick:c,title:a,type:`button`,children:(0,B.jsx)(Be,{})}),i.delete&&(0,B.jsx)(Ge,{onClick:s,title:o,type:`button`,children:(0,B.jsx)(He,{})})]})},jy=R(`Layer`,Oy),My=(0,z.forwardRef)(function({dataIndex:e,depth:t,isSelected:n,node:r,selectedId:i},a){let o=N(e=>e.dispatch),s=N(e=>e.state.ui.itemExpanded?.[r.itemId]??!1),c=eh(Lg,e=>e.hoveringComponent===r.itemId),l=N(e=>{let t=he({index:r.index,zone:r.zoneCompound},e.state);return e.permissions.getPermissions({item:t})?.drag}),{indicatorPosition:u,isDragSource:d,isExpandCandidate:f,isTempExpanded:p,rowRef:m}=Dy({componentType:r.componentType,index:r.index,itemId:r.itemId,zoneCompound:r.zoneCompound}),h=(0,z.useContext)(Lg),g=yy(),_=A(`outline-item-collapse`),v=A(`outline-item-expand`),y=r.childZones.length>0,b=(0,z.useCallback)(e=>{o({type:`setUi`,ui:{itemSelector:e}})},[o]),x=s||p,S=u!==null,C=r.childZones.length!==1;return(0,B.jsxs)(`li`,{ref:a,className:jy({containsZone:y,isDragSource:d,isExpandCandidate:f,isExpanded:x,isHovering:c,isSelected:n,isSortable:l}),"data-index":e,"data-puck-layer-tree-id":r.itemId,children:[S&&(0,B.jsx)(Cy,{edge:u===`before`?`top`:`bottom`,outset:!0}),(0,B.jsxs)(`div`,{role:`group`,className:jy(`inner`),ref:m,onMouseEnter:e=>{e.stopPropagation(),g.getState().status===`idle`&&h.setState({hoveringComponent:r.itemId})},onMouseLeave:e=>{e.stopPropagation(),h.setState({hoveringComponent:null})},children:[(0,B.jsx)(`div`,{className:jy(`caret`),children:(0,B.jsx)(Ge,{onClick:e=>{e.stopPropagation(),g.getState().status===`idle`&&o({type:`setUi`,ui:e=>{let t=F({},e.itemExpanded);return e.itemExpanded?.[r.itemId]?delete t[r.itemId]:t[r.itemId]=!0,{itemExpanded:t}},recordHistory:!1})},title:s?_:v,type:`button`,children:(0,B.jsx)(qe,{})})}),(0,B.jsxs)(`div`,{className:jy(`content`),children:[(0,B.jsx)(`button`,{type:`button`,className:jy(`clickable`),onClick:()=>{g.getState().status===`idle`&&(b({index:r.index,zone:r.zoneCompound}),h.getState().scrollToComponent(r.itemId))},children:(0,B.jsxs)(`div`,{className:jy(`title`),children:[(0,B.jsx)(`div`,{className:jy(`icon`),children:r.componentType===`Text`||r.componentType===`Heading`?(0,B.jsx)(Ae,{}):(0,B.jsx)(fe,{})}),(0,B.jsx)(`div`,{className:jy(`name`),children:r.label})]})}),(0,B.jsx)(Ay,{node:r,visible:c&&!d})]})]}),y&&x&&r.childZones.map(e=>(0,B.jsx)(`div`,{className:jy(`zones`),children:(0,B.jsx)(qy,{depth:C?t+1:t,selectedId:i,tree:C?e:I(F({},e),{label:void 0})})},e.zoneCompound))]})});L();var Ny={LayerTree:`_LayerTree_o5tyt_1`,"LayerTree--nested":`_LayerTree--nested_o5tyt_12`},Py=R(`LayerTree`,Ny),Fy=({depth:e,selectedId:t,tree:n})=>(0,B.jsxs)(`ul`,{className:Py({nested:e>0}),children:[n.items.length===0&&(0,B.jsx)(Ty,{zoneCompound:n.zoneCompound}),n.items.map(n=>(0,B.jsx)(My,{depth:e,isSelected:t===n.itemId,node:n,selectedId:t},n.itemId))]});L();var Iy=R(`LayerTree`,Ny),Ly=32,Ry=8,zy=new Map,By=e=>zy.get(e)??Ly,Vy=(e,t)=>{t<=0||zy.set(e,t)},Hy=e=>{let t=e?.parentElement??null;for(;t;){let{overflow:e,overflowY:n}=getComputedStyle(t);if([e,n].some(e=>/auto|scroll/.test(e)))return t;t=t.parentElement}return null},Uy=({depth:e,selectedId:t,tree:n})=>{let r=(0,z.useRef)(null),i=by(e=>e.draggedRow?.zoneCompound===n.zoneCompound?e.draggedRow.index:null),a=(0,z.useCallback)(e=>{let t=um(e);return i!==null&&!t.includes(i)&&(t.push(i),t.sort((e,t)=>e-t)),t},[i]),o=jm({count:n.items.length,estimateSize:e=>By(n.items[e].itemId),getItemKey:e=>n.items[e].itemId,getScrollElement:()=>Hy(r.current),overscan:Ry,rangeExtractor:a,measureElement:e=>{let t=Math.ceil(e.getBoundingClientRect().height),n=e.dataset.puckLayerTreeId;return n&&Vy(n,t),t||Ly}}),s=o.getVirtualItems(),c=o.getTotalSize(),l=[],u=0,d=-1;s.forEach(r=>{let i=n.items[r.index],a=Math.max(r.start-u,0);a>0&&l.push((0,B.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${a}px`}},`gap:${n.zoneCompound}:${d}:${r.index}`)),l.push((0,B.jsx)(My,{dataIndex:r.index,depth:e,isSelected:t===i.itemId,node:i,ref:o.measureElement,selectedId:t},i.itemId)),u=r.end,d=r.index});let f=Math.max(c-u,0);return f>0&&l.push((0,B.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${f}px`}},`gap:${n.zoneCompound}:${d}:end`)),(0,B.jsxs)(`ul`,{className:Iy({nested:e>0}),ref:r,children:[n.items.length===0&&(0,B.jsx)(Ty,{zoneCompound:n.zoneCompound}),l]})};L();var Wy=R(`LayerTree`,{"LayerTree-zoneTitle":`_LayerTree-zoneTitle_fvhlh_2`,"LayerTree-zoneIcon":`_LayerTree-zoneIcon_fvhlh_19`}),Gy=25,Ky=({label:e,zoneCompound:t})=>{let{ref:n,isDropTarget:r}=xy({kind:`label`,zoneCompound:t});return(0,B.jsxs)(`div`,{className:Wy(`zoneTitle`),"data-puck-drop-target":r||void 0,ref:n,children:[(0,B.jsx)(`div`,{className:Wy(`zoneIcon`),children:(0,B.jsx)(Ue,{})}),e,r&&(0,B.jsx)(Cy,{edge:`bottom`})]})},qy=({depth:e,selectedId:t,tree:n})=>{let r=e===0&&n.items.length>=Gy;return(0,B.jsxs)(B.Fragment,{children:[n.label&&(0,B.jsx)(Ky,{label:n.label,zoneCompound:n.zoneCompound}),r?(0,B.jsx)(Uy,{depth:e,selectedId:t,tree:n}):(0,B.jsx)(Fy,{depth:e,selectedId:t,tree:n})]})};L(),L(),L();function Jy(e,t){return Object.keys(t).some(t=>t.startsWith(`${e}:`))}var Yy=2,Xy=60,Zy=(e,t)=>{let n,r=0,i=0,a=()=>{let o=Bg()?.querySelector(`[data-puck-component="${e}"]`),s=o?o.getBoundingClientRect().top:null;r=s===n?r+1:0,n=s,i+=1,r>=Yy||i>=Xy?t(e):requestAnimationFrame(a)};requestAnimationFrame(a)},Qy=e=>{if(typeof document>`u`)return;let t=document.getElementById(`preview-frame`);e?t?.setAttribute(`data-puck-outline-dragging`,`true`):t?.removeAttribute(`data-puck-outline-dragging`)},$y=(e,t)=>{let n=e.operation.source,r=n?.data;if(!n||!r)return;let i=t.appStore.getState(),a=he({zone:r.zoneCompound,index:r.index},i.state);!a||!i.permissions.getPermissions({item:a}).drag?e.preventDefault():(t.outlineDndStore.getState().startDrag({itemId:r.itemId,zoneCompound:r.zoneCompound,index:r.index,componentType:r.componentType}),Qy(!0),i.dispatch({type:`setUi`,ui:{isDragging:!0},recordHistory:!1}))},eb=(e,t,n)=>{let r=n.outlineDndStore.getState(),i=r.draggedRow;if(!i)return;let a=e.operation.target;if(!a){r.cancelPendingExpand(),r.clearTarget();return}let o=a.data;if(o.kind===`zone`){r.cancelPendingExpand(),r.setTarget({targetId:a.id.toString(),position:`inside`},{zone:o.zoneCompound,index:0});return}let{config:s,state:c}=n.appStore.getState(),l=c.indexes,u=r.acceptCache;if(fy(u,o.zoneCompound,i.componentType,s,l)){let e=t.collisionObserver.collisions[0]?.data,n=Eh(e?.direction);r.setTarget({targetId:a.id.toString(),position:n},{zone:o.zoneCompound,index:Dh({position:n,sourceIndex:i.index,targetIndex:o.index,isSameZone:o.zoneCompound===i.zoneCompound})})}else r.clearTarget();let d=!!c.ui.itemExpanded?.[o.itemId]||r.tempExpandedIds.has(o.itemId),f=Jy(o.itemId,l.zones);!d&&f?r.scheduleExpand(o.itemId,()=>{requestAnimationFrame(()=>t.collisionObserver.forceUpdate(!0))}):r.cancelPendingExpand()},tb=(e,t)=>{let{source:n}=e.operation,r=t.outlineDndStore.getState(),i=r.draggedRow,a=e.canceled?null:r.drop,o=t.appStore.getState().dispatch;if(Qy(!1),i&&a){P_(i.itemId,{zone:i.zoneCompound,index:i.index},{zone:a.zone,index:a.index},t.appStore);let e=a.zone!==i.zoneCompound||a.index!==i.index;o({type:`setUi`,ui:{itemSelector:{zone:a.zone,index:a.index},isDragging:!1},recordHistory:e}),Zy(i.itemId,t.scrollToComponent)}else o({type:`setUi`,ui:{isDragging:!1},recordHistory:!1});r.endDrag();let s=()=>t.outlineDndStore.getState().reset();if(!n||n.status===`idle`)s();else{let e=on(()=>{n.status===`idle`&&(s(),e?.())})}},nb=[],rb=({children:e})=>{let t=P(),n=(0,z.useContext)(Lg),[r]=(0,z.useState)(()=>_y()),i=N(e=>e.dnd?.disableOutlineDrag??!1),a=ph({mouse:[new Hu.Distance({value:5})]}),o=(0,z.useMemo)(()=>({outlineDndStore:r,appStore:t,scrollToComponent:e=>n.getState().scrollToComponent(e)}),[r,t,n]);return(0,B.jsx)(vy.Provider,{value:r,children:(0,B.jsx)(Bd,{sensors:i?nb:a,onBeforeDragStart:e=>{$y(e,o)},onDragOver:(e,t)=>{e.preventDefault(),eb(e,t,o)},onDragMove:(e,t)=>{eb(e,t,o)},onDragEnd:e=>{tb(e,o)},children:e})})};L();var ib={LayerTreeRoot:`_LayerTreeRoot_1qowl_1`};L();var ab=e=>{let t={};return Object.keys(e).forEach(e=>{let[n]=e.split(`:`);n&&(t[n]||(t[n]=[]),t[n].push(e))}),t},ob=(e,t,n,r)=>{if(r!==void 0)return r;let[,i]=e.split(`:`);if(i)return oy(e,n,t)?.label??i},sb=({config:e,itemId:t,index:n,nodes:r,zoneCompound:i,zones:a,zonesByParent:o,componentFallbackLabel:s})=>{let c=(r[t]?.data.type)?.toString()??s,l=e.components[c]?.label??c;return{childZones:(o[t]||[]).map(t=>cb({config:e,nodes:r,zoneCompound:t,zones:a,zonesByParent:o})),componentType:c,index:n,itemId:t,label:l,zoneCompound:i}},cb=({config:e,label:t,nodes:n,zoneCompound:r,zones:i,zonesByParent:a=ab(i),componentFallbackLabel:o})=>({items:(i[r]?.contentIds??[]).map((t,o)=>sb({config:e,itemId:t,index:o,nodes:n,zoneCompound:r,zones:i,zonesByParent:a})),label:ob(r,n,e,t),zoneCompound:r}),lb=R(`LayerTreeRoot`,ib),ub=({selectedId:e,trees:t})=>{let n=N(e=>e.dnd?.disableOutlineDrag??!1);return(0,B.jsx)(rb,{children:(0,B.jsx)(`div`,{className:lb(),"data-puck-dnd-disabled":n||void 0,children:t.map(t=>(0,B.jsx)(qy,{depth:0,selectedId:e,tree:t},t.zoneCompound))})})};L(),L();var db=R(`CollapseAll`,{CollapseAll:`_CollapseAll_1r4cy_1`,"CollapseAll-icon":`_CollapseAll-icon_1r4cy_5`,"CollapseAll--visible":`_CollapseAll--visible_1r4cy_10`});function fb({className:e}){let t=N(e=>Object.keys(e.state.ui.itemExpanded??{}).length>0),n=N(e=>e.dispatch),r=A(`outline-header-collapseall`);return(0,B.jsx)(`div`,{className:Gm(db({visible:t}),e),children:(0,B.jsx)(Ge,{title:r,onClick:()=>{n({type:`setUi`,ui:{itemExpanded:{}}})},children:(0,B.jsx)(Pe,{className:db(`icon`)})})})}var pb=fb;L(),L();var mb=R(`OutlineHeader`,{OutlineHeader:`_OutlineHeader_ntv8r_1`}),hb=({children:e,title:t})=>{let n=A(`outline-header-title`);return(0,B.jsxs)(`div`,{className:mb(),children:[(0,B.jsx)($h,{rank:`2`,size:`xs`,children:n??t}),e]})};L();var gb=R(`OutlineWrapper`,{OutlineWrapper:`_OutlineWrapper_b9ln0_1`,"OutlineWrapper-collapseAll":`_OutlineWrapper-collapseAll_b9ln0_9`,"OutlineWrapper-layers":`_OutlineWrapper-layers_b9ln0_15`}),_b=({children:e})=>(0,B.jsx)(`div`,{className:gb(),children:e}),vb=()=>{let e=N(e=>e.overrides.outline),t=N(e=>e.config),n=N(e=>e.state.indexes.nodes),r=N(e=>e.state.indexes.zones),i=N(e=>e.selectedItem?.props.id||null),a=A(`label-component`),o=N(It(e=>iy(e.state,`root`))),s=(0,z.useMemo)(()=>o.map(e=>cb({config:t,label:o.length===1?``:e.split(`:`)[1],nodes:n,zoneCompound:e,zones:r,componentFallbackLabel:a})),[t,n,o,r,a]),c=(0,z.useMemo)(()=>e||_b,[e]);return(0,B.jsxs)(c,{children:[(0,B.jsx)(hb,{children:(0,B.jsx)(pb,{className:gb(`collapseAll`)})}),(0,B.jsx)(`div`,{className:gb(`layers`),children:(0,B.jsx)(ub,{selectedId:i,trees:s})})]})};L();var yb=R(`OutlinePlugin`,{OutlinePlugin:`_OutlinePlugin_1ylsc_1`}),bb=(e={})=>({name:`outline`,label:e.label??`Outline`,render:()=>(0,B.jsx)(`div`,{className:yb(),children:(0,B.jsx)(vb,{})}),icon:e.icon??(0,B.jsx)(Ue,{})});L(),L(),L();var xb={Breadcrumbs:`_Breadcrumbs_8c6w5_1`,"Breadcrumbs-breadcrumbLabel":`_Breadcrumbs-breadcrumbLabel_8c6w5_7`,"Breadcrumbs-breadcrumb":`_Breadcrumbs-breadcrumb_8c6w5_7`};L();var Sb=e=>{let t=N(e=>e.selectedItem?.props.id),n=N(e=>e.config),r=N(e=>e.state.indexes.nodes[t]?.path),i=P(),a=A(`label-page`),o=A(`label-component`);return(0,z.useMemo)(()=>{let t=r?.map(e=>{let[t]=e.split(`:`);if(t===`root`)return{label:n?.root?.label||a,selector:null};let r=i.getState().state.indexes.nodes[t],s=r.path[r.path.length-1],c=(i.getState().state.indexes.zones[s]?.contentIds||[]).indexOf(t);return{label:r?n.components[r.data.type]?.label??r.data.type:o,selector:r?{index:c,zone:r.path[r.path.length-1]}:null}})||[];return e?t.slice(t.length-e):t},[r,e,a,o])},Cb=R(`Breadcrumbs`,xb),wb=({children:e,numParents:t=1})=>{let n=N(e=>e.setUi),r=Sb(t);return r.length===0?null:(0,B.jsxs)(`div`,{className:Cb(),children:[r.map((e,t)=>(0,B.jsxs)(`div`,{className:Cb(`breadcrumb`),children:[(0,B.jsx)(`button`,{type:`button`,className:Cb(`breadcrumbLabel`),onClick:()=>n({itemSelector:e.selector}),children:e.label}),(0,B.jsx)(qe,{size:16})]},t)),e]})};L(),L();var Tb=R(`PuckFields`,{PuckFields:`_PuckFields_1tz2l_1`,"PuckFields--isLoading":`_PuckFields--isLoading_1tz2l_6`,"PuckFields-loadingOverlay":`_PuckFields-loadingOverlay_1tz2l_10`,"PuckFields-loadingOverlayInner":`_PuckFields-loadingOverlayInner_1tz2l_25`,"PuckFields-field":`_PuckFields-field_1tz2l_32`,"PuckFields-rows":`_PuckFields-rows_1tz2l_37`,"PuckFields--wrapFields":`_PuckFields--wrapFields_1tz2l_41`}),Eb=e=>e.fields.id===(e.selectedItem?.props.id||`root`),Db=(e,t)=>(n,r)=>lt(null,null,function*(){let{dispatch:i,state:a,selectedItem:o,resolveComponentData:s}=t.getState(),{data:c,ui:l}=a,{itemSelector:u}=l,d=c.root.props||c.root,f=o?o.props:d,p=I(F({},f),{[e]:n});if(o&&u){let e=yield s(I(F({},o),{props:p}),`replace`),n=j_(t.getState().state,o.props.id);if(!n)return;i({type:`replace`,destinationIndex:n.index,destinationZone:n.zone||`root:default-zone`,data:e.node,ui:r})}else c.root.props?i({type:`replaceRoot`,root:(yield s(I(F({},c.root),{props:p}),`replace`)).node,ui:F(F({},l),r),recordHistory:!0}):i({type:`setData`,data:{root:p}})}),Ob=({fieldName:e})=>{let t=N(e=>e.overrides.fieldTypes),n=N(t=>t.fields.fields[e]),r=N(t=>((t.selectedItem?t.selectedItem.readOnly:t.state.data.root.readOnly)||{})[e]),i=N(t=>n?t.selectedItem?`${t.selectedItem.props.id}_${n.type}_${e}`:`root_${n.type}_${e}`:null),a=N(It(e=>{let{selectedItem:t,permissions:n}=e;return t?n.getPermissions({item:t}):n.getPermissions({root:!0})})),o=P(),s=(0,z.useCallback)(Db(e,o),[e]),c=(0,z.useContext)(rh.ctx);return(0,z.useEffect)(()=>o.subscribe(t=>t.getCurrentData().props?.[e],t=>{c.setState({[e]:t})}),[o,c]),!i||!Fh(t,n)?null:(0,B.jsx)(Qm,{className:Tb(`field`),collapsible:mg(n,t),children:(0,B.jsx)(bg,{field:n,name:e,id:i,readOnly:!a.edit||r,onChange:s})},i)},kb=(0,z.memo)(({fieldName:e})=>{let t=P(),n=(0,z.useMemo)(()=>{let n=t.getState().getCurrentData().props?.[e];return{[e]:n}},[]);return(0,B.jsx)(rh.Provider,{value:n,children:(0,B.jsx)(Ob,{fieldName:e})})}),Ab=({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),jb=({fields:e})=>(0,B.jsx)(B.Fragment,{children:Object.values(e)}),Mb=({fields:e})=>{let t=N(Eb),n=N(e=>e.getComponentConfig(e.selectedItem?.type)?.renderFields)??jb;return(0,B.jsx)(`div`,{className:Tb(`rows`),children:t&&(0,B.jsx)(n,{fields:e})})},Nb=({children:e})=>{let t=P(),n=N(e=>e.state.ui.fieldTab),r=(0,z.useCallback)((e,{reason:n})=>{let r=t.getState();(n!==`missing`||Eb(r))&&r.state.ui.fieldTab!==e&&r.dispatch({type:`setUi`,ui:{fieldTab:e}})},[t]);return(0,B.jsx)(Ag,{value:n,onChange:r,children:e})},Pb=(0,z.memo)(({wrapFields:e=!0})=>{let t=N(e=>e.overrides),n=N(e=>((e.selectedItem?e.componentState[e.selectedItem.props.id]?.loadingCount:e.componentState.root?.loadingCount)??0)>0),r=N(It(e=>e.state.ui.itemSelector)),i=N(e=>e.selectedItem?.props.id),a=P();Se(a,i);let o=N(Eb),s=N(e=>e.fields.loading),c=N(It(e=>{let{fields:t}=e.fields;return Object.keys(t).filter(n=>Fh(e.overrides.fieldTypes,t[n]))})),l=(0,z.useMemo)(()=>{let e={};return o&&c.forEach(t=>{e[t]=(0,B.jsx)(kb,{fieldName:t},t)}),e},[o,c]),u=s||n,d=(0,z.useMemo)(()=>t.fields||Ab,[t]);return(0,B.jsxs)(`form`,{className:Tb({wrapFields:e}),onSubmit:e=>{e.preventDefault()},children:[(0,B.jsx)(Nb,{children:(0,B.jsx)(d,{isLoading:u,itemSelector:r,fields:l,children:(0,B.jsx)(Mb,{fields:l})})}),u&&(0,B.jsx)(`div`,{className:Tb(`loadingOverlay`),children:(0,B.jsx)(`div`,{className:Tb(`loadingOverlayInner`),children:(0,B.jsx)(ue,{size:16})})})]})});L();var Fb=R(`FieldsPlugin`,{FieldsPlugin:`_FieldsPlugin_1q574_1`,"FieldsPlugin-header":`_FieldsPlugin-header_1q574_7`}),Ib=()=>{let e=A(`label-page`);return N(e=>{let t=e.selectedItem;return t?e.config.components[t.type]?.label??t.type:null})??e},Lb=({desktopSideBar:e=`right`,label:t,icon:n}={})=>({name:`fields`,label:t??`Fields`,render:()=>(0,B.jsxs)(`div`,{className:Fb(),children:[(0,B.jsx)(`div`,{className:Fb(`header`),children:(0,B.jsx)(wb,{numParents:2,children:(0,B.jsx)(Ib,{})})}),(0,B.jsx)(Pb,{})]}),icon:n??(0,B.jsx)(ce,{}),mobileOnly:e===`right`});L(),L(),L(),L(),L();var Rb=`@import "https://cdn.puck.run/editor/inter.css";

/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* bundle/index.css */

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_gr1cb_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_gr1cb_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_gr1cb_30 + ._ActionBar-label_gr1cb_17 {
  padding-inline-start: 0;
}
._ActionBar-label_gr1cb_17 + ._ActionBarAction_gr1cb_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_gr1cb_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_gr1cb_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_gr1cb_38:empty {
  display: none;
}
._ActionBarAction_gr1cb_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_gr1cb_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction--grab_gr1cb_83 {
  cursor: grab;
  touch-action: none;
}
._ActionBarAction-icon_gr1cb_88 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._ActionBarAction_gr1cb_30 svg {
  max-width: none !important;
}
._ActionBarAction_gr1cb_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_gr1cb_30:hover:not(._ActionBarAction--disabled_gr1cb_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_gr1cb_30:active:not(._ActionBarAction--disabled_gr1cb_74),
._ActionBarAction--active_gr1cb_114 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_gr1cb_38 * {
  margin: 0;
}
._ActionBar-separator_gr1cb_127 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/styles.module.css/#css-module-data */
._InputWrapper_1e4q5_2:not([data-puck-field-group-collapsible]) + ._InputWrapper_1e4q5_2:not([data-puck-field-group-collapsible]) {
  margin-top: var(--puck-space-3);
}
._InputWrapper_1e4q5_2[data-puck-field-group-collapsible]:has(+ ._InputWrapper_1e4q5_2) {
  --_puck-field-group-inset-bottom: var(--puck-space-3);
  --_puck-field-group-collapsed-flush-inset-bottom: calc( var(--puck-space-3) + var(--puck-space-2) );
}
._InputWrapper_1e4q5_2:not([data-puck-field-group-collapsible]) + ._InputWrapper_1e4q5_2[data-puck-field-group-collapsible] {
  --_puck-field-group-inset-top: var(--puck-space-3);
}
._Input-label_1e4q5_21 {
  align-items: center;
  color: var(--puck-field-label-color-text, var(--puck-color-text-secondary));
  display: flex;
  padding-bottom: var(--puck-field-label-space-y, var(--puck-space-3));
  font-size: var(--puck-field-label-font-size, var(--puck-font-size-xxs));
  font-weight: var( --puck-field-label-font-weight, var(--puck-font-weight-semibold) );
}
._Input-labelIcon_1e4q5_33 {
  color: var(--puck-field-label-color-icon, var(--puck-color-text-subtle));
  display: flex;
  margin-inline-end: var(--puck-space-1);
  padding-inline-start: var(--puck-space-1);
}
._Input-disabledIcon_1e4q5_40 {
  color: var(--puck-color-text-muted);
  margin-inline-start: auto;
}
._Input-labelEndIcon_1e4q5_45 {
  color: var(--puck-field-label-color-icon, var(--puck-color-text-subtle));
  display: flex;
  margin-inline-start: auto;
}
._Input-disabledIcon_1e4q5_40 + ._Input-labelEndIcon_1e4q5_45 {
  margin-inline-start: var(--puck-space-1);
}
._Input-input_1e4q5_56 {
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  color: var(--puck-field-color-text, var(--puck-color-text));
  font-family: inherit;
  font-size: var(--puck-font-size-xs);
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
}
@media (min-width: 458px) {
  ._Input-input_1e4q5_56 {
    font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  }
}
._Input-select_1e4q5_88 {
  position: relative;
  width: 100%;
}
select._Input-input_1e4q5_56 {
  appearance: none;
  cursor: pointer;
}
._Input-selectIcon_1e4q5_98 {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  fill: var(--puck-field-color-border, var(--puck-color-border));
  stroke-width: 0;
}
._Input-selectIcon_1e4q5_98:dir(rtl) {
  right: auto;
  left: 12px;
}
@media (hover: hover) and (pointer: fine) {
  ._Input_1e4q5_2:has(> input):hover ._Input-input_1e4q5_56:not([readonly]),
  ._Input_1e4q5_2:has(> textarea):hover ._Input-input_1e4q5_56:not([readonly]) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_1e4q5_2:has(> ._Input-select_1e4q5_88):hover ._Input-input_1e4q5_56:not([disabled]) {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_1e4q5_2:not(._Input--readOnly_1e4q5_138):has(> ._Input-select_1e4q5_88):hover ._Input-selectIcon_1e4q5_98 {
    fill: var(--puck-field-color-border-hover, var(--puck-color-border-hover));
  }
}
._Input-input_1e4q5_56:focus {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
._Input--readOnly_1e4q5_138 > ._Input-input_1e4q5_56,
._Input--readOnly_1e4q5_138 > ._Input-select_1e4q5_88 > select._Input-input_1e4q5_56 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  cursor: default;
  opacity: 1;
  outline: 0;
  transition: none;
}
._Input--readOnly_1e4q5_138 > ._Input-select_1e4q5_88 > select._Input-input_1e4q5_56 ~ ._Input-selectIcon_1e4q5_98 {
  fill: var(--puck-field-color-text-disabled, var(--puck-color-text-secondary));
}
._Input-radioGroupItems_1e4q5_177 {
  --_puck-field-radio-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-radio-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-radio-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  display: flex;
  border: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  border-radius: var(--_puck-field-radio-radius);
  flex-wrap: wrap;
}
._Input-radio_1e4q5_177 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  flex-grow: 1;
}
._Input-radio_1e4q5_177:first-of-type {
  border-bottom-left-radius: var(--_puck-field-radio-radius);
  border-top-left-radius: var(--_puck-field-radio-radius);
}
._Input-radio_1e4q5_177:first-of-type ._Input-radioInner_1e4q5_206 {
  border-bottom-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radio_1e4q5_177:last-of-type {
  border-bottom-right-radius: var(--_puck-field-radio-radius);
  border-inline-end: 0;
  border-top-right-radius: var(--_puck-field-radio-radius);
}
._Input-radio_1e4q5_177:last-of-type ._Input-radioInner_1e4q5_206 {
  border-bottom-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radioInner_1e4q5_206 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-radio-border-width)) );
  text-align: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Input-radio_1e4q5_177:has(:focus-visible) {
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._Input-radioInner_1e4q5_206:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._Input--readOnly_1e4q5_138 ._Input-radioGroupItems_1e4q5_177 {
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._Input--readOnly_1e4q5_138 ._Input-radioInner_1e4q5_206 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text-secondary));
  cursor: default;
}
._Input--readOnly_1e4q5_138 ._Input-radio_1e4q5_177 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--puck-field-color-border-disabled, var(--puck-color-border));
}
._Input--readOnly_1e4q5_138 ._Input-radio_1e4q5_177:last-of-type {
  border-inline-end: 0;
}
._Input-radio_1e4q5_177 ._Input-radioInput_1e4q5_288:checked ~ ._Input-radioInner_1e4q5_206 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-medium);
}
._Input--readOnly_1e4q5_138 ._Input-radioInput_1e4q5_288:checked ~ ._Input-radioInner_1e4q5_206 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._Input-radio_1e4q5_177 ._Input-radioInput_1e4q5_288 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
._Input-checkboxGroupItems_1e4q5_318 {
  display: flex;
  flex-direction: column;
  gap: var(--puck-space-2);
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-style: solid;
  border-width: var(--puck-field-border-width, 1px);
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-space-3);
}
._Input-checkbox_1e4q5_318 {
  align-items: center;
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  display: flex;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  gap: var(--puck-space-2);
}
._Input-checkboxInput_1e4q5_338 {
  --_puck-field-checkbox-color-bg: var( --puck-field-checkbox-color-bg, var(--puck-color-interactive) );
  --_puck-field-checkbox-color-check: var( --puck-field-checkbox-color-check, var(--puck-color-text-inverse) );
  appearance: none;
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  cursor: inherit;
  display: grid;
  flex-shrink: 0;
  height: 16px;
  margin: 0;
  place-content: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 16px;
}
._Input-checkboxInput_1e4q5_338::after {
  border: solid var(--_puck-field-checkbox-color-check);
  border-width: 0 2px 2px 0;
  content: "";
  height: 8px;
  margin-top: -2px;
  transform: rotate(45deg);
  visibility: hidden;
  width: 4px;
}
._Input-checkboxInput_1e4q5_338:checked {
  background-color: var(--_puck-field-checkbox-color-bg);
  border-color: var(--_puck-field-checkbox-color-bg);
}
._Input-checkboxInput_1e4q5_338:checked::after {
  visibility: visible;
}
@media (hover: hover) and (pointer: fine) {
  ._Input-checkbox_1e4q5_318:hover ._Input-checkboxInput_1e4q5_338:not(:checked, :disabled) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
}
._Input-checkboxInput_1e4q5_338:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  outline-offset: var(--puck-border-width-focus);
}
._Input--readOnly_1e4q5_138 ._Input-checkboxInput_1e4q5_338 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._Input--readOnly_1e4q5_138 ._Input-checkboxInput_1e4q5_338:checked {
  background-color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  border-color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._Input--readOnly_1e4q5_138 ._Input-checkbox_1e4q5_318 {
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  cursor: default;
}
textarea._Input-input_1e4q5_56 {
  margin-bottom: calc(var(--puck-space-1) * -1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/fields/ArrayField/styles.module.css/#css-module-data */
._ArrayField_xob4n_5 {
  --_puck-field-array-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  --_puck-field-array-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-array-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-array-radius-inner: calc( var(--_puck-field-array-radius) - var(--_puck-field-array-border-width) );
  display: flex;
  flex-direction: column;
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  border: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-radius: var(--_puck-field-array-radius);
}
._ArrayField--isDraggingFrom_xob4n_30 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  overflow: hidden;
}
._ArrayField-addButton_xob4n_38 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: none;
  border-radius: var(--_puck-field-array-radius-inner);
  display: flex;
  color: var(--puck-field-array-add-color-icon, var(--puck-color-interactive));
  justify-content: center;
  cursor: pointer;
  width: 100%;
  margin: 0;
  padding: calc(var(--puck-field-space-y, var(--puck-space-3)) + 2px) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  text-align: left;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayField--hasItems_xob4n_58 > ._ArrayField-addButton_xob4n_38 {
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayField-addButton_xob4n_38:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayField_xob4n_5:not(._ArrayField--isDraggingFrom_xob4n_30) > ._ArrayField-addButton_xob4n_38:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayField_xob4n_5:not(._ArrayField--isDraggingFrom_xob4n_30) > ._ArrayField-addButton_xob4n_38:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayField-inner_xob4n_93 {
  margin-top: -1px;
}
._ArrayFieldItem_xob4n_101 {
  display: block;
  position: relative;
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
}
._ArrayFieldItem--isDragging_xob4n_110 {
  border-top: transparent;
}
._ArrayFieldItem--isExpanded_xob4n_114::before {
  display: none;
}
._ArrayFieldItem--isExpanded_xob4n_114 {
  border-bottom: 0;
  outline-offset: 0px !important;
  outline: var(--_puck-field-array-border-width) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring)) !important;
  z-index: 2;
}
._ArrayFieldItem--isDragging_xob4n_110 {
  outline: var(--puck-border-width-focus) var(--puck-field-color-border-dragging, var(--puck-color-selection-border)) solid !important;
}
._ArrayFieldItem--isDragging_xob4n_110 ._ArrayFieldItem-summary_xob4n_132:active {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
}
._ArrayFieldItem_xob4n_101 + ._ArrayFieldItem_xob4n_101 {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayFieldItem-summary_xob4n_132 {
  --_puck-drag-icon-color: var(--puck-field-color-text, var(--puck-color-text));
  --_puck-drag-icon-color-hover: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 2px;
  justify-content: space-between;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  list-style: none;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  position: relative;
  overflow: hidden;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayFieldItem--noFields_xob4n_167 > ._ArrayFieldItem-summary_xob4n_132 {
  cursor: grab;
}
._ArrayFieldItem_xob4n_101:first-of-type > ._ArrayFieldItem-summary_xob4n_132 {
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_xob4n_176 > ._ArrayField-inner_xob4n_93 > ._ArrayFieldItem_xob4n_101:last-of-type:not(._ArrayFieldItem--isExpanded_xob4n_114) > ._ArrayFieldItem-summary_xob4n_132 {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_xob4n_176 > ._ArrayField-inner_xob4n_93 > ._ArrayFieldItem--isExpanded_xob4n_114:last-of-type {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayFieldItem-summary_xob4n_132:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayFieldItem-summary_xob4n_132:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayFieldItem-summary_xob4n_132:active {
  background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayFieldItem--isExpanded_xob4n_114 > ._ArrayFieldItem-summary_xob4n_132 {
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-semibold);
  transition: none;
}
._ArrayFieldItem-body_xob4n_228 {
  background: var(--puck-field-color-surface, var(--puck-color-surface));
  display: none;
}
._ArrayFieldItem--isExpanded_xob4n_114 > ._ArrayFieldItem-body_xob4n_228 {
  display: block;
}
._ArrayFieldItem-fieldset_xob4n_237 {
  border: none;
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  margin: 0;
  min-width: 0;
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  --_puck-field-group-guide-width: 0px;
  --_puck-field-group-guide-space: 0px;
}
._ArrayFieldItem-rhs_xob4n_253 {
  display: flex;
  gap: var(--puck-space-1);
  align-items: center;
}
._ArrayFieldItem-actions_xob4n_259 {
  color: var(--puck-color-text-secondary);
  display: flex;
  gap: var(--puck-space-1);
  opacity: 0;
}
._ArrayFieldItem-summary_xob4n_132:focus-within > ._ArrayFieldItem-rhs_xob4n_253 > ._ArrayFieldItem-actions_xob4n_259,
._ArrayFieldItem-summary_xob4n_132:hover > ._ArrayFieldItem-rhs_xob4n_253 > ._ArrayFieldItem-actions_xob4n_259 {
  opacity: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/IconButton/IconButton.module.css/#css-module-data */
._IconButton_1pxxt_1 {
  align-items: center;
  background: var(--puck-iconbutton-color-bg, transparent);
  border: none;
  border-radius: var(--puck-iconbutton-radius, var(--puck-radius-m));
  color: var(--puck-iconbutton-color-icon, currentColor);
  display: flex;
  font-family: var(--puck-font-family);
  justify-content: center;
  padding: var(--puck-iconbutton-space, var(--puck-space-1));
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._IconButton--active_1pxxt_15 {
  color: var( --puck-iconbutton-color-icon-active, var(--puck-color-interactive) );
}
._IconButton_1pxxt_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._IconButton_1pxxt_1:hover:not(._IconButton--disabled_1pxxt_28) {
    background: var( --_puck-iconbutton-color-bg-hover, var( --puck-iconbutton-color-bg-hover, var(--puck-color-interactive-neutral-hover) ) );
    color: var( --puck-iconbutton-color-icon-hover, var(--puck-color-interactive) );
    cursor: pointer;
    transition: none;
  }
}
._IconButton_1pxxt_1:active {
  background: var( --puck-iconbutton-color-bg-active, var(--puck-color-interactive-soft) );
  transition: none;
}
._IconButton--disabled_1pxxt_28 {
  color: var( --puck-iconbutton-color-icon-disabled, var(--puck-color-text-subtle) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DragIcon/styles.module.css/#css-module-data */
._DragIcon_5e515_1 {
  color: var(--_puck-drag-icon-color, var(--puck-color-text-muted));
  cursor: grab;
  padding: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
}
._DragIcon--disabled_5e515_10 {
  cursor: no-drop;
}
@media (hover: hover) and (pointer: fine) {
  ._DragIcon_5e515_1:not(._DragIcon--disabled_5e515_10):hover {
    color: var(--_puck-drag-icon-color-hover, var(--puck-color-focus-ring));
  }
}

/* components/Sortable/styles.css */
[data-dnd-placeholder]:not([data-puck-line-drag] *) * {
  opacity: 0 !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --_puck-field-array-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ExternalInput/styles.module.css/#css-module-data */
._ExternalInput-actions_143vl_1 {
  display: flex;
}
._ExternalInput-button_143vl_5 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  font-weight: var(--puck-font-weight-medium);
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
  position: relative;
  overflow: hidden;
  flex-grow: 1;
  cursor: pointer;
}
._ExternalInput--dataSelected_143vl_34 ._ExternalInput-button_143vl_5 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  display: block;
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}
._ExternalInput--readOnly_143vl_41 ._ExternalInput-button_143vl_5 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
}
._ExternalInput-detachButton_143vl_48 {
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-bottom-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  background-color: var( --puck-field-external-detach-color-bg, var(--puck-color-surface-subtle) );
  color: var( --puck-field-external-detach-color-text, var(--puck-color-text-muted) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  padding: var(--puck-space-2) var(--puck-space-3);
  position: relative;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  margin-inline-start: -1px;
  cursor: pointer;
}
._ExternalInput-button_143vl_5:focus-visible,
._ExternalInput-detachButton_143vl_48:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  z-index: 1;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover,
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    transition: none;
  }
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-external-detach-color-text, var(--puck-color-text-muted)) );
  }
  ._ExternalInput--dataSelected_143vl_34:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  }
}
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:active,
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ExternalInputModal_143vl_118 {
  color: var(--puck-color-text);
  display: grid;
  grid-template-rows: min-content minmax(128px, 100%) min-content;
  grid-template-columns: 100%;
  position: relative;
  min-height: 50dvh;
  max-height: 90dvh;
}
._ExternalInputModal-grid_143vl_128 {
  display: flex;
  flex-direction: column;
}
@media (min-width: 458px) {
  ._ExternalInputModal-grid_143vl_128 {
    display: grid;
    grid-template-columns: 100%;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-grid_143vl_128 {
    grid-template-columns: 25% 75%;
  }
}
._ExternalInputModal-filters_143vl_144 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}
._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
  display: none;
}
@media (min-width: 458px) {
  ._ExternalInputModal-filters_143vl_144 {
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
    display: none;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
    display: block;
  }
}
._ExternalInputModal-masthead_143vl_164 {
  background-color: var(--puck-color-surface-subtle);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-5);
  padding: var(--puck-space-5);
}
._ExternalInputModal-tableWrapper_143vl_173 {
  position: relative;
  overflow-x: auto;
  overflow-y: auto;
  flex-grow: 1;
}
._ExternalInputModal-table_143vl_173 {
  border-collapse: unset;
  border-spacing: 0px;
  color: var(--puck-color-text);
  position: relative;
  z-index: 0;
  min-width: 100%;
}
._ExternalInputModal-thead_143vl_189 {
  background-color: var(--puck-color-surface);
  position: sticky;
  top: 0;
  z-index: 1;
}
._ExternalInputModal-th_143vl_189 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-td_143vl_204 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-tr_143vl_210 ._ExternalInputModal-td_143vl_204:first-of-type {
  font-weight: var(--puck-font-weight-medium);
  width: 1%;
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover {
    background: var(--puck-color-interactive-soft-hover);
    color: var(--puck-color-interactive);
    cursor: pointer;
    position: relative;
    margin-inline-start: -5px;
  }
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover ._ExternalInputModal-td_143vl_204:first-of-type {
    border-inline-start: var(--puck-border-width-strong) solid var(--puck-color-interactive);
    padding-inline-start: 20px;
  }
}
._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:last-of-type ._ExternalInputModal-td_143vl_204 {
  border-bottom: none;
}
._ExternalInputModal-tableWrapper_143vl_173 {
  display: none;
}
._ExternalInputModal--hasData_143vl_244 ._ExternalInputModal-tableWrapper_143vl_173 {
  display: block;
}
._ExternalInputModal-loadingBanner_143vl_248 {
  display: none;
  background-color: color-mix(in srgb, var(--puck-color-surface) 90%, transparent);
  padding: 64px;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
._ExternalInputModal--isLoading_143vl_265 ._ExternalInputModal-loadingBanner_143vl_248 {
  display: flex;
}
._ExternalInputModal-searchForm_143vl_269 {
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-3);
  flex-grow: 1;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchForm_143vl_269 {
    flex-wrap: nowrap;
  }
}
._ExternalInputModal-search_143vl_269 {
  display: flex;
  background: var(--puck-color-surface);
  border-width: var(--puck-border-width-regular);
  border-style: solid;
  border-color: var(--puck-color-border);
  border-radius: var(--puck-radius-m);
  flex-grow: 1;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within {
  border-color: var(--puck-color-border-hover);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover {
    border-color: var(--puck-color-border-hover);
    transition: none;
  }
}
._ExternalInputModal-searchIcon_143vl_306 {
  align-items: center;
  background: var(--puck-color-surface-subtle);
  border-bottom-left-radius: var(--puck-radius-m);
  border-top-left-radius: var(--puck-radius-m);
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-subtle);
  display: flex;
  justify-content: center;
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within ._ExternalInputModal-searchIcon_143vl_306 {
  color: var(--puck-color-text-secondary);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover ._ExternalInputModal-searchIcon_143vl_306 {
    color: var(--puck-color-text-secondary);
    transition: none;
  }
}
._ExternalInputModal-searchIconText_143vl_333 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
._ExternalInputModal-searchInput_143vl_343 {
  border: none;
  border-radius: var(--puck-radius-m);
  background: var(--puck-color-surface);
  font-family: inherit;
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  width: 100%;
}
._ExternalInputModal-searchInput_143vl_343:focus {
  outline: 0;
}
._ExternalInputModal-searchActions_143vl_358 {
  display: flex;
  gap: var(--puck-space-2);
  height: 44px;
  width: 100%;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchActions_143vl_358 {
    width: auto;
  }
}
._ExternalInputModal-searchActionIcon_143vl_371 {
  align-self: center;
}
._ExternalInputModal-footerContainer_143vl_375 {
  background-color: var(--puck-color-surface-subtle);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
}
._ExternalInputModal-footer_143vl_375 {
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  text-align: right;
}
._ExternalInputModal-field_143vl_388 {
  color: var(--puck-color-text-secondary);
  margin: var(--puck-space-4);
  margin-bottom: var(--puck-space-3);
  display: block;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Modal/styles.module.css/#css-module-data */
._Modal_g5xob_1 {
  background: var(--puck-color-overlay-backdrop);
  display: none;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 1;
  padding: 32px;
}
._Modal--isOpen_g5xob_15 {
  display: flex;
}
._Modal-inner_g5xob_19 {
  width: 100%;
  max-width: 1024px;
  border-radius: var(--puck-radius-l);
  overflow: hidden;
  background: var(--puck-color-surface);
  display: flex;
  flex-direction: column;
  max-height: 90dvh;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Heading/styles.module.css/#css-module-data */
._Heading_97eh4_1 {
  display: block;
  color: var(--_puck-heading-color, var(--puck-color-text));
  font-weight: var(--puck-font-weight-bold);
  margin: 0;
}
._Heading_97eh4_1 b {
  font-weight: var(--puck-font-weight-bold);
}
._Heading--xxxxl_97eh4_12 {
  font-size: var(--puck-font-size-xxxxl);
  letter-spacing: var(--puck-letter-spacing-heading);
  font-weight: var(--puck-font-weight-heavy);
}
._Heading--xxxl_97eh4_18 {
  font-size: var(--puck-font-size-xxxl);
}
._Heading--xxl_97eh4_22 {
  font-size: var(--puck-font-size-xxl);
}
._Heading--xl_97eh4_26 {
  font-size: var(--puck-font-size-xl);
}
._Heading--l_97eh4_30 {
  font-size: var(--puck-font-size-l);
}
._Heading--m_97eh4_34 {
  font-size: var(--puck-font-size-m);
}
._Heading--s_97eh4_38 {
  font-size: var(--puck-font-size-s);
}
._Heading--xs_97eh4_42 {
  font-size: var(--puck-font-size-xs);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Button/Button.module.css/#css-module-data */
._Button_oe4qj_1 {
  --_puck-button-default-space-x: 20px;
  --_puck-button-default-font-size: var(--puck-font-size-xxs);
  --_puck-button-default-font-weight: var(--puck-font-weight-regular);
  --_puck-button-default-color-bg-disabled: var(--puck-color-bg-disabled);
  --_puck-button-default-color-text-disabled: var(--puck-color-text-disabled);
  appearance: none;
  background: none;
  border: var(--puck-border-width-regular) solid transparent;
  border-radius: var(--puck-button-radius, var(--puck-radius-m));
  color: var(--puck-color-text-inverse);
  display: inline-flex;
  align-items: center;
  gap: var(--puck-space-2);
  letter-spacing: var(--puck-letter-spacing-ui);
  font-family: var(--puck-font-family);
  box-sizing: border-box;
  line-height: 1;
  text-align: center;
  text-decoration: none;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  cursor: pointer;
  white-space: nowrap;
  margin: 0;
}
._Button_oe4qj_1:hover,
._Button_oe4qj_1:active {
  transition: none;
}
._Button--medium_oe4qj_34 {
  min-height: 34px;
  padding-bottom: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-medium-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-medium-font-size, var(--_puck-button-default-font-size) );
}
._Button--large_oe4qj_62 {
  padding-bottom: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-large-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-large-font-size, var(--_puck-button-default-font-size) );
}
._Button-icon_oe4qj_89 {
  margin-top: 2px;
}
._Button--primary_oe4qj_93 {
  background: var( --puck-button-primary-color-bg, var(--puck-color-interactive) );
  border-color: var(--puck-button-primary-color-border, transparent);
  color: var(--puck-button-primary-color-text, var(--puck-color-text-inverse));
}
._Button_oe4qj_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--primary_oe4qj_93:hover {
    background-color: var( --puck-button-primary-color-bg-hover, var(--puck-color-interactive-hover) );
  }
}
._Button--primary_oe4qj_93:active {
  background-color: var( --puck-button-primary-color-bg-active, var(--puck-color-interactive-active) );
}
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123,
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-primary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-primary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--secondary_oe4qj_135 {
  background: var(--puck-button-secondary-color-bg, transparent);
  border-color: var(--puck-button-secondary-color-border, currentColor);
  color: var(--puck-button-secondary-color-text, currentColor);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--secondary_oe4qj_135:hover {
    background-color: var( --puck-button-secondary-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var(--puck-button-secondary-color-text, var(--puck-color-text));
  }
}
._Button--secondary_oe4qj_135:active {
  background-color: var( --puck-button-secondary-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-button-secondary-color-text, var(--puck-color-text));
}
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123,
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-secondary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-secondary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--flush_oe4qj_171 {
  border-radius: var(--puck-radius-none);
}
._Button--disabled_oe4qj_123:hover {
  cursor: not-allowed;
}
._Button--fullWidth_oe4qj_179 {
  justify-content: center;
  width: 100%;
}
._Button-spinner_oe4qj_184 {
  padding-inline-start: var(--puck-space-2);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Select/styles.module.css/#css-module-data */
._Select_1n4iv_1 {
  position: relative;
  z-index: 1;
}
._Select-buttonInner_1n4iv_6 {
  align-items: center;
  display: flex;
}
._Select-buttonIcon_1n4iv_11 {
  align-items: center;
  display: flex;
  justify-content: center;
}
._Select--standalone_1n4iv_17 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Select--actionBar_1n4iv_22 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._Select-items_1n4iv_27 {
  background: var(--puck-color-surface);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-l);
  margin: 10px 8px;
  margin-left: 0;
  padding: var(--puck-space-1);
  z-index: 2;
  list-style: none;
}
._SelectItem_1n4iv_38 {
  background: transparent;
  border-radius: var(--puck-radius-m);
  border: none;
  color: var(--puck-color-text-secondary);
  cursor: pointer;
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  font-size: var(--puck-font-size-xxs);
  margin: 0;
  padding: var(--puck-space-2) var(--puck-space-3);
  width: 100%;
}
._SelectItem--isSelected_1n4iv_53 {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
  font-weight: var(--puck-font-weight-medium);
}
._SelectItem--isSelected_1n4iv_53 ._SelectItem-icon_1n4iv_59 {
  color: var(--puck-color-interactive);
}
._SelectItem_1n4iv_38:hover {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextEditor/styles.module.css/#css-module-data */
._RichTextEditor_5wzos_1 .ProseMirror {
  white-space: pre-wrap;
  word-wrap: break-word;
  cursor: text;
  outline: none;
  position: relative;
}
._RichTextEditor_5wzos_1 .rich-text * {
  white-space: pre-wrap;
  user-select: auto;
  -webkit-user-select: auto;
}
._RichTextEditor_5wzos_1 .rich-text blockquote {
  margin: 1em 0;
  padding: 0 1em;
  border-left: var(--puck-border-width-strong) solid var(--puck-color-border);
}
._RichTextEditor_5wzos_1 .rich-text code {
  background-color: var(--puck-color-surface-muted);
  padding: var(--puck-space-1) var(--puck-space-2);
  border-radius: var(--puck-radius-m);
}
._RichTextEditor_5wzos_1 .rich-text p:empty::before {
  content: "\\a0";
}
._RichTextEditor_5wzos_1 .rich-text pre code {
  display: block;
  padding: var(--puck-space-2) var(--puck-space-3);
}
._RichTextEditor_5wzos_1 .rich-text > *:first-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:first-child,
._RichTextEditor_5wzos_1 .rich-text * p:first-of-type {
  margin-top: 0;
}
._RichTextEditor_5wzos_1 .rich-text > *:last-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:last-child,
._RichTextEditor_5wzos_1 .rich-text * p:last-of-type {
  margin-bottom: 0;
}
._RichTextEditor--editor_5wzos_50 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  font-family: inherit;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  resize: vertical;
  text-align: initial;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
  min-height: 128px;
}
._RichTextEditor--editor_5wzos_50 .rich-text {
  flex-grow: 1;
}
._RichTextEditor--editor_5wzos_50 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50 .rich-text .ProseMirror {
  height: 100%;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}
._RichTextEditor--editor_5wzos_50 .rich-text ul,
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  padding-left: var(--puck-space-5);
}
._RichTextEditor--editor_5wzos_50 .rich-text li {
  line-height: 1.5;
}
._RichTextEditor--editor_5wzos_50 .rich-text p {
  margin-block: var(--puck-space-3);
}
._RichTextEditor--editor_5wzos_50 .rich-text ul {
  list-style: disc;
}
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  list-style: decimal;
}
._RichTextEditor--editor_5wzos_50:focus-within {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._RichTextEditor--editor_5wzos_50:hover:not(._RichTextEditor--disabled_5wzos_123) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 {
  background: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text .ProseMirror {
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .ProseMirror[contenteditable=false] {
  cursor: default;
}
._RichTextEditor_5wzos_1:not(:focus-within):not(._RichTextEditor--isActive_5wzos_159) .ProseMirror ::selection {
  background-color: transparent;
}
._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  position: sticky;
  top: 0;
  z-index: 1;
}
._RichTextEditor--disabled_5wzos_123 ._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/FieldGroup/styles.module.css/#css-module-data */
._FieldGroup-box_gwfyv_1 {
  display: flex;
  flex-direction: column;
  margin: 0 var(--_puck-field-group-inset-x, 0px) var(--_puck-field-group-inset-bottom, 0px);
}
._FieldGroup-box--card_gwfyv_9 {
  background-color: var(--puck-field-color-surface, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
}
._FieldGroup-fieldset_gwfyv_16 {
  border: none;
  margin: 0;
  min-width: 0;
  padding: 0;
  --_puck-field-group-inset-x: 0px;
  --_puck-field-group-inset-top: 0px;
  --_puck-field-group-inset-bottom: 0px;
  --_puck-field-group-collapsed-flush-inset-bottom: 0px;
  --_puck-field-group-guide-width: 0px;
  --_puck-field-group-guide-space: 0px;
}
._FieldGroup-box--card_gwfyv_9 > ._FieldGroup-fieldset_gwfyv_16 {
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}
._FieldGroup-box--flush_gwfyv_42:not(:first-child) {
  margin-top: var(--puck-space-2);
}
._FieldGroup-box--flush_gwfyv_42 > ._FieldGroup-fieldset_gwfyv_16 {
  --_puck-field-group-guide-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-group-guide-space: var(--puck-space-3);
}
._FieldGroup-box--flush_gwfyv_42 {
  border-inline-start: var(--_puck-field-group-guide-width, 0px) solid var(--puck-color-border-muted);
  padding-inline-start: var(--_puck-field-group-guide-space, 0px);
}
._FieldGroup-fieldset_gwfyv_16 > :not([data-puck-field-group-collapsible]) + :not([data-puck-field-group-collapsible]) {
  margin-top: var(--puck-space-3);
}
._FieldGroup-fieldset_gwfyv_16 > [data-puck-field-group-collapsible]:not(:last-child) {
  --_puck-field-group-inset-bottom: var(--puck-space-3);
  --_puck-field-group-collapsed-flush-inset-bottom: calc( var(--puck-space-3) + var(--puck-space-2) );
}
._FieldGroup-fieldset_gwfyv_16 > :not([data-puck-field-group-collapsible]) + [data-puck-field-group-collapsible] {
  --_puck-field-group-inset-top: var(--puck-space-3);
}
._FieldGroup--collapsed_gwfyv_85 {
  --puck-field-label-space-y: 0;
}
._FieldGroup--expanded_gwfyv_90 {
  display: flow-root;
}
._FieldGroup-toggle_gwfyv_94 {
  appearance: none;
  background: none;
  border: none;
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  color: inherit;
  cursor: pointer;
  display: block;
  font: inherit;
  margin: 0;
  padding: var(--_puck-field-group-inset-top, 0px) var(--_puck-field-group-inset-x, 0px) var(--_puck-field-group-inset-bottom, 0px);
  text-align: start;
  width: 100%;
}
._FieldGroup--expanded_gwfyv_90 > ._FieldGroup-toggle_gwfyv_94 {
  padding-bottom: 0;
}
._FieldGroup--flush_gwfyv_119._FieldGroup--collapsed_gwfyv_85 > ._FieldGroup-toggle_gwfyv_94 {
  padding-bottom: var( --_puck-field-group-collapsed-flush-inset-bottom, var(--_puck-field-group-inset-bottom, 0px) );
}
._FieldGroup-toggle_gwfyv_94:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._FieldGroup-toggle_gwfyv_94:hover {
    --puck-field-label-color-text: var(--puck-color-text);
    --puck-field-label-color-icon: var(--puck-color-text);
  }
}
._FieldGroup-toggleIcon_gwfyv_138 {
  display: flex;
}
._FieldGroup--expanded_gwfyv_90 > ._FieldGroup-toggle_gwfyv_94 ._FieldGroup-toggleIcon_gwfyv_138 {
  transform: rotate(180deg);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Tabs/styles.module.css/#css-module-data */
._Tabs-list_x7mqh_1,
._Tabs-list_x7mqh_1 * {
  box-sizing: border-box;
}
._Tabs-list_x7mqh_1 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: flex;
  overflow-x: auto;
  padding: var(--puck-space-2);
  gap: var(--puck-space-1);
}
._Tabs-tab_x7mqh_14 {
  appearance: none;
  background: var(--puck-fieldtabs-color-bg, none);
  border: none;
  border-radius: var(--puck-fieldtabs-radius, var(--puck-radius-m));
  color: var(--puck-fieldtabs-color-text, var(--puck-color-text-secondary));
  cursor: pointer;
  flex-shrink: 0;
  font: inherit;
  font-size: var(--puck-fieldtabs-font-size, var(--puck-font-size-xxxs));
  font-weight: var( --puck-fieldtabs-font-weight, var(--puck-font-weight-medium) );
  padding: var(--puck-fieldtabs-space, var(--puck-space-2));
  white-space: nowrap;
}
._Tabs-tab--selected_x7mqh_32 {
  background: var( --puck-fieldtabs-color-bg-selected, var(--puck-color-interactive-soft) );
  color: var( --puck-fieldtabs-color-text-selected, var(--puck-color-interactive) );
}
._Tabs-tab_x7mqh_14:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Tabs-tab_x7mqh_14:not(._Tabs-tab--selected_x7mqh_32):hover {
    background: var( --puck-fieldtabs-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var( --puck-fieldtabs-color-text-hover, var(--puck-color-text-secondary) );
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1jh2z_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1jh2z_9 {
  position: relative;
}
._DrawerItem-draggable_1jh2z_13 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1jh2z_29 ._DrawerItem-draggable_1jh2z_13 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1jh2z_13:focus-visible {
  outline: 0;
}
._Drawer_1jh2z_1:not(._Drawer--isDraggingFrom_1jh2z_39) ._DrawerItem_1jh2z_13:focus-visible ._DrawerItem-draggable_1jh2z_13 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1jh2z_1:not(._Drawer--isDraggingFrom_1jh2z_39) ._DrawerItem_1jh2z_13:not(._DrawerItem--disabled_1jh2z_29) ._DrawerItem-draggable_1jh2z_13:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1jh2z_63 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_ckmoo_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent_ckmoo_1[popover] {
  opacity: 0.75 !important;
  background: transparent;
  border: 0;
  bottom: auto;
  color: inherit;
  margin: 0;
  overflow: visible;
  padding: 0;
  right: auto;
}
._DraggableComponent-overlayWrapper_ckmoo_19 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_ckmoo_19 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_ckmoo_1:focus-visible > ._DraggableComponent-overlayWrapper_ckmoo_19 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_ckmoo_51 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_ckmoo_85 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_ckmoo_1:has(._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19) > ._DraggableComponent-overlayWrapper_ckmoo_19 {
  display: none;
}
._DraggableComponent-actionsOverlay_ckmoo_102 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_ckmoo_85 ._DraggableComponent-actionsOverlay_ckmoo_102 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_ckmoo_102 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_ckmoo_124 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_blawx_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
  overflow-wrap: inherit;
}
[data-dnd-dragging] ._InlineTextField_blawx_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_blawx_1::selection {
  display: none;
}
._InlineTextField_blawx_1:empty::before {
  content: attr(data-placeholder);
  opacity: 0.5;
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Fields/styles.module.css/#css-module-data */
._PuckFields_1tz2l_1 {
  position: relative;
  font-family: var(--puck-font-family);
}
._PuckFields--isLoading_1tz2l_6 {
  min-height: 48px;
}
._PuckFields-loadingOverlay_1tz2l_10 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  height: 100%;
  width: 100%;
  top: 0px;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}
._PuckFields-loadingOverlayInner_1tz2l_25 {
  display: flex;
  padding: var(--puck-space-4);
  position: sticky;
  top: 0;
}
._PuckFields-field_1tz2l_32 * {
  box-sizing: border-box;
}
._PuckFields-rows_1tz2l_37 {
  display: contents;
}
._PuckFields--wrapFields_1tz2l_41 ._PuckFields-rows_1tz2l_37 > * {
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
}
._PuckFields--wrapFields_1tz2l_41 ._PuckFields-rows_1tz2l_37 > :not([data-puck-tab-marker]) ~ :not([data-puck-tab-marker]) {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
}
._PuckFields--wrapFields_1tz2l_41 ._PuckFields-rows_1tz2l_37 > [data-puck-field-group-collapsible] {
  padding: 0;
  --_puck-field-group-inset-x: var(--puck-space-4);
  --_puck-field-group-inset-top: var(--puck-space-4);
  --_puck-field-group-inset-bottom: var(--puck-space-4);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ComponentList/styles.module.css/#css-module-data */
._ComponentList_htktj_1 {
  max-width: 100%;
}
._ComponentList--isExpanded_htktj_5 + ._ComponentList_htktj_1 {
  margin-top: var(--puck-space-3);
}
._ComponentList-content_htktj_9 {
  display: none;
}
._ComponentList--isExpanded_htktj_5 > ._ComponentList-content_htktj_9 {
  display: block;
}
._ComponentList-title_htktj_17 {
  background-color: transparent;
  border: 0;
  color: var(--puck-drawer-category-color-text, var(--puck-color-text-muted));
  cursor: pointer;
  display: flex;
  font: inherit;
  font-size: var(--puck-drawer-category-font-size, var(--puck-font-size-xxxs));
  list-style: none;
  margin-bottom: 6px;
  padding: var(--puck-drawer-category-space, var(--puck-space-2));
  text-transform: uppercase;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  gap: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  width: 100%;
}
._ComponentList-title_htktj_17:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ComponentList-title_htktj_17:hover {
    background-color: var( --puck-drawer-category-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var( --puck-drawer-category-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._ComponentList-title_htktj_17:active {
  background-color: var( --puck-drawer-category-color-bg-active, var(--puck-color-interactive-subtle) );
  transition: none;
}
._ComponentList-titleIcon_htktj_63 {
  margin-inline-start: auto;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Preview/styles.module.css/#css-module-data */
._PuckPreview_zbic3_1 {
  position: relative;
  height: 100%;
}
._PuckPreview-frame_zbic3_6 {
  border: none;
  height: 100%;
  width: 100%;
}
._PuckPreview-frame_zbic3_6[data-puck-outline-dragging] {
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/drop-line/styles.module.css/#css-module-data */
._DropLine_eyz3q_2 {
  background: var(--_puck-outline-color-drop-indicator);
  border-radius: calc(var(--_puck-outline-drop-indicator-size) / 2);
  height: var(--_puck-outline-drop-indicator-size);
  inset-inline: 0;
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropLine--top_eyz3q_12 {
  top: 0;
}
._DropLine--bottom_eyz3q_16 {
  bottom: 0;
}
._DropLine--top_eyz3q_12._DropLine--outset_eyz3q_20 {
  top: calc(-1 * var(--_puck-outline-drop-indicator-size));
}
._DropLine--bottom_eyz3q_16._DropLine--outset_eyz3q_20 {
  bottom: calc(-1 * var(--_puck-outline-drop-indicator-size));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/empty-zone-placeholder/styles.module.css/#css-module-data */
._LayerTree-helper_1m7e4_2 {
  color: var(--puck-outline-color-text-helper, var(--puck-color-text-subtle));
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-helperRoot_1m7e4_11 {
  padding-inline-start: var(--puck-space-3);
}
._LayerTree-helper_1m7e4_2[data-puck-drop-target] {
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer/styles.module.css/#css-module-data */
._Layer_onfgu_1 {
  position: relative;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
}
._Layer-inner_onfgu_8 {
  align-items: center;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
  cursor: pointer;
  display: flex;
  position: relative;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Layer--isSortable_onfgu_18 > ._Layer-inner_onfgu_8 {
  cursor: grab;
}
._Layer-content_onfgu_22 {
  display: flex;
  gap: var(--puck-space-4);
  flex: 1 1 auto;
  min-width: 0;
}
._Layer-clickable_onfgu_29 {
  align-items: center;
  background: none;
  border: 0;
  border-radius: var(--_puck-outline-radius);
  color: inherit;
  cursor: inherit;
  display: flex;
  flex: 1 1 auto;
  font: inherit;
  min-width: 0;
  padding: 0;
}
[data-puck-dnd-disabled] ._Layer-inner_onfgu_8,
[data-puck-dnd-disabled] ._Layer-clickable_onfgu_29 {
  cursor: pointer;
}
._Layer-clickable_onfgu_29:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
  z-index: 1;
}
._Layer-caret_onfgu_57 {
  visibility: hidden;
  display: flex;
  flex-shrink: 0;
}
._Layer-caret_onfgu_57 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-content_onfgu_22 {
  font-weight: var(--puck-font-weight-bold);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 {
  visibility: visible;
}
._Layer-title_onfgu_76 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  margin: var(--puck-space-1);
  cursor: pointer;
}
._Layer-name_onfgu_85 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
._Layer-icon_onfgu_91 {
  color: var(--puck-outline-color-icon, var(--puck-color-text-subtle));
  margin-top: var(--puck-space-1);
}
._Layer-icon_onfgu_91 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._Layer-zones_onfgu_101 {
  display: none;
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-4));
}
._Layer--isExpanded_onfgu_106 > ._Layer-zones_onfgu_101 {
  display: block;
}
._Layer--isExpanded_onfgu_106 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 svg {
  transform: rotate(90deg);
}
@media (hover: hover) and (pointer: fine) {
  ._Layer_onfgu_1:not(._Layer--isSelected_onfgu_115) > ._Layer-inner_onfgu_8:hover {
    --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-hover);
    border-color: var(--_puck-outline-color-border-hover);
    background: var(--_puck-outline-color-bg-hover);
    transition: none;
  }
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  border-color: var( --puck-outline-color-border-selected, var(--puck-color-selection-border) );
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-selected);
  background: var(--_puck-outline-color-bg-selected);
}
._Layer--isExpandCandidate_onfgu_138 > ._Layer-inner_onfgu_8 {
  border-color: var(--_puck-outline-color-border-hover);
  background: var(--_puck-outline-color-bg-hover);
}
._Layer--isDragSource_onfgu_143 > ._Layer-inner_onfgu_8 {
  color: var(--puck-color-text-muted);
  background: transparent;
}
._Layer--isDragSource_onfgu_143 > ._Layer-zones_onfgu_101 {
  opacity: 0.5;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-actions/styles.module.css/#css-module-data */
._LayerActions_d90t9_2 {
  position: sticky;
  inset-inline-end: calc(var(--puck-space-1) * -1);
  padding-inline: var(--puck-space-1);
  display: flex;
  visibility: hidden;
  flex-shrink: 0;
  color: var(--_puck-outline-color-text);
  background: var(--_puck-outline-actions-color-bg);
  border-top-right-radius: var(--_puck-outline-radius);
  border-bottom-right-radius: var(--_puck-outline-radius);
}
._LayerActions--visible_d90t9_18 {
  visibility: visible;
}
._LayerActions_d90t9_2 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-items/styles.module.css/#css-module-data */
._LayerTree_o5tyt_1 {
  color: var(--_puck-outline-color-text);
  font-family: var(--puck-outline-font-family, var(--puck-font-family));
  font-size: var(--puck-outline-font-size, var(--puck-font-size-xxxs));
  margin: 0;
  position: relative;
  list-style: none;
  padding: 0;
}
._LayerTree--nested_o5tyt_12 {
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-3));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-zone/styles.module.css/#css-module-data */
._LayerTree-zoneTitle_fvhlh_2 {
  color: var(--_puck-outline-zone-color-text);
  font-size: var( --puck-outline-zone-font-size, calc(var(--puck-font-size-xxxs) * 0.9) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-zoneIcon_fvhlh_19 {
  margin-top: var(--puck-space-1);
}
._LayerTree-zoneIcon_fvhlh_19 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._LayerTree-zoneTitle_fvhlh_2[data-puck-drop-target] {
  color: var(--_puck-outline-color-text-hover);
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/styles.module.css/#css-module-data */
._LayerTreeRoot_1qowl_1 {
  min-width: max-content;
  --_puck-iconbutton-color-bg-hover: transparent;
  --_puck-outline-color-text: var( --puck-outline-color-text, var(--puck-color-text-primary) );
  --_puck-outline-border-width: var( --puck-outline-border-width, var(--puck-border-width-regular) );
  --_puck-outline-radius: var(--puck-outline-radius, var(--puck-radius-m));
  --_puck-outline-caret-size: var( --puck-outline-action-size, var(--puck-icon-size-s) );
  --_puck-outline-icon-size: var( --puck-outline-icon-size, var(--puck-icon-size-xs) );
  --_puck-outline-color-bg-selected: var( --puck-outline-color-bg-selected, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-bg-hover: var( --puck-outline-color-bg-hover, var(--puck-color-interactive-soft) );
  --_puck-outline-color-border-hover: var( --puck-outline-color-border-hover, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-text-hover: var( --puck-outline-color-text-hover, var(--puck-color-interactive) );
  --_puck-outline-color-drop-indicator: var( --puck-outline-color-drop-indicator, var(--puck-color-line-placeholder) );
  --_puck-outline-drop-indicator-size: var(--puck-line-placeholder-width);
  --_puck-outline-zone-color-text: var( --puck-outline-zone-color-text, var(--puck-color-text-muted) );
  --_puck-outline-actions-color-bg: transparent;
  --_puck-outline-caret-slot: calc( var(--_puck-outline-caret-size) + var(--puck-iconbutton-space, var(--puck-space-1)) * 2 );
  --_puck-outline-label-indent: calc( var(--_puck-outline-caret-slot) + var(--puck-space-2) + var(--_puck-outline-border-width) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/collapse-all/styles.module.css/#css-module-data */
._CollapseAll_1r4cy_1 {
  visibility: hidden;
}
._CollapseAll-icon_1r4cy_5 {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._CollapseAll--visible_1r4cy_10 {
  visibility: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/outline-header/styles.module.css/#css-module-data */
._OutlineHeader_ntv8r_1 {
  display: flex;
  align-items: center;
  width: 100%;
  gap: var(--puck-space-2);
  padding-block: var(--puck-space-3);
  padding-inline: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/styles.module.css/#css-module-data */
._OutlineWrapper_b9ln0_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
}
._OutlineWrapper-collapseAll_b9ln0_9 {
  display: flex;
  align-items: center;
  margin-inline-start: auto;
}
._OutlineWrapper-layers_b9ln0_15 {
  flex-grow: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--puck-space-1);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Layout/styles.module.css/#css-module-data */
._Puck_tzaxg_19 {
  font-family: var(--puck-font-family);
  overflow-x: hidden;
  visibility: visible !important;
}
@media (min-width: 766px) {
  ._Puck_tzaxg_19 {
    overflow-x: auto;
  }
}
._Puck-portal_tzaxg_31 {
  position: relative;
  z-index: 2;
}
._PuckLayout_tzaxg_36 {
  height: 100dvh;
}
._PuckLayout-inner_tzaxg_40 {
  --puck-frame-width: auto;
  --puck-pluginbar-width: min-content;
  --puck-sidebar-width: 0px;
  --puck-sidebar-left-width: var( --puck-user-sidebar-left-width, var(--puck-sidebar-width) );
  --puck-sidebar-right-width: var( --puck-user-sidebar-right-width, var(--puck-sidebar-width) );
  background-color: var(--puck-color-surface-subtle);
  display: grid;
  grid-template-areas: "header" "editor" "left" "right" "sidenav";
  grid-template-columns: var(--puck-frame-width);
  grid-template-rows: min-content auto 0 0 var(--puck-pluginbar-width);
  height: 100%;
  position: relative;
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-exit);
  z-index: 0;
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 68px;
    grid-template-areas: "header header header header" "sidenav left editor right";
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) 0;
    grid-template-rows: min-content auto;
  }
  ._Puck--hidePlugins_tzaxg_73 ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 0;
  }
}
._PuckLayout--mounted_tzaxg_78 ._PuckLayout-inner_tzaxg_40 {
  --puck-sidebar-width: 186px;
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 30% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 55% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto min-content 0 var(--puck-pluginbar-width);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
@media (min-width: 638px) {
  ._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 458px) {
  ._PuckLayout-mounted_tzaxg_156 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: minmax(266px, auto);
  }
}
@media (min-width: 638px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: minmax(186px, 250px);
  }
}
@media (min-width: 766px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: auto;
  }
}
@media (min-width: 990px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 256px;
  }
}
@media (min-width: 1198px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 274px;
  }
}
@media (min-width: 1398px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 290px;
  }
}
@media (min-width: 1598px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 320px;
  }
}
._PuckLayout-nav_tzaxg_197 {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  background-color: var( --puck-pluginbar-color-bg, var(--puck-color-surface-subtle) );
  grid-area: sidenav;
  overflow: hidden;
  width: 100%;
}
@media (min-width: 638px) {
  ._PuckLayout-nav_tzaxg_197 {
    border-top: 0;
    border-right: var(--puck-border-width-regular) solid var(--puck-color-border);
    box-sizing: border-box;
  }
}
._PuckLayout-header_tzaxg_217 {
  grid-area: header;
}
._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
    overflow: auto;
  }
}
._PuckPluginTab_tzaxg_231 {
  display: none;
  flex-grow: 1;
  max-height: 100%;
}
._PuckPluginTab--visible_tzaxg_237 {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
._PuckPluginTab-body_tzaxg_243 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  max-height: 100%;
  min-height: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/MenuBar/styles.module.css/#css-module-data */
._MenuBar_1hxnj_1 {
  background-color: var(--_puck-menu-bar-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: none;
  left: 0;
  margin-top: 1px;
  padding: var(--puck-space-2) var(--puck-space-4);
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 2;
}
._MenuBar--menuOpen_1hxnj_14 {
  display: block;
}
@media (min-width: 638px) {
  ._MenuBar_1hxnj_1 {
    border: none;
    display: block;
    margin-top: 0;
    overflow-y: visible;
    padding: 0;
    position: static;
  }
}
._MenuBar-inner_1hxnj_29 {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-2) var(--puck-space-4);
  justify-content: flex-end;
}
@media (min-width: 638px) {
  ._MenuBar-inner_1hxnj_29 {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
  }
}
._MenuBar-history_1hxnj_45 {
  display: flex;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Header/styles.module.css/#css-module-data */
._PuckHeader_c2nei_1 {
  --_puck-menu-bar-color-bg: var( --puck-header-color-bg, var(--puck-color-surface) );
  background: var(--puck-header-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-header-color-text, var(--puck-color-text));
  --_puck-heading-color: var(--puck-header-color-text, var(--puck-color-text));
  grid-area: header;
  position: relative;
  max-width: 100vw;
}
@media (min-width: 638px) {
  ._PuckHeader_c2nei_1 {
    padding-left: 67px;
  }
  ._PuckHeader--hidePlugins_c2nei_21 {
    padding-left: 0;
  }
}
._PuckHeader-inner_c2nei_26 {
  align-items: end;
  display: grid;
  gap: var(--puck-space-chrome-gutter);
  grid-template-areas: "left middle right";
  grid-template-columns: 1fr auto 1fr;
  grid-template-rows: auto;
  padding: var(--puck-space-chrome-gutter);
}
@media (min-width: 638px) {
  ._PuckHeader-inner_c2nei_26 {
    border-left: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
  ._PuckHeader--hidePlugins_c2nei_21 ._PuckHeader-inner_c2nei_26 {
    border-left: none;
  }
}
._PuckHeader-toggle_c2nei_46 {
  display: flex;
  margin-inline-start: calc(var(--puck-space-1) * -1);
  padding-top: 2px;
}
._PuckHeader-rightSideBarToggle_c2nei_52,
._PuckHeader-leftSideBarToggle_c2nei_53 {
  display: none;
}
@media (min-width: 638px) {
  ._PuckHeader-rightSideBarToggle_c2nei_52,
  ._PuckHeader-leftSideBarToggle_c2nei_53 {
    display: block;
  }
}
._PuckHeader-title_c2nei_64 {
  align-self: center;
}
._PuckHeader-path_c2nei_68 {
  font-family: var(--puck-font-family-monospaced);
  font-size: var(--puck-font-size-xxs);
  font-weight: normal;
  word-break: break-all;
}
._PuckHeader-tools_c2nei_75 {
  display: flex;
  gap: var(--puck-space-4);
  justify-content: flex-end;
}
._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text-muted);
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._PuckHeader--menuOpen_c2nei_86 ._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text);
}
@media (min-width: 638px) {
  ._PuckHeader-menuButton_c2nei_81 {
    display: none;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/SidebarSection/styles.module.css/#css-module-data */
._SidebarSection_1fbnz_1 {
  display: flex;
  position: relative;
  flex-direction: column;
  color: var(--puck-color-text);
}
._SidebarSection_1fbnz_1:last-of-type {
  flex-grow: 1;
}
._SidebarSection-title_1fbnz_12 {
  background: var(--_puck-sidebar-section-color-bg, var(--puck-color-surface));
  padding: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  overflow-x: auto;
}
._SidebarSection-title_1fbnz_12:has(+ * [data-puck-tablist]) {
  border-bottom: none;
  padding-bottom: var(--puck-space-2);
}
._SidebarSection--noBorderTop_1fbnz_25 > ._SidebarSection-title_1fbnz_12 {
  border-top: 0px;
}
._SidebarSection-content_1fbnz_29:last-child {
  padding-bottom: var(--puck-space-1);
}
._SidebarSection_1fbnz_1:last-of-type ._SidebarSection-content_1fbnz_29 {
  border-bottom: none;
  flex-grow: 1;
}
._SidebarSection-breadcrumbLabel_1fbnz_38 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._SidebarSection-breadcrumbLabel_1fbnz_38:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._SidebarSection-breadcrumbLabel_1fbnz_38:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._SidebarSection-breadcrumbLabel_1fbnz_38:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._SidebarSection-breadcrumbs_1fbnz_67 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-breadcrumb_1fbnz_38 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-heading_1fbnz_79 {
  padding-inline-end: var(--puck-space-4);
}
._SidebarSection-loadingOverlay_1fbnz_83 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Breadcrumbs/styles.module.css/#css-module-data */
._Breadcrumbs_8c6w5_1 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Breadcrumbs-breadcrumbLabel_8c6w5_7:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._Breadcrumbs-breadcrumb_8c6w5_7 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ViewportControls/styles.module.css/#css-module-data */
._ViewportControls_v26yb_1 {
  position: relative;
}
._ViewportControls--fullScreen_v26yb_5 {
  border-radius: 32px;
  display: flex;
  position: absolute;
  bottom: var(--puck-space-3);
  right: var(--puck-space-3);
  overflow: hidden;
}
._ViewportControls-toggleButton_v26yb_14 {
  display: none;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14 {
  align-items: center;
  background-color: var(--puck-color-surface-inverse);
  border: var(--puck-border-width-regular) solid var(--puck-color-border-inverse);
  border-radius: var(--puck-radius-pill);
  cursor: pointer;
  color: var(--puck-color-text-inverse);
  display: flex;
  justify-content: center;
  width: 42px;
  height: 42px;
  z-index: 1;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14:hover {
  color: var(--puck-color-interactive-inverse-hover);
  border: var(--puck-border-width-regular) solid var(--puck-color-interactive-inverse-hover);
}
._ViewportControls-actions_v26yb_39 {
  display: flex;
}
._ViewportControls-actionsInner_v26yb_43 {
  display: flex;
  box-sizing: border-box;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  z-index: 0;
  overflow: hidden;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  background: var(--puck-color-surface-muted);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-pill);
  margin-left: none;
  margin-right: none;
  padding-right: 42px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(100%);
  transition: transform var(--puck-duration-medium) var(--puck-ease-emphasized);
}
._ViewportControls--fullScreen_v26yb_5._ViewportControls--isExpanded_v26yb_67 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(42px);
}
._ViewportControls-divider_v26yb_72 {
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  margin-bottom: var(--puck-space-2);
  margin-top: var(--puck-space-2);
}
._ViewportControls-zoomSelect_v26yb_79 {
  appearance: none;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23c3c3c3'><polygon points='0,0 100,0 50,50'/></svg>") no-repeat;
  background-size: 10px;
  color: currentColor;
  background-position: calc(100% - 12px) calc(50% + 3px);
  background-repeat: no-repeat;
  border: 0;
  font-size: var(--puck-font-size-xxxs);
  padding: 0;
  padding-left: var(--puck-space-2);
  width: 96px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
  display: none;
}
@media (min-width: 638px) {
  ._ViewportControls-zoom_v26yb_79,
  ._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
    display: flex;
    justify-content: center;
  }
}
._ViewportControls-zoomSelect_v26yb_79:dir(rtl) {
  background-position: 12px calc(50% + 3px);
}
._ViewportButton-inner_v26yb_110 {
  align-items: center;
  display: flex;
  justify-content: center;
  height: 32px;
  width: 32px;
}
._ViewportButton--isActive_v26yb_118 ._ViewportButton-inner_v26yb_110 {
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Canvas/styles.module.css/#css-module-data */
._PuckCanvas_zw9iy_1 {
  color: var(--puck-canvas-color-text, var(--puck-color-text));
  background: var(--puck-canvas-color-bg, var(--puck-color-surface-muted));
  display: flex;
  grid-area: editor;
  flex-direction: column;
  padding: var(--puck-space-chrome-gutter);
  position: relative;
  overflow: auto;
}
@media (min-width: 1198px) {
  ._PuckCanvas_zw9iy_1 {
    padding: calc(var(--puck-space-chrome-gutter) * 1.5);
    padding-top: calc(var(--puck-space-chrome-gutter) * 0.5);
  }
  ._PuckCanvas_zw9iy_1:not(._PuckCanvas_zw9iy_1:has(._PuckCanvas-controls_zw9iy_18)) {
    padding-top: calc(var(--puck-space-chrome-gutter) * 1.5);
  }
}
._PuckCanvas--fullScreen_zw9iy_23 {
  padding: 0;
  overflow: hidden;
}
@media (min-width: 1198px) {
  ._PuckCanvas--fullScreen_zw9iy_23 {
    padding: 0;
  }
}
._PuckCanvas-inner_zw9iy_34 {
  display: flex;
  height: 100%;
  justify-content: center;
  min-width: 288px;
  position: relative;
  width: 100%;
}
._PuckCanvas-root_zw9iy_43 {
  background: var(--puck-canvas-preview-color-bg, var(--puck-color-surface));
  outline: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: content-box;
  min-width: 321px;
  position: absolute;
  pointer-events: none;
  transform-origin: top;
  top: 0;
  bottom: 0;
  opacity: 0;
}
@media (min-width: 1198px) {
  ._PuckCanvas-root_zw9iy_43 {
    min-width: unset;
  }
}
@media (prefers-reduced-motion: reduce) {
  ._PuckCanvas-root_zw9iy_43 {
    transition: none !important;
  }
}
._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-root_zw9iy_43 {
  pointer-events: unset;
  opacity: 1;
}
._PuckCanvas-loader_zw9iy_73 {
  align-items: center;
  color: var(--puck-color-text-subtle);
  display: flex;
  height: 100%;
  justify-content: center;
  transition: opacity var(--puck-duration-slow) var(--puck-ease-entrance);
  opacity: 0;
  pointer-events: none;
}
._PuckCanvas--showLoader_zw9iy_84 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 1;
}
._PuckCanvas--showLoader_zw9iy_84._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 0;
  height: 0;
  transition: none;
}
._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: calc(var(--puck-space-chrome-gutter) * 0.5);
}
._PuckCanvas--fullScreen_zw9iy_23 ._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: 0;
  z-index: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/ResizeHandle/styles.module.css/#css-module-data */
@media (min-width: 766px) {
  ._ResizeHandle_144bf_2 {
    position: absolute;
    width: 5px;
    height: 100%;
    cursor: col-resize;
    z-index: 10;
    background: transparent;
    top: 0;
  }
  ._ResizeHandle_144bf_2:hover {
    background: rgba(0, 0, 0, 0.1);
  }
  ._ResizeHandle--left_144bf_16 {
    right: -3px;
  }
  ._ResizeHandle--right_144bf_20 {
    left: -3px;
  }
}

/* components/Puck/components/ResizeHandle/styles.css */
[data-resize-overlay] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  cursor: col-resize;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Sidebar/styles.module.css/#css-module-data */
._Sidebar_16oed_1 {
  border-block-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  position: relative;
  display: none;
  flex-direction: column;
  overflow-y: auto;
}
._Sidebar--isVisible_16oed_10 {
  display: flex;
}
._Sidebar--left_16oed_14 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-left-color-bg, var(--puck-color-surface) );
  background: var( --puck-sidebar-left-color-bg, var(--puck-color-surface-subtle) );
  grid-area: left;
}
@media (min-width: 766px) {
  ._Sidebar--left_16oed_14 {
    border-block-start: 0;
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar--right_16oed_34 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-right-color-bg, var(--puck-color-surface) );
  background: var(--puck-sidebar-right-color-bg, var(--puck-color-surface));
  grid-area: right;
}
@media (min-width: 766px) {
  ._Sidebar--right_16oed_34 {
    border-block-start: 0;
    border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar-resizeHandle_16oed_51 {
  position: absolute;
  height: 100%;
}
._Sidebar--left_16oed_14 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: left;
  justify-self: end;
}
._Sidebar--right_16oed_34 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: right;
  justify-self: start;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Nav/styles.module.css/#css-module-data */
._Nav_vll2r_1 {
  display: flex;
}
._Nav-list_vll2r_5 {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  gap: var(--puck-space-2);
}
@media (min-width: 638px) {
  ._Nav-list_vll2r_5 {
    padding-top: 32px;
    flex-direction: column;
    gap: var(--puck-space-4);
    width: 100%;
  }
}
._Nav-mobileActions_vll2r_23 {
  align-items: center;
  display: flex;
  justify-content: center;
  margin-inline-start: auto;
  padding: var(--puck-space-1) var(--puck-space-4);
  border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
}
@media (min-width: 638px) {
  ._Nav-mobileActions_vll2r_23 {
    display: none;
  }
}
._NavItem-link_vll2r_39 {
  text-align: center;
  align-items: center;
  color: var(--puck-pluginbar-color-text, var(--puck-color-text-secondary));
  display: flex;
  gap: var(--puck-space-2);
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--puck-radius-m);
  padding: var(--puck-space-2) var(--puck-space-1);
  width: 64px;
  box-sizing: border-box;
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    width: auto;
  }
}
._NavItem_vll2r_39:first-of-type {
  padding-left: var(--puck-space-4);
}
._NavItem_vll2r_39:last-of-type {
  padding-right: var(--puck-space-4);
}
@media (min-width: 638px) {
  ._NavItem_vll2r_39:first-of-type,
  ._NavItem_vll2r_39:last-of-type {
    padding: 0;
  }
}
._NavItem-link_vll2r_39 {
  border-top: var(--puck-border-width-strong) solid transparent;
  border-bottom: var(--puck-border-width-strong) solid transparent;
  border-radius: var(--puck-radius-none);
  flex-direction: column;
  font-size: var(--puck-pluginbar-font-size, var(--puck-font-size-xxxs));
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    border: 0;
    border-left: var(--puck-border-width-strong) solid transparent;
    border-right: var(--puck-border-width-strong) solid transparent;
  }
}
._NavItem-linkIcon_vll2r_90 {
  height: 2em;
  width: 2em;
}
._NavItem-linkIcon_vll2r_90 svg {
  height: 100%;
  width: 100%;
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: var(--puck-color-interactive-subtle);
  color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  font-weight: var(--puck-font-weight-semibold);
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: transparent;
  border-top-color: var(--puck-color-interactive);
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  font-weight: var(--puck-font-weight-semibold);
}
@media (min-width: 638px) {
  ._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
    border-top-color: transparent;
    border-right-color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  }
}
._NavItem_vll2r_39:not(._NavItem--active_vll2r_100) > ._NavItem-link_vll2r_39:hover {
  background-color: var( --puck-pluginbar-color-bg-hover, var(--puck-color-interactive-soft) );
  color: var(--puck-pluginbar-color-text-hover, var(--puck-color-interactive));
}
@media (min-width: 638px) {
  ._NavItem--mobileOnly_vll2r_136 {
    display: none;
  }
}
._NavItem--desktopOnly_vll2r_141 {
  display: none;
}
@media (min-width: 638px) {
  ._NavItem--desktopOnly_vll2r_141 {
    display: block;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/blocks/styles.module.css/#css-module-data */
._BlocksPlugin_9af19_1 {
  padding: var(--puck-drawer-space, var(--puck-space-4));
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/outline/styles.module.css/#css-module-data */
._OutlinePlugin_1ylsc_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
  position: relative;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/fields/styles.module.css/#css-module-data */
._FieldsPlugin_1q574_1 {
  background: var(--puck-color-surface);
  height: 100%;
  overflow-y: auto;
}
._FieldsPlugin-header_1q574_7 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  font-weight: var(--puck-font-weight-semibold);
  padding-bottom: var(--puck-space-2);
  padding-left: var(--puck-space-4);
  padding-right: var(--puck-space-4);
  padding-top: var(--puck-space-2);
}
._FieldsPlugin-header_1q574_7:has(+ * [data-puck-tablist]) {
  border-bottom: none;
}
@media (min-width: 638px) {
  ._FieldsPlugin-header_1q574_7 {
    padding: var(--puck-space-4);
  }
}`,zb=`/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_gr1cb_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_gr1cb_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_gr1cb_30 + ._ActionBar-label_gr1cb_17 {
  padding-inline-start: 0;
}
._ActionBar-label_gr1cb_17 + ._ActionBarAction_gr1cb_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_gr1cb_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_gr1cb_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_gr1cb_38:empty {
  display: none;
}
._ActionBarAction_gr1cb_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_gr1cb_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction--grab_gr1cb_83 {
  cursor: grab;
  touch-action: none;
}
._ActionBarAction-icon_gr1cb_88 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._ActionBarAction_gr1cb_30 svg {
  max-width: none !important;
}
._ActionBarAction_gr1cb_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_gr1cb_30:hover:not(._ActionBarAction--disabled_gr1cb_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_gr1cb_30:active:not(._ActionBarAction--disabled_gr1cb_74),
._ActionBarAction--active_gr1cb_114 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_gr1cb_38 * {
  margin: 0;
}
._ActionBar-separator_gr1cb_127 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_ckmoo_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent_ckmoo_1[popover] {
  opacity: 0.75 !important;
  background: transparent;
  border: 0;
  bottom: auto;
  color: inherit;
  margin: 0;
  overflow: visible;
  padding: 0;
  right: auto;
}
._DraggableComponent-overlayWrapper_ckmoo_19 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_ckmoo_19 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_ckmoo_1:focus-visible > ._DraggableComponent-overlayWrapper_ckmoo_19 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_ckmoo_51 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_ckmoo_85 > ._DraggableComponent-overlayWrapper_ckmoo_19 > ._DraggableComponent-overlay_ckmoo_19 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_ckmoo_1:has(._DraggableComponent--hover_ckmoo_67 > ._DraggableComponent-overlayWrapper_ckmoo_19) > ._DraggableComponent-overlayWrapper_ckmoo_19 {
  display: none;
}
._DraggableComponent-actionsOverlay_ckmoo_102 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_ckmoo_85 ._DraggableComponent-actionsOverlay_ckmoo_102 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_ckmoo_102 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_ckmoo_124 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1jh2z_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1jh2z_9 {
  position: relative;
}
._DrawerItem-draggable_1jh2z_13 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1jh2z_29 ._DrawerItem-draggable_1jh2z_13 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1jh2z_13:focus-visible {
  outline: 0;
}
._Drawer_1jh2z_1:not(._Drawer--isDraggingFrom_1jh2z_39) ._DrawerItem_1jh2z_13:focus-visible ._DrawerItem-draggable_1jh2z_13 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1jh2z_1:not(._Drawer--isDraggingFrom_1jh2z_39) ._DrawerItem_1jh2z_13:not(._DrawerItem--disabled_1jh2z_29) ._DrawerItem-draggable_1jh2z_13:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1jh2z_63 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_blawx_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
  overflow-wrap: inherit;
}
[data-dnd-dragging] ._InlineTextField_blawx_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_blawx_1::selection {
  display: none;
}
._InlineTextField_blawx_1:empty::before {
  content: attr(data-placeholder);
  opacity: 0.5;
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}`,Bb=`data-puck-style-source`,Vb=`puck`,Hb=`data-puck-style-id`,Ub={uiDefault:`ui-default`,iframeInteractions:`iframe-styles`},Wb=new WeakMap,Gb=e=>{if(e)return e;if(typeof document<`u`)return document},Kb=e=>{let t=Wb.get(e);if(t)return t;let n=new Map;return Wb.set(e,n),n},qb=(e,t,n=!1)=>{let r=e.head;r&&(t.parentElement===r?(n&&r.firstChild!==t&&r.prepend(t),!n&&r.lastChild!==t&&r.append(t)):n?r.prepend(t):r.append(t))},Jb=(e,t,n,r=!1)=>{let i=e.createElement(`style`);return i.setAttribute(Bb,Vb),i.setAttribute(Hb,t),i.textContent=n,qb(e,i,r),i},Yb=e=>e?.getAttribute(Bb)===Vb,Xb=e=>{let t=Gb(e?.document);(0,z.useInsertionEffect)(()=>{if(!e||!t)return;let n=Kb(t),r=n.get(e.id);if(r)r.count+=1,r.el.textContent!==e.cssText&&(r.el.textContent=e.cssText),qb(t,r.el,e.prepend);else{let r=Jb(t,e.id,e.cssText,e.prepend);n.set(e.id,{count:1,el:r})}return()=>{let t=n.get(e.id);t&&(--t.count,t.count<=0&&(t.el.remove(),n.delete(e.id)))}},[e?.cssText,e?.id,e?.prepend,e?.document,t])},Zb=null,Qb=()=>Zb===null?typeof document>`u`?!1:(Zb=getComputedStyle(document.documentElement).getPropertyValue(`--_puck-styles-loaded`).trim()!==``,Zb):Zb,$b=()=>{Xb(Qb()?null:{cssText:Rb,id:Ub.uiDefault,prepend:!0}),(0,z.useEffect)(()=>{},[])},ex=e=>{Xb(e?{cssText:zb,document:e,id:Ub.iframeInteractions}:null)},tx=`style, link[rel="stylesheet"]`,nx=`data-puck-style-mirror`,rx=e=>!e.matches(tx)||Yb(e)?!1:e.tagName!==`STYLE`||!!e.innerHTML.trim(),ix=e=>{let t=[];return e.querySelectorAll(tx).forEach(e=>{rx(e)&&t.push(e)}),t},ax=e=>Array.from(document.styleSheets).find(t=>t.ownerNode.href===e.href),ox=e=>{if(e)try{return Array.from(e.cssRules).map(e=>e.cssText).join(``)}catch{console.warn(`Access to stylesheet %s is denied. Ignoring…`,e.href)}return``},sx=(e,t)=>{let n=e.attributes;n?.length>0&&Array.from(n).forEach(e=>{t.setAttribute(e.name,e.value)})},cx=e=>setTimeout(e,0),lx=({children:e,debug:t=!1,onStylesLoaded:n=()=>null,syncHostStyles:r=!0})=>{let{document:i,window:a}=dx();return ex(i),(0,z.useEffect)(()=>{if(!a||!i)return()=>{};let e=[],o={},s=()=>{e.forEach(({mirror:e})=>{e.remove()}),e=[],Array.from(i.head.querySelectorAll(`[${nx}="true"]`)).forEach(e=>{e.remove()}),Object.keys(o).forEach(e=>{delete o[e]})},c=t=>e.findIndex(e=>e.original===t),l=(e,n=!1)=>lt(null,null,function*(){let r;if(e.nodeName===`LINK`&&n){r=document.createElement(`style`),r.type=`text/css`;let n=ax(e);n||=(yield new Promise(t=>{let n=()=>{t(),e.removeEventListener(`load`,n)};e.addEventListener(`load`,n)}),ax(e));let i=ox(n);if(!i){t&&console.warn(`Tried to load styles for link element, but couldn't find them. Skipping...`);return}r.innerHTML=i,r.setAttribute(`data-href`,e.getAttribute(`href`))}else r=e.cloneNode(!0);return r.setAttribute(nx,`true`),r}),u=n=>lt(null,null,function*(){let r=c(n);if(r>-1){t&&console.log(`Tried to add an element that was already mirrored. Updating instead...`),e[r].mirror.innerText=n.innerText;return}let a=yield l(n);if(!a)return;let s=(0,Mm.default)(a.outerHTML);o[s]?t&&console.log(`iframe already contains element that is being mirrored. Skipping...`):(o[s]=!0,i.head.append(a),e.push({original:n,mirror:a}),t&&console.log(`Added style node ${n.outerHTML}`))}),d=n=>{var r;let i=c(n);if(i===-1){t&&console.log(`Tried to remove an element that did not exist. Skipping...`);return}let a=(0,Mm.default)(n.outerHTML);(r=e[i]?.mirror)==null||r.remove(),delete o[a],t&&console.log(`Removed style node ${n.outerHTML}`)},f=new MutationObserver(e=>{e.forEach(e=>{e.type===`childList`&&(e.addedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&rx(t)&&cx(()=>u(t))}}),e.removedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&t.matches(tx)&&!Yb(t)&&cx(()=>d(t))}}))})});if(!r)return n(),()=>{f.disconnect(),s()};let p=a.parent.document,m=ix(p),h=[],g=0,_=p.getElementsByTagName(`html`)[0];sx(_,i.documentElement);let v=p.getElementsByTagName(`body`)[0];return sx(v,i.body),Promise.all(m.map((t,n)=>lt(null,null,function*(){if(t.nodeName===`LINK`){let e=t.href;if(h.indexOf(e)>-1)return;h.push(e)}let n=yield l(t);if(n)return e.push({original:t,mirror:n}),n}))).then(e=>{let t=e.filter(e=>e!==void 0);t.forEach(e=>{e.onload=()=>{g+=1,g>=t.length&&n()},e.onerror=()=>{let r=e instanceof HTMLLinkElement?e.href:void 0;console.warn(`AutoFrame couldn't load a stylesheet${r?`: ${r}`:``}. This can happen if the parent document's stylesheet is blocked by the iframe's CSP, returns a non-2xx status, or fails to reach the network.`),g+=1,g>=t.length&&n()}}),i.head.querySelectorAll(`[${nx}="true"]`).forEach(e=>{e.remove()}),i.head.append(...t),t.forEach(e=>{e.nodeName===`STYLE`&&(g+=1)}),g>=t.length&&n(),f.observe(p.head,{childList:!0,subtree:!0}),t.forEach(e=>{let t=(0,Mm.default)(e.outerHTML);o[t]=!0})}),()=>{f.disconnect(),s()}},[r]),(0,B.jsx)(B.Fragment,{children:e})},ux=(0,z.createContext)({}),dx=()=>(0,z.useContext)(ux);function fx(e){var t=e,{children:n,className:r,debug:i,id:a,onReady:o=()=>{},onNotReady:s=()=>{},frameRef:c,syncHostStyles:l=!0}=t,u=ut(t,[`children`,`className`,`debug`,`id`,`onReady`,`onNotReady`,`frameRef`,`syncHostStyles`]);let[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)({}),[h,g]=(0,z.useState)(),[_,v]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{d&&v(!l)},[d,l]),(0,z.useEffect)(()=>{if(c.current){let e=c.current.contentDocument,t=c.current.contentWindow;m({document:e||void 0,window:t||void 0}),g(c.current.contentDocument?.getElementById(`frame-root`)),e&&t&&_?o():s()}},[c,d,_]),(0,B.jsx)(`iframe`,I(F({},u),{className:r,id:a,srcDoc:`<!DOCTYPE html><html><head></head><body><div id="frame-root" data-puck-entry translate="no" class="notranslate"></div></body></html>`,ref:c,onLoad:()=>{f(!0)},children:(0,B.jsx)(ux.Provider,{value:p,children:d&&h&&(0,B.jsx)(lx,{debug:i,onStylesLoaded:()=>v(!0),syncHostStyles:l,children:(0,Et.createPortal)(n,h)})})}))}fx.displayName=`AutoFrame`;var px=fx;L();var mx=()=>{let e=N(e=>e.config),t=N(e=>e.metadata),n=N(e=>e.state.data),r=N(e=>e.fieldTransforms);return(0,B.jsx)(Uv,{data:n,config:e,metadata:t,fieldTransforms:r})};L();var hx=()=>{let e=N(It(e=>e.state.indexes.nodes.root?.flatData.props)),t=N(e=>e.config),n=N(e=>e.metadata),r=bv({component:(0,z.useMemo)(()=>{let t=o({props:e??{}});return u(t)},[e])}),i=(0,z.useMemo)(()=>I(F({},r),{children:(0,B.jsx)(Bv,{zone:f}),puck:{renderDropZone:Bv,isEditing:!0,dragRef:null,metadata:n},editMode:!0}),[r,n]);return t.root?.render?t.root?.render(I(F({},i),{id:`puck-root`})):(0,B.jsx)(B.Fragment,{children:i.children})};L();var gx=R(`PuckPreview`,{PuckPreview:`_PuckPreview_zbic3_1`,"PuckPreview-frame":`_PuckPreview-frame_zbic3_6`}),_x=e=>{let t=N(e=>e.status);(0,z.useEffect)(()=>{if(e.current&&t===`READY`){let t=e.current,n=e=>{let n=new x_(`pointermove`,I(F({},e),{bubbles:!0,cancelable:!1,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,originalTarget:e.target}));t.dispatchEvent(n)},r=()=>{var e;i(),(e=t.contentDocument)==null||e.addEventListener(`pointermove`,n,{capture:!0})},i=()=>{var e;(e=t.contentDocument)==null||e.removeEventListener(`pointermove`,n)};return r(),()=>{i()}}},[t])},vx=e=>{let t=N(e=>e.state.ui.previewMode),n=N(e=>e.status),r=N(e=>e.iframe.enabled);(0,z.useEffect)(()=>{(r?(e.current?.contentDocument)?.querySelector(`[data-puck-entry]`):e.current)?.setAttribute(`data-puck-preview-mode`,t)},[t,n,r])},yx=({id:e=`puck-preview`})=>{let t=N(e=>e.dispatch),n=N(e=>e.setStatus),r=N(e=>e.iframe),i=N(e=>e.overrides),a=N(e=>e.state.ui.previewMode===`edit`),o=(0,z.useMemo)(()=>i.iframe,[i]),s=(0,z.useRef)(null);_x(s),vx(s);let c=a?(0,B.jsx)(hx,{}):(0,B.jsx)(mx,{});return(0,z.useEffect)(()=>{r.enabled||n(`READY`)},[r.enabled]),(0,B.jsx)(`div`,{className:gx(),id:e,"data-puck-preview":!0,onClick:e=>{let n=e.target;n.hasAttribute(`data-puck-component`)||n.hasAttribute(`data-puck-dropzone`)||n.hasAttribute(`data-puck-overlay-portal`)||n.closest(`[data-puck-viewport-controls]`)||t({type:`setUi`,ui:{itemSelector:null}})},children:r.enabled?(0,B.jsx)(px,{id:`preview-frame`,className:gx(`frame`),"data-rfd-iframe":!0,syncHostStyles:r.syncHostStyles,onReady:()=>{n(`READY`)},onNotReady:()=>{n(`MOUNTED`)},frameRef:s,children:(0,B.jsx)(ux.Consumer,{children:({document:e})=>o?(0,B.jsx)(o,{document:e,children:c}):c})}):(0,B.jsx)(`div`,{id:`preview-frame`,className:`${gx(`frame`)} notranslate`,ref:s,"data-puck-entry":!0,translate:`no`,children:c})})};L(),L();var bx=(e,t)=>n=>{let r=t?t(n):n.children;return e?e(I(F({},n),{children:r})):r},xx=({overrides:e,plugins:t})=>{let n=F({},e);e?.fieldTypes&&(n.fieldTypes=F({},e.fieldTypes));let r=F({},e?.fieldTypes);return t?.forEach(e=>{e.overrides&&Object.keys(e.overrides).forEach(t=>{let i=t;if(!e.overrides?.[i])return;if(i===`fieldTypes`){let t=e.overrides.fieldTypes;Object.keys(t).forEach(e=>{if(n.fieldTypes=n.fieldTypes||{},Ph(t,e)){n.fieldTypes[e]=null;return}let i=r[e],a=t[e],o=bx(a,i);n.fieldTypes[e]=o,r[e]=o});return}let a=n[i],o=bx(e.overrides[i],a);n[i]=o})}),n},Sx=({overrides:e,plugins:t})=>(0,z.useMemo)(()=>xx({overrides:e,plugins:t}),[t,e]);L(),L();var Cx={Puck:`_Puck_tzaxg_19`,"Puck-portal":`_Puck-portal_tzaxg_31`,PuckLayout:`_PuckLayout_tzaxg_36`,"PuckLayout-inner":`_PuckLayout-inner_tzaxg_40`,"Puck--hidePlugins":`_Puck--hidePlugins_tzaxg_73`,"PuckLayout--mounted":`_PuckLayout--mounted_tzaxg_78`,"PuckLayout--mobilePanelHeightToggle":`_PuckLayout--mobilePanelHeightToggle_tzaxg_82`,"PuckLayout--leftSideBarVisible":`_PuckLayout--leftSideBarVisible_tzaxg_82`,"PuckLayout--isExpanded":`_PuckLayout--isExpanded_tzaxg_90`,"PuckLayout--mobilePanelHeightMinContent":`_PuckLayout--mobilePanelHeightMinContent_tzaxg_110`,"PuckLayout--rightSideBarVisible":`_PuckLayout--rightSideBarVisible_tzaxg_137`,"PuckLayout-mounted":`_PuckLayout-mounted_tzaxg_156`,"PuckLayout-nav":`_PuckLayout-nav_tzaxg_197`,"PuckLayout-header":`_PuckLayout-header_tzaxg_217`,PuckPluginTab:`_PuckPluginTab_tzaxg_231`,"PuckPluginTab--visible":`_PuckPluginTab--visible_tzaxg_237`,"PuckPluginTab-body":`_PuckPluginTab-body_tzaxg_243`};L();var wx=({children:e})=>(0,B.jsx)(B.Fragment,{children:e});L();var Tx=()=>{let e=P(),t=(0,z.useCallback)(()=>{let t=e.getState().dispatch;t({type:`setUi`,ui:e=>({previewMode:e.previewMode===`edit`?`interactive`:`edit`})})},[e]);ot({meta:!0,i:!0},t),ot({ctrl:!0,i:!0},t)};L(),L(),L();var Ex=R(`MenuBar`,{MenuBar:`_MenuBar_1hxnj_1`,"MenuBar--menuOpen":`_MenuBar--menuOpen_1hxnj_14`,"MenuBar-inner":`_MenuBar-inner_1hxnj_29`,"MenuBar-history":`_MenuBar-history_1hxnj_45`});function Dx({menuOpen:e=!1,renderHeaderActions:t,setMenuOpen:n}){let r=N(e=>e.history.back),i=N(e=>e.history.forward),a=N(e=>e.history.hasFuture()),o=N(e=>e.history.hasPast()),s=A(`header-undo`),c=A(`header-redo`);return(0,B.jsx)(`div`,{className:Ex({menuOpen:e}),onClick:e=>{let t=e.target;window.matchMedia(`(min-width: 638px)`).matches||t.tagName===`A`&&t.getAttribute(`href`)?.startsWith(`#`)&&n(!1)},children:(0,B.jsxs)(`div`,{className:Ex(`inner`),children:[(0,B.jsxs)(`div`,{className:Ex(`history`),children:[(0,B.jsx)(Ge,{type:`button`,title:s,disabled:!o,onClick:r,children:(0,B.jsx)(et,{size:21})}),(0,B.jsx)(Ge,{type:`button`,title:c,disabled:!a,onClick:i,children:(0,B.jsx)(De,{size:21})})]}),(0,B.jsx)(B.Fragment,{children:t&&t()})]})})}L();var Ox=R(`PuckHeader`,{PuckHeader:`_PuckHeader_c2nei_1`,"PuckHeader--hidePlugins":`_PuckHeader--hidePlugins_c2nei_21`,"PuckHeader-inner":`_PuckHeader-inner_c2nei_26`,"PuckHeader-toggle":`_PuckHeader-toggle_c2nei_46`,"PuckHeader-rightSideBarToggle":`_PuckHeader-rightSideBarToggle_c2nei_52`,"PuckHeader-leftSideBarToggle":`_PuckHeader-leftSideBarToggle_c2nei_53`,"PuckHeader-title":`_PuckHeader-title_c2nei_64`,"PuckHeader-path":`_PuckHeader-path_c2nei_68`,"PuckHeader-tools":`_PuckHeader-tools_c2nei_75`,"PuckHeader-menuButton":`_PuckHeader-menuButton_c2nei_81`,"PuckHeader--menuOpen":`_PuckHeader--menuOpen_c2nei_86`}),kx=(0,z.memo)(({hidePlugins:e})=>{let{onPublish:t,renderHeader:n,renderHeaderActions:r,headerTitle:i,headerPath:a,iframe:o}=vS(),s=N(e=>e.dispatch),c=P(),l=(0,z.useMemo)(()=>n?(console.warn("`renderHeader` is deprecated. Please use `overrides.header` and the `usePuck` hook instead"),e=>{var t=e,{actions:r}=t,i=ut(t,[`actions`]);let a=n,o=N(e=>e.state);return(0,B.jsx)(a,I(F({},i),{dispatch:s,state:o,children:r}))}):wx,[n]),u=(0,z.useMemo)(()=>r?(console.warn("`renderHeaderActions` is deprecated. Please use `overrides.headerActions` and the `usePuck` hook instead."),e=>{let t=r,n=N(e=>e.state);return(0,B.jsx)(t,I(F({},e),{dispatch:s,state:n}))}):wx,[r]),d=N(e=>e.overrides.header||l),f=N(e=>e.overrides.headerActions||u),[p,m]=(0,z.useState)(!1),h=N(e=>(e.state.indexes.nodes.root?.data).props.title??``),g=N(e=>e.state.ui.leftSideBarVisible),_=N(e=>e.state.ui.rightSideBarVisible),v=(0,z.useCallback)(e=>{let t=window.matchMedia(`(min-width: 638px)`).matches,n=e===`left`?g:_,r=e===`left`?`rightSideBarVisible`:`leftSideBarVisible`;s({type:`setUi`,ui:F({[`${e}SideBarVisible`]:!n},t?{}:{[r]:!1})})},[s,g,_]),y=A(`header-publish`),b=A(`label-page`),x=A(`header-toggle-leftsidebar`),S=A(`header-toggle-rightsidebar`),C=A(`header-toggle-menubar`);return(0,B.jsx)(d,{actions:(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(f,{children:(0,B.jsx)(Bm,{onClick:()=>{let e=c.getState().state.data;t&&t(e)},icon:(0,B.jsx)(st,{size:`14px`}),children:y})})}),children:(0,B.jsx)(`header`,{className:Ox({leftSideBarVisible:g,rightSideBarVisible:_,hidePlugins:e}),children:(0,B.jsxs)(`div`,{className:Ox(`inner`),children:[(0,B.jsxs)(`div`,{className:Ox(`toggle`),children:[(0,B.jsx)(`div`,{className:Ox(`leftSideBarToggle`),children:(0,B.jsx)(Ge,{type:`button`,onClick:()=>{v(`left`)},title:x,children:(0,B.jsx)(Te,{focusable:`false`})})}),(0,B.jsx)(`div`,{className:Ox(`rightSideBarToggle`),children:(0,B.jsx)(Ge,{type:`button`,onClick:()=>{v(`right`)},title:S,children:(0,B.jsx)(se,{focusable:`false`})})})]}),(0,B.jsx)(`div`,{className:Ox(`title`),children:(0,B.jsxs)($h,{rank:`2`,size:`xs`,children:[i||h||b,a&&(0,B.jsxs)(B.Fragment,{children:[` `,(0,B.jsx)(`code`,{className:Ox(`path`),children:a})]})]})}),(0,B.jsxs)(`div`,{className:Ox(`tools`),children:[(0,B.jsx)(`div`,{className:Ox(`menuButton`),children:(0,B.jsx)(Ge,{type:`button`,onClick:()=>m(!p),title:C,children:p?(0,B.jsx)(tt,{focusable:`false`}):(0,B.jsx)(Me,{focusable:`false`})})}),(0,B.jsx)(Dx,{dispatch:s,onPublish:t,menuOpen:p,renderHeaderActions:()=>(0,B.jsx)(f,{children:(0,B.jsx)(Bm,{onClick:()=>{let e=c.getState().state.data;t&&t(e)},icon:(0,B.jsx)(st,{size:`14px`}),children:y})}),setMenuOpen:m})]})]})})})});L(),L();var Ax=R(`SidebarSection`,{SidebarSection:`_SidebarSection_1fbnz_1`,"SidebarSection-title":`_SidebarSection-title_1fbnz_12`,"SidebarSection--noBorderTop":`_SidebarSection--noBorderTop_1fbnz_25`,"SidebarSection-content":`_SidebarSection-content_1fbnz_29`,"SidebarSection-breadcrumbLabel":`_SidebarSection-breadcrumbLabel_1fbnz_38`,"SidebarSection-breadcrumbs":`_SidebarSection-breadcrumbs_1fbnz_67`,"SidebarSection-breadcrumb":`_SidebarSection-breadcrumb_1fbnz_38`,"SidebarSection-heading":`_SidebarSection-heading_1fbnz_79`,"SidebarSection-loadingOverlay":`_SidebarSection-loadingOverlay_1fbnz_83`}),jx=({children:e,title:t,background:n,showBreadcrumbs:r,noBorderTop:i,isLoading:a})=>(0,B.jsxs)(`div`,{className:Ax({noBorderTop:i}),style:{background:n},children:[(0,B.jsx)(`div`,{className:Ax(`title`),children:(0,B.jsxs)(`div`,{className:Ax(`breadcrumbs`),children:[r&&(0,B.jsx)(wb,{}),(0,B.jsx)(`div`,{className:Ax(`heading`),children:(0,B.jsx)($h,{rank:`2`,size:`xs`,children:t})})]})}),(0,B.jsx)(`div`,{className:Ax(`content`),children:e}),a&&(0,B.jsx)(`div`,{className:Ax(`loadingOverlay`),children:(0,B.jsx)(ue,{size:32})})]});L(),L(),L();var Mx={ViewportControls:`_ViewportControls_v26yb_1`,"ViewportControls--fullScreen":`_ViewportControls--fullScreen_v26yb_5`,"ViewportControls-toggleButton":`_ViewportControls-toggleButton_v26yb_14`,"ViewportControls-actions":`_ViewportControls-actions_v26yb_39`,"ViewportControls-actionsInner":`_ViewportControls-actionsInner_v26yb_43`,"ViewportControls--isExpanded":`_ViewportControls--isExpanded_v26yb_67`,"ViewportControls-divider":`_ViewportControls-divider_v26yb_72`,"ViewportControls-zoomSelect":`_ViewportControls-zoomSelect_v26yb_79`,"ViewportControls-zoom":`_ViewportControls-zoom_v26yb_79`,"ViewportButton-inner":`_ViewportButton-inner_v26yb_110`,"ViewportButton--isActive":`_ViewportButton--isActive_v26yb_118`},Nx={Smartphone:(0,B.jsx)(ne,{size:16}),Tablet:(0,B.jsx)(Ze,{size:16}),Monitor:(0,B.jsx)(Ce,{size:16}),FullWidth:(0,B.jsx)(rt,{size:16})},Px=R(`ViewportControls`,Mx),Fx=R(`ViewportButton`,Mx),Ix=({children:e,title:t,onClick:n,isActive:r,disabled:i})=>(0,B.jsx)(`span`,{className:Fx({isActive:r}),suppressHydrationWarning:!0,children:(0,B.jsx)(Ge,{type:`button`,title:t,disabled:i||r,onClick:n,suppressHydrationWarning:!0,children:(0,B.jsx)(`span`,{className:Fx(`inner`),children:e})})}),Lx=[{label:`25%`,value:.25},{label:`50%`,value:.5},{label:`75%`,value:.75},{label:`100%`,value:1},{label:`125%`,value:1.25},{label:`150%`,value:1.5},{label:`200%`,value:2}],Rx=({viewport:e,isActive:t,onClick:n})=>{let r=A(`viewport-switch`,{label:e.label??``}),i=A(`viewport-switch-default`);return(0,B.jsx)(Ix,{title:e.label?r:i,onClick:n,isActive:t,children:typeof e.icon==`string`?Nx[e.icon]||e.icon:e.icon||Nx.Smartphone})},zx=({autoZoom:e,zoom:t,onViewportChange:n,onZoom:r,fullScreen:i})=>{let a=N(e=>e.viewports),o=N(e=>e.state.ui.viewports),s=Lx.find(t=>t.value===e),c=A(`viewport-zoom-auto`,{zoom:(e*100).toFixed(0)}),l=(0,z.useMemo)(()=>[...Lx,...s?[]:[{value:e,label:c}]].filter(t=>t.value<=e).sort((e,t)=>e.value>t.value?1:-1),[e,c]),[u,d]=(0,z.useState)(o.current.width);(0,z.useEffect)(()=>{d(o.current.width)},[o.current]);let[f,p]=(0,z.useState)(!1),m=A(`viewport-zoom-out`),h=A(`viewport-zoom-in`),g=A(`viewport-toggle-menu`);return(0,B.jsxs)(`div`,{className:Px({isExpanded:f,fullScreen:i}),suppressHydrationWarning:!0,"data-puck-viewport-controls":!0,children:[(0,B.jsx)(`div`,{className:Px(`actions`),children:(0,B.jsxs)(`div`,{className:Px(`actionsInner`),children:[a.map((e,t)=>(0,B.jsx)(Rx,{viewport:e,onClick:()=>{d(e.width),n(e)},isActive:u===e.width},t)),(0,B.jsx)(`div`,{className:Px(`divider`)}),(0,B.jsx)(Ix,{title:m,disabled:t<=l[0]?.value,onClick:()=>{r(l[Math.max(l.findIndex(e=>e.value===t)-1,0)].value)},children:(0,B.jsx)(nt,{size:16})}),(0,B.jsx)(Ix,{title:h,disabled:t>=l[l.length-1]?.value,onClick:()=>{r(l[Math.min(l.findIndex(e=>e.value===t)+1,l.length-1)].value)},children:(0,B.jsx)(Je,{size:16})}),(0,B.jsxs)(`div`,{className:Px(`zoom`),children:[(0,B.jsx)(`div`,{className:Px(`divider`)}),(0,B.jsx)(`select`,{className:Px(`zoomSelect`),value:t.toString(),onChange:e=>{r(parseFloat(e.currentTarget.value))},children:l.map(e=>(0,B.jsx)(`option`,{value:e.value,label:e.label},e.label))})]})]})}),(0,B.jsx)(`button`,{className:Px(`toggleButton`),title:g,onClick:()=>p(e=>!e),children:f?(0,B.jsx)(Ne,{size:16}):(0,B.jsx)(Ce,{size:16})})]})};L();var Bx={PuckCanvas:`_PuckCanvas_zw9iy_1`,"PuckCanvas-controls":`_PuckCanvas-controls_zw9iy_18`,"PuckCanvas--fullScreen":`_PuckCanvas--fullScreen_zw9iy_23`,"PuckCanvas-inner":`_PuckCanvas-inner_zw9iy_34`,"PuckCanvas-root":`_PuckCanvas-root_zw9iy_43`,"PuckCanvas--ready":`_PuckCanvas--ready_zw9iy_68`,"PuckCanvas-loader":`_PuckCanvas-loader_zw9iy_73`,"PuckCanvas--showLoader":`_PuckCanvas--showLoader_zw9iy_84`};L();var Vx=(0,z.createContext)(null),Hx=({children:e})=>{let t=(0,z.useRef)(null),n=(0,z.useMemo)(()=>({frameRef:t}),[]);return(0,B.jsx)(Vx.Provider,{value:n,children:e})},Ux=()=>{let e=(0,z.useContext)(Vx);if(e===null)throw Error(`useCanvasFrame must be used within a FrameProvider`);return e},Wx=R(`PuckCanvas`,Bx),Gx=!0,Kx=150,qx=()=>{let{frameRef:e}=Ux(),t=ge(e),{viewports:n=h,ui:r}=vS(),{dispatch:i,overrides:a,setUi:o,zoomConfig:s,setZoomConfig:c,status:l,iframe:u,_experimentalFullScreenCanvas:d}=N(It(e=>({dispatch:e.dispatch,overrides:e.overrides,setUi:e.setUi,zoomConfig:e.zoomConfig,setZoomConfig:e.setZoomConfig,status:e.status,iframe:e.iframe,_experimentalFullScreenCanvas:e._experimentalFullScreenCanvas}))),{leftSideBarVisible:f,rightSideBarVisible:p,leftSideBarWidth:m,rightSideBarWidth:g,viewports:_}=N(It(e=>({leftSideBarVisible:e.state.ui.leftSideBarVisible,rightSideBarVisible:e.state.ui.rightSideBarVisible,leftSideBarWidth:e.state.ui.leftSideBarWidth,rightSideBarWidth:e.state.ui.rightSideBarWidth,viewports:e.state.ui.viewports}))),[v,y]=(0,z.useState)(!1),b=(0,z.useRef)(!1),x=(0,z.useMemo)(()=>({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),[]),S=(0,z.useMemo)(()=>a.preview||x,[a]),C=(0,z.useCallback)(()=>{if(e.current){let t=e.current,n=Qe(t);return{width:n.contentBox.width,height:n.contentBox.height}}return{width:0,height:0}},[e]);(0,z.useEffect)(()=>{t()},[e,f,p,m,g,_]),(0,z.useEffect)(()=>{let{height:e}=C();_.current.height===`auto`&&c(I(F({},s),{rootHeight:e/s.zoom}))},[s.zoom,C,c]),(0,z.useEffect)(()=>{Gx&&t()},[_.current.width,_]),(0,z.useEffect)(()=>{if(!e.current)return;let n=new ResizeObserver(()=>{b.current||t()});return n.observe(e.current),()=>{n.disconnect()}},[e.current]);let[w,T]=(0,z.useState)(!1);(0,z.useEffect)(()=>{setTimeout(()=>{T(!0)},500)},[]);let E=P();return(0,z.useEffect)(()=>{if(typeof window>`u`||r?.viewports?.current)return;let t=window.innerWidth,i=e.current?.getBoundingClientRect().width;if(!t||!i||n.length===0)return;let a=Object.values(n).find(e=>e.width===`100%`),o=!!a,s=Object.entries(n).filter(([e,t])=>t.width!==`100%`).map(([e,n])=>({key:e,diff:Math.abs(t-(typeof n.width==`string`?t:n.width)),value:n})).sort((e,t)=>e.diff>t.diff?1:-1)[0].value;if(s.width<i&&o&&(s=a),u.enabled){let e=E.getState(),t={state:I(F({},e.state),{ui:I(F({},e.state.ui),{viewports:I(F({},e.state.ui.viewports),{current:I(F({},e.state.ui.viewports.current),{height:s?.height||`auto`,width:s?.width})})})})},n=e.history;e.history.histories.length===1&&(n=I(F({},n),{histories:[t]})),E.setState(I(F({},t),{history:n}))}},[n,e.current,u,E,r?.viewports?.current]),(0,B.jsxs)(`div`,{className:Wx({ready:l===`READY`||!u.enabled||!u.waitForStyles,showLoader:w,fullScreen:d}),onClick:e=>{let t=e.target;t.hasAttribute(`data-puck-component`)||t.hasAttribute(`data-puck-dropzone`)||t.hasAttribute(`data-puck-overlay-portal`)||t.closest(`[data-puck-viewport-controls]`)||i({type:`setUi`,ui:{itemSelector:null},recordHistory:!1})},children:[_.controlsVisible&&u.enabled&&(0,B.jsx)(`div`,{className:Wx(`controls`),children:(0,B.jsx)(zx,{fullScreen:d,autoZoom:s.autoZoom,zoom:s.zoom,onViewportChange:e=>{y(!0),b.current=!0;let n=I(F({},e),{height:e.height||`auto`,zoom:s.zoom}),r={viewports:I(F({},_),{current:n})};o(r),Gx&&t({viewports:I(F({},_),{current:n})})},onZoom:e=>{y(!0),b.current=!0,c(I(F({},s),{zoom:e}))}})}),(0,B.jsxs)(`div`,{className:Wx(`inner`),ref:e,children:[(0,B.jsx)(`div`,{className:Wx(`root`),style:{width:u.enabled?_.current.width:`100%`,height:s.rootHeight,transform:u.enabled?`scale(${s.zoom})`:void 0,transition:v?`width ${Kx}ms ease-out, height ${Kx}ms ease-out, transform ${Kx}ms ease-out`:``,overflow:u.enabled?void 0:`auto`},suppressHydrationWarning:!0,id:`puck-canvas-root`,onTransitionEnd:()=>{y(!1),b.current=!1},children:(0,B.jsx)(S,{children:(0,B.jsx)(yx,{})})}),(0,B.jsx)(`div`,{className:Wx(`loader`),children:(0,B.jsx)(ue,{size:24})})]})]})};L();function Jx(e,t){let[n,r]=(0,z.useState)(null),i=(0,z.useRef)(null),a=N(t=>e===`left`?t.state.ui.leftSideBarWidth:t.state.ui.rightSideBarWidth);return(0,z.useEffect)(()=>{if(typeof window<`u`&&!a)try{let n=localStorage.getItem(`puck-sidebar-widths`);if(n){let r=JSON.parse(n)[e];r&&t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:r}})}}catch(t){console.error(`Failed to load ${e} sidebar width from localStorage`,t)}},[t,e,a]),(0,z.useEffect)(()=>{a!==void 0&&r(a)},[a]),{width:n,setWidth:r,sidebarRef:i,handleResizeEnd:(0,z.useCallback)(n=>{t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:n}});let r={};try{let e=localStorage.getItem(`puck-sidebar-widths`);r=e?JSON.parse(e):{}}catch(t){console.error(`Failed to save ${e} sidebar width to localStorage`,t)}finally{localStorage.setItem(`puck-sidebar-widths`,JSON.stringify(I(F({},r),{[e]:n})))}window.dispatchEvent(new CustomEvent(`viewportchange`,{bubbles:!0,cancelable:!1}))},[t,e])}}L(),L(),L();var Yx=R(`ResizeHandle`,{ResizeHandle:`_ResizeHandle_144bf_2`,"ResizeHandle--left":`_ResizeHandle--left_144bf_16`,"ResizeHandle--right":`_ResizeHandle--right_144bf_20`}),Xx=({position:e,sidebarRef:t,onResize:n,onResizeEnd:r})=>{let{frameRef:i}=Ux(),a=ge(i),o=(0,z.useRef)(null),s=(0,z.useRef)(!1),c=(0,z.useRef)(0),l=(0,z.useRef)(0),u=(0,z.useRef)(null),d=(0,z.useCallback)(t=>{if(!s.current)return;let r=t.clientX-c.current,i=e===`left`?l.current+r:l.current-r;n(Math.max(192,i)),t.preventDefault()},[n,e]),f=(0,z.useCallback)(()=>{var e;s.current&&((e=u.current)==null||e.call(u),r(t.current?.getBoundingClientRect().width||0),a())},[r]),p=(0,z.useCallback)(e=>{s.current=!0,c.current=e.clientX,l.current=t.current?.getBoundingClientRect().width||0,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`;let n=document.createElement(`div`);n.id=`resize-overlay`,n.setAttribute(`data-resize-overlay`,``),document.body.appendChild(n),document.addEventListener(`mousemove`,d),document.addEventListener(`mouseup`,f),u.current=()=>{s.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``,n.remove(),document.removeEventListener(`mousemove`,d),document.removeEventListener(`mouseup`,f),u.current=null},e.preventDefault()},[e,d,f]);return(0,z.useEffect)(()=>()=>u.current?.call(u),[]),(0,B.jsx)(`div`,{ref:o,className:Yx({[e]:!0}),onMouseDown:p})};L();var Zx=R(`Sidebar`,{Sidebar:`_Sidebar_16oed_1`,"Sidebar--isVisible":`_Sidebar--isVisible_16oed_10`,"Sidebar--left":`_Sidebar--left_16oed_14`,"Sidebar--right":`_Sidebar--right_16oed_34`,"Sidebar-resizeHandle":`_Sidebar-resizeHandle_16oed_51`}),Qx=({position:e,sidebarRef:t,isVisible:n,onResize:r,onResizeEnd:i,children:a})=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{ref:t,className:Zx({[e]:!0,isVisible:n}),children:a}),n&&(0,B.jsx)(`div`,{className:`${Zx(`resizeHandle`)}`,children:(0,B.jsx)(Xx,{position:e,sidebarRef:t,onResize:r,onResizeEnd:i})})]});L();var $x=e=>{let t=e;for(;t&&t!==document.body;){let e=window.getComputedStyle(t);if(e.display===`none`||e.visibility===`hidden`||e.opacity===`0`||t.getAttribute(`aria-hidden`)===`true`||t.hasAttribute(`hidden`))return!1;t=t.parentElement}return!0},eS=e=>{if(e instanceof HTMLElement)return!0;let t=e?.ownerDocument?.defaultView;return!!t&&e instanceof t.HTMLElement},tS=e=>{if(e?.defaultPrevented)return!0;let t=(e?.composedPath)?.call(e)[0]||e?.target||document.activeElement;if(eS(t)){let e=t.tagName.toLowerCase();if(e===`input`||e===`textarea`||e===`select`||t.isContentEditable)return!0;let n=t.getAttribute(`role`);if(n===`textbox`||n===`combobox`||n===`searchbox`||n===`listbox`||n===`grid`)return!0}let n=document.querySelector(`dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]`);return!!(n&&$x(n))},nS=()=>{let e=P(),t=(0,z.useCallback)(t=>{if(tS(t))return!1;let{state:n,dispatch:r,permissions:i,selectedItem:a}=e.getState(),o=n.ui?.itemSelector;return o?.zone&&a&&i.getPermissions({item:a}).delete&&r({type:`remove`,index:o.index,zone:o.zone}),!0},[e]);ot({delete:!0},t),ot({backspace:!0},t)};L(),L();var rS={Nav:`_Nav_vll2r_1`,"Nav-list":`_Nav-list_vll2r_5`,"Nav-mobileActions":`_Nav-mobileActions_vll2r_23`,"NavItem-link":`_NavItem-link_vll2r_39`,NavItem:`_NavItem_vll2r_39`,"NavItem-linkIcon":`_NavItem-linkIcon_vll2r_90`,"NavItem--active":`_NavItem--active_vll2r_100`,"NavItem--mobileOnly":`_NavItem--mobileOnly_vll2r_136`,"NavItem--desktopOnly":`_NavItem--desktopOnly_vll2r_141`},iS=R(`Nav`,rS),aS=R(`NavItem`,rS),oS=({label:e,icon:t,onClick:n,isActive:r,mobileOnly:i,desktopOnly:a})=>(0,B.jsx)(`li`,{className:aS({active:r,mobileOnly:i,desktopOnly:a}),children:n&&(0,B.jsxs)(`div`,{className:aS(`link`),onClick:n,children:[t&&(0,B.jsx)(`span`,{className:aS(`linkIcon`),children:t}),(0,B.jsx)(`span`,{className:aS(`linkLabel`),children:e})]})}),sS=({items:e,mobileActions:t})=>(0,B.jsxs)(`nav`,{className:iS(),children:[(0,B.jsx)(`ul`,{className:iS(`list`),children:Object.entries(e).map(([e,t])=>(0,B.jsx)(oS,F({},t),e))}),t&&(0,B.jsx)(`div`,{className:iS(`mobileActions`),children:t})]});L();var cS=e=>F({enabled:!0,waitForStyles:!0,syncHostStyles:!0},e),lS=R(`Puck`,Cx),uS=R(`PuckLayout`,Cx),dS=R(`PuckPluginTab`,Cx),fS=typeof window>`u`?z.useEffect:z.useLayoutEffect,pS=()=>{let e=A(`label-page`),t=N(e=>e.selectedItem?e.config.components[e.selectedItem.type]?.label??e.selectedItem.type.toString():e.config.root?.label);return(0,B.jsx)(jx,{noBorderTop:!0,showBreadcrumbs:!0,title:t||e,children:(0,B.jsx)(Pb,{})})},mS=({children:e,visible:t,mobileOnly:n})=>(0,B.jsx)(`div`,{className:dS({visible:t,mobileOnly:n}),children:(0,B.jsx)(`div`,{className:dS(`body`),children:e})}),hS=({children:e})=>{let{iframe:t,initialHistory:n,plugins:r,height:i}=vS(),a=N(e=>e.dnd),o=(0,z.useMemo)(()=>cS(t),[t]);$b();let s=N(e=>e.dispatch),c=N(e=>e.state.ui.leftSideBarVisible),l=N(e=>e.state.ui.rightSideBarVisible),u=N(e=>e.instanceId),{width:d,setWidth:f,sidebarRef:p,handleResizeEnd:m}=Jx(`left`,s),{width:h,setWidth:g,sidebarRef:_,handleResizeEnd:v}=Jx(`right`,s);(0,z.useEffect)(()=>{window.matchMedia(`(min-width: 638px)`).matches||s({type:`setUi`,ui:{leftSideBarVisible:!1,rightSideBarVisible:!1}});let e=()=>{window.matchMedia(`(min-width: 638px)`).matches||s({type:`setUi`,ui:e=>F(F({},e),e.rightSideBarVisible?{leftSideBarVisible:!1}:{})})};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let y=N(e=>e.overrides),b=(0,z.useMemo)(()=>y.puck||wx,[y]),[x,S]=(0,z.useState)(!1);fS(()=>{S(!0)},[]);let C=N(e=>e.status===`READY`);it(),(0,z.useEffect)(()=>{if(C&&o.enabled){let e=Bg();if(e)return Ye(e)}},[C,o.enabled]),Tx(),nS();let w={};d&&(w[`--puck-user-sidebar-left-width`]=`${d}px`),h&&(w[`--puck-user-sidebar-right-width`]=`${h}px`);let T=N(e=>e.setUi),E=N(e=>e.state.ui.plugin?.current),ee=P(),D=(0,z.useMemo)(()=>!!r?.find(e=>e.name===`legacy-side-bar`),[r]),O=A(`plugin-blocks`),te=A(`plugin-outline`),ne=A(`plugin-fields`),k=(0,z.useMemo)(()=>{let e={},t=[ry({label:O}),bb({label:te})],n=e=>e.name===`legacy-side-bar`?-1:0,i=[...t,...r??[]].sort((e,t)=>n(e)-n(t));return r?.some(e=>e.name===`fields`)||i.push(Lb({label:ne})),i?.forEach(t=>{t.name&&t.render&&(e[t.name]&&delete e[t.name],e[t.name]={label:t.label??t.name,icon:t.icon??(0,B.jsx)($e,{}),onClick:()=>{t.name===E?T(c?{leftSideBarVisible:!1}:{leftSideBarVisible:!0}):t.name&&T({plugin:{current:t.name},leftSideBarVisible:!0})},isActive:c&&E===t.name,render:t.render,mobilePanelHeight:t.mobilePanelHeight??`toggle`,mobileOnly:D||t.mobileOnly,desktopOnly:t.name===`legacy-side-bar`||t.desktopOnly})}),e},[r,E,ee,c,O,te,ne]),j=k[E??Object.keys(k)[0]]?.mobilePanelHeight??`toggle`;(0,z.useEffect)(()=>{if(!E){let e=Object.keys(k);T({plugin:{current:e[0]}})}},[k,E]);let ie=k.fields&&k.fields.mobileOnly===!1,ae=N(e=>e.state.ui.mobilePanelExpanded??!1),oe=A(`layout-maximize`),se=A(`layout-minimize`);return(0,B.jsxs)(`div`,{className:`Puck notranslate ${lS({hidePlugins:D})}`,id:u,translate:`no`,style:{height:i,visibility:`hidden`},children:[(0,B.jsx)(Y_,{disableAutoScroll:a?.disableAutoScroll,behavior:a?.behavior,children:(0,B.jsx)(b,{children:e||(0,B.jsx)(Hx,{children:(0,B.jsx)(`div`,{className:uS({leftSideBarVisible:c,mounted:x,rightSideBarVisible:!ie&&l,isExpanded:ae,mobilePanelHeightToggle:j===`toggle`,mobilePanelHeightMinContent:j===`min-content`}),style:{height:i},children:(0,B.jsxs)(`div`,{className:uS(`inner`),style:w,children:[(0,B.jsx)(`div`,{className:uS(`header`),children:(0,B.jsx)(kx,{hidePlugins:D})}),(0,B.jsx)(`div`,{className:uS(`nav`),children:(0,B.jsx)(sS,{items:k,mobileActions:c&&j===`toggle`&&(0,B.jsx)(Ge,{type:`button`,title:ae?se:oe,onClick:()=>{T({mobilePanelExpanded:!ae})},children:ae?(0,B.jsx)(we,{size:21}):(0,B.jsx)(re,{size:21})})})}),(0,B.jsx)(Qx,{position:`left`,sidebarRef:p,isVisible:c,onResize:f,onResizeEnd:m,children:Object.entries(k).map(([e,{mobileOnly:t,render:n,label:r}])=>(0,B.jsx)(mS,{visible:E===e,mobileOnly:t,children:(0,B.jsx)(n,{})},e))}),(0,B.jsx)(qx,{}),!ie&&(0,B.jsx)(Qx,{position:`right`,sidebarRef:_,isVisible:l,onResize:g,onResizeEnd:v,children:(0,B.jsx)(pS,{})})]})})})})}),(0,B.jsx)(`div`,{id:`puck-portal-root`,className:lS(`portal`)})]})},gS=(0,z.createContext)({});function _S(e){return(0,B.jsx)(gS.Provider,{value:e,children:e.children})}var vS=()=>(0,z.useContext)(gS);function yS({children:e}){let{config:t,data:n,ui:r,onChange:i,permissions:a={},plugins:s,overrides:c,viewports:l=h,iframe:u,dnd:d,initialHistory:f,metadata:p,dictionary:g,onAction:v,fieldTransforms:y,_experimentalFullScreenCanvas:b,_experimentalVirtualization:x}=vS(),S=(0,z.useMemo)(()=>cS(u),[u]),[C]=(0,z.useState)(()=>{let e=F(F({},m.ui),r),i={};Object.keys(n?.root||{}).length>0&&!n?.root?.props&&console.warn("Warning: Defining props on `root` is deprecated. Please use `root.props`, or republish this page to migrate automatically.");let a=n?.root?.props||n?.root||{},s=F(F({},t.root?.defaultProps),a),c=de(o(I(F({},n?.root),{props:s})),t),l=I(F({},m),{data:I(F({},n),{root:I(F({},n?.root),{props:c.props}),content:n.content||[]}),ui:I(F(F({},e),i),{componentList:t.categories?Object.entries(t.categories).reduce((e,[t,n])=>I(F({},e),{[t]:{title:n.title,components:n.components,expanded:n.defaultExpanded,visible:n.visible}}),{}):{}})});return ee(l,t)}),{appendData:w=!0}=f||{},[T]=(0,z.useState)([...f?.histories||[],...w?[{state:C}]:[]].map(e=>{let n=F(F({},C),e.state);return e.state.indexes||(n=ee(n,t)),I(F({},e),{state:n})})),E=(0,z.useMemo)(()=>f?.index!==void 0&&f?.index>=0&&f?.index<T.length?f?.index:T.length-1,[]),D=T[E].state,O=Sx({overrides:c,plugins:s}),te=(0,z.useMemo)(()=>{let e=(s||[]).reduce((e,t)=>F(F({},e),t.fieldTransforms),{});return F(F({},e),y)},[y,s]),ne=Km(),k=(0,z.useCallback)(e=>({instanceId:ne,state:e,config:t,plugins:s||[],overrides:O,viewports:l,iframe:S,_experimentalFullScreenCanvas:!!b,_experimentalVirtualization:!!x,onAction:v,metadata:p,dictionary:g||{},dnd:d,fieldTransforms:te}),[ne,D,t,s,O,l,S,b,x,v,p,g,d,te]),[re]=(0,z.useState)(()=>Le(k(D)));(0,z.useEffect)(()=>{},[re]),(0,z.useEffect)(()=>{let e=re.getState().state;re.setState(F({},k(e)))},[k]),ie(re,{histories:T,index:E,initialAppState:D});let A=(0,z.useRef)(null);(0,z.useEffect)(()=>re.subscribe(e=>e.state.data,e=>{if(i){if(_(e,A.current))return;i(e),A.current=e}}),[i]),j(re,a);let ae=Yv(re);return(0,z.useEffect)(()=>{let{resolveAndCommitData:e}=re.getState();setTimeout(()=>{e()},0)},[]),(0,B.jsx)(Fe.Provider,{value:re,children:(0,B.jsx)(qv.Provider,{value:ae,children:e})})}function bS(e){return(0,B.jsx)(_S,I(F({},e),{children:(0,B.jsx)(yS,I(F({},e),{children:(0,B.jsx)(hS,{children:e.children})}))}))}bS.Components=ty,bS.Fields=Pb,bS.Layout=hS,bS.Outline=vb,bS.Preview=yx,L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),p(),L();var xS=Xv();function SS({canonical:e}){let t=xS(e=>e.appState.data.root.props),n=xS(e=>e.dispatch),r={...xt,...t.seo},i={title:t.title,description:t.excerpt,imageUrl:t.featuredImage};function a(e,t){n({type:`setData`,data:n=>({root:{...n.root,props:{...n.root.props,seo:{...xt,...n.root.props.seo,[e]:t}}}})})}return(0,B.jsxs)(`div`,{className:`space-y-3 p-3 text-slate-900 dark:text-slate-100`,children:[(0,B.jsx)(`p`,{className:`break-all text-xs text-slate-600 dark:text-slate-400`,children:e}),(0,B.jsx)(vt,{value:r,onChange:a,fallback:i}),(0,B.jsx)(pt,{value:r,fallback:i,url:e})]})}function CS(e){return{name:`power-seo`,label:`Power SEO`,icon:(0,B.jsx)(mt,{"aria-hidden":`true`,size:18}),render:()=>(0,B.jsx)(SS,{canonical:e})}}var wS=t({default:()=>DS}),TS=[{width:390,label:`Mobile`},{width:768,label:`Tablet`},{width:1280,label:`Desktop`},{width:`100%`,label:`Full width`}];function ES(e){return JSON.stringify([e.root.props,e.content])}function DS({post:e,onClose:t}){let n=(0,z.useRef)(null),r=(0,z.useRef)(null),i=e.canonical||new URL(`/blog/${e.slug}`,window.location.origin).href,a=(0,z.useMemo)(()=>[CS(i)],[i]),[o]=(0,z.useState)(()=>({...e.data,root:{...e.data.root,props:{..._t,seo:xt,...e.data.root.props}}})),s=(0,z.useRef)(o),c=(0,z.useRef)(ES(o)),l=(0,z.useRef)(e.revision),u=(0,z.useRef)(!1),[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)(``),[h,g]=(0,z.useState)(``),[_,v]=(0,z.useState)(!!e.publishedAt),[y,b]=(0,z.useState)(null);(0,z.useLayoutEffect)(()=>{let e=n.current;return e.showModal(),()=>e.close()},[]),(0,z.useEffect)(()=>{function e(e){(u.current||ES(s.current)!==c.current)&&(e.preventDefault(),e.returnValue=``)}return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[]);function x(){u.current||(ES(s.current)===c.current||window.confirm(`Discard unsaved changes to this post?`))&&t()}async function S(t,n){if(!u.current){u.current=!0,f(!0),m(``),g(``);try{let r=await ft(e.id,{data:t,revision:l.current,publish:n});l.current=r.revision,c.current=ES(t),m(n?`Post published.`:`Draft saved.`),n&&v(!0)}catch(e){g(e.message)}finally{u.current=!1,f(!1)}}}return(0,B.jsxs)(`dialog`,{ref:n,"aria-label":`Blog Puck Editor`,onCancel:e=>{e.preventDefault(),x()},className:`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-slate-900`,children:[(0,B.jsxs)(`div`,{className:`flex h-full flex-col`,children:[(0,B.jsxs)(`div`,{className:`flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 sm:px-5`,children:[(0,B.jsxs)(`div`,{className:`flex min-w-0 items-center gap-3`,children:[(0,B.jsxs)(`button`,{type:`button`,onClick:x,disabled:d,className:`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50`,children:[(0,B.jsx)(yt,{"aria-hidden":`true`,size:16}),` Back to posts`]}),(0,B.jsxs)(`span`,{className:`hidden truncate text-xs text-slate-500 md:inline`,children:[`/blog/`,e.slug]})]}),(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[p&&(0,B.jsx)(`span`,{role:`status`,className:`text-xs font-medium text-emerald-700`,children:p}),_&&(0,B.jsxs)(`a`,{href:`/blog/${e.slug}`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1 text-xs font-semibold text-orange-700 hover:underline`,children:[`View post `,(0,B.jsx)(bt,{"aria-hidden":`true`,size:13})]}),(0,B.jsxs)(`button`,{type:`button`,disabled:d,onClick:()=>{b(s.current),r.current.showModal()},className:`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50`,children:[(0,B.jsx)(ht,{"aria-hidden":`true`,size:16}),` Preview draft`]}),(0,B.jsx)(`button`,{type:`button`,disabled:d,onClick:()=>S(s.current,!1),className:`rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50`,children:d?`Saving…`:`Save draft`})]})]}),h&&(0,B.jsx)(`p`,{role:`alert`,className:`shrink-0 border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700`,children:h}),(0,B.jsx)(`div`,{className:`min-h-0 flex-1`,children:(0,B.jsx)(bS,{config:w,data:o,headerTitle:`Puck Editor`,headerPath:`/blog/${e.slug}`,height:`100%`,plugins:a,viewports:TS,dnd:{enableDragHandle:!0},onChange:e=>{s.current=e},onPublish:e=>S(e,!0)})})]}),(0,B.jsxs)(`dialog`,{ref:r,"aria-label":`Draft preview`,onClose:()=>b(null),onCancel:e=>e.stopPropagation(),className:`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100`,children:[(0,B.jsxs)(`div`,{className:`sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-950`,children:[(0,B.jsx)(`h2`,{className:`text-sm font-semibold`,children:`Draft preview`}),(0,B.jsx)(`button`,{type:`button`,onClick:()=>r.current.close(),className:`rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800`,children:`Back to editor`})]}),y&&(0,B.jsx)(`article`,{children:(0,B.jsx)(Uv,{config:w,data:y})})]})]})}export{DS as default,Tt as i,At as n,Ct as r,wS as t};