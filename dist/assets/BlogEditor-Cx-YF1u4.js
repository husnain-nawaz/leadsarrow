const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/full-YKRCOKOB-DGeUtCzQ.js","assets/rolldown-runtime-COiEfhsA.js","assets/chunk-XP6XTMTH-BHd7Aoo8.js","assets/chunk-LSWL2VF2-CgHAQ5D_.js","assets/chunk-6GAUEKMC-gS2lGP7W.js","assets/blogPuckConfig-D9W9DgSW.js","assets/jsx-runtime-CldxteV5.js","assets/index-n-9drRd5.js","assets/index-BzCOGXIg.css","assets/chunk-OT7NKYY4-DsFKCuLH.js","assets/blogPuckConfig-BzpSCAp7.css","assets/chunk-KE7W4DVI-JKN5RRZb.js","assets/chunk-GINYEIHX-BNtcN7EY.js","assets/dist-DnzdLC2A.js","assets/dist-B8v94CEI.js","assets/Editor-2JZINCXP-BIg1nYxP.js","assets/chunk-ZOLLDKZQ-pe1M-bac.js","assets/Render-H3USS5FU-DnYg1UGI.js"])))=>i.map(i=>d[i]);
import{i as e,n as t,r as n,t as r}from"./rolldown-runtime-COiEfhsA.js";import{n as i,t as a}from"./jsx-runtime-CldxteV5.js";import{C as o,D as s,S as c,T as l,_ as u,a as d,b as f,c as p,d as m,f as h,g,h as _,i as v,l as y,n as b,o as x,r as S,s as C,t as w,u as T,v as E,w as ee,x as D,y as O}from"./blogPuckConfig-D9W9DgSW.js";import{t as te}from"./chunk-XP6XTMTH-BHd7Aoo8.js";import{$ as ne,At as k,B as re,Ct as A,Dt as j,Et as ie,F as ae,Ft as oe,G as se,It as M,J as ce,K as le,L as ue,Lt as de,M as fe,Mt as pe,N as me,Nt as he,Ot as ge,P as _e,Pt as ve,Q as ye,R as be,St as xe,Tt as Se,U as Ce,V as we,W as Te,X as Ee,Y as De,_ as Oe,_t as ke,at as Ae,b as je,c as Me,ct as Ne,d as Pe,dt as Fe,f as Ie,ft as Le,g as Re,gt as ze,h as Be,ht as Ve,it as He,j as Ue,jt as We,k as Ge,kt as Ke,l as qe,lt as Je,mt as Ye,n as Xe,nt as Ze,pt as Qe,rt as $e,st as et,u as tt,ut as nt,v as rt,vt as N,wt as it,x as at,xt as ot,y as st,yt as P,z as ct}from"./chunk-6GAUEKMC-gS2lGP7W.js";import{a as F,i as I,n as lt,o as L,r as ut,t as R}from"./chunk-OT7NKYY4-DsFKCuLH.js";import{_ as dt,c as ft,g as pt,o as mt,r as ht,s as gt,u as _t}from"./index-n-9drRd5.js";import"./chunk-LSWL2VF2-CgHAQ5D_.js";import"./chunk-KE7W4DVI-JKN5RRZb.js";import"./chunk-GINYEIHX-BNtcN7EY.js";var z=e(i(),1),B=a();L();var vt=R(`RichTextEditor`,s),yt=(0,z.memo)(({children:e,menu:t,readOnly:n=!1,field:r,inline:i=!1,editor:a,id:o})=>{let{initialHeight:s}=r,c=N(e=>e.currentRichText?.id===o&&i===e.currentRichText.inline),l=P(),u=(0,z.useCallback)(e=>{var t,n;(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`i`&&(e.stopPropagation(),e.preventDefault(),(n=a==null?void 0:(t=a.commands).toggleItalic)==null||n.call(t)),e.key.toLowerCase()===`backspace`&&e.stopPropagation()},[a]),d=(0,z.useCallback)(e=>{var t;let n=!!((t=e.relatedTarget)?.closest)?.call(t,`[data-puck-rte-menu]`);e.relatedTarget&&!n?l.setState({currentRichText:null}):e.stopPropagation()},[l]);return(0,B.jsxs)(`div`,{className:vt({editor:!i,inline:i,isActive:c,disabled:n}),style:i?{}:{height:s??192,overflowY:`auto`},onKeyDownCapture:u,onBlur:d,children:[!i&&(0,B.jsx)(`div`,{className:vt(`menu`),children:t}),e]})});yt.displayName=`EditorInner`,L();var bt=(0,z.lazy)(()=>_t(()=>import(`./full-YKRCOKOB-DGeUtCzQ.js`).then(e=>({default:e.LoadedRichTextMenuFull})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]))),xt=e=>(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(te,F({},e)),children:(0,B.jsx)(bt,F({},e))}),St=e(dt(),1);function Ct(e,t,n){var r=this,i=(0,z.useRef)(null),a=(0,z.useRef)(0),o=(0,z.useRef)(null),s=(0,z.useRef)([]),c=(0,z.useRef)(),l=(0,z.useRef)(),u=(0,z.useRef)(e),d=(0,z.useRef)(!0);(0,z.useEffect)(function(){u.current=e},[e]);var f=!t&&t!==0&&typeof window<`u`;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var p=!!(n||={}).leading,m=!(`trailing`in n)||!!n.trailing,h=`maxWait`in n,g=h?Math.max(+n.maxWait||0,t):null;return(0,z.useEffect)(function(){return d.current=!0,function(){d.current=!1}},[]),(0,z.useMemo)(function(){var e=function(e){var t=s.current,n=c.current;return s.current=c.current=null,a.current=e,l.current=u.current.apply(n,t)},n=function(e,t){f&&cancelAnimationFrame(o.current),o.current=f?requestAnimationFrame(e):setTimeout(e,t)},_=function(e){if(!d.current)return!1;var n=e-i.current;return!i.current||n>=t||n<0||h&&e-a.current>=g},v=function(t){return o.current=null,m&&s.current?e(t):(s.current=c.current=null,l.current)},y=function e(){var r=Date.now();if(_(r))return v(r);if(d.current){var o=t-(r-i.current);n(e,h?Math.min(o,g-(r-a.current)):o)}},b=function(){var u=Date.now(),f=_(u);if(s.current=[].slice.call(arguments),c.current=r,i.current=u,f){if(!o.current&&d.current)return a.current=i.current,n(y,t),p?e(i.current):l.current;if(h)return n(y,t),e(i.current)}return o.current||n(y,t),l.current};return b.cancel=function(){o.current&&(f?cancelAnimationFrame(o.current):clearTimeout(o.current)),a.current=0,s.current=i.current=c.current=o.current=null},b.isPending=function(){return!!o.current},b.flush=function(){return o.current?v(Date.now()):l.current},b},[p,h,t,g,m,f])}function wt(e,t){return e===t}function Tt(e){return typeof e==`function`?function(){return e}:e}function Et(e,t,n){var r,i,a=n&&n.equalityFn||wt,o=(r=(0,z.useState)(Tt(e)),i=r[1],[r[0],(0,z.useCallback)(function(e){return i(Tt(e))},[])]),s=o[0],c=o[1],l=Ct((0,z.useCallback)(function(e){return c(e)},[c]),t,n),u=(0,z.useRef)(e);return a(u.current,e)||(l(e),u.current=e),[s,l]}var Dt=e=>Symbol.iterator in e,Ot=e=>`entries`in e,kt=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},At=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function jt(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:Dt(e)&&Dt(t)?Ot(e)&&Ot(t)?kt(e,t):At(e,t):kt({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Mt(e){let t=z.useRef(void 0);return n=>{let r=e(n);return jt(t.current,r)?t.current:t.current=r}}var Nt=Symbol.for(`preact-signals`);function Pt(){if(Lt>1)Lt--;else{var e,t=!1;for((function(){var e=Vt;for(Vt=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();It!==void 0;){var n=It;for(It=void 0,Rt++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Kt(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(Rt=0,Lt--,t)throw e}}function V(e){if(Lt>0)return e();Bt=++zt,Lt++;try{return e()}finally{Pt()}}var Ft,H=void 0;function U(e){var t=H,n=Ft;H=void 0,Ft=void 0;try{return e()}finally{H=t,Ft=n}}var It=void 0,Lt=0,Rt=0,zt=0,Bt=0,Vt=void 0,Ht=0;function Ut(e){if(H!==void 0){var t=e.n;if(t===void 0||t.t!==H)return t={i:0,S:e,p:H.s,n:void 0,t:H,e:void 0,x:void 0,r:t},H.s!==void 0&&(H.s.n=t),H.s=t,e.n=t,32&H.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=H.s,t.n=void 0,H.s.n=t,H.s=t),t}}function Wt(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}Wt.prototype.brand=Nt,Wt.prototype.h=function(){return!0},Wt.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?U(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},Wt.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&U(function(){var e;(e=t.Z)==null||e.call(t)}))}},Wt.prototype.subscribe=function(e){var t=this;return tn(function(){var n=t.value;U(function(){return e(n)})},{name:`sub`})},Wt.prototype.valueOf=function(){return this.value},Wt.prototype.toString=function(){return this.value+``},Wt.prototype.toJSON=function(){return this.value},Wt.prototype.peek=function(){var e=this;return U(function(){return e.value})},Object.defineProperty(Wt.prototype,"value",{get:function(){var e=Ut(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(Rt>100)throw Error(`Cycle detected`);(function(e){Lt!==0&&Rt===0&&e.l!==Bt&&(e.l=Bt,Vt={S:e,v:e.v,i:e.i,o:Vt})})(this),this.v=e,this.i++,Ht++,Lt++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{Pt()}}}});function Gt(e,t){return new Wt(e,t)}function Kt(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function qt(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Jt(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function Yt(e,t){Wt.call(this,void 0,t),this.x=e,this.s=void 0,this.g=Ht-1,this.f=4}Yt.prototype=new Wt,Yt.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Ht))return!0;if(this.g=Ht,this.f|=1,this.i>0&&!Kt(this))return this.f&=-2,!0;var e=H;try{qt(this),H=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return H=e,Jt(this),this.f&=-2,!0},Yt.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}Wt.prototype.S.call(this,e)},Yt.prototype.U=function(e){if(this.t!==void 0&&(Wt.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},Yt.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(Yt.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=Ut(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function Xt(e,t){return new Yt(e,t)}function Zt(e){var t=e.j;if(e.j=void 0,typeof t==`function`){Lt++;var n=H;H=void 0;try{t()}catch(t){throw e.x=void 0,e.f&=-2,e.f|=8,Qt(e),t}finally{H=n,Pt()}}}function Qt(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.s=void 0,Zt(e)}function $t(e){if(H!==this)throw Error(`Out-of-order effect`);Jt(this),H=e,this.f&=-2;try{8&this.f&&Qt(this)}finally{Pt()}}function en(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,Ft&&Ft.push(this)}en.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.j=t)}finally{e()}},en.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,Zt(this),qt(this),Lt++;var e=H;return H=this,$t.bind(this,e)},en.prototype.N=function(){2&this.f||(this.f|=2,this.u=It,It=this)},en.prototype.d=function(){this.x=void 0,this.f|=8,1&this.f||Qt(this)},en.prototype.dispose=function(){this.d()};function tn(e,t){var n=new en(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var nn=Object.create,rn=Object.defineProperty,an=Object.defineProperties,on=Object.getOwnPropertyDescriptor,sn=Object.getOwnPropertyDescriptors,cn=Object.getOwnPropertySymbols,ln=Object.prototype.hasOwnProperty,un=Object.prototype.propertyIsEnumerable,dn=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),fn=e=>{throw TypeError(e)},pn=(e,t,n)=>t in e?rn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,mn=(e,t)=>{for(var n in t||={})ln.call(t,n)&&pn(e,n,t[n]);if(cn)for(var n of cn(t))un.call(t,n)&&pn(e,n,t[n]);return e},hn=(e,t)=>an(e,sn(t)),gn=(e,t)=>rn(e,`name`,{value:t,configurable:!0}),_n=e=>[,,,nn(e?.[dn(`metadata`)]??null)],vn=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],yn=e=>e!==void 0&&typeof e!=`function`?fn(`Function expected`):e,bn=(e,t,n,r,i)=>({kind:vn[e],name:t,metadata:r,addInitializer:e=>n._?fn(`Already initialized`):i.push(yn(e||null))}),xn=(e,t)=>pn(t,dn(`metadata`),e[3]),Sn=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Cn=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=vn[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&on(d<4?i:{get[n](){return En(this,a)},set[n](e){return On(this,a,e)}},n));d?p&&d<4&&gn(a,(d>2?`set `:d>1?`get `:``)+n):gn(i,n);for(var y=r.length-1;y>=0;y--)l=bn(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Tn(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?En:kn)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>On(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?yn(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?fn(`Object expected`):(yn(o=s.get)&&(v.get=o),yn(o=s.set)&&(v.set=o),yn(o=s.init)&&g.unshift(o));return d||xn(e,i),v&&rn(i,n,v),p?d^4?a:v:i},wn=(e,t,n)=>t.has(e)||fn(`Cannot `+n),Tn=(e,t)=>Object(t)===t?e.has(t):fn(`Cannot use the "in" operator on this value`),En=(e,t,n)=>(wn(e,t,`read from private field`),n?n.call(e):t.get(e)),Dn=(e,t,n)=>t.has(e)?fn(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),On=(e,t,n,r)=>(wn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),kn=(e,t,n)=>(wn(e,t,`access private method`),n);function An(e,t){if(t){let n;return Xt(()=>{let r=e();return r&&n&&t(n,r)?n:(n=r,r)})}return Xt(e)}function jn(e,t){if(Object.is(e,t))return!0;if(e===null||t===null)return!1;if(typeof e==`function`&&typeof t==`function`)return e===t;if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}if(Array.isArray(e))return!Array.isArray(t)||e.length!==t.length?!1:!e.some((e,n)=>!jn(e,t[n]));if(typeof e==`object`&&typeof t==`object`){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&!n.some(n=>!jn(e[n],t[n]))}return!1}function W({get:e},t){return{init(e){return Gt(e)},get(){return e.call(this).value},set(t){let n=e.call(this);n.peek()!==t&&(n.value=t)}}}function Mn(e,t){let n=new WeakMap;return function(){let t=n.get(this);return t||(t=An(e.bind(this)),n.set(this,t)),t.value}}function Nn(e=!0){return function(t,n){n.addInitializer(function(){let t=n.kind===`field`||n.static?this:Object.getPrototypeOf(this),r=Object.getOwnPropertyDescriptor(t,n.name);r&&Object.defineProperty(t,n.name,hn(mn({},r),{enumerable:e}))})}}function Pn(...e){let t=e.map(e=>tn(e));return()=>t.forEach(e=>e())}var Fn,In,Ln,Rn,zn,Bn=[W],Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er;zn=[W],Rn=[W],Ln=[Nn()],In=[Nn()],Fn=[Nn()];var tr=class{constructor(e,t=Object.is){this.defaultValue=e,this.equals=t,Sn(Vn,5,this),Dn(this,Kn),Dn(this,Hn,Sn(Vn,8,this)),Sn(Vn,11,this),Dn(this,qn,Sn(Vn,12,this)),Sn(Vn,15,this),Dn(this,Zn,Sn(Vn,16,this)),Sn(Vn,19,this),this.reset=this.reset.bind(this),this.reset()}get current(){return En(this,Kn,$n)}get initial(){return En(this,Kn,Wn)}get previous(){return En(this,Kn,Yn)}set current(e){let t=U(()=>En(this,Kn,$n));e&&t&&this.equals(t,e)||V(()=>{En(this,Kn,Wn)||On(this,Kn,e,Gn),On(this,Kn,t,Xn),On(this,Kn,e,er)})}reset(e=this.defaultValue){V(()=>{On(this,Kn,void 0,Xn),On(this,Kn,e,Gn),On(this,Kn,e,er)})}};Vn=_n(null),Hn=new WeakMap,Kn=new WeakSet,qn=new WeakMap,Zn=new WeakMap,Un=Cn(Vn,20,`#initial`,Bn,Kn,Hn),Wn=Un.get,Gn=Un.set,Jn=Cn(Vn,20,`#previous`,zn,Kn,qn),Yn=Jn.get,Xn=Jn.set,Qn=Cn(Vn,20,`#current`,Rn,Kn,Zn),$n=Qn.get,er=Qn.set,Cn(Vn,2,`current`,Ln,tr),Cn(Vn,2,`initial`,In,tr),Cn(Vn,2,`previous`,Fn,tr),xn(Vn,tr);function nr(e){return U(()=>{let t={};for(let n in e)t[n]=e[n];return t})}var rr,ir=class{constructor(){Dn(this,rr,new WeakMap)}get(e,t){return e?En(this,rr).get(e)?.get(t):void 0}set(e,t,n){if(e)return En(this,rr).has(e)||En(this,rr).set(e,new Map),En(this,rr).get(e)?.set(t,n)}clear(e){return e?En(this,rr).get(e)?.clear():void 0}};rr=new WeakMap;var ar=Object.create,or=Object.defineProperty,sr=Object.getOwnPropertyDescriptor,cr=Object.getOwnPropertySymbols,lr=Object.prototype.hasOwnProperty,ur=Object.prototype.propertyIsEnumerable,dr=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),fr=e=>{throw TypeError(e)},pr=Math.pow,mr=(e,t,n)=>t in e?or(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,hr=(e,t)=>{for(var n in t||={})lr.call(t,n)&&mr(e,n,t[n]);if(cr)for(var n of cr(t))ur.call(t,n)&&mr(e,n,t[n]);return e},gr=(e,t)=>or(e,`name`,{value:t,configurable:!0}),_r=e=>[,,,ar(e?.[dr(`metadata`)]??null)],vr=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],yr=e=>e!==void 0&&typeof e!=`function`?fr(`Function expected`):e,br=(e,t,n,r,i)=>({kind:vr[e],name:t,metadata:r,addInitializer:e=>n._?fr(`Already initialized`):i.push(yr(e||null))}),xr=(e,t)=>mr(t,dr(`metadata`),e[3]),Sr=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Cr=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=vr[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&sr(d<4?i:{get[n](){return Er(this,a)},set[n](e){return Or(this,a,e)}},n));d?p&&d<4&&gr(a,(d>2?`set `:d>1?`get `:``)+n):gr(i,n);for(var y=r.length-1;y>=0;y--)l=br(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Tr(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?Er:kr)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Or(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?yr(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?fr(`Object expected`):(yr(o=s.get)&&(v.get=o),yr(o=s.set)&&(v.set=o),yr(o=s.init)&&g.unshift(o));return d||xr(e,i),v&&or(i,n,v),p?d^4?a:v:i},wr=(e,t,n)=>t.has(e)||fr(`Cannot `+n),Tr=(e,t)=>Object(t)===t?e.has(t):fr(`Cannot use the "in" operator on this value`),Er=(e,t,n)=>(wr(e,t,`read from private field`),n?n.call(e):t.get(e)),Dr=(e,t,n)=>t.has(e)?fr(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Or=(e,t,n,r)=>(wr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),kr=(e,t,n)=>(wr(e,t,`access private method`),n),Ar=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},jr=class e{constructor(e,t,n,r){this.left=e,this.top=t,this.width=n,this.height=r,this.scale={x:1,y:1}}get inverseScale(){return{x:1/this.scale.x,y:1/this.scale.y}}translate(t,n){let{top:r,left:i,width:a,height:o,scale:s}=this,c=new e(i+t,r+n,a,o);return c.scale=hr({},s),c}get boundingRectangle(){let{width:e,height:t,left:n,top:r,right:i,bottom:a}=this;return{width:e,height:t,left:n,top:r,right:i,bottom:a}}get center(){let{left:e,top:t,right:n,bottom:r}=this;return new Ar((e+n)/2,(t+r)/2)}get area(){let{width:e,height:t}=this;return e*t}equals(t){if(!(t instanceof e))return!1;let{left:n,top:r,width:i,height:a}=this;return n===t.left&&r===t.top&&i===t.width&&a===t.height}containsPoint(e){let{top:t,left:n,bottom:r,right:i}=this;return t<=e.y&&e.y<=r&&n<=e.x&&e.x<=i}intersectionArea(t){return t instanceof e?Mr(this,t):0}intersectionRatio(e){let{area:t}=this,n=this.intersectionArea(e);return n/(e.area+t-n)}get bottom(){let{top:e,height:t}=this;return e+t}get right(){let{left:e,width:t}=this;return e+t}get aspectRatio(){let{width:e,height:t}=this;return e/t}get corners(){return[{x:this.left,y:this.top},{x:this.right,y:this.top},{x:this.left,y:this.bottom},{x:this.right,y:this.bottom}]}static from({top:t,left:n,width:r,height:i}){return new e(n,t,r,i)}static delta(e,t,n={x:`center`,y:`center`}){let r=(e,t)=>{let r=n[t],i=t===`x`?e.left:e.top,a=t===`x`?e.width:e.height;return r==`start`?i:r==`end`?i+a:i+a/2};return Ar.delta({x:r(e,`x`),y:r(e,`y`)},{x:r(t,`x`),y:r(t,`y`)})}static intersectionRatio(t,n){return e.from(t).intersectionRatio(e.from(n))}};function Mr(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),i=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),o=i-r,s=a-n;return r<i&&n<a?o*s:0}var Nr,Pr,Fr,Ir,Lr,Rr=class extends (Fr=tr,Pr=[Mn],Nr=[Mn],Fr){constructor(e){let t=Ar.from(e);super(t,(e,t)=>Ar.equals(e,t)),Sr(Lr,5,this),Dr(this,Ir,0),this.velocity={x:0,y:0}}get delta(){return Ar.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=Ar.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-Er(this,Ir),o=e=>Math.round(e/a*100);V(()=>{Or(this,Ir,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(Ar.from(e)),this.velocity={x:0,y:0}}};Lr=_r(Fr),Ir=new WeakMap,Cr(Lr,2,`delta`,Pr,Rr),Cr(Lr,2,`direction`,Nr,Rr),xr(Lr,Rr);function zr({x:e,y:t},n){let r=Math.abs(e),i=Math.abs(t);return typeof n==`number`?Math.sqrt(pr(r,2)+pr(i,2))>n:`x`in n&&`y`in n?r>n.x&&i>n.y:`x`in n?r>n.x:`y`in n&&i>n.y}var Br=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(Br||{}),Vr=Object.values(Br),Hr=Object.create,Ur=Object.defineProperty,Wr=Object.defineProperties,Gr=Object.getOwnPropertyDescriptor,Kr=Object.getOwnPropertyDescriptors,qr=Object.getOwnPropertySymbols,Jr=Object.prototype.hasOwnProperty,Yr=Object.prototype.propertyIsEnumerable,Xr=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Zr=e=>{throw TypeError(e)},Qr=(e,t,n)=>t in e?Ur(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,$r=(e,t)=>{for(var n in t||={})Jr.call(t,n)&&Qr(e,n,t[n]);if(qr)for(var n of qr(t))Yr.call(t,n)&&Qr(e,n,t[n]);return e},ei=(e,t)=>Wr(e,Kr(t)),ti=(e,t)=>Ur(e,`name`,{value:t,configurable:!0}),ni=(e,t)=>{var n={};for(var r in e)Jr.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&qr)for(var r of qr(e))t.indexOf(r)<0&&Yr.call(e,r)&&(n[r]=e[r]);return n},ri=e=>[,,,Hr(e?.[Xr(`metadata`)]??null)],ii=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],ai=e=>e!==void 0&&typeof e!=`function`?Zr(`Function expected`):e,oi=(e,t,n,r,i)=>({kind:ii[e],name:t,metadata:r,addInitializer:e=>n._?Zr(`Already initialized`):i.push(ai(e||null))}),si=(e,t)=>Qr(t,Xr(`metadata`),e[3]),G=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},K=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=ii[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Gr(d<4?i:{get[n](){return q(this,a)},set[n](e){return ui(this,a,e)}},n));d?p&&d<4&&ti(a,(d>2?`set `:d>1?`get `:``)+n):ti(i,n);for(var y=r.length-1;y>=0;y--)l=oi(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>li(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?q:di)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>ui(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?ai(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?Zr(`Object expected`):(ai(o=s.get)&&(v.get=o),ai(o=s.set)&&(v.set=o),ai(o=s.init)&&g.unshift(o));return d||si(e,i),v&&Ur(i,n,v),p?d^4?a:v:i},ci=(e,t,n)=>t.has(e)||Zr(`Cannot `+n),li=(e,t)=>Object(t)===t?e.has(t):Zr(`Cannot use the "in" operator on this value`),q=(e,t,n)=>(ci(e,t,`read from private field`),n?n.call(e):t.get(e)),J=(e,t,n)=>t.has(e)?Zr(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ui=(e,t,n,r)=>(ci(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),di=(e,t,n)=>(ci(e,t,`access private method`),n);function fi(e,t){return{plugin:e,options:t}}function pi(e){return t=>fi(e,t)}function mi(e){return typeof e==`function`?{plugin:e,options:void 0}:e}var hi=[W],gi,_i,vi,yi=class{constructor(e,t){this.manager=e,this.options=t,J(this,_i,G(gi,8,this,!1)),G(gi,11,this),J(this,vi,new Set)}enable(){this.disabled=!1}disable(){this.disabled=!0}isDisabled(){return U(()=>this.disabled)}configure(e){this.options=e}registerEffect(e){let t=tn(e.bind(this));return q(this,vi).add(t),t}destroy(){q(this,vi).forEach(e=>e())}static configure(e){return fi(this,e)}};gi=ri(null),_i=new WeakMap,vi=new WeakMap,K(gi,4,`disabled`,hi,yi,_i),si(gi,yi);var bi=class extends yi{},xi,Si=class{constructor(e){this.manager=e,this.instances=new Map,J(this,xi,[])}get values(){return Array.from(this.instances.values())}set values(e){let t=e.map(mi).reduce((e,t)=>{let n=e.find(({plugin:e})=>e===t.plugin);return n?(n.options=t.options,e):[...e,t]},[]),n=t.map(({plugin:e})=>e);for(let e of q(this,xi))if(!n.includes(e)){if(e.prototype instanceof bi)continue;this.unregister(e)}for(let{plugin:e,options:n}of t)this.register(e,n);ui(this,xi,n)}get(e){return this.instances.get(e)}register(e,t){let n=this.instances.get(e);if(n)return n.options!==t&&(n.options=t),n;let r=new e(this.manager,t);return this.instances.set(e,r),r}unregister(e){let t=this.instances.get(e);t&&(t.destroy(),this.instances.delete(e))}destroy(){for(let e of this.instances.values())e.destroy();this.instances.clear()}};xi=new WeakMap;function Ci(e,t){return e.priority===t.priority?e.type===t.type?t.value-e.value:t.type-e.type:t.priority-e.priority}var wi=[],Ti,Ei,Di=class extends yi{constructor(e){super(e),J(this,Ti),J(this,Ei),this.computeCollisions=this.computeCollisions.bind(this),ui(this,Ei,Gt(wi)),this.destroy=Pn(()=>{let e=this.computeCollisions(),t=U(()=>this.manager.dragOperation.position.current);if(e!==wi){let e=q(this,Ti);if(ui(this,Ti,t),e&&t.x==e.x&&t.y==e.y)return}else ui(this,Ti,void 0);q(this,Ei).value=e},()=>{let{dragOperation:e}=this.manager;e.status.initialized&&this.forceUpdate()})}forceUpdate(e=!0){U(()=>{e?q(this,Ei).value=this.computeCollisions():ui(this,Ti,void 0)})}computeCollisions(e,t){let{registry:n,dragOperation:r}=this.manager,{source:i,shape:a,status:o}=r;if(!o.initialized||!a)return wi;let s=[],c=[];for(let a of e??n.droppables){if(a.disabled||i&&!a.accepts(i))continue;let e=t??a.collisionDetector;if(!e)continue;c.push(a),a.shape;let n=U(()=>e({droppable:a,dragOperation:r}));n&&(a.collisionPriority!=null&&(n.priority=a.collisionPriority),s.push(n))}return c.length===0?wi:(s.sort(Ci),s)}get collisions(){return q(this,Ei).value}};Ti=new WeakMap,Ei=new WeakMap;var Oi,ki,Ai=[W],ji,Mi,Ni,Pi,Fi,Ii,Li;ki=[W],Oi=[W];var Ri=class e{constructor(e,t){J(this,Pi,G(Ni,8,this)),G(Ni,11,this),J(this,Fi),J(this,Ii,G(Ni,12,this)),G(Ni,15,this),J(this,Li,G(Ni,16,this)),G(Ni,19,this);let{effects:n,id:r,data:i={},disabled:a=!1,register:o=!0}=e,s=r;ui(this,Fi,Gt(r)),this.manager=t,this.data=i,this.disabled=a,this.effects=()=>[()=>{let{id:e,manager:t}=this;if(e!==s)return s=e,t?.registry.register(this),()=>t?.registry.unregister(this)},...n?.()??[]],this.register=this.register.bind(this),this.unregister=this.unregister.bind(this),this.destroy=this.destroy.bind(this),t&&o&&queueMicrotask(this.register)}get id(){let t=q(this,Fi).value;return e.pendingIdChanges?.get(this)??t}set id(t){t!==(e.pendingIdChanges?.get(this)??q(this,Fi).peek())&&(e.pendingIdChanges||(e.pendingIdChanges=new Map,queueMicrotask(()=>{var t;return di(t=e,ji,Mi).call(t)})),e.pendingIdChanges.set(this,t))}register(){return this.manager?.registry.register(this)}unregister(){var e;(e=this.manager)==null||e.registry.unregister(this)}destroy(){var e;(e=this.manager)==null||e.registry.unregister(this)}};Ni=ri(null),ji=new WeakSet,Mi=function(){let e=Ri.pendingIdChanges;Ri.pendingIdChanges=null,e&&V(()=>{for(let[t,n]of e)q(t,Fi).value=n})},Pi=new WeakMap,Fi=new WeakMap,Ii=new WeakMap,Li=new WeakMap,K(Ni,4,`manager`,Ai,Ri,Pi),K(Ni,4,`data`,ki,Ri,Ii),K(Ni,4,`disabled`,Oi,Ri,Li),J(Ri,ji),si(Ni,Ri),Ri.pendingIdChanges=null;var zi=Ri,Bi=class{constructor(){this.map=Gt(new Map),this.cleanupFunctions=new WeakMap,this.register=(e,t)=>{let n=this.map.peek(),r=n.get(e),i=()=>this.unregister(e,t);if(r===t)return i;r&&r.id===e&&(this.cleanupFunctions.get(r)?.(),this.cleanupFunctions.delete(r));let a=new Map(n);for(let[r,i]of n)if(i===t&&r!==e){a.delete(r);break}a.set(e,t),this.map.value=a;let o=Pn(...t.effects());return this.cleanupFunctions.set(t,o),i},this.unregister=(e,t)=>{let n=this.map.peek();if(n.get(e)!==t)return;this.cleanupFunctions.get(t)?.(),this.cleanupFunctions.delete(t);let r=new Map(n);r.delete(e),this.map.value=r}}[Symbol.iterator](){return this.map.peek().values()}get value(){return this.map.value.values()}has(e){return this.map.value.has(e)}get(e){return this.map.value.get(e)}destroy(){for(let e of this)this.cleanupFunctions.get(e)?.(),e.destroy();this.map.value=new Map}},Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi=class extends (qi=zi,Ki=[W],Gi=[W],Wi=[W],Ui=[Mn],Hi=[Mn],Vi=[Mn],qi){constructor(e,t){var n=e,{modifiers:r,type:i,sensors:a,plugins:o,effects:s}=n,c=ni(n,[`modifiers`,`type`,`sensors`,`plugins`,`effects`]);super(ei($r({},c),{effects:()=>[...s?.()??[],()=>{let{manager:e,plugins:t}=this;if(e&&t)for(let n of t){let{plugin:t}=mi(n);e.registry.plugins.register(t)}}]}),t),G(Ji,5,this),J(this,Yi,G(Ji,8,this)),G(Ji,11,this),J(this,Xi,G(Ji,12,this)),G(Ji,15,this),J(this,Zi,G(Ji,16,this,this.isDragSource?`dragging`:`idle`)),G(Ji,19,this),this.type=i,this.sensors=a,this.modifiers=r,this.alignment=c.alignment,this.plugins=o}pluginConfig(e){if(this.plugins)for(let t of this.plugins){let n=mi(t);if(n.plugin===e)return n.options}}get isDropping(){return this.status===`dropping`&&this.isDragSource}get isDragging(){return this.status===`dragging`&&this.isDragSource}get isDragSource(){return this.manager?.dragOperation.source?.id===this.id}};Ji=ri(qi),Yi=new WeakMap,Xi=new WeakMap,Zi=new WeakMap,K(Ji,4,`type`,Ki,Qi,Yi),K(Ji,4,`modifiers`,Gi,Qi,Xi),K(Ji,4,`status`,Wi,Qi,Zi),K(Ji,2,`isDropping`,Ui,Qi),K(Ji,2,`isDragging`,Hi,Qi),K(Ji,2,`isDragSource`,Vi,Qi),si(Ji,Qi);var $i,ea,ta,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa=class extends (aa=zi,ia=[W],ra=[W],na=[W],ta=[W],ea=[W],$i=[Mn],aa){constructor(e,t){var n=e,{accept:r,collisionDetector:i,collisionPriority:a,type:o}=n,s=ni(n,[`accept`,`collisionDetector`,`collisionPriority`,`type`]);super(s,t),G(oa,5,this),J(this,sa,G(oa,8,this)),G(oa,11,this),J(this,ca,G(oa,12,this)),G(oa,15,this),J(this,la,G(oa,16,this)),G(oa,19,this),J(this,ua,G(oa,20,this)),G(oa,23,this),J(this,da,G(oa,24,this)),G(oa,27,this),this.accept=r,this.collisionDetector=i,this.collisionPriority=a,this.type=o}accepts(e){let{accept:t}=this;return t?typeof t==`function`?t(e):e.type?Array.isArray(t)?t.includes(e.type):e.type===t:!1:!0}get isDropTarget(){return this.manager?.dragOperation.target?.id===this.id}};oa=ri(aa),sa=new WeakMap,ca=new WeakMap,la=new WeakMap,ua=new WeakMap,da=new WeakMap,K(oa,4,`accept`,ia,fa,sa),K(oa,4,`type`,ra,fa,ca),K(oa,4,`collisionDetector`,na,fa,la),K(oa,4,`collisionPriority`,ta,fa,ua),K(oa,4,`shape`,ea,fa,da),K(oa,2,`isDropTarget`,$i,fa),si(oa,fa);var pa=class{constructor(){this.registry=new Map}addEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));return r.add(t),n.set(e,r),()=>this.removeEventListener(e,t)}removeEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));r.delete(t),n.set(e,r)}dispatch(e,...t){let{registry:n}=this,r=n.get(e);if(r)for(let e of r)e(...t)}},ma=class extends pa{constructor(e){super(),this.manager=e}dispatch(e,t){let n=[t,this.manager];super.dispatch(e,...n)}};function ha(e,t=!0){let n=!1;return ei($r({},e),{cancelable:t,get defaultPrevented(){return n},preventDefault(){t&&(n=!0)}})}var ga=class extends bi{constructor(e){super(e);let t=(e,t)=>e.map(({id:e})=>e).join(``)===t.map(({id:e})=>e).join(``),n=[];this.destroy=Pn(()=>{let{dragOperation:t,collisionObserver:r}=e;t.status.initializing&&(n=[],r.enable())},()=>{let{collisionObserver:r,monitor:i}=e,{collisions:a}=r;if(r.isDisabled()||zi.pendingIdChanges)return;let o=ha({collisions:a});if(i.dispatch(`collision`,o),o.defaultPrevented||t(a,n))return;n=a;let[s]=a;U(()=>{s?.id!==e.dragOperation.target?.id&&(r.disable(),e.actions.setDropTarget(s?.id).then(()=>{r.enable()}))})})}},_a=(e=>(e[e.Lowest=0]=`Lowest`,e[e.Low=1]=`Low`,e[e.Normal=2]=`Normal`,e[e.High=3]=`High`,e[e.Highest=4]=`Highest`,e))(_a||{}),va=(e=>(e[e.Collision=0]=`Collision`,e[e.ShapeIntersection=1]=`ShapeIntersection`,e[e.PointerIntersection=2]=`PointerIntersection`,e))(va||{}),ya,ba,xa,Sa,Ca,wa,Ta=[W],Ea,Da;wa=[Mn],Ca=[Mn],Sa=[Mn],xa=[Mn],ba=[Mn],ya=[Mn];var Oa=class{constructor(){G(Ea,5,this),J(this,Da,G(Ea,8,this,`idle`)),G(Ea,11,this)}get current(){return this.value}get idle(){return this.value===`idle`}get initializing(){return this.value===`initializing`}get initialized(){let{value:e}=this;return e!==`idle`&&e!==`initialization-pending`}get dragging(){return this.value===`dragging`}get dropped(){return this.value===`dropped`}set(e){this.value=e}};Ea=ri(null),Da=new WeakMap,K(Ea,4,`value`,Ta,Oa,Da),K(Ea,2,`current`,wa,Oa),K(Ea,2,`idle`,Ca,Oa),K(Ea,2,`initializing`,Sa,Oa),K(Ea,2,`initialized`,xa,Oa),K(Ea,2,`dragging`,ba,Oa),K(Ea,2,`dropped`,ya,Oa),si(Ea,Oa);var ka=class{constructor(e){this.manager=e}setDragSource(e){let{dragOperation:t}=this.manager;t.sourceIdentifier=typeof e==`string`||typeof e==`number`?e:e.id}setDropTarget(e){return U(()=>{let{dragOperation:t}=this.manager,n=e??null;if(t.targetIdentifier===n)return Promise.resolve(!1);t.targetIdentifier=n;let r=ha({operation:t.snapshot()});return t.status.dragging&&this.manager.monitor.dispatch(`dragover`,r),this.manager.renderer.rendering.then(()=>r.defaultPrevented)})}start(e){return U(()=>{let{dragOperation:t}=this.manager;if(e.source!=null&&this.setDragSource(e.source),!t.source)throw Error(`Cannot start a drag operation without a drag source`);if(!t.status.idle)throw Error(`Cannot start a drag operation while another is active`);let n=new AbortController,{event:r,coordinates:i}=e;V(()=>{t.status.set(`initialization-pending`),t.shape=null,t.canceled=!1,t.activatorEvent=r??null,t.position.reset(i)});let a=ha({operation:t.snapshot()});return this.manager.monitor.dispatch(`beforedragstart`,a),a.defaultPrevented?(t.reset(),n.abort(),n):(t.status.set(`initializing`),t.controller=n,this.manager.renderer.rendering.then(()=>{if(n.signal.aborted)return;let{status:e}=t;e.current===`initializing`&&V(()=>{t.status.set(`dragging`),this.manager.monitor.dispatch(`dragstart`,{nativeEvent:r,operation:t.snapshot(),cancelable:!1})})}),n)})}move(e){return U(()=>{let{dragOperation:t}=this.manager,{status:n,controller:r}=t;if(!n.dragging||!r||r.signal.aborted)return;let i=ha({nativeEvent:e.event,operation:t.snapshot(),by:e.by,to:e.to},e.cancelable??!0);(e.propagate??!0)&&this.manager.monitor.dispatch(`dragmove`,i),queueMicrotask(()=>{if(i.defaultPrevented)return;let n=e.to??{x:t.position.current.x+(e.by?.x??0),y:t.position.current.y+(e.by?.y??0)};t.position.current=n})})}stop(e={}){return U(()=>{let{dragOperation:t}=this.manager,{controller:n}=t;if(!n||n.signal.aborted)return;let r,i=()=>{let e={resume:()=>{},abort:()=>{}};return r=new Promise((t,n)=>{e.resume=t,e.abort=n}),e};n.abort();let a=()=>{this.manager.renderer.rendering.then(()=>{t.status.set(`dropped`);let e=U(()=>t.source?.status===`dropping`),r=()=>{t.controller===n&&(t.controller=void 0),t.reset()};if(e){let{source:e}=t,n=tn(()=>{e?.status===`idle`&&(n(),r())})}else this.manager.renderer.rendering.then(r)})};t.canceled=e.canceled??!1,this.manager.monitor.dispatch(`dragend`,{nativeEvent:e.event,operation:t.snapshot(),canceled:e.canceled??!1,suspend:i}),r?r.then(a).catch(()=>t.reset()):a()})}},Aa=class extends yi{constructor(e,t){super(e,t),this.manager=e,this.options=t}},ja=class extends AbortController{constructor(e,t){super(),this.constraints=e,this.onActivate=t,this.activated=!1;for(let t of e??[])t.controller=this}onEvent(e){if(!this.activated){if(this.constraints?.length)for(let t of this.constraints)t.onEvent(e);else this.activate(e)}}activate(e){this.activated||(this.activated=!0,this.onActivate(e))}abort(e){this.activated=!1,super.abort(e)}},Ma,Na=class{constructor(e){this.options=e,J(this,Ma)}set controller(e){ui(this,Ma,e),e.signal.addEventListener(`abort`,()=>this.abort())}activate(e){var t;(t=q(this,Ma))==null||t.activate(e)}};Ma=new WeakMap;var Pa=class extends yi{constructor(e,t){super(e,t),this.manager=e,this.options=t}apply(e){return e.transform}},Fa=class{constructor(e){this.draggables=new Bi,this.droppables=new Bi,this.plugins=new Si(e),this.sensors=new Si(e),this.modifiers=new Si(e)}register(e,t){if(e instanceof Qi)return this.draggables.register(e.id,e);if(e instanceof fa)return this.droppables.register(e.id,e);if(e.prototype instanceof Pa)return this.modifiers.register(e,t);if(e.prototype instanceof Aa)return this.sensors.register(e,t);if(e.prototype instanceof yi)return this.plugins.register(e,t);throw Error(`Invalid instance type`)}unregister(e){if(e instanceof zi)return e instanceof Qi?this.draggables.unregister(e.id,e):e instanceof fa?this.droppables.unregister(e.id,e):()=>{};if(e.prototype instanceof Pa)return this.modifiers.unregister(e);if(e.prototype instanceof Aa)return this.sensors.unregister(e);if(e.prototype instanceof yi)return this.plugins.unregister(e);throw Error(`Invalid instance type`)}destroy(){this.draggables.destroy(),this.droppables.destroy(),this.plugins.destroy(),this.sensors.destroy(),this.modifiers.destroy()}},Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa=[Mn],Ga,Ka,qa,Y,Ja,Ya,Xa,Za,Qa,$a;Ua=[W],Ha=[W],Va=[W],Ba=[W],za=[W],Ra=[Mn],La=[Mn],Ia=[Mn];var eo=class{constructor(e){G(Y,5,this),J(this,Ga),J(this,Ka),J(this,qa,new tr(void 0,(e,t)=>e&&t?e.equals(t):e===t)),this.status=new Oa,J(this,Ja,G(Y,8,this,!1)),G(Y,11,this),J(this,Ya,G(Y,12,this,null)),G(Y,15,this),J(this,Xa,G(Y,16,this,null)),G(Y,19,this),J(this,Za,G(Y,20,this,null)),G(Y,23,this),J(this,Qa,G(Y,24,this,[])),G(Y,27,this),this.position=new Rr({x:0,y:0}),J(this,$a,{x:0,y:0}),ui(this,Ga,e)}get shape(){let{current:e,initial:t,previous:n}=q(this,qa);return!e||!t?null:{current:e,initial:t,previous:n}}set shape(e){e?q(this,qa).current=e:q(this,qa).reset()}get source(){let e=this.sourceIdentifier;if(e==null)return null;let t=q(this,Ga).registry.draggables.get(e);return t&&ui(this,Ka,t),t??q(this,Ka)??null}get target(){let e=this.targetIdentifier;return e==null?null:q(this,Ga).registry.droppables.get(e)??null}get transform(){let{x:e,y:t}=this.position.delta,n={x:e,y:t};for(let e of this.modifiers)n=e.apply(ei($r({},this.snapshot()),{transform:n}));return ui(this,$a,n),n}snapshot(){return U(()=>({source:this.source,target:this.target,activatorEvent:this.activatorEvent,transform:q(this,$a),shape:this.shape?nr(this.shape):null,position:nr(this.position),status:nr(this.status),canceled:this.canceled}))}reset(){V(()=>{this.status.set(`idle`),this.sourceIdentifier=null,this.targetIdentifier=null,q(this,qa).reset(),this.position.reset({x:0,y:0}),ui(this,$a,{x:0,y:0}),this.modifiers=[]})}};Y=ri(null),Ga=new WeakMap,Ka=new WeakMap,qa=new WeakMap,Ja=new WeakMap,Ya=new WeakMap,Xa=new WeakMap,Za=new WeakMap,Qa=new WeakMap,$a=new WeakMap,K(Y,2,`shape`,Wa,eo),K(Y,4,`canceled`,Ua,eo,Ja),K(Y,4,`activatorEvent`,Ha,eo,Ya),K(Y,4,`sourceIdentifier`,Va,eo,Xa),K(Y,4,`targetIdentifier`,Ba,eo,Za),K(Y,4,`modifiers`,za,eo,Qa),K(Y,2,`source`,Ra,eo),K(Y,2,`target`,La,eo),K(Y,2,`transform`,Ia,eo),si(Y,eo);var to={get rendering(){return Promise.resolve()}};function no(e,t){return typeof e==`function`?e(t):e??t}var ro=class{constructor(e){this.destroy=()=>{this.dragOperation.status.idle||this.actions.stop({canceled:!0}),this.dragOperation.modifiers.forEach(e=>e.destroy()),this.registry.destroy(),this.collisionObserver.destroy()};let t=e??{},n=no(t.plugins,[]),r=no(t.sensors,[]),i=no(t.modifiers,[]),a=t.renderer??to,o=new ma(this),s=new Fa(this);this.registry=s,this.monitor=o,this.renderer=a,this.actions=new ka(this),this.dragOperation=new eo(this),this.collisionObserver=new Di(this),this.plugins=[ga,...n],this.modifiers=i,this.sensors=r;let{destroy:c}=this,l=Pn(()=>{let e=U(()=>this.dragOperation.modifiers),t=this.modifiers;for(let n of e)t.includes(n)||n.destroy();this.dragOperation.modifiers=(this.dragOperation.source?.modifiers)?.map(e=>{let{plugin:t,options:n}=mi(e);return new t(this,n)})??t});this.destroy=()=>{l(),c()}}get plugins(){return this.registry.plugins.values}set plugins(e){this.registry.plugins.values=e}get modifiers(){return this.registry.modifiers.values}set modifiers(e){this.registry.modifiers.values=e}get sensors(){return this.registry.sensors.values}set sensors(e){this.registry.sensors.values=e}},io=e=>{throw TypeError(e)},ao=(e,t,n)=>t.has(e)||io(`Cannot `+n),X=(e,t,n)=>(ao(e,t,`read from private field`),t.get(e)),oo=(e,t,n)=>t.has(e)?io(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),so=(e,t,n,r)=>(ao(e,t,`write to private field`),t.set(e,n),n),co=(e,t,n)=>(ao(e,t,`access private method`),n);function lo(e){return e?e instanceof KeyframeEffect||`getKeyframes`in e&&typeof e.getKeyframes==`function`:!1}function uo(e,t){let n=e.getAnimations(),r=null;for(let e of n){if(e.playState!==`running`)continue;let{effect:n}=e,i=(lo(n)?n.getKeyframes():[]).filter(t);i.length>0&&(r=[i[i.length-1],e])}return r}function fo(e){let{width:t,height:n,top:r,left:i,bottom:a,right:o}=e.getBoundingClientRect();return{width:t,height:n,top:r,left:i,bottom:a,right:o}}function po(e){let t=Object.prototype.toString.call(e);return t===`[object Window]`||t===`[object global]`}function mo(e){return`nodeType`in e}function ho(e){return e?po(e)?e:mo(e)?`defaultView`in e?e.defaultView??window:e.ownerDocument?.defaultView??window:window:window}function go(e){let{Document:t}=ho(e);return e instanceof t||`nodeType`in e&&e.nodeType===Node.DOCUMENT_NODE}function _o(e){return!e||po(e)?!1:e instanceof ho(e).HTMLElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`html`)}function vo(e){return e instanceof ho(e).SVGElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`svg`)}function yo(e){return e?po(e)?e.document:mo(e)?go(e)?e:_o(e)||vo(e)?e.ownerDocument:document:document:document}function bo(e){let{documentElement:t}=yo(e),n=ho(e).visualViewport,r=n?.width??t.clientWidth,i=n?.height??t.clientHeight,a=n?.offsetTop??0,o=n?.offsetLeft??0;return{top:a,left:o,right:o+r,bottom:a+i,width:r,height:i}}function xo(e,t){if(So(e)&&e.open===!1)return!1;let{overflow:n,overflowX:r,overflowY:i}=getComputedStyle(e);return n===`visible`&&r===`visible`&&i===`visible`}function So(e){return e.tagName===`DETAILS`}function Co(e,t=e.getBoundingClientRect(),n=0){let r=t,{ownerDocument:i}=e,a=i.defaultView??window,o=e.parentElement;for(;o&&o!==i.documentElement;){if(!xo(o)){let e=o.getBoundingClientRect(),t=n*(e.bottom-e.top),i=n*(e.right-e.left),a=n*(e.bottom-e.top),s=n*(e.right-e.left);r={top:Math.max(r.top,e.top-t),right:Math.min(r.right,e.right+i),bottom:Math.min(r.bottom,e.bottom+a),left:Math.max(r.left,e.left-s),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top}o=o.parentElement}let s=a.visualViewport,c=s?.offsetTop??0,l=s?.offsetLeft??0,u=s?.width??a.innerWidth,d=s?.height??a.innerHeight,f=n*d,p=n*u;return r={top:Math.max(r.top,c-f),right:Math.min(r.right,l+u+p),bottom:Math.min(r.bottom,c+d+f),left:Math.max(r.left,l-p),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top,r.width<0&&(r.width=0),r.height<0&&(r.height=0),r}function wo(e){return{x:e.clientX,y:e.clientY}}var To=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Eo(e=document,t=new Set){if(t.has(e))return[];t.add(e);let n=[e];for(let r of Array.from(e.querySelectorAll(`iframe, frame`)))try{let e=r.contentDocument;e&&!t.has(e)&&n.push(...Eo(e,t))}catch{}try{let r=e.defaultView;if(r&&r!==window.top){let i=r.parent;i&&i.document&&i.document!==e&&n.push(...Eo(i.document,t))}}catch{}return n}function Do(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function Oo(){let e=Do()?window.visualViewport:null;return{x:e?.offsetLeft??0,y:e?.offsetTop??0}}function ko(e){return!e||!mo(e)?!1:e instanceof ho(e).ShadowRoot}function Ao(e){if(e&&mo(e)){let t=e.getRootNode();if(ko(t)||t instanceof Document)return t}return yo(e)}function jo(e){return e.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Mo(e){let t=`input, textarea, select, canvas, [contenteditable]`,n=e.cloneNode(!0),r=Array.from(e.querySelectorAll(t));return Array.from(n.querySelectorAll(t)).forEach((e,t)=>{let n=r[t];No(e)&&No(n)&&(e.type!==`file`&&(e.value=n.value),e.type===`radio`&&e.name&&(e.name=`Cloned__${e.name}`)),Po(e)&&Po(n)&&n.width>0&&n.height>0&&e.getContext(`2d`)?.drawImage(n,0,0)}),n}function No(e){return`value`in e}function Po(e){return e.tagName===`CANVAS`}function Fo(e,{x:t,y:n}){let r=e.elementFromPoint(t,n);if(Io(r)){let{contentDocument:e}=r;if(e){let{left:i,top:a}=r.getBoundingClientRect();return Fo(e,{x:t-i,y:n-a})}}return r}function Io(e){return e?.tagName===`IFRAME`}var Lo=new WeakMap;function Ro(e){return!!e.closest(`
      input:not([disabled]),
      select:not([disabled]),
      textarea:not([disabled]),
      button:not([disabled]),
      a[href],
      [contenteditable]:not([contenteditable="false"])
    `)}var zo=class{constructor(){this.entries=new Set,this.clear=()=>{for(let e of this.entries){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i)}this.entries.clear()}}bind(e,t){let n=Array.isArray(e)?e:[e],r=Array.isArray(t)?t:[t],i=[];for(let e of n)for(let t of r){let{type:n,listener:r,options:a}=t,o=[e,t];e.addEventListener(n,r,a),this.entries.add(o),i.push(o)}let a=this.entries;return function(){for(let e of i){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i),a.delete(e)}}}};function Bo(e){let t=e?.ownerDocument.defaultView;if(t&&t.self!==t.parent)return t.frameElement}function Vo(e){let t=new Set,n=Bo(e);for(;n;)t.add(n),n=Bo(n);return t}function Ho(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function Uo(e,t){let n=()=>performance.now(),r,i;return function(...a){let o=this;i?(r?.(),r=Ho(()=>{e.apply(o,a),i=n()},t-(n()-i))):(e.apply(o,a),i=n())}}function Wo(e,t){return e===t?!0:!e||!t?!1:e.top==t.top&&e.left==t.left&&e.right==t.right&&e.bottom==t.bottom}function Go(e,t=e.getBoundingClientRect()){let{width:n,height:r}=Co(e,t);return n>0&&r>0}var Ko=To?ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},qo,Jo=class extends Ko{constructor(e){super(t=>{X(this,qo)?e(t,this):so(this,qo,!0)}),oo(this,qo,!1)}};qo=new WeakMap;var Yo=Array.from({length:100},(e,t)=>t/100),Xo=75,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs=class{constructor(e,t,n={debug:!1,skipInitial:!1}){this.element=e,this.callback=t,oo(this,as),this.disconnect=()=>{var e,t,n;so(this,rs,!0),(e=X(this,$o))==null||e.disconnect(),(t=X(this,es))==null||t.disconnect(),X(this,ts).disconnect(),(n=X(this,ns))==null||n.remove()},oo(this,Zo,!0),oo(this,Qo),oo(this,$o),oo(this,es),oo(this,ts),oo(this,ns),oo(this,rs,!1),oo(this,is,Uo(()=>{var e;let{element:t}=this;if((e=X(this,es))==null||e.disconnect(),X(this,rs)||!X(this,Zo)||!t.isConnected)return;let n=t.ownerDocument??document,{innerHeight:r,innerWidth:i}=n.defaultView??window,a=t.getBoundingClientRect(),{top:o,left:s,bottom:c,right:l}=Co(t,a),u=-Math.floor(o),d=-Math.floor(s),f=`${u}px ${-Math.floor(i-l)}px ${-Math.floor(r-c)}px ${d}px`;this.boundingClientRect=a,so(this,es,new IntersectionObserver(e=>{let[n]=e,{intersectionRect:r}=n;(n.intersectionRatio===1?jr.intersectionRatio(r,Co(t)):n.intersectionRatio)!==1&&X(this,is).call(this)},{threshold:Yo,rootMargin:f,root:n})),X(this,es).observe(t),co(this,as,os).call(this)},Xo)),this.boundingClientRect=e.getBoundingClientRect(),so(this,Zo,Go(e,this.boundingClientRect));let r=!0;this.callback=e=>{r&&(r=!1,n.skipInitial)||t(e)};let i=e.ownerDocument;n?.debug&&(so(this,ns,document.createElement(`div`)),X(this,ns).style.background=`rgba(0,0,0,0.15)`,X(this,ns).style.position=`fixed`,X(this,ns).style.pointerEvents=`none`,i.body.appendChild(X(this,ns))),so(this,ts,new IntersectionObserver(t=>{var n,r;let{boundingClientRect:i,isIntersecting:a}=t[t.length-1],{width:o,height:s}=i,c=X(this,Zo);so(this,Zo,a),(o||s)&&(c&&!a?((n=X(this,es))==null||n.disconnect(),this.callback(null),(r=X(this,$o))==null||r.disconnect(),so(this,$o,void 0),X(this,ns)&&(X(this,ns).style.visibility=`hidden`)):X(this,is).call(this),a&&!X(this,$o)&&(so(this,$o,new Jo(X(this,is))),X(this,$o).observe(e)))},{threshold:Yo,root:i})),X(this,Zo)&&!n.skipInitial&&this.callback(this.boundingClientRect),X(this,ts).observe(e)}};Zo=new WeakMap,Qo=new WeakMap,$o=new WeakMap,es=new WeakMap,ts=new WeakMap,ns=new WeakMap,rs=new WeakMap,is=new WeakMap,as=new WeakSet,os=function(){X(this,rs)||(co(this,as,ss).call(this),Wo(this.boundingClientRect,X(this,Qo))||(this.callback(this.boundingClientRect),so(this,Qo,this.boundingClientRect)))},ss=function(){if(X(this,ns)){let{top:e,left:t,width:n,height:r}=Co(this.element);X(this,ns).style.overflow=`hidden`,X(this,ns).style.visibility=`visible`,X(this,ns).style.top=`${Math.floor(e)}px`,X(this,ns).style.left=`${Math.floor(t)}px`,X(this,ns).style.width=`${Math.floor(n)}px`,X(this,ns).style.height=`${Math.floor(r)}px`}};var ls=new WeakMap,us=new WeakMap;function ds(e,t){let n=ls.get(e);return n||={disconnect:new cs(e,t=>{let n=ls.get(e);n&&n.callbacks.forEach(e=>e(t))},{skipInitial:!0}).disconnect,callbacks:new Set},n.callbacks.add(t),ls.set(e,n),()=>{n.callbacks.delete(t),n.callbacks.size===0&&(ls.delete(e),n.disconnect())}}function fs(e,t){let n=new Set;for(let r of e){let e=ds(r,t);n.add(e)}return()=>n.forEach(e=>e())}function ps(e,t){let n=e.ownerDocument;if(!us.has(n)){let e=new AbortController,t=new Set;document.addEventListener(`scroll`,e=>t.forEach(t=>t(e)),{capture:!0,passive:!0,signal:e.signal}),us.set(n,{disconnect:()=>e.abort(),listeners:t})}let{listeners:r,disconnect:i}=us.get(n)??{};return!r||!i?()=>{}:(r.add(t),()=>{r.delete(t),r.size===0&&(i(),us.delete(n))})}var ms,hs,gs,_s,vs=class{constructor(e,t,n){this.callback=t,oo(this,ms),oo(this,hs,!1),oo(this,gs),oo(this,_s,Uo(e=>{if(!X(this,hs)&&e.target&&`contains`in e.target&&typeof e.target.contains==`function`){for(let t of X(this,gs))if(e.target.contains(t)){this.callback(X(this,ms).boundingClientRect);break}}},Xo));let r=Vo(e),i=fs(r,t),a=ps(e,X(this,_s));so(this,gs,r),so(this,ms,new cs(e,t,n)),this.disconnect=()=>{X(this,hs)||(so(this,hs,!0),i(),a(),X(this,ms).disconnect())}}};ms=new WeakMap,hs=new WeakMap,gs=new WeakMap,_s=new WeakMap;function ys(e){return`showPopover`in e&&`hidePopover`in e&&typeof e.showPopover==`function`&&typeof e.hidePopover==`function`}function bs(e){try{ys(e)&&e.isConnected&&e.hasAttribute(`popover`)&&!e.matches(`:popover-open`)&&e.showPopover()}catch{}}function xs(e){try{ys(e)&&e.isConnected&&e.hasAttribute(`popover`)&&e.matches(`:popover-open`)&&e.hidePopover()}catch{}}function Ss(e){return!To||!e?!1:e===yo(e).scrollingElement}function Cs(e){let t=ho(e),n=Ss(e)?bo(e):fo(e),r=t.visualViewport,i=Ss(e)?{height:r?.height??t.innerHeight,width:r?.width??t.innerWidth}:{height:e.clientHeight,width:e.clientWidth},a={current:{x:e.scrollLeft,y:e.scrollTop},max:{x:e.scrollWidth-i.width,y:e.scrollHeight-i.height}};return{rect:n,position:a,isTop:a.current.y<=0,isLeft:a.current.x<=0,isBottom:a.current.y>=a.max.y,isRight:a.current.x>=a.max.x}}function ws(e,t){let{isTop:n,isBottom:r,isLeft:i,isRight:a,position:o}=Cs(e),{x:s,y:c}=t??{x:0,y:0},l=!n&&o.current.y+c>0,u=!r&&o.current.y+c<o.max.y,d=!i&&o.current.x+s>0,f=!a&&o.current.x+s<o.max.x;return{top:l,bottom:u,left:d,right:f,x:d||f,y:l||u}}var Ts=class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}},Es=new Ts(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),Ds=new Ts(e=>setTimeout(e,50)),Os=new Map,ks=Os.clear.bind(Os);function As(e,t=!1){if(!t)return js(e);let n=Os.get(e);return n||(n=js(e),Os.set(e,n),Ds.schedule(ks),n)}function js(e){return ho(e).getComputedStyle(e)}function Ms(e,t=As(e,!0)){return t.position===`fixed`||t.position===`sticky`}function Ns(e,t=As(e,!0)){let n=/(auto|scroll|overlay)/;return[`overflow`,`overflowX`,`overflowY`].some(e=>{let r=t[e];return typeof r==`string`&&n.test(r)})}var Ps={excludeElement:!0,escapeShadowDOM:!0};function Fs(e,t=Ps){let{limit:n,excludeElement:r,escapeShadowDOM:i}=t,a=new Set;function o(t){if(n!=null&&a.size>=n||!t)return a;if(go(t)&&t.scrollingElement!=null&&!a.has(t.scrollingElement))return a.add(t.scrollingElement),a;if(i&&ko(t))return o(t.host);if(!_o(t))return vo(t)?o(t.parentElement):a;if(a.has(t))return a;let s=As(t,!0);if(r&&t===e||Ns(t,s)&&a.add(t),Ms(t,s)){let{scrollingElement:e}=t.ownerDocument;return e&&a.add(e),a}return o(t.parentNode)}return e?o(e):a}function Is(e,t=window.frameElement){let n={x:0,y:0,scaleX:1,scaleY:1};if(!e)return n;let r=Bo(e);for(;r;){if(r===t)return n;let e=fo(r),{x:i,y:a}=Ls(r,e);n.x+=e.left,n.y+=e.top,n.scaleX*=i,n.scaleY*=a,r=Bo(r)}return n}function Ls(e,t=fo(e)){let n=Math.round(t.width),r=Math.round(t.height);if(_o(e))return{x:n/e.offsetWidth,y:r/e.offsetHeight};let i=As(e,!0);return{x:(parseFloat(i.width)||n)/n,y:(parseFloat(i.height)||r)/r}}function Rs(e){if(e===`none`)return null;let t=e.split(` `),n=parseFloat(t[0]),r=parseFloat(t[1]);return isNaN(n)&&isNaN(r)?null:{x:isNaN(n)?r:n,y:isNaN(r)?n:r}}function zs(e){if(e===`none`)return null;let[t,n,r=`0`]=e.split(` `),i={x:parseFloat(t),y:parseFloat(n),z:parseInt(r,10)};return isNaN(i.x)&&isNaN(i.y)?null:{x:isNaN(i.x)?0:i.x,y:isNaN(i.y)?0:i.y,z:isNaN(i.z)?0:i.z}}function Bs(e){let{scale:t,transform:n,translate:r}=e,i=Rs(t),a=zs(r),o=Vs(n);if(!o&&!i&&!a)return null;let s={x:i?.x??1,y:i?.y??1},c={x:a?.x??0,y:a?.y??0},l={x:o?.x??0,y:o?.y??0,scaleX:o?.scaleX??1,scaleY:o?.scaleY??1};return{x:c.x+l.x,y:c.y+l.y,z:a?.z??0,scaleX:s.x*l.scaleX,scaleY:s.y*l.scaleY}}function Vs(e){if(e.startsWith(`matrix3d(`)){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}if(e.startsWith(`matrix(`)){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}var Hs=(e=>(e[e.Idle=0]=`Idle`,e[e.Forward=1]=`Forward`,e[e.Reverse=-1]=`Reverse`,e))(Hs||{}),Us={x:.2,y:.2},Ws={x:10,y:10};function Gs(e,t,n,r=25,i=Us,a=Ws){let{x:o,y:s}=t,{rect:c,isTop:l,isBottom:u,isLeft:d,isRight:f}=Cs(e),p=Is(e),m=Bs(As(e,!0)),h=m!==null&&m?.scaleX<0,g=m!==null&&m?.scaleY<0,_=new jr(c.left*p.scaleX+p.x,c.top*p.scaleY+p.y,c.width*p.scaleX,c.height*p.scaleY),v={x:0,y:0},y={x:0,y:0},b={height:_.height*i.y,width:_.width*i.x};return b.height>0&&(!l||g&&!u)&&s<=_.top+b.height&&n?.y!==1&&o>=_.left-a.x&&o<=_.right+a.x?(v.y=g?1:-1,y.y=r*Math.abs((_.top+b.height-s)/b.height)):b.height>0&&(!u||g&&!l)&&s>=_.bottom-b.height&&n?.y!==-1&&o>=_.left-a.x&&o<=_.right+a.x&&(v.y=g?-1:1,y.y=r*Math.abs((_.bottom-b.height-s)/b.height)),b.width>0&&(!f||h&&!d)&&o>=_.right-b.width&&n?.x!==-1&&s>=_.top-a.y&&s<=_.bottom+a.y?(v.x=h?-1:1,y.x=r*Math.abs((_.right-b.width-o)/b.width)):b.width>0&&(!d||h&&!f)&&o<=_.left+b.width&&n?.x!==1&&s>=_.top-a.y&&s<=_.bottom+a.y&&(v.x=h?1:-1,y.x=r*Math.abs((_.left+b.width-o)/b.width)),{direction:v,speed:y}}function Ks(e,{block:t=`nearest`,inline:n=`nearest`}={}){if(!_o(e))return;let r=Fs(e),i=[];for(let a of r){if(!_o(a))continue;let{top:r,left:o}=Js(e,a),s=r,c=o;for(let e of i)s-=e.scrollTop,c-=e.scrollLeft;if(t!==`none`){let n=s<a.scrollTop;n!==s+e.offsetHeight>a.scrollTop+a.clientHeight&&(a.scrollTop=t===`center`?s-a.clientHeight/2+e.offsetHeight/2:n?s:s+e.offsetHeight-a.clientHeight)}if(n!==`none`){let t=c<a.scrollLeft;t!==c+e.offsetWidth>a.scrollLeft+a.clientWidth&&(a.scrollLeft=n===`center`?c-a.clientWidth/2+e.offsetWidth/2:t?c:c+e.offsetWidth-a.clientWidth)}i.push(a)}}function qs(e){let t=0,n=0,r=e;for(;r;){t+=r.offsetTop,n+=r.offsetLeft;let e=r.offsetParent;if(!_o(e))break;t+=e.clientTop,n+=e.clientLeft,r=e}return{top:t,left:n}}function Js(e,t){let n=qs(e),r=qs(t);return{top:n.top-r.top-t.clientTop,left:n.left-r.left-t.clientLeft}}function Ys(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left+a+(1-r)*parseFloat(n),c=e.top+o+(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width*r:e.width,u=i?e.height*i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function Xs(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left-a-(1-r)*parseFloat(n),c=e.top-o-(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width/r:e.width,u=i?e.height/i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function Zs({element:e,keyframes:t,options:n}){return e.animate(t,n).finished}function Qs(e,t=As(e).translate,n=!0){if(n){let t=uo(e,e=>`translate`in e);if(t){let{translate:e=``}=t[0];if(typeof e==`string`){let t=zs(e);if(t)return t}}}if(t){let e=zs(t);if(e)return e}return{x:0,y:0,z:0}}var $s=new Ts(e=>setTimeout(e,0)),ec=new Map,tc=ec.clear.bind(ec);function nc(e){let t=e.ownerDocument,n=ec.get(t);if(n)return n;n=t.getAnimations(),ec.set(t,n),$s.schedule(tc);let r=n.filter(t=>lo(t.effect)&&t.effect.target===e);return ec.set(e,r),n}function rc(e,t){let n=nc(e).filter(e=>{if(lo(e.effect)){let{target:n}=e.effect;if((n&&t.isValidTarget?.call(t,n))??!0)return e.effect.getKeyframes().some(e=>{for(let n of t.properties)if(e[n])return!0})}}).map(e=>{let{effect:t,currentTime:n}=e,r=t?.getComputedTiming().duration;if(!(e.pending||e.playState===`finished`)&&typeof r==`number`&&typeof n==`number`&&n<r)return e.currentTime=r,()=>{e.currentTime=n}});if(n.length>0)return()=>n.forEach(e=>e?.())}var ic=class extends jr{constructor(e,t={}){let{frameTransform:n=Is(e),ignoreTransforms:r,getBoundingClientRect:i=fo}=t,a=rc(e,{properties:[`transform`,`translate`,`scale`,`width`,`height`],isValidTarget:t=>(t!==e||Do())&&t.contains(e)}),o=i(e),{top:s,left:c,width:l,height:u}=o,d,f=As(e),p=Bs(f),m={x:p?.scaleX??1,y:p?.scaleY??1},h=ac(e,f);a?.(),p&&(d=Xs(o,p,f.transformOrigin),(r||h)&&(s=d.top,c=d.left,l=d.width,u=d.height));let g={width:d?.width??l,height:d?.height??u};if(h&&!r&&d){let e=Ys(d,h,f.transformOrigin);s=e.top,c=e.left,l=e.width,u=e.height,m.x=h.scaleX,m.y=h.scaleY}n&&(r||(c*=n.scaleX,l*=n.scaleX,s*=n.scaleY,u*=n.scaleY),c+=n.x,s+=n.y),super(c,s,l,u),this.scale=m,this.intrinsicWidth=g.width,this.intrinsicHeight=g.height}};function ac(e,t){let n=e.getAnimations();if(!n.length)return null;let r,i,a,o=!1;for(let e of n){if(e.playState!==`running`)continue;let t=lo(e.effect)?e.effect.getKeyframes():[],n=t[t.length-1];if(!n)continue;let{transform:s,translate:c,scale:l}=n;typeof s==`string`&&s&&(r=s,o=!0),typeof c==`string`&&c&&(i=c,o=!0),typeof l==`string`&&l&&(a=l,o=!0)}return o?Bs({transform:r??t.transform,translate:i??t.translate,scale:a??t.scale}):null}function oc(e){return`style`in e&&typeof e.style==`object`&&e.style!==null&&`setProperty`in e.style&&`removeProperty`in e.style&&typeof e.style.setProperty==`function`&&typeof e.style.removeProperty==`function`}var sc=class{constructor(e){this.element=e,this.initial=new Map}set(e,t=``){let{element:n}=this;if(oc(n))for(let[r,i]of Object.entries(e)){let e=`${t}${r}`;this.initial.has(e)||this.initial.set(e,n.style.getPropertyValue(e)),n.style.setProperty(e,typeof i==`string`?i:`${i}px`)}}remove(e,t=``){let{element:n}=this;if(oc(n))for(let r of e){let e=`${t}${r}`;n.style.removeProperty(e)}}reset(){let{element:e}=this;if(oc(e)){for(let[t,n]of this.initial)e.style.setProperty(t,n);e.getAttribute(`style`)===``&&e.removeAttribute(`style`)}}};function cc(e){return e?e instanceof ho(e).Element||mo(e)&&e.nodeType===Node.ELEMENT_NODE:!1}function lc(e){if(!e)return!1;let{KeyboardEvent:t}=ho(e.target);return e instanceof t}function uc(e){if(!e)return!1;let{PointerEvent:t}=ho(e.target);return e instanceof t}function dc(e){if(!cc(e))return!1;let{tagName:t}=e;return t===`INPUT`||t===`TEXTAREA`||fc(e)}function fc(e){return e.hasAttribute(`contenteditable`)&&e.getAttribute(`contenteditable`)!==`false`}var pc={};function mc(e){let t=pc[e]==null?0:pc[e]+1;return pc[e]=t,`${e}-${t}`}var hc=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Ar.distance(t.shape.center,n),type:va.PointerIntersection,priority:_a.High}:null},gc=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=Ar.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:va.ShapeIntersection,priority:_a.Normal}}return null},_c=e=>hc(e)??gc(e),vc=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?jr.from(r.current.boundingRectangle).corners:void 0,o=jr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Ar.distance(Ar.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:va.Collision,priority:_a.Normal}},yc=Object.create,bc=Object.defineProperty,xc=Object.defineProperties,Sc=Object.getOwnPropertyDescriptor,Cc=Object.getOwnPropertyDescriptors,wc=Object.getOwnPropertySymbols,Tc=Object.prototype.hasOwnProperty,Ec=Object.prototype.propertyIsEnumerable,Dc=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Oc=e=>{throw TypeError(e)},kc=(e,t,n)=>t in e?bc(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Ac=(e,t)=>{for(var n in t||={})Tc.call(t,n)&&kc(e,n,t[n]);if(wc)for(var n of wc(t))Ec.call(t,n)&&kc(e,n,t[n]);return e},jc=(e,t)=>xc(e,Cc(t)),Mc=(e,t)=>bc(e,`name`,{value:t,configurable:!0}),Nc=(e,t)=>{var n={};for(var r in e)Tc.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&wc)for(var r of wc(e))t.indexOf(r)<0&&Ec.call(e,r)&&(n[r]=e[r]);return n},Pc=e=>[,,,yc(e?.[Dc(`metadata`)]??null)],Fc=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Ic=e=>e!==void 0&&typeof e!=`function`?Oc(`Function expected`):e,Lc=(e,t,n,r,i)=>({kind:Fc[e],name:t,metadata:r,addInitializer:e=>n._?Oc(`Already initialized`):i.push(Ic(e||null))}),Rc=(e,t)=>kc(t,Dc(`metadata`),e[3]),zc=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Bc=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=Fc[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Sc(d<4?i:{get[n](){return Z(this,a)},set[n](e){return Wc(this,a,e)}},n));d?p&&d<4&&Mc(a,(d>2?`set `:d>1?`get `:``)+n):Mc(i,n);for(var y=r.length-1;y>=0;y--)l=Lc(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Hc(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?Z:Gc)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Wc(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Ic(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?Oc(`Object expected`):(Ic(o=s.get)&&(v.get=o),Ic(o=s.set)&&(v.set=o),Ic(o=s.init)&&g.unshift(o));return d||Rc(e,i),v&&bc(i,n,v),p?d^4?a:v:i},Vc=(e,t,n)=>t.has(e)||Oc(`Cannot `+n),Hc=(e,t)=>Object(t)===t?e.has(t):Oc(`Cannot use the "in" operator on this value`),Z=(e,t,n)=>(Vc(e,t,`read from private field`),n?n.call(e):t.get(e)),Uc=(e,t,n)=>t.has(e)?Oc(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Wc=(e,t,n,r)=>(Vc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Gc=(e,t,n)=>(Vc(e,t,`access private method`),n),Kc={role:`button`,roleDescription:`draggable`},qc=`dnd-kit-description`,Jc=`dnd-kit-announcement`,Yc={draggable:`To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel.`},Xc={dragstart({operation:{source:e}}){if(e)return`Picked up draggable item ${e.id}.`},dragover({operation:{source:e,target:t}}){if(e&&e.id!==t?.id)return t?`Draggable item ${e.id} was moved over droppable target ${t.id}.`:`Draggable item ${e.id} is no longer over a droppable target.`},dragend({operation:{source:e,target:t},canceled:n}){if(e)return n?`Dragging was cancelled. Draggable item ${e.id} was dropped.`:t?`Draggable item ${e.id} was dropped over droppable target ${t.id}`:`Draggable item ${e.id} was dropped.`}};function Zc(e){let t=e.tagName.toLowerCase();return[`input`,`select`,`textarea`,`a`,`button`].includes(t)}function Qc(e,t){let n=document.createElement(`div`);return n.id=e,n.style.setProperty(`display`,`none`),n.textContent=t,n}function $c(e){let t=document.createElement(`div`);return t.id=e,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),t.setAttribute(`aria-atomic`,`true`),t.style.setProperty(`position`,`fixed`),t.style.setProperty(`width`,`1px`),t.style.setProperty(`height`,`1px`),t.style.setProperty(`margin`,`-1px`),t.style.setProperty(`border`,`0`),t.style.setProperty(`padding`,`0`),t.style.setProperty(`overflow`,`hidden`),t.style.setProperty(`clip`,`rect(0 0 0 0)`),t.style.setProperty(`clip-path`,`inset(100%)`),t.style.setProperty(`white-space`,`nowrap`),t}var el=[`dragover`,`dragmove`],tl=class extends yi{constructor(e,t){super(e);let{id:n,idPrefix:{description:r=qc,announcement:i=Jc}={},announcements:a=Xc,screenReaderInstructions:o=Yc,debounce:s=500}=t??{},c=n?`${r}-${n}`:mc(r),l=n?`${i}-${n}`:mc(i),u,d,f,p,m=(e=p)=>{f&&e&&f?.nodeValue!==e&&(f.nodeValue=e)},h=()=>Es.schedule(m),g=nl(h,s),_=Object.entries(a).map(([e,t])=>this.manager.monitor.addEventListener(e,(n,r)=>{let i=f;if(!i)return;let a=t?.(n,r);a&&i.nodeValue!==a&&(p=a,el.includes(e)?g():(h(),g.cancel()))})),v=()=>{let e=[];u?.isConnected||(u=Qc(c,o.draggable),e.push(u)),d?.isConnected||(d=$c(l),f=document.createTextNode(``),d.appendChild(f),e.push(d)),e.length>0&&document.body.append(...e)},y=new Set;function b(){for(let e of y)e()}this.registerEffect(()=>{y.clear();for(let e of this.manager.registry.draggables.value){let t=e.handle??e.element;if(t){u&&d||y.add(v),Zc(t)&&!Do()||t.hasAttribute(`tabindex`)||y.add(()=>t.setAttribute(`tabindex`,`0`)),!t.hasAttribute(`role`)&&t.tagName.toLowerCase()!==`button`&&y.add(()=>t.setAttribute(`role`,Kc.role)),t.hasAttribute(`aria-roledescription`)||y.add(()=>t.setAttribute(`aria-roledescription`,Kc.roleDescription)),t.hasAttribute(`aria-describedby`)||y.add(()=>t.setAttribute(`aria-describedby`,c));for(let n of[`aria-pressed`,`aria-grabbed`]){let r=String(e.isDragging);t.getAttribute(n)!==r&&y.add(()=>t.setAttribute(n,r))}let n=String(e.disabled);t.getAttribute(`aria-disabled`)!==n&&y.add(()=>t.setAttribute(`aria-disabled`,n))}}y.size>0&&Es.schedule(b)}),this.destroy=()=>{super.destroy(),u?.remove(),d?.remove(),_.forEach(e=>e())}}};function nl(e,t){let n,r=()=>{clearTimeout(n),n=setTimeout(e,t)};return r.cancel=()=>clearTimeout(n),r}var rl=new Map,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l=class extends (cl=bi,sl=[W],ol=[Mn],al=[Mn],il=[Mn],cl){constructor(e,t){super(e,t),zc(ul,5,this),Uc(this,fl),Uc(this,ll,new Set),Uc(this,dl,zc(ul,8,this,new Set)),zc(ul,11,this),this.registerEffect(Gc(this,fl,pl))}register(e){return Z(this,ll).add(e),()=>{Z(this,ll).delete(e)}}addRoot(e){return U(()=>{let t=new Set(this.additionalRoots);t.add(e),this.additionalRoots=t}),()=>{U(()=>{let t=new Set(this.additionalRoots);t.delete(e),this.additionalRoots=t})}}get sourceRoot(){let{source:e}=this.manager.dragOperation;return Ao(e?.element??null)}get targetRoot(){let{target:e}=this.manager.dragOperation;return Ao(e?.element??null)}get roots(){let{status:e}=this.manager.dragOperation;if(e.initializing||e.initialized){let e=[this.sourceRoot,this.targetRoot].filter(e=>e!=null);return new Set([...e,...this.additionalRoots])}return new Set}};ul=Pc(cl),ll=new WeakMap,dl=new WeakMap,fl=new WeakSet,pl=function(){let{roots:e}=this,t=[];for(let n of e)for(let e of Z(this,ll))t.push(Gc(this,fl,ml).call(this,n,e));return()=>{for(let e of t)e()}},ml=function(e,t){let n=rl.get(e);n||(n=new Map,rl.set(e,n));let r=n.get(t);if(!r){let i=go(e)?Gc(this,fl,hl).call(this,e,n,t):Gc(this,fl,gl).call(this,e,n,t);if(!i)return()=>{};r=i,n.set(t,r)}r.refCount++;let i=!1;return()=>{i||(i=!0,r.refCount--,r.refCount===0&&r.cleanup())}},hl=function(e,t,n){let r=e.createElement(`style`),{nonce:i}=this.options??{};i&&r.setAttribute(`nonce`,i),r.textContent=n,e.head.prepend(r);let a=new MutationObserver(t=>{for(let n of t)for(let t of Array.from(n.removedNodes))if(t===r){e.head.prepend(r);return}});return a.observe(e.head,{childList:!0}),{refCount:0,cleanup:()=>{a.disconnect(),r.remove(),t.delete(n),t.size===0&&rl.delete(e)}}},gl=function(e,t,n){`adoptedStyleSheets`in e&&Array.isArray(e.adoptedStyleSheets);let{CSSStyleSheet:r}=e.ownerDocument.defaultView??{};if(!r)return null;let i=new r;return i.replaceSync(n),e.adoptedStyleSheets.push(i),{refCount:0,cleanup:()=>{if(ko(e)&&e.host?.isConnected){let t=e.adoptedStyleSheets.indexOf(i);t!==-1&&e.adoptedStyleSheets.splice(t,1)}t.delete(n),t.size===0&&rl.delete(e)}}},Bc(ul,4,`additionalRoots`,sl,_l,dl),Bc(ul,2,`sourceRoot`,ol,_l),Bc(ul,2,`targetRoot`,al,_l),Bc(ul,2,`roots`,il,_l),Rc(ul,_l),_l.configure=pi(_l);var vl=_l,yl=class extends yi{constructor(e,t){super(e,t),this.manager=e;let{cursor:n=`grabbing`}=t??{},r=e.registry.plugins.get(vl)?.register(`* { cursor: ${n} !important; }`);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}}},bl=`data-dnd-`,xl=`${bl}dropping`,Sl=`--dnd-`,Cl=`${bl}dragging`,wl=`${bl}placeholder`,Tl=[Cl,wl,`popover`,`aria-pressed`,`aria-grabbing`],El=[`view-transition-name`],Dl=`
  :is(:root,:host) [${Cl}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${Sl}top, 0px) !important;
    left: var(${Sl}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${Sl}width, auto);
    max-width: var(${Sl}width, auto);
    height: var(${Sl}height, auto);
    max-height: var(${Sl}height, auto);
    transform: var(${Sl}transform, none) !important;
    transition: var(${Sl}transition) !important;
  }

  :is(:root,:host) [${wl}] {
    transition: none;
  }

  :is(:root,:host) [${wl}='hidden'] {
    visibility: hidden;
  }

  [${Cl}] * {
    pointer-events: none !important;
  }

  [${Cl}]:not([${xl}]) {
    translate: var(${Sl}translate) !important;
  }

  [${Cl}][style*='${Sl}scale'] {
    scale: var(${Sl}scale) !important;
    transform-origin: var(${Sl}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${Cl}][popover]) {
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
  [${Cl}]::backdrop, [${bl}overlay]:not([${Cl}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g,` `).replace(/\s+/g,` `).trim();function Ol(e,t=`hidden`){return U(()=>{let{element:n,manager:r}=e;if(!n||!r)return;let i=kl(n,r.registry.droppables),a=[],o=Mo(n),{remove:s}=o;return Al(i,o,a),jl(o,t),o.remove=()=>{a.forEach(e=>e()),s.call(o)},o})}function kl(e,t){let n=new Map;for(let r of t)if(r.element&&(e===r.element||e.contains(r.element))){let e=`${bl}${mc(`dom-id`)}`;r.element.setAttribute(e,``),n.set(r,e)}return n}function Al(e,t,n){for(let[r,i]of e){if(!r.element)continue;let e=`[${i}]`,a=t.matches(e)?t:t.querySelector(e);if(r.element.removeAttribute(i),!a)continue;let o=r.element;r.proxy=a,a.removeAttribute(i),Lo.set(o,a),n.push(()=>{Lo.delete(o),r.proxy=void 0})}}function jl(e,t=`hidden`){e.setAttribute(`inert`,`true`),e.setAttribute(`tab-index`,`-1`),e.setAttribute(`aria-hidden`,`true`),e.setAttribute(wl,t)}function Ml(e,t){return e===t||Bo(e)===Bo(t)}function Nl(e){let{target:t}=e;`newState`in e&&e.newState===`closed`&&cc(t)&&t.hasAttribute(`popover`)&&requestAnimationFrame(()=>bs(t))}function Pl(e){return e.tagName===`TR`}function Fl(e,t,n){let r=new MutationObserver(r=>{let i=!1;for(let n of r){if(n.target!==e){i=!0;continue}if(n.type!==`attributes`)continue;let r=n.attributeName;if(r.startsWith(`aria-`)||Tl.includes(r))continue;let a=e.getAttribute(r);if(r===`style`){if(oc(e)&&oc(t)){let n=e.style;for(let e of Array.from(t.style))n.getPropertyValue(e)===``&&t.style.removeProperty(e);for(let e of Array.from(n)){if(El.includes(e)||e.startsWith(Sl))continue;let r=n.getPropertyValue(e);t.style.setProperty(e,r)}}}else a===null?t.removeAttribute(r):t.setAttribute(r,a)}i&&n&&t.replaceChildren(...e.cloneNode(!0).childNodes)});return r.observe(e,{attributes:!0,subtree:!0,childList:!0}),r}function Il(e,t,n){let r=new MutationObserver(r=>{for(let i of r)if(i.addedNodes.length!==0)for(let r of Array.from(i.addedNodes)){if(r.contains(e)&&e.nextElementSibling!==t){e.insertAdjacentElement(`afterend`,t),bs(n);return}if(r.contains(t)&&t.previousElementSibling!==e){t.insertAdjacentElement(`beforebegin`,e),bs(n);return}}e.isConnected&&t.isConnected&&e.nextElementSibling!==t&&(e.insertAdjacentElement(`afterend`,t),bs(n))});return r.observe(e.ownerDocument.body,{childList:!0,subtree:!0}),r}function Ll(e){return new ResizeObserver(()=>{var t;let n=new ic(e.placeholder,{frameTransform:e.frameTransform,ignoreTransforms:!0}),r=e.transformOrigin??{x:1,y:1},i=(e.width-n.width)*r.x+e.delta.x,a=(e.height-n.height)*r.y+e.delta.y,o=Oo();if(e.styles.set({width:n.width-e.widthOffset,height:n.height-e.heightOffset,top:e.top+a+o.y,left:e.left+i+o.x},Sl),(t=e.getElementMutationObserver())==null||t.takeRecords(),Pl(e.element)&&Pl(e.placeholder)){let t=Array.from(e.element.cells),n=Array.from(e.placeholder.cells);e.getSavedCellWidths()||e.setSavedCellWidths(t.map(e=>e.style.width));for(let[e,r]of t.entries()){let t=n[e];r.style.width=`${t.getBoundingClientRect().width}px`}}let s=e.getTranslate()??{x:0,y:0},c=e.left+i+o.x+s.x,l=e.top+a+o.y+s.y,u=n.width-e.widthOffset,d=n.height-e.heightOffset,f=e.frameTransform;e.dragOperation.shape=new jr(c*f.scaleX+f.x,l*f.scaleY+f.y,u*f.scaleX,d*f.scaleY)})}var Rl=250,zl=`ease`;function Bl(e){var t;let{animation:n}=e;if(typeof n==`function`){let t=n({source:e.source,element:e.element,feedbackElement:e.feedbackElement,placeholder:e.placeholder,translate:e.translate,moved:e.moved});Promise.resolve(t).then(()=>{e.cleanup(),requestAnimationFrame(e.restoreFocus)});return}let{duration:r=Rl,easing:i=zl}=n??{};bs(e.feedbackElement);let[,a]=uo(e.feedbackElement,e=>`translate`in e)??[];a?.pause();let o=e.placeholder??e.element,s={frameTransform:Ml(e.feedbackElement,o)?null:void 0},c=new ic(e.feedbackElement,s),l=zs(As(e.feedbackElement).translate)??e.translate,u=new ic(o,s),d=jr.delta(c,u,e.alignment),f={x:l.x-d.x,y:l.y-d.y},p=Math.round(c.intrinsicHeight)===Math.round(u.intrinsicHeight)?{}:{minHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`],maxHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`]},m=Math.round(c.intrinsicWidth)===Math.round(u.intrinsicWidth)?{}:{minWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`],maxWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`]};e.styles.set({transition:e.transition},Sl),e.feedbackElement.setAttribute(xl,``),(t=e.getElementMutationObserver())==null||t.takeRecords(),Zs({element:e.feedbackElement,keyframes:jc(Ac(Ac({},p),m),{translate:[`${l.x}px ${l.y}px 0`,`${f.x}px ${f.y}px 0`]}),options:{duration:jo(ho(e.feedbackElement))?0:e.moved||e.feedbackElement!==e.element?r:0,easing:i}}).then(()=>{e.feedbackElement.removeAttribute(xl),a?.finish(),e.cleanup(),requestAnimationFrame(e.restoreFocus)})}var Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl=class extends (Hl=yi,Vl=[W],Hl){constructor(e,t){super(e,t),Uc(this,Gl),Uc(this,Wl,zc(Ul,8,this)),zc(Ul,11,this),this.state={initial:{},current:{}};let n=e.registry.plugins.get(vl),r=n?.register(Dl);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}this.registerEffect(Gc(this,Gl,Kl).bind(this,n)),this.registerEffect(Gc(this,Gl,ql))}};Ul=Pc(Hl),Wl=new WeakMap,Gl=new WeakSet,Kl=function(e){let{overlay:t}=this;if(!t||!e)return;let n=Ao(t);if(n)return e.addRoot(n)},ql=function(){let{state:e,manager:t,options:n}=this,{dragOperation:r}=t,{position:i,source:a,status:o}=r;if(o.idle){e.current={},e.initial={};return}if(!a)return;let{element:s}=a,c=a.pluginConfig(Jl),l=c?.feedback??n?.feedback??`default`,u=typeof l==`function`?l(a,t):l;if(!s||u===`none`||!o.initialized||o.initializing)return;let{initial:d}=e,f=this.overlay??s,p=Is(f),m=Is(s),h=!Ml(s,f),g=new ic(s,{frameTransform:h?m:null,ignoreTransforms:!h}),_={x:m.scaleX/p.scaleX,y:m.scaleY/p.scaleY},{width:v,height:y,top:b,left:x}=g;h&&(v/=_.x,y/=_.y);let S=new sc(f),C=As(s),{transition:w,translate:T,boxSizing:E,paddingBlockStart:ee,paddingBlockEnd:D,paddingInlineStart:O,paddingInlineEnd:te,borderInlineStartWidth:ne,borderInlineEndWidth:k,borderBlockStartWidth:re,borderBlockEndWidth:A}=C,j=w.split(`,`).filter(e=>!/^\s*(transform|translate|scale)\b/.test(e)).join(`,`),ie=Bs(C),ae=C.transform,oe=u===`clone`,se=E===`content-box`,M=se?parseInt(O)+parseInt(te)+parseInt(ne)+parseInt(k):0,ce=se?parseInt(ee)+parseInt(D)+parseInt(re)+parseInt(A):0,le=u!==`move`&&!this.overlay?Ol(a,oe?`clone`:`hidden`):null,ue=U(()=>lc(t.dragOperation.activatorEvent));if(!d.translate){if(this.overlay&&ie)d.translate={x:ie.x,y:ie.y};else if(T!==`none`){let e=zs(T);e&&(d.translate=e)}}if(!d.transformOrigin){let e=U(()=>i.current),t=x+(ie?.x??0),n=b+(ie?.y??0);d.transformOrigin={x:(e.x-t*p.scaleX-p.x)/(v*p.scaleX),y:(e.y-n*p.scaleY-p.y)/(y*p.scaleY)}}let{transformOrigin:de}=d,fe=b*p.scaleY+p.y,pe=x*p.scaleX+p.x;if(!d.coordinates&&(d.coordinates={x:pe,y:fe},_.x!==1||_.y!==1)){let{scaleX:e,scaleY:t}=m,{x:n,y:r}=de;d.coordinates.x+=(v*e-v)*n,d.coordinates.y+=(y*t-y)*r}d.dimensions||={width:v,height:y},d.frameTransform||=p;let me={x:d.coordinates.x-pe,y:d.coordinates.y-fe},he={width:(d.dimensions.width*d.frameTransform.scaleX-v*p.scaleX)*de.x,height:(d.dimensions.height*d.frameTransform.scaleY-y*p.scaleY)*de.y},ge={x:me.x/p.scaleX+he.width,y:me.y/p.scaleY+he.height},_e={left:x+ge.x,top:b+ge.y};f.setAttribute(Cl,`true`);let ve=U(()=>r.transform),ye=d.translate??{x:0,y:0},be=ve.x*p.scaleX+ye.x,xe=ve.y*p.scaleY+ye.y,Se=Oo();S.set({width:v-M,height:y-ce,top:_e.top+Se.y,left:_e.left+Se.x,translate:`${be}px ${xe}px 0`,transform:this.overlay?`none`:ae,transition:j?`${j}, translate 0ms linear`:`translate 0ms linear`,scale:h?`${_.x} ${_.y}`:``,"transform-origin":`${de.x*100}% ${de.y*100}%`},Sl),le&&(s.insertAdjacentElement(`afterend`,le),n?.rootElement&&(typeof n.rootElement==`function`?n.rootElement(a):n.rootElement).appendChild(s)),ys(f)&&(f.hasAttribute(`popover`)||f.setAttribute(`popover`,`manual`),bs(f),f.addEventListener(`beforetoggle`,Nl));let Ce,we,Te,Ee=Ll({placeholder:le,element:s,feedbackElement:f,frameTransform:p,transformOrigin:de,width:v,height:y,top:b,left:x,widthOffset:M,heightOffset:ce,delta:ge,styles:S,dragOperation:r,getTranslate:()=>e.current.translate,getElementMutationObserver:()=>Ce,getSavedCellWidths:()=>Te,setSavedCellWidths:e=>{Te=e}}),De=new ic(f);U(()=>r.shape=De);let Oe=ho(f),ke=e=>{this.manager.actions.stop({event:e})},Ae=jo(Oe);ue&&Oe.addEventListener(`resize`,ke),U(()=>a.status)===`idle`&&requestAnimationFrame(()=>a.status=`dragging`),le&&(Ee.observe(le),Ce=Fl(s,le,oe),we=Il(s,le,f));let je=t.dragOperation.source?.id,Me=()=>{if(!ue||je==null)return;let e=t.registry.draggables.get(je),n=e?.handle??e?.element;_o(n)&&n.focus()},Ne=()=>{if(Ce?.disconnect(),we?.disconnect(),Ee.disconnect(),Oe.removeEventListener(`resize`,ke),ys(f)&&(f.removeEventListener(`beforetoggle`,Nl),f.removeAttribute(`popover`)),f.removeAttribute(Cl),S.reset(),Te&&Pl(s)){let e=Array.from(s.cells);for(let[t,n]of e.entries())n.style.width=Te[t]??``}a.status=`idle`;let t=e.current.translate!=null,n=r.status.dragging;le&&(!n&&t||le.parentElement!==f.parentElement)&&f.isConnected&&le.replaceWith(f),le?.remove()},Pe=n?.dropAnimation,Fe=this,Ie=Pn(()=>{let{transform:t,status:i}=r;if((t.x||t.y||e.current.translate)&&i.dragging){let i=d.translate??{x:0,y:0},a={x:t.x/p.scaleX+i.x,y:t.y/p.scaleY+i.y},o=e.current.translate,s=U(()=>r.modifiers),c=U(()=>r.shape?.current),l=n?.keyboardTransition,u=ue&&!Ae&&l!==null?`${l?.duration??250}ms ${l?.easing??`cubic-bezier(0.25, 1, 0.5, 1)`}`:`0ms linear`;if(S.set({transition:j?`${j}, translate ${u}`:`translate ${u}`,translate:`${a.x}px ${a.y}px 0`},Sl),Ce?.takeRecords(),c&&c!==De&&o&&!s.length){let e=Ar.delta(a,o);r.shape=jr.from(c.boundingRectangle).translate(e.x*p.scaleX,e.y*p.scaleY)}else r.shape=new ic(f);e.current.translate=a}},function(){if(r.status.dropped){this.dispose(),a.status=`dropping`;let n=c?.dropAnimation===void 0?Fe.dropAnimation===void 0?Pe:Fe.dropAnimation:c.dropAnimation,r=e.current.translate,i=r!=null;if(!r&&s!==f&&(r={x:0,y:0}),!r||n===null){Ne();return}t.renderer.rendering.then(()=>{Bl({source:a,element:s,feedbackElement:f,placeholder:le,translate:r,moved:i,transition:w,alignment:a.alignment,styles:S,animation:n??void 0,getElementMutationObserver:()=>Ce,cleanup:Ne,restoreFocus:Me})})}});return()=>{Ne(),Ie()}},Bc(Ul,4,`overlay`,Vl,Jl,Wl),Rc(Ul,Jl),Jl.configure=pi(Jl);var Yl=Jl,Xl=!0,Zl=!1,Ql,$l,eu=[W],tu=Hs.Forward,nu,ru,iu;$l=(Ql=[W],Hs.Reverse);var au=class{constructor(){Uc(this,ru,zc(nu,8,this,Xl)),zc(nu,11,this),Uc(this,iu,zc(nu,12,this,Xl)),zc(nu,15,this)}isLocked(e){return e===Hs.Idle?!1:e==null?this[Hs.Forward]===Xl&&this[Hs.Reverse]===Xl:this[e]===Xl}unlock(e){e!==Hs.Idle&&(this[e]=Zl)}};nu=Pc(null),ru=new WeakMap,iu=new WeakMap,Bc(nu,4,tu,eu,au,ru),Bc(nu,4,$l,Ql,au,iu),Rc(nu,au);var ou=[Hs.Forward,Hs.Reverse],su=class{constructor(){this.x=new au,this.y=new au}isLocked(){return this.x.isLocked()&&this.y.isLocked()}},cu=class extends yi{constructor(e){super(e);let t=Gt(new su),n=null;this.signal=t,tn(()=>{let{status:r}=e.dragOperation;if(!r.initialized){n=null,t.value=new su;return}let{delta:i}=e.dragOperation.position;if(n){let e={x:lu(i.x,n.x),y:lu(i.y,n.y)},r=t.peek();V(()=>{for(let t of Vr)for(let n of ou)e[t]===n&&r[t].unlock(n);t.value=r})}n=i})}get current(){return this.signal.peek()}};function lu(e,t){return Math.sign(e-t)}var uu,du,fu,pu,mu,hu,gu=class extends (du=bi,uu=[W],du){constructor(e){super(e),Uc(this,pu,zc(fu,8,this,!1)),zc(fu,11,this),Uc(this,mu),Uc(this,hu,()=>{if(!Z(this,mu))return;let{element:e,by:t}=Z(this,mu);t.y&&(e.scrollTop+=t.y),t.x&&(e.scrollLeft+=t.x)}),this.scroll=(e,t)=>{if(this.disabled)return!1;let n=this.getScrollableElements();if(!n)return Wc(this,mu,void 0),!1;let{position:r}=this.manager.dragOperation,i=r?.current;if(i){let{by:r}=e??{},a=r?{x:_u(r.x),y:_u(r.y)}:void 0,o=a?void 0:this.scrollIntentTracker.current;if(o?.isLocked())return!1;for(let e of n){let n=ws(e,r);if(n.x||n.y){let{speed:n,direction:s}=Gs(e,i,a,t?.acceleration,t?.threshold);if(o)for(let e of Vr)o[e].isLocked(s[e])&&(n[e]=0,s[e]=0);if(s.x||s.y){let{x:t,y:i}=r??s,a=t*n.x,o=i*n.y;if(a||o){let t=Z(this,mu)?.by;if(this.autoScrolling&&t&&(t.x&&!a||t.y&&!o))continue;return Wc(this,mu,{element:e,by:{x:a,y:o}}),Es.schedule(Z(this,hu)),!0}}}}}return Wc(this,mu,void 0),!1};let t=null,n=null,r=An(()=>{let{position:n,source:r}=e.dragOperation;if(!n)return null;let i=Fo(Ao(r?.element),n.current);return i&&(t=i),i??t}),i=An(()=>{let t=r.value,{documentElement:i}=yo(t);if(!t||t===i){let{target:t}=e.dragOperation,r=t?.element;if(r){let e=Fs(r,{excludeElement:!1});return n=e,e}}if(t){let e=Fs(t,{excludeElement:!1});return this.autoScrolling&&n&&e.size<n?.size?n:(n=e,e)}return n=null,null},jn);this.getScrollableElements=()=>i.value,this.scrollIntentTracker=new cu(e),this.destroy=e.monitor.addEventListener(`dragmove`,t=>{!this.disabled&&!t.defaultPrevented&&lc(e.dragOperation.activatorEvent)&&t.by&&this.scroll({by:t.by})&&t.preventDefault()})}};fu=Pc(du),pu=new WeakMap,mu=new WeakMap,hu=new WeakMap,Bc(fu,4,`autoScrolling`,uu,gu,pu),Rc(fu,gu);function _u(e){return e>0?Hs.Forward:e<0?Hs.Reverse:Hs.Idle}var vu=new class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}}(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),yu=10,bu=class extends yi{constructor(e,t){super(e,t);let n=e.registry.plugins.get(gu);if(!n)throw Error(`AutoScroller plugin depends on Scroller plugin`);this.destroy=tn(()=>{if(this.disabled)return;let{position:t,status:r}=e.dragOperation;if(r.dragging){let e={acceleration:this.options?.acceleration,threshold:typeof this.options?.threshold==`number`?{x:this.options.threshold,y:this.options.threshold}:this.options?.threshold};if(n.scroll(void 0,e)){n.autoScrolling=!0;let t=setInterval(()=>vu.schedule(()=>n.scroll(void 0,e)),yu);return()=>{clearInterval(t)}}n.autoScrolling=!1}})}};bu.configure=pi(bu);var xu=bu,Su={capture:!0,passive:!0},Cu,wu=class extends bi{constructor(e){super(e),Uc(this,Cu),this.handleScroll=()=>{Z(this,Cu)??Wc(this,Cu,setTimeout(()=>{this.manager.collisionObserver.forceUpdate(!1),Wc(this,Cu,void 0)},50))};let{dragOperation:t}=this.manager;this.destroy=tn(()=>{if(t.status.dragging){let e=t.source?.element?.ownerDocument??document;return e.addEventListener(`scroll`,this.handleScroll,Su),()=>{e.removeEventListener(`scroll`,this.handleScroll,Su)}}})}};Cu=new WeakMap;var Tu=`* { user-select: none !important; -webkit-user-select: none !important; }`,Eu=class extends yi{constructor(e){super(e),this.manager=e;let t=e.registry.plugins.get(vl)?.register(Tu);if(this.destroy=tn(()=>{let{dragOperation:e}=this.manager;if(e.status.initialized)return Du(),document.addEventListener(`selectionchange`,Du,{capture:!0}),()=>{document.removeEventListener(`selectionchange`,Du,{capture:!0})}}),t){let e=this.destroy.bind(this);this.destroy=()=>{t(),e()}}}};function Du(){var e;(e=document.getSelection())==null||e.removeAllRanges()}var Ou=Object.freeze({offset:10,keyboardCodes:{start:[`Space`,`Enter`],cancel:[`Escape`],end:[`Space`,`Enter`,`Tab`],up:[`ArrowUp`],down:[`ArrowDown`],left:[`ArrowLeft`],right:[`ArrowRight`]},preventActivation(e,t){let n=t.handle??t.element;return e.target!==n}}),ku,Au=class extends Aa{constructor(e,t){super(e),this.manager=e,this.options=t,Uc(this,ku,[]),this.listeners=new zo,this.handleSourceKeyDown=(e,t,n)=>{if(this.disabled||e.defaultPrevented||!cc(e.target)||t.disabled)return;let{keyboardCodes:r=Ou.keyboardCodes,preventActivation:i=Ou.preventActivation}=n??{};r.start.includes(e.code)&&this.manager.dragOperation.status.idle&&(i?.(e,t)||this.handleStart(e,t,n))}}bind(e,t=this.options){return tn(()=>{let n=e.handle??e.element,r=n=>{lc(n)&&this.handleSourceKeyDown(n,e,t)};if(n)return n.addEventListener(`keydown`,r),()=>{n.removeEventListener(`keydown`,r)}})}handleStart(e,t,n){let{element:r}=t;if(!r)throw Error(`Source draggable does not have an associated element`);e.preventDefault(),e.stopImmediatePropagation(),Ks(r);let{center:i}=new ic(r);if(this.manager.actions.start({event:e,coordinates:{x:i.x,y:i.y},source:t}).signal.aborted)return this.cleanup();this.sideEffects();let a=yo(r),o=[this.listeners.bind(a,[{type:`keydown`,listener:e=>this.handleKeyDown(e,t,n),options:{capture:!0}}])];Z(this,ku).push(...o)}handleKeyDown(e,t,n){let{keyboardCodes:r=Ou.keyboardCodes}=n??{};if(Mu(e,[...r.end,...r.cancel])){e.preventDefault();let t=Mu(e,r.cancel);this.handleEnd(e,t)}else Mu(e,r.up)?this.handleMove(`up`,e):Mu(e,r.down)&&this.handleMove(`down`,e),Mu(e,r.left)?this.handleMove(`left`,e):Mu(e,r.right)&&this.handleMove(`right`,e)}handleEnd(e,t){this.manager.actions.stop({event:e,canceled:t}),this.cleanup()}handleMove(e,t){let{shape:n}=this.manager.dragOperation,r=t.shiftKey?5:1,i={x:0,y:0},a=this.options?.offset??Ou.offset;if(typeof a==`number`&&(a={x:a,y:a}),n){switch(e){case`up`:i={x:0,y:-a.y*r};break;case`down`:i={x:0,y:a.y*r};break;case`left`:i={x:-a.x*r,y:0};break;case`right`:i={x:a.x*r,y:0}}(i.x||i.y)&&(t.preventDefault(),this.manager.actions.move({event:t,by:i}))}}sideEffects(){let e=this.manager.registry.plugins.get(xu);e?.disabled===!1&&(e.disable(),Z(this,ku).push(()=>{e.enable()}))}cleanup(){Z(this,ku).forEach(e=>e()),Wc(this,ku,[])}destroy(){this.cleanup(),this.listeners.clear()}};ku=new WeakMap,Au.configure=pi(Au),Au.defaults=Ou;var ju=Au;function Mu(e,t){return t.includes(e.code)}var Nu,Pu=class extends Na{constructor(){super(...arguments),Uc(this,Nu)}onEvent(e){switch(e.type){case`pointerdown`:Wc(this,Nu,wo(e));break;case`pointermove`:if(!Z(this,Nu))return;let{x:t,y:n}=wo(e),r={x:t-Z(this,Nu).x,y:n-Z(this,Nu).y},{tolerance:i}=this.options;if(i&&zr(r,i)){this.abort();return}zr(r,this.options.value)&&this.activate(e);break;case`pointerup`:this.abort()}}abort(){Wc(this,Nu,void 0)}};Nu=new WeakMap;var Fu,Iu,Lu=class extends Na{constructor(){super(...arguments),Uc(this,Fu),Uc(this,Iu)}onEvent(e){switch(e.type){case`pointerdown`:Wc(this,Iu,wo(e)),Wc(this,Fu,setTimeout(()=>this.activate(e),this.options.value));break;case`pointermove`:if(!Z(this,Iu))return;let{x:t,y:n}=wo(e);zr({x:t-Z(this,Iu).x,y:n-Z(this,Iu).y},this.options.tolerance)&&this.abort();break;case`pointerup`:this.abort()}}abort(){Z(this,Fu)&&(clearTimeout(Z(this,Fu)),Wc(this,Iu,void 0),Wc(this,Fu,void 0))}};Fu=new WeakMap,Iu=new WeakMap;var Ru=class{};Ru.Delay=Lu,Ru.Distance=Pu;var zu=Object.freeze({activationConstraints(e,t){let{pointerType:n,target:r}=e;if(n!==`mouse`||!cc(r)||t.handle!==r&&!t.handle?.contains(r))return n===`touch`?[new Ru.Delay({value:250,tolerance:5})]:dc(r)&&!e.defaultPrevented?[new Ru.Delay({value:200,tolerance:0})]:[new Ru.Delay({value:200,tolerance:10}),new Ru.Distance({value:5})]},preventActivation(e,t){let{target:n}=e;return n===t.element||n===t.handle||!cc(n)||t.handle?.contains(n)?!1:Ro(n)}}),Bu,Vu=class extends Aa{constructor(e,t){super(e),this.manager=e,this.options=t,Uc(this,Bu,new Set),this.listeners=new zo,this.latest={event:void 0,coordinates:void 0},this.handleMove=()=>{let{event:e,coordinates:t}=this.latest;e&&t&&this.manager.actions.move({event:e,to:t})},this.handleCancel=this.handleCancel.bind(this),this.handlePointerUp=this.handlePointerUp.bind(this),this.handleKeyDown=this.handleKeyDown.bind(this)}activationConstraints(e,t,n=this.options){let{activationConstraints:r=zu.activationConstraints}=n??{};return typeof r==`function`?r(e,t):r}bind(e,t=this.options){return tn(()=>{let n=new AbortController,{signal:r}=n,i=n=>{uc(n)&&this.handlePointerDown(n,e,t)},a=[e.handle??e.element];t?.activatorElements&&(a=Array.isArray(t.activatorElements)?t.activatorElements:t.activatorElements(e));for(let e of a)e&&(qu(e.ownerDocument.defaultView),e.addEventListener(`pointerdown`,i,{signal:r}));return()=>n.abort()})}handlePointerDown(e,t,n){if(this.disabled||!e.isPrimary||e.button!==0||!cc(e.target)||t.disabled||Uu(e)||!this.manager.dragOperation.status.idle)return;let{preventActivation:r=zu.preventActivation}=n??{};if(r?.(e,t))return;let{target:i}=e,a=_o(i)&&i.draggable&&i.getAttribute(`draggable`)===`true`,o=Is(t.element),{x:s,y:c}=wo(e);this.initialCoordinates={x:s*o.scaleX+o.x,y:c*o.scaleY+o.y};let l=this.activationConstraints(e,t,n);e.sensor=this;let u=new ja(l,e=>this.handleStart(t,e));u.signal.onabort=()=>this.handleCancel(e),u.onEvent(e),this.controller=u;let d=Eo(),f=this.listeners.bind(d,[{type:`pointermove`,listener:e=>this.handlePointerMove(e,t)},{type:`pointerup`,listener:this.handlePointerUp,options:{capture:!0}},{type:`pointercancel`,listener:this.handleCancel},{type:`dragstart`,listener:a?this.handleCancel:Wu,options:{capture:!0}}]);Z(this,Bu).add(()=>{f(),this.initialCoordinates=void 0})}handlePointerMove(e,t){var n;if(this.controller?.activated===!1)(n=this.controller)==null||n.onEvent(e);else if(this.manager.dragOperation.status.dragging){let n=wo(e),r=Is(t.element);n.x=n.x*r.scaleX+r.x,n.y=n.y*r.scaleY+r.y,e.preventDefault(),e.stopPropagation(),this.latest.event=e,this.latest.coordinates=n,Es.schedule(this.handleMove)}}handlePointerUp(e){let{status:t}=this.manager.dragOperation;if(!t.idle){e.preventDefault(),e.stopPropagation();let n=!t.initialized;this.manager.actions.stop({event:e,canceled:n})}this.cleanup()}handleKeyDown(e){e.key===`Escape`&&(e.preventDefault(),this.handleCancel(e))}handleStart(e,t){let{manager:n,initialCoordinates:r}=this;if(!r||!n.dragOperation.status.idle||t.defaultPrevented)return;if(n.actions.start({coordinates:r,event:t,source:e}).signal.aborted)return this.cleanup();t.preventDefault();let i=yo(t.target).body;try{i.setPointerCapture(t.pointerId)}catch{this.handleCancel(t);return}let a=cc(t.target)?[t.target,i]:i,o=this.listeners.bind(a,[{type:`touchmove`,listener:Wu,options:{passive:!1}},{type:`click`,listener:Wu},{type:`contextmenu`,listener:Wu},{type:`keydown`,listener:this.handleKeyDown}]);Z(this,Bu).add(o)}handleCancel(e){let{dragOperation:t}=this.manager;t.status.initialized&&this.manager.actions.stop({event:e,canceled:!0}),this.cleanup()}cleanup(){let{controller:e}=this;this.controller=void 0,e&&!e.signal.aborted&&e.abort(),this.latest={event:void 0,coordinates:void 0},Z(this,Bu).forEach(e=>e()),Z(this,Bu).clear()}destroy(){this.cleanup(),this.listeners.clear()}};Bu=new WeakMap,Vu.configure=pi(Vu),Vu.defaults=zu;var Hu=Vu;function Uu(e){return`sensor`in e}function Wu(e){e.preventDefault()}function Gu(){}var Ku=new WeakSet;function qu(e){e&&!Ku.has(e)&&(e.addEventListener(`touchmove`,Gu,{capture:!1,passive:!1}),Ku.add(e))}var Ju={modifiers:[],plugins:[tl,xu,yl,Yl,Eu],sensors:[Hu,ju]},Yu=class extends ro{constructor(e={}){let t=no(e.plugins,Ju.plugins),n=no(e.sensors,Ju.sensors),r=no(e.modifiers,Ju.modifiers);super(jc(Ac({},e),{plugins:[wu,gu,vl,...t],sensors:n,modifiers:r}))}},Xu,Zu,Qu,$u,ed,td,nd=class extends (Qu=Qi,Zu=[W],Xu=[W],Qu){constructor(e,t){var n=e,{element:r,effects:i=()=>[],handle:a}=n,o=Nc(n,[`element`,`effects`,`handle`]);super(Ac({effects:()=>[...i(),()=>{let{manager:e}=this;if(!e)return;let t=(this.sensors?.map(mi)??[...e.sensors]).map(t=>{let n=t instanceof Aa?t:e.registry.register(t.plugin),r=t instanceof Aa?void 0:t.options;return n.bind(this,r)});return function(){t.forEach(e=>e())}}]},o),t),Uc(this,ed,zc($u,8,this)),zc($u,11,this),Uc(this,td,zc($u,12,this)),zc($u,15,this),this.element=r,this.handle=a}};$u=Pc(Qu),ed=new WeakMap,td=new WeakMap,Bc($u,4,`handle`,Zu,nd,ed),Bc($u,4,`element`,Xu,nd,td),Rc($u,nd);var rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd=class extends (ad=fa,id=[W],rd=[W],ad){constructor(e,t){var n=e,{element:r,effects:i=()=>[]}=n,a=Nc(n,[`element`,`effects`]);let{collisionDetector:o=_c}=a,s=e=>{let{manager:t,element:n}=this;if(!n||e===null){this.shape=void 0;return}if(!t)return;let r=new ic(n),i=U(()=>this.shape);return r&&i?.equals(r)?i:(this.shape=r,r)},c=Gt(!1);super(jc(Ac({},a),{collisionDetector:o,effects:()=>[...i(),()=>{let{element:e,manager:t}=this;if(!t)return;let{dragOperation:n}=t,{source:r}=n;c.value=!!(r&&n.status.initialized&&e&&!this.disabled&&this.accepts(r))},()=>{let{element:e}=this;if(c.value&&e){let t=new vs(e,s);return()=>{t.disconnect(),this.shape=void 0}}},()=>{if(this.manager?.dragOperation.status.initialized)return()=>{this.shape=void 0}}]}),t),Uc(this,dd),Uc(this,sd,zc(od,8,this)),zc(od,11,this),Uc(this,fd,zc(od,12,this)),zc(od,15,this),this.element=r,this.refreshShape=()=>s()}set element(e){Wc(this,dd,e,ud)}get element(){return this.proxy??Z(this,dd,ld)}};od=Pc(ad),sd=new WeakMap,dd=new WeakSet,fd=new WeakMap,cd=Bc(od,20,`#element`,id,dd,sd),ld=cd.get,ud=cd.set,Bc(od,4,`proxy`,rd,pd,fd),Rc(od,pd);function md(e){return typeof e==`object`&&!!e&&`current`in e}function hd(e){if(e!=null)return md(e)?e.current??void 0:e}var gd=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0?z.useLayoutEffect:z.useEffect;function _d(){let e=(0,z.useState)(0)[1];return(0,z.useCallback)(()=>{e(e=>e+1)},[e])}function vd(e,t){let n=(0,z.useRef)(new Map),r=_d();return gd(()=>{if(!e)n.current.clear();else return tn(()=>{let i=!1,a=!1;for(let r of n.current){let[o]=r,s=U(()=>r[1]),c=e[o];s!==c&&(i=!0,n.current.set(o,c),a=t?.(o,s,c)??!1)}i&&(a?queueMicrotask(()=>(0,St.flushSync)(r)):r())})},[e]),(0,z.useMemo)(()=>e&&new Proxy(e,{get(e,t){let r=e[t];return n.current.set(t,r),r}}),[e])}function yd(e,t){e()}function bd(e){let t=(0,z.useRef)(e);return gd(()=>{t.current=e},[e]),t}function Q(e,t,n=z.useEffect,r=Object.is){let i=(0,z.useRef)(e);n(()=>{let n=i.current;r(e,n)||(i.current=e,t(e,n))},[t,e])}function xd(e,t){let n=(0,z.useRef)(hd(e));gd(()=>{let r=hd(e);r!==n.current&&(n.current=r,t(r))})}var Sd=Object.defineProperty,Cd=Object.defineProperties,wd=Object.getOwnPropertyDescriptors,Td=Object.getOwnPropertySymbols,Ed=Object.prototype.hasOwnProperty,Dd=Object.prototype.propertyIsEnumerable,Od=(e,t,n)=>t in e?Sd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,kd=(e,t)=>{for(var n in t||={})Ed.call(t,n)&&Od(e,n,t[n]);if(Td)for(var n of Td(t))Dd.call(t,n)&&Od(e,n,t[n]);return e},Ad=(e,t)=>Cd(e,wd(t)),jd=(e,t)=>{var n={};for(var r in e)Ed.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Td)for(var r of Td(e))t.indexOf(r)<0&&Dd.call(e,r)&&(n[r]=e[r]);return n},Md=new Yu,Nd=(0,z.createContext)(Md),Pd=(0,z.memo)((0,z.forwardRef)(({children:e},t)=>{let[n,r]=(0,z.useState)(0),i=(0,z.useRef)(null),a=(0,z.useRef)(null),o=(0,z.useMemo)(()=>({renderer:{get rendering(){return i.current??Promise.resolve()}},trackRendering(e){i.current||=new Promise(e=>{a.current=e}),(0,z.startTransition)(()=>{e(),r(e=>e+1)})}}),[]);return gd(()=>{var e;(e=a.current)==null||e.call(a),i.current=null},[e,n]),(0,z.useImperativeHandle)(t,()=>o),null})),Fd=[void 0,jn];function Id(e){var t=e,{children:n,onCollision:r,onBeforeDragStart:i,onDragStart:a,onDragMove:o,onDragOver:s,onDragEnd:c}=t,l=jd(t,[`children`,`onCollision`,`onBeforeDragStart`,`onDragStart`,`onDragMove`,`onDragOver`,`onDragEnd`]);let u=(0,z.useRef)(null),{plugins:d,modifiers:f,sensors:p}=l,m=no(d,Ju.plugins),h=no(p,Ju.sensors),g=no(f,Ju.modifiers),_=bd(i),v=bd(a),y=bd(s),b=bd(o),x=bd(c),S=bd(r),C=Ld(()=>l.manager??new Yu(l));return(0,z.useEffect)(()=>{if(!u.current)throw Error(`Renderer not found`);let{renderer:e,trackRendering:t}=u.current,{monitor:n}=C;C.renderer=e;let r=[n.addEventListener(`beforedragstart`,e=>{let n=_.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragstart`,e=>v.current?.call(v,e,C)),n.addEventListener(`dragover`,e=>{let n=y.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragmove`,e=>{let n=b.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragend`,e=>{let n=x.current;n&&t(()=>n(e,C))}),n.addEventListener(`collision`,e=>S.current?.call(S,e,C))];return()=>r.forEach(e=>e())},[C]),Q(m,()=>C&&(C.plugins=m),...Fd),Q(h,()=>C&&(C.sensors=h),...Fd),Q(g,()=>C&&(C.modifiers=g),...Fd),(0,B.jsxs)(Nd.Provider,{value:C,children:[(0,B.jsx)(Pd,{ref:u,children:n}),n]})}function Ld(e){let t=(0,z.useRef)(null);return t.current||=e(),(0,z.useInsertionEffect)(()=>()=>t.current?.destroy(),[]),t.current}function Rd(){return(0,z.useContext)(Nd)}function zd(e){let t=Rd()??void 0,[n]=(0,z.useState)(()=>e(t));return n.manager!==t&&(n.manager=t),gd(n.register,[t,n]),n}function Bd(e){let{disabled:t,data:n,element:r,handle:i,id:a,modifiers:o,sensors:s,plugins:c}=e,l=zd(t=>new nd(Ad(kd({},e),{register:!1,handle:hd(i),element:hd(r)}),t)),u=vd(l,Vd);return Q(a,()=>l.id=a),xd(i,e=>l.handle=e),xd(r,e=>l.element=e),Q(n,()=>n&&(l.data=n)),Q(t,()=>l.disabled=t===!0),Q(s,()=>l.sensors=s),Q(o,()=>l.modifiers=o,void 0,jn),Q(c,()=>l.plugins=c,void 0,jn),Q(e.alignment,()=>l.alignment=e.alignment),{draggable:u,get isDragging(){return u.isDragging},get isDropping(){return u.isDropping},get isDragSource(){return u.isDragSource},handleRef:(0,z.useCallback)(e=>{l.handle=e??void 0},[l]),ref:(0,z.useCallback)(e=>{(e||!l.element?.isConnected||l.manager?.dragOperation.status.idle)&&(l.element=e??void 0)},[l])}}function Vd(e,t,n){return!(e!==`isDragSource`||n||!t)}var Hd=Object.create,Ud=Object.defineProperty,Wd=Object.getOwnPropertyDescriptor,Gd=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Kd=e=>{throw TypeError(e)},qd=(e,t,n)=>t in e?Ud(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Jd=e=>[,,,Hd(e?.[Gd(`metadata`)]??null)],Yd=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Xd=e=>e!==void 0&&typeof e!=`function`?Kd(`Function expected`):e,Zd=(e,t,n,r,i)=>({kind:Yd[e],name:t,metadata:r,addInitializer:e=>n._?Kd(`Already initialized`):i.push(Xd(e||null))}),Qd=(e,t)=>qd(t,Gd(`metadata`),e[3]),$d=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)a[i].call(n);return r},ef=(e,t,n,r,i,a)=>{for(var o,s,c,l,u=t&7,d=!1,f=!1,p=2,m=Yd[u+5],h=e[p]||(e[p]=[]),g=(i=i.prototype,Wd(i,n)),_=r.length-1;_>=0;_--)c=Zd(u,n,s={},e[3],h),c.static=d,c.private=f,l=c.access={has:e=>n in e},l.get=e=>e[n],o=(0,r[_])(g[m],c),s._=1,Xd(o)&&(g[m]=o);return g&&Ud(i,n,g),i},tf=(e,t,n)=>t.has(e)||Kd(`Cannot `+n),nf=(e,t,n)=>(tf(e,t,`read from private field`),t.get(e)),rf=(e,t,n)=>t.has(e)?Kd(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),af=(e,t,n,r)=>(tf(e,t,`write to private field`),t.set(e,n),n),of=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},sf,cf,lf,uf,df,ff=class extends (lf=tr,cf=[Mn],sf=[Mn],lf){constructor(e){let t=of.from(e);super(t,(e,t)=>of.equals(e,t)),$d(df,5,this),rf(this,uf,0),this.velocity={x:0,y:0}}get delta(){return of.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=of.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-nf(this,uf),o=e=>Math.round(e/a*100);V(()=>{af(this,uf,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(of.from(e)),this.velocity={x:0,y:0}}};df=Jd(lf),uf=new WeakMap,ef(df,2,`delta`,cf,ff),ef(df,2,`direction`,sf,ff),Qd(df,ff);var pf=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(pf||{});Object.values(pf);var mf=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/of.distance(t.shape.center,n),type:va.PointerIntersection,priority:_a.High}:null},hf=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=of.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:va.ShapeIntersection,priority:_a.Normal}}return null},gf=e=>mf(e)??hf(e);function _f(e){let{collisionDetector:t,data:n,disabled:r,element:i,id:a,accept:o,type:s}=e,c=zd(t=>new pd(Ad(kd({},e),{register:!1,element:hd(i)}),t)),l=vd(c);return Q(a,()=>c.id=a),xd(i,e=>c.element=e),Q(o,()=>c.accept=o,void 0,jn),Q(t,()=>c.collisionDetector=t??gf),Q(n,()=>n&&(c.data=n)),Q(r,()=>c.disabled=r===!0),Q(s,()=>c.type=s),{droppable:l,get isDropTarget(){return l.isDropTarget},ref:(0,z.useCallback)(e=>{(e||!c.element?.isConnected||c.manager?.dragOperation.status.idle)&&(c.element=e??void 0)},[c])}}var vf=Object.create,yf=Object.defineProperty,bf=Object.defineProperties,xf=Object.getOwnPropertyDescriptor,Sf=Object.getOwnPropertyDescriptors,Cf=Object.getOwnPropertySymbols,wf=Object.prototype.hasOwnProperty,Tf=Object.prototype.propertyIsEnumerable,Ef=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Df=e=>{throw TypeError(e)},Of=(e,t,n)=>t in e?yf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,kf=(e,t)=>{for(var n in t||={})wf.call(t,n)&&Of(e,n,t[n]);if(Cf)for(var n of Cf(t))Tf.call(t,n)&&Of(e,n,t[n]);return e},Af=(e,t)=>bf(e,Sf(t)),jf=(e,t)=>{var n={};for(var r in e)wf.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Cf)for(var r of Cf(e))t.indexOf(r)<0&&Tf.call(e,r)&&(n[r]=e[r]);return n},Mf=e=>[,,,vf(null)],Nf=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Pf=e=>e!==void 0&&typeof e!=`function`?Df(`Function expected`):e,Ff=(e,t,n,r,i)=>({kind:Nf[e],name:t,metadata:r,addInitializer:e=>n._?Df(`Already initialized`):i.push(Pf(e||null))}),If=(e,t)=>Of(t,Ef(`metadata`),e[3]),Lf=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Rf=(e,t,n,r,i,a)=>{for(var o,s,c,l,u,d=t&7,f=!1,p=!1,m=e.length+1,h=Nf[d+5],g=e[m-1]=[],_=e[m]||(e[m]=[]),v=(i=i.prototype,xf({get[n](){return Bf(this,a)},set[n](e){return Hf(this,a,e)}},n)),y=r.length-1;y>=0;y--)l=Ff(d,n,c={},e[3],_),l.static=f,l.private=p,u=l.access={has:e=>n in e},u.get=e=>e[n],u.set=(e,t)=>e[n]=t,s=(0,r[y])({get:v.get,set:v.set},l),c._=1,s===void 0?Pf(s)&&(v[h]=s):typeof s!=`object`||!s?Df(`Object expected`):(Pf(o=s.get)&&(v.get=o),Pf(o=s.set)&&(v.set=o),Pf(o=s.init)&&g.unshift(o));return v&&yf(i,n,v),i},zf=(e,t,n)=>t.has(e)||Df(`Cannot `+n),Bf=(e,t,n)=>(zf(e,t,`read from private field`),t.get(e)),Vf=(e,t,n)=>t.has(e)?Df(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Hf=(e,t,n,r)=>(zf(e,t,`write to private field`),t.set(e,n),n);function Uf(e){return e instanceof wp||e instanceof Cp}var Wf=10,Gf=class extends yi{constructor(e){super(e);let t=tn(()=>{let{dragOperation:t}=e;if(lc(t.activatorEvent)&&Uf(t.source)&&t.status.initialized){let t=e.registry.plugins.get(gu);if(t)return t.disable(),()=>t.enable()}}),n=e.monitor.addEventListener(`dragmove`,(e,t)=>{queueMicrotask(()=>{if(this.disabled||e.defaultPrevented||!e.nativeEvent)return;let{dragOperation:n}=t;if(!lc(e.nativeEvent)||!Uf(n.source)||!n.shape)return;let{actions:r,collisionObserver:i,registry:a}=t,{by:o}=e;if(!o)return;let s=Kf(o),{source:c,target:l}=n,{center:u}=n.shape.current,d=[],f=[];V(()=>{for(let e of a.droppables){let{id:t}=e;if(!e.accepts(c)||t===l?.id&&Uf(e)||!e.element)continue;let n=e.shape,r=new ic(e.element,{getBoundingClientRect:e=>Co(e,void 0,.2)});r.height&&r.width&&(s==`down`&&u.y+Wf<r.center.y||s==`up`&&u.y-Wf>r.center.y||s==`left`&&u.x-Wf>r.center.x||s==`right`&&u.x+Wf<r.center.x)&&(d.push(e),e.shape=r,f.push(()=>e.shape=n))}}),e.preventDefault(),i.disable();let p=i.computeCollisions(d,vc);V(()=>f.forEach(e=>e()));let[m]=p;if(!m)return;let{id:h}=m,{index:g,group:_}=c.sortable;r.setDropTarget(h).then(()=>{let{source:e,target:t,shape:a}=n;if(!e||!Uf(e)||!a)return;let{index:o,group:s,target:c}=e.sortable,l=g!==o||_!==s,u=l?c:t?.element;if(!u)return;Ks(u);let d=new ic(u);if(!d)return;let f=jr.delta(d,jr.from(a.current.boundingRectangle),e.alignment);r.move({by:f}),l?r.setDropTarget(e.id).then(()=>i.enable()):i.enable()})})});this.destroy=()=>{n(),t()}}};function Kf(e){let{x:t,y:n}=e;if(t>0)return`right`;if(t<0)return`left`;if(n>0)return`down`;if(n<0)return`up`}var qf=Object.defineProperty,Jf=Object.defineProperties,Yf=Object.getOwnPropertyDescriptors,Xf=Object.getOwnPropertySymbols,Zf=Object.prototype.hasOwnProperty,Qf=Object.prototype.propertyIsEnumerable,$f=(e,t,n)=>t in e?qf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ep=(e,t)=>{for(var n in t||={})Zf.call(t,n)&&$f(e,n,t[n]);if(Xf)for(var n of Xf(t))Qf.call(t,n)&&$f(e,n,t[n]);return e},tp=(e,t)=>Jf(e,Yf(t));function np(e,t,n){if(t===n)return e;let r=e.slice();return r.splice(n,0,r.splice(t,1)[0]),r}function rp(e){return`initialIndex`in e&&typeof e.initialIndex==`number`&&`index`in e&&typeof e.index==`number`}function ip(e,t,n){let{source:r,target:i,canceled:a}=t.operation;if(!r||!i||a)return`preventDefault`in t&&t.preventDefault(),e;let o=(e,t)=>e===t||typeof e==`object`&&`id`in e&&e.id===t;if(Array.isArray(e)){let s=e.findIndex(e=>o(e,r.id)),c=e.findIndex(e=>o(e,i.id));if(s===-1||c===-1){if(rp(r)){let i=r.initialIndex,a=r.index;return i===a||i<0||i>=e.length?(`preventDefault`in t&&t.preventDefault(),e):n(e,i,a)}return e}if(!a&&`index`in r&&typeof r.index==`number`){let t=r.index;if(t!==s)return n(e,s,t)}return n(e,s,c)}let s=Object.entries(e),c=-1,l,u=-1,d;for(let[e,t]of s)if(c===-1&&(c=t.findIndex(e=>o(e,r.id)),c!==-1&&(l=e)),u===-1&&(u=t.findIndex(e=>o(e,i.id)),u!==-1&&(d=e)),c!==-1&&u!==-1)break;if(c===-1&&rp(r)){let i=r.initialGroup,a=r.initialIndex,o=r.group,s=r.index;if(i==null||o==null||!(i in e)||!(o in e)||i===o&&a===s)return`preventDefault`in t&&t.preventDefault(),e;if(i===o)return tp(ep({},e),{[i]:n(e[i],a,s)});let c=e[i][a];return tp(ep({},e),{[i]:[...e[i].slice(0,a),...e[i].slice(a+1)],[o]:[...e[o].slice(0,s),c,...e[o].slice(s)]})}if(!r.manager)return e;let{dragOperation:f}=r.manager,p=f.shape?.current.center??f.position.current;if(d==null&&i.id in e){let t=i.shape&&p.y>i.shape.center.y?e[i.id].length:0;d=i.id,u=t}if(l==null||d==null||l===d&&c===u){if(l!=null&&l===d&&c===u&&rp(r)){let t=r.group!=null&&r.group!==l,i=r.index!==c;if(t||i){let t=r.group??l;if(t in e){if(l===t)return tp(ep({},e),{[l]:n(e[l],c,r.index)});let i=e[l][c];return tp(ep({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[t]:[...e[t].slice(0,r.index),i,...e[t].slice(r.index)]})}}}return`preventDefault`in t&&t.preventDefault(),e}if(l===d)return tp(ep({},e),{[l]:n(e[l],c,u)});let m=i.shape&&Math.round(p.y)>Math.round(i.shape.center.y)?1:0,h=e[l][c];return tp(ep({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[d]:[...e[d].slice(0,u+m),h,...e[d].slice(u+m)]})}function ap(e,t){return ip(e,t,np)}var op=`__default__`,sp=class extends yi{constructor(e){super(e);let t=()=>{let t=new Map;for(let n of e.registry.droppables)if(n instanceof wp){let{sortable:e}=n,{group:r}=e,i=t.get(r);i||(i=new Set,t.set(r,i)),i.add(e)}for(let[e,n]of t)t.set(e,new Set(up(n)));return t},n=[e.monitor.addEventListener(`dragover`,(e,n)=>{if(this.disabled)return;let{dragOperation:r}=n,{source:i,target:a}=r;if(!Uf(i)||!Uf(a)||i.sortable===a.sortable)return;let o=t(),s=i.sortable.group===a.sortable.group,c=o.get(i.sortable.group),l=s?c:o.get(a.sortable.group);c&&l&&queueMicrotask(()=>{e.defaultPrevented||n.renderer.rendering.then(()=>{let r=t();for(let[e,t]of o.entries()){let n=Array.from(t).entries();for(let[t,i]of n)if(i.index!==t||i.group!==e||!r.get(e)?.has(i))return}let u=i.sortable.element,d=a.sortable.element;if(!d||!u||!s&&a.id===i.sortable.group)return;let f=up(c),p=s?f:up(l),m=i.sortable.group??op,h=a.sortable.group??op,g={[m]:f,[h]:p},_=ap(g,e);if(g===_)return;let v=_[h].indexOf(i.sortable),y=_[h].indexOf(a.sortable);n.collisionObserver.disable(),cp(u,v,d,y),V(()=>{for(let[e,t]of _[m].entries())t.index=e;if(!s)for(let[e,t]of _[h].entries())t.group=a.sortable.group,t.index=e}),n.actions.setDropTarget(i.id).then(()=>n.collisionObserver.enable())})})}),e.monitor.addEventListener(`dragend`,(e,n)=>{if(!e.canceled)return;let{dragOperation:r}=n,{source:i}=r;Uf(i)&&(i.sortable.initialIndex!==i.sortable.index||i.sortable.initialGroup!==i.sortable.group)&&queueMicrotask(()=>{let e=t(),r=e.get(i.sortable.initialGroup);r&&n.renderer.rendering.then(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).entries();for(let[n,r]of e)if(r.index!==n||r.group!==t)return}let t=up(r),n=i.sortable.element,a=t[i.sortable.initialIndex],o=a?.element;a&&o&&n&&(cp(n,a.index,o,i.index),V(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).values();for(let t of e)t.index=t.initialIndex,t.group=t.initialGroup}}))})})})];this.destroy=()=>{for(let e of n)e()}}};function cp(e,t,n,r){let i=r<t?`afterend`:`beforebegin`;n.insertAdjacentElement(i,e)}function lp(e,t){return e.index-t.index}function up(e){return Array.from(e).sort(lp)}var dp=[Gf,sp],fp={duration:250,easing:`cubic-bezier(0.25, 1, 0.5, 1)`,idle:!1},pp=new ir,mp,hp=[W],gp,_p,vp,yp,bp,xp;mp=[W];var Sp=class{constructor(e,t){Vf(this,_p,Lf(gp,8,this)),Lf(gp,11,this),Vf(this,vp),Vf(this,yp),Vf(this,bp,Lf(gp,12,this)),Lf(gp,15,this),Vf(this,xp),this.register=()=>(V(()=>{var e,t;(e=this.manager)==null||e.registry.register(this.droppable),(t=this.manager)==null||t.registry.register(this.draggable)}),()=>this.unregister()),this.unregister=()=>{V(()=>{var e,t;(e=this.manager)==null||e.registry.unregister(this.droppable),(t=this.manager)==null||t.registry.unregister(this.draggable)})},this.destroy=()=>{V(()=>{this.droppable.destroy(),this.draggable.destroy()})};var n=e,{effects:r=()=>[],group:i,index:a,sensors:o,type:s,transition:c=fp,plugins:l}=n,u=jf(n,[`effects`,`group`,`index`,`sensors`,`type`,`transition`,`plugins`]);let d=no(l,dp);this.droppable=new wp(u,t,this),this.draggable=new Cp(Af(kf({},u),{plugins:d,effects:()=>[()=>{let e=this.manager?.dragOperation.status;e?.initializing&&this.id===this.manager?.dragOperation.source?.id&&pp.clear(this.manager),e?.dragging&&pp.set(this.manager,this.id,U(()=>({initialIndex:this.index,initialGroup:this.group})))},()=>{let{index:e,group:t,manager:n}=this,r=Bf(this,yp),i=Bf(this,vp);(e!==r||t!==i)&&(Hf(this,yp,e),Hf(this,vp,t),this.animate())},()=>{let{target:e}=this,{isDragSource:t}=this.draggable;(this.draggable.pluginConfig(Yl)?.feedback??`default`)===`move`&&t&&(this.droppable.disabled=!e)},...r()],type:s,sensors:o}),t,this),Hf(this,xp,u.element),this.manager=t,this.index=a,Hf(this,yp,a),this.group=i,Hf(this,vp,i),this.type=s,this.transition=c}get initialIndex(){return pp.get(this.manager,this.id)?.initialIndex??this.index}get initialGroup(){return pp.get(this.manager,this.id)?.initialGroup??this.group}animate(){U(()=>{let{manager:e,transition:t}=this,{shape:n}=this.droppable;if(!e)return;let{idle:r}=e.dragOperation.status;n&&t&&(!r||t.idle)&&e.renderer.rendering.then(()=>{let{element:r}=this;if(!r)return;for(let e of r.getAnimations())`transitionProperty`in e&&(e.transitionProperty===`transform`||e.transitionProperty===`translate`||e.transitionProperty===`scale`)&&e.cancel();let i=this.refreshShape();if(!i)return;let a={x:n.boundingRectangle.left-i.boundingRectangle.left,y:n.boundingRectangle.top-i.boundingRectangle.top},{translate:o}=As(r),s=Qs(r,o,!1),c=Qs(r,o);if(a.x||a.y){let n=jo(ho(r))?Af(kf({},t),{duration:0}):t;Zs({element:r,keyframes:{translate:[`${s.x+a.x}px ${s.y+a.y}px ${s.z}`,`${c.x}px ${c.y}px ${c.z}`]},options:n}).then(()=>{e.dragOperation.status.dragging||(this.droppable.shape=void 0)})}})})}get manager(){return this.draggable.manager}set manager(e){V(()=>{this.draggable.manager=e,this.droppable.manager=e})}set element(e){V(()=>{let t=Bf(this,xp),n=this.droppable.element,r=this.draggable.element;n&&n!==t||(this.droppable.element=e),r&&r!==t||(this.draggable.element=e),Hf(this,xp,e)})}get element(){let e=Bf(this,xp);if(e)return Lo.get(e)??e??this.droppable.element}set target(e){this.droppable.element=e}get target(){return this.droppable.element}set source(e){this.draggable.element=e}get source(){return this.draggable.element}get disabled(){return this.draggable.disabled&&this.droppable.disabled}set plugins(e){this.draggable.plugins=no(e,dp)}set disabled(e){V(()=>{this.droppable.disabled=e,this.draggable.disabled=e})}set data(e){V(()=>{this.droppable.data=e,this.draggable.data=e})}set handle(e){this.draggable.handle=e}set id(e){this.droppable.id=e,this.draggable.id=e}get id(){return this.droppable.id}set sensors(e){this.draggable.sensors=e}set modifiers(e){this.draggable.modifiers=e}set collisionPriority(e){this.droppable.collisionPriority=e}set collisionDetector(e){this.droppable.collisionDetector=e??_c}set alignment(e){this.draggable.alignment=e}get alignment(){return this.draggable.alignment}set type(e){V(()=>{this.droppable.type=e,this.draggable.type=e})}get type(){return this.draggable.type}set accept(e){this.droppable.accept=e}get accept(){return this.droppable.accept}get isDropTarget(){return this.droppable.isDropTarget}get isDragSource(){return this.draggable.isDragSource}get isDragging(){return this.draggable.isDragging}get isDropping(){return this.draggable.isDropping}get status(){return this.draggable.status}refreshShape(){return this.droppable.refreshShape()}accepts(e){return this.droppable.accepts(e)}};gp=Mf(),_p=new WeakMap,vp=new WeakMap,yp=new WeakMap,bp=new WeakMap,xp=new WeakMap,Rf(gp,4,`index`,hp,Sp,_p),Rf(gp,4,`group`,mp,Sp,bp),If(gp,Sp);var Cp=class extends nd{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get initialIndex(){return this.sortable.initialIndex}get group(){return this.sortable.group}get initialGroup(){return this.sortable.initialGroup}},wp=class extends pd{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get group(){return this.sortable.group}},Tp=Object.defineProperty,Ep=Object.defineProperties,Dp=Object.getOwnPropertyDescriptors,Op=Object.getOwnPropertySymbols,kp=Object.prototype.hasOwnProperty,Ap=Object.prototype.propertyIsEnumerable,jp=(e,t,n)=>t in e?Tp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Mp=(e,t)=>{for(var n in t||={})kp.call(t,n)&&jp(e,n,t[n]);if(Op)for(var n of Op(t))Ap.call(t,n)&&jp(e,n,t[n]);return e},Np=(e,t)=>Ep(e,Dp(t));function Pp(e){let{accept:t,collisionDetector:n,collisionPriority:r,id:i,data:a,element:o,handle:s,index:c,group:l,disabled:u,modifiers:d,sensors:f,target:p,type:m,plugins:h}=e,g=Mp(Mp({},fp),e.transition),_=zd(t=>new Sp(Np(Mp({},e),{transition:g,register:!1,handle:hd(s),element:hd(o),target:hd(p)}),t)),v=vd(_,Fp);return Q(i,()=>_.id=i),gd(()=>{V(()=>{_.group=l,_.index=c})},[_,l,c]),Q(m,()=>_.type=m),Q(t,()=>_.accept=t,void 0,jn),Q(a,()=>a&&(_.data=a)),Q(c,()=>{_.manager?.dragOperation.status.idle&&g?.idle&&_.refreshShape()},yd),xd(s,e=>_.handle=e),xd(o,e=>_.element=e),xd(p,e=>_.target=e),Q(u,()=>_.disabled=u===!0),Q(f,()=>_.sensors=f),Q(n,()=>_.collisionDetector=n),Q(r,()=>_.collisionPriority=r),Q(h,()=>_.plugins=h,void 0,jn),Q(g,()=>_.transition=g,void 0,jn),Q(d,()=>_.modifiers=d,void 0,jn),Q(e.alignment,()=>_.alignment=e.alignment),{sortable:v,get isDragging(){return v.isDragging},get isDropping(){return v.isDropping},get isDragSource(){return v.isDragSource},get isDropTarget(){return v.isDropTarget},handleRef:(0,z.useCallback)(e=>{_.handle=e??void 0},[_]),ref:(0,z.useCallback)(e=>{(e||!_.element?.isConnected||_.manager?.dragOperation.status.idle)&&(_.element=e??void 0)},[_]),sourceRef:(0,z.useCallback)(e=>{(e||!_.source?.isConnected||_.manager?.dragOperation.status.idle)&&(_.source=e??void 0)},[_]),targetRef:(0,z.useCallback)(e=>{(e||!_.target?.isConnected||_.manager?.dragOperation.status.idle)&&(_.target=e??void 0)},[_])}}function Fp(e,t,n){return!(e!==`isDragSource`||n||!t)}function Ip(e){return typeof e==`object`?e.key:e}function Lp(e,t,n){let r=e.length;return new Proxy(e,{get(e,i,a){if(typeof i==`string`){let a=i.charCodeAt(0);if(a>=48&&a<=57){let a=+i;if(Number.isInteger(a)&&a>=0&&a<r){let r=e[a];if(typeof r!=`object`){let i=t[a*2];r=e[a]={index:a,key:r,start:i,size:t[a*2+1],end:i+t[a*2+1],lane:0},n.push(a)}return r}}if(i===`length`)return r}return Reflect.get(e,i,a)}})}function Rp(e,t,n){let r=n.initialDeps??[],i,a=!0;function o(){let o=e();return(o.length!==r.length||o.some((e,t)=>r[t]!==e))&&(r=o,i=t(...o),n?.onChange&&!(a&&n.skipInitialOnChange)&&n.onChange(i),a=!1),i}return o.updateDeps=e=>{r=e},o}function zp(e,t){if(e===void 0)throw Error(`Unexpected undefined${t?`: ${t}`:``}`);return e}var Bp=(e,t)=>Math.abs(e-t)<1.01,Vp=(e,t,n)=>{let r;return Object.assign(function(...i){e.clearTimeout(r),r=e.setTimeout(()=>t.apply(this,i),n)},{cancel:()=>{e.clearTimeout(r)}})};function Hp({offset:e,isScrolling:t,elementMax:n,holdOffset:r,scrollOffset:i,pendingWrite:a,clampedMaxAtWrite:o,ownWriteAt:s}){return t&&a===null&&e===i?`spurious`:a!==null&&Math.abs(e-a.target)<1.5?`readBack`:a!==null&&!a.smooth&&n!==null&&a.target>n+r+.5&&Math.abs(e-(n+r))<1.5||a!==null&&!a.smooth&&a.lowMaxes?.some(t=>Math.abs(e-t)<1.5)?`clampedReadBack`:o!==null&&Math.abs(e-o)<1.5?`clampedEcho`:!t&&s!==null&&Math.abs(e-s)<1.5?`restEcho`:`external`}var Up=e=>e===`smooth`||e===`smoothFinishing`;function Wp({kind:e,offset:t,command:n,target:r,prevOffset:i,maxOffset:a}){let o,s=()=>o??=r();return e!==`spurious`&&e!==`readBack`&&e!==`clampedReadBack`&&n?.index!=null&&n.phase!==`queued`&&!Up(n.phase)&&!Bp(t,n.lastTargetOffset)&&!Bp(t,s())&&!(i>t&&!Bp(i,t)&&Bp(t,a()))&&(e!==`restEcho`||s()===n.lastTargetOffset)&&e!==`clampedEcho`}var Gp=40;function Kp(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<Gp;)n--;if(n<0)return!1;let r=e[n],i=n-1;for(;i>=0&&r.t-e[i].t<Gp;)i--;if(i<0)return!1;let a=e[i],o=(t.offset-r.offset)/(t.t-r.t),s=(r.offset-a.offset)/(r.t-a.t);return o*s>=0&&Math.abs(o)>=2*Math.abs(s)&&Math.abs(o)-Math.abs(s)>=.8}function qp(e){let t=e[e.length-1];if(t===void 0)return!1;let n=e.length-2;for(;n>=0&&t.t-e[n].t<Gp;)n--;if(n<0)return!1;let r=e[n];return Math.abs(t.offset-r.offset)/(t.t-r.t)>=.05}var Jp,Yp=()=>{if(Jp!==void 0)return Jp;if(typeof navigator>`u`)return Jp=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return Jp=!0;let e=navigator.maxTouchPoints;return Jp=navigator.platform===`MacIntel`&&e!==void 0&&e>0},Xp,Zp=()=>Xp===void 0?Xp=Yp()&&typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`overflow-anchor: auto`):Xp,Qp=()=>!Yp()||Zp(),$p,em=()=>{if($p!==void 0)return $p;if(typeof navigator>`u`)return $p=!1;let e=navigator.userAgent;return $p=/AppleWebKit/.test(e)&&!/Chrome|Chromium|Android|jsdom|HappyDOM/.test(e)},tm={capture:!0,passive:!0},nm=class{constructor(e){this.host=e,this._touch=null,this.inMotion=()=>this._touch!==null&&this._touch.phase!==`lateFling`,this.dragging=()=>this._touch?.phase===`down`&&this._touch.moved,this.tail=()=>this._touch?.phase===`tail`?this._touch.moved?`fling`:`tap`:null,this.onScroll=({isScrolling:e,ownReadBack:t,moved:n,external:r})=>(e&&this._touch?.phase===`tail`?this._openTail(this._touch.moved||!t,!1):this._touch?.phase===`lateFling`&&(this.host.now()>this._touch.until?this._touch=null:r&&e&&n&&this._openTail(!0,!1)),!t&&e&&n&&this._touch?.phase===`down`?(this._touch.moved=!0,!0):!1),this.touchStart=()=>{this.end(),this._touch={phase:`down`,moved:!1}},this.touchEnd=()=>{let e=this._touch?.phase===`down`&&this._touch.moved;this.end(),this._openTail(e,e)},this.end=()=>{let e=this.host.getWindow();this._touch?.phase===`tail`&&e!=null&&e.clearTimeout(this._touch.timerId),this._touch=null},this.listen=e=>{let t=()=>this.touchStart(),n=()=>this.touchEnd();return e.addEventListener(`touchstart`,t,tm),e.addEventListener(`touchend`,n,tm),e.addEventListener(`touchcancel`,n,tm),()=>{e.removeEventListener(`touchstart`,t,tm),e.removeEventListener(`touchend`,n,tm),e.removeEventListener(`touchcancel`,n,tm),this.end()}},this._openTail=(e,t)=>{let n=this.host.getWindow();if(n==null)return;this.end();let r={phase:`tail`,moved:e,awaitingFling:t,timerId:n.setTimeout(()=>{this.host.tailStillMoving()?this._openTail(r.moved,r.awaitingFling):(this._touch=r.awaitingFling?{phase:`lateFling`,until:this.host.now()+1e3}:null,this.host.onTailClosed())},150)};this._touch=r}}get touch(){return this._touch}},rm=e=>{let{clientWidth:t,clientHeight:n}=e;return{width:t,height:n}},im=e=>{let t=new Set;return{schedule:n=>{let r=e.requestAnimationFrame(()=>{t.delete(r),n()});t.add(r)},cancel:()=>{t.forEach(t=>e.cancelAnimationFrame(t)),t.clear()}}},am=e=>e,om=e=>{let t=e.overscan*Math.max(e.lanes??1,1),n=Math.max(e.startIndex-t,0),r=Math.min(e.endIndex+t,e.count-1)-n+1,i=Array(r);for(let e=0;e<r;e++)i[e]=n+e;return i},sm=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=e.targetWindow;if(!r)return;let i=e=>{let{width:n,height:r}=e;t({width:Math.round(n),height:Math.round(r)})};if(i(rm(n)),!r.ResizeObserver)return()=>{};let a=im(r),o=new r.ResizeObserver(()=>{let t=()=>{i(rm(n))};e.options.useAnimationFrameWithResizeObserver?a.schedule(t):t()});return o.observe(n,{box:`content-box`}),()=>{o.unobserve(n),a.cancel()}},cm={passive:!0},lm=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=()=>{t({width:n.innerWidth,height:n.innerHeight})};return r(),n.addEventListener(`resize`,r,cm),()=>{n.removeEventListener(`resize`,r)}},um=typeof window>`u`||`onscrollend`in window,dm=(e,t,n)=>{let r=e.scrollElement;if(!r)return;let i=e.targetWindow;if(!i)return;let a=e.options.useScrollendEvent&&um,o=0,s=a?null:Vp(i,()=>t(n(r),!1),e.options.isScrollingResetDelay),c=e=>()=>{o=n(r),s?.(),t(o,e)},l=c(!0),u=c(!1);return r.addEventListener(`scroll`,l,cm),a&&r.addEventListener(`scrollend`,u,cm),()=>{r.removeEventListener(`scroll`,l),a&&r.removeEventListener(`scrollend`,u),s?.cancel()}},fm=(e,t)=>dm(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollLeft*(r&&-1||1):t.scrollTop}),pm=(e,t)=>dm(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollX*(r&&-1||1):t.scrollY}),mm=(e,t,n)=>{if(n.options.useCachedMeasurements){let t=n.indexFromElement(e),r=n.options.getItemKey(t);return n.itemSizeCache.get(r)??n.options.estimateSize(t)}if(t?.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[n.options.horizontal?`inlineSize`:`blockSize`])}if(!t){let t=n.indexFromElement(e),r=n.options.getItemKey(t),i=n.itemSizeCache.get(r);if(i!==void 0)return i}return e[n.options.horizontal?`offsetWidth`:`offsetHeight`]},hm=(e,{adjustments:t=0,behavior:n},r)=>{var i;let{scrollElement:a,options:o}=r,s=e+t,c=o.horizontal&&o.isRtl;(i=a?.scrollTo)==null||i.call(a,{[o.horizontal?`left`:`top`]:c?-s:s,behavior:n})},gm=hm,_m=hm,vm=(e,t)=>e===`smooth`?t?`smoothLanded`:`smooth`:`instant`,ym=e=>e?.phase===`smooth`||e?.phase===`smoothLanded`;function bm(e,t,n,r){if(t===0)return!1;let i=r(0),a=new Set,o=0;for(;o<e;){let e=n(o);if(e===i)break;a.add(e),o++}let s=e-o;if(s===0||s>=t)return!1;for(let e=0;e<s;e++)if(r(e)!==n(o+e))return!1;for(let e=s;e<t;e++)if(a.has(r(e)))return!1;return!0}var xm=class{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this._scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=new Map,this.elementKeys=new WeakMap,this.itemSizeCacheVersion=0,this.builtMeasurementOptions=null,this.builtItemSizeCacheVersion=-1,this.pendingResizes=[],this.laneAssignments=new Map,this.laneLastIndex=[],this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.initialMeasurementsCacheApplied=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this._holdOffset=0,this._wheelTimer=null,this._edgeFlushFrame=null,this._reportedOverscroll=!1,this._trailing=0,this._drawnListEnd=1/0,this._iosGesture=new nm({getWindow:()=>this.targetWindow,now:()=>this.now(),tailStillMoving:()=>{let e=this.scrollState;if(e?.phase!==`queued`||this.pendingWrite!==null)return!1;let t=this._readElementOffset();return t===null||this._lastElementOffset===null||Math.abs(t-this._lastElementOffset)<1?!1:(this._lastElementOffset=t,e.samples=[...e.samples??[],{t:this.now(),offset:t}],!0)},onTailClosed:()=>{let e=this.scrollState;e?.phase===`queued`&&qp(e.samples??[])&&(this.scrollState=null),this._flushHoldIfReady(!0),this._writeAwaitingCommand(),this._retryClampedAdjustment()}}),this._lastElementOffset=null,this.pendingWrite=null,this._ownWriteAt=null,this._clampedAdjustment=null,this.elementsCache=new Map,this._resizeBatch=null,this._dropQueued=!1,this._remountedNodes=new WeakSet,this._measuringRemount=!1,this.now=()=>{var e;return((e=this.targetWindow?.performance)?.now)?.call(e)??Date.now()},this.observer=(()=>{let e=null,t=null,n=!1,r=!1,i=new Set,a=()=>{if(e)return e;let r=this.targetWindow;if(!r||!r.ResizeObserver)return null;let i=t=im(r);return e=new r.ResizeObserver(e=>{let t=()=>{let t={sync:!1};this._resizeBatch=t;try{e.forEach(o)}finally{this._resizeBatch=null,t.notify&&(this.notify(t.sync),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment(),this.measureElement(null))}};if(this.options.useAnimationFrameWithResizeObserver)i.schedule(t);else{n=!0;try{t()}finally{n=!1}}})},o=e=>{let t=e.target,n=this.indexFromElement(t);if(!t.isConnected){this.observer.unobserve(t);let e=this.elementKeys.get(t);e!==void 0&&this.elementsCache.get(e)===t&&this.elementsCache.delete(e)}else if(this.isIndexInRange(n)&&this.shouldMeasureDuringScroll(n)){this._measuringRemount=this._remountedNodes.delete(t);try{this.resizeItem(n,this.options.measureElement(t,e,this))}finally{this._measuringRemount=!1}}};return{disconnect:()=>{var n;(n=a())==null||n.disconnect(),t?.cancel(),i.clear(),r=!1,e=null,t=null},observe:o=>{let s=a();s&&(n?(i.add(o),r||(r=!0,t?.schedule(()=>{r=!1,i.forEach(t=>{t.isConnected&&e?.observe(t,{box:`border-box`})}),i.clear()}))):s.observe(o,{box:`border-box`}))},unobserve:e=>{var t;i.delete(e),(t=a())==null||t.unobserve(e)},isDelivering:()=>n,asDelivery:e=>{let t=n;n=!0;try{e()}finally{n=t}}}})(),this.range=null,this.setOptions=e=>{let t={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:am,rangeExtractor:om,onChange:()=>{},measureElement:mm,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:`data-index`,initialMeasurementsCache:[],lanes:1,anchorTo:`start`,followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:`estimate`,useCachedMeasurements:!1};for(let n in e){let r=e[n];r!==void 0&&(t[n]=r)}let n=this.options,r=null,i=null,a=!1;if(n!==void 0&&n.enabled&&t.enabled&&t.anchorTo===`end`&&this.scrollElement!==null){let e=n.count,o=t.count,s=n.lanes===1&&this.canShiftFromPendingResizes(),c=s?this.measurementsCache:this.getMeasurements(),l=this._singleLaneMeasurements?.items??c,u=e=>Ip(l[e]),d=e>0?u(0):null,f=e>0?u(e-1):null,p=o!==e||e>0&&o>0&&(t.getItemKey(0)!==d||t.getItemKey(o-1)!==f),m=t.paddingStart!==n.paddingStart,h=t.getItemKey!==n.getItemKey&&t.scrollMargin===n.scrollMargin&&this.scrollState===null&&this.pendingScrollAnchor===null&&this._clampedAdjustment===null;if(p||m||h){a=p;let l=e>0?s?this.pendingItemForOffset(this.getScrollOffset()):this.getVirtualItemForOffset(this.getScrollOffset())??c[0]:null;for(;l&&!s&&c[l.index].size===0&&c[l.index+1]?.start===l.start;)l=c[l.index+1];l&&(r=[l.key,this.getScrollOffset()-l.start,l.start,l.index]);let d=t.followOnAppend===!0?`auto`:t.followOnAppend||null;d&&o>0&&(e===0||t.getItemKey(o-1)!==f)&&this.isAtEnd(n.scrollEndThreshold)&&(o>e||bm(e,o,u,t.getItemKey))&&(i=d)}}this.options=t,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let o=null;if(r&&this.scrollOffset!==null&&!this._awaitingCommandReadBack()){let[e,t,n,s]=r,c=this.getMeasurements(),{count:l,getItemKey:u}=this.options,d=s<l&&u(s)===e?s:0;for(;d<l&&u(d)!==e;)d++;if(d<l){let e=c[d];if(e&&(a||Math.abs(e.start-n)>.01)){let n=Math.max(0,e.start+t);!i&&n!==this.scrollOffset&&(o=n-this.scrollOffset,this.scrollOffset=n)}}}i?this.pendingScrollAnchor={kind:`follow`,behavior:i}:o!==null&&(this._canWriteScroll()?this.pendingScrollAnchor={kind:`anchor`,delta:o}:(this._holdOffset+=o,this._followAnchor(o)))},this.notify=e=>{var t,n;(n=(t=this.options).onChange)==null||n.call(t,this,e)},this.maybeNotify=Rp(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{var e;this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.scrollState=null,this.observer.disconnect(),this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),(e=this._momentumStop)==null||e.restore(),this._momentumStop=null,this.isScrolling=!1,this.scrollDirection=null,this._holdOffset=0,this.targetWindow&&(this._wheelTimer!==null&&this.targetWindow.clearTimeout(this._wheelTimer),this._edgeFlushFrame!==null&&this.targetWindow.cancelAnimationFrame(this._edgeFlushFrame)),this._wheelTimer=null,this._edgeFlushFrame=null,this._reportedOverscroll=!1,this._trailing=0,this._clampedAdjustment=null,this.pendingWrite=null,this._ownWriteAt=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{let e=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==e){if(this.cleanup(),!e){this.maybeNotify();return}this.scrollElement=e,this.targetWindow=this.scrollElement&&`ownerDocument`in this.scrollElement?this.scrollElement.ownerDocument.defaultView:this.scrollElement?.window??null,this.elementsCache.forEach(e=>{this.observer.observe(e)});let t=!1;if(this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify(),t&&this.measureElement(null)})),t=!0,this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{let n=t?this._elementMaxScrollOffset():null;this._readTrailing(n);let r=this._reportedOverscroll;this._reportedOverscroll=e<0||n!==null&&e>n+1;let i=e;this._lastElementOffset=i,e=this._toLayoutOffset(e);let a=this._classifyScrollEvent(e,t,n);if(a===`spurious`)return;a===`readBack`?e=this.pendingWrite.target:a===`clampedReadBack`&&this.scrollState?.index!=null&&e<this.getMaxScrollOffset()-1.5?this.scrollState.lastTargetOffset=e:Wp({kind:a,offset:e,command:this.scrollState,target:()=>this.getScrollStateTarget(this.scrollState),prevOffset:this.getScrollOffset(),maxOffset:()=>this.getMaxScrollOffset()})&&(this.scrollState=null),this.pendingWrite=null,a===`readBack`||a===`clampedReadBack`||a===`clampedEcho`?this._ownWriteAt=e:a!==`restEcho`&&(this._ownWriteAt=null),this._clampedAdjustment!==null&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null);let o=this.getScrollOffset(),s=this.scrollDirection;this.scrollDirection=t?o===e?this.scrollDirection:o<e?`forward`:`backward`:null,this.scrollOffset=e,this.isScrolling=t;let c=this.scrollState;if(c?.phase===`queued`&&a===`external`&&t){if(r||this._reportedOverscroll)c.samples=[];else{let e=this.now();c.samples=[...(c.samples??[]).filter(t=>e-t.t<=200),{t:e,offset:i}],(s!==null&&this.scrollDirection!==s||Kp(c.samples))&&(this.scrollState=null)}}this._iosGesture.onScroll({isScrolling:t,ownReadBack:a===`readBack`,moved:e!==o,external:a===`external`&&this.scrollState?.phase!==`smooth`&&this.scrollState?.phase!==`smoothFinishing`})&&this.scrollState?.phase===`queued`&&(this.scrollState=null),this._flushHoldIfReady(!0),this._flushHoldAtTop(),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),`addEventListener`in this.scrollElement){let e=this.scrollElement;if(this.unsubs.push(this._iosGesture.listen(e)),em()){let t=()=>{let e=this.targetWindow;e!==null&&(this._wheelTimer!==null&&e.clearTimeout(this._wheelTimer),this._wheelTimer=e.setTimeout(()=>{this._wheelTimer=null,this._flushHoldIfReady(!0),this._retryClampedAdjustment()},150),this._flushHoldAtTop())};e.addEventListener(`wheel`,t,cm),this.unsubs.push(()=>e.removeEventListener(`wheel`,t))}}this._scrollToOffset(this.getScrollOffset()),this._readTrailing(this._elementMaxScrollOffset()),this.maybeNotify()}this._noteClampMax();let t=this.pendingScrollAnchor;if(this.pendingScrollAnchor=null,t&&this.scrollElement&&this.options.enabled){if(t.kind===`anchor`)this._clampedAdjustment=this._clampedBy(this.getScrollOffset()),this._canWriteScroll()?ym(this.scrollState)&&!this._landedBeforeAnchor(this.scrollState,t.delta)?this._clampedAdjustment=null:(this._followAnchor(t.delta),this._scrollToOffset(this.getScrollOffset())):(this._holdOffset+=t.delta,this._followAnchor(t.delta),this.notify(!1));else{let e=this.scrollState,n=e?.toEnd?e.onSettled:void 0;e&&n&&(e.onSettled=void 0),this.scrollToEnd({behavior:t.behavior,onSettled:n})}}this._flushHoldIfReady(!1),this._retryClampedAdjustment(!0)},this._classifyScrollEvent=(e,t,n)=>Hp({offset:e,isScrolling:t,elementMax:n,holdOffset:this._holdOffset,scrollOffset:this.scrollOffset,pendingWrite:this.pendingWrite,clampedMaxAtWrite:this._clampedAdjustment?.maxAtWrite??null,ownWriteAt:this._ownWriteAt}),this._retryClampedAdjustment=(e=!1)=>{if(!this.scrollElement||!this.options.enabled||!this._canWriteScroll())return;let t=this._clampedAdjustment;if(t!==null){let{target:e,maxAtWrite:n}=t,r=this.getMaxScrollOffset();if(r>n+.5){this._clampedAdjustment=e>r+.5?{target:e,maxAtWrite:r}:null,this._scrollToOffset(e);return}}let n=t?.target??this.scrollOffset;if(e&&n!==null&&(t!==null||n>0&&this._holdOffset===0)&&this._isUnscrollable()){this._clampedAdjustment=null;let e=this.scrollOffset!==null&&this.scrollOffset>0;e&&(this.scrollOffset=0),this.pendingWrite!==null&&Bp(this.pendingWrite.target,n)&&(this.pendingWrite.target=0),this.scrollState!==null&&this.scrollState.index==null&&(this.scrollState.lastTargetOffset=0),e&&this.notify(!1)}},this._writeAwaitingCommand=()=>{let e=this.scrollState;if(e===null||e.phase!==`queued`)return;let{behavior:t}=e;this.getMeasurements(),e.index!=null&&e.align===`auto`&&(e.autoEdge=this.getAutoEdge(e.index));let n=this.getScrollStateTarget(e);e.lastTargetOffset=n,this._clampedAdjustment=null,e.phase=vm(t,e.index!=null&&Bp(n,this.getScrollOffset())),this._scrollToOffset(n,{behavior:t}),this.scheduleScrollReconcile()},this._readElementOffset=()=>{let e=this.scrollElement;if(e==null)return null;let{horizontal:t,isRtl:n}=this.options;return typeof e.scrollTop==`number`?t?e.scrollLeft*(n&&-1||1):e.scrollTop:typeof e.scrollY==`number`?t?e.scrollX*(n&&-1||1):e.scrollY:null},this._canWriteScroll=()=>!(Yp()&&this._iosGesture.inMotion())&&!this._reportedOverscroll&&this._wheelTimer===null,this._holdAtTop=()=>{if(this._holdOffset===0)return!1;let e=this._readElementOffset();return e!==null&&Math.min(e,e+this._holdOffset)<this.options.scrollMargin+1},this._flushHoldAtTop=()=>{let e=this.targetWindow;e!==null&&this._wheelTimer!==null&&this._edgeFlushFrame===null&&this._holdAtTop()&&(this._edgeFlushFrame=e.requestAnimationFrame(()=>{this._edgeFlushFrame=e.requestAnimationFrame(()=>{this._edgeFlushFrame=null,this._wheelTimer!==null&&this._holdAtTop()&&(e.clearTimeout(this._wheelTimer),this._wheelTimer=null,this._flushHoldIfReady(!0),this._retryClampedAdjustment())})}))},this._flushHoldIfReady=e=>{if(this._holdOffset===0||!this.scrollElement||!this.options.enabled||!this._canWriteScroll()||this.scrollState?.phase===`smooth`)return;this._holdOffset=0,this.scrollOffset!==null&&this.scrollOffset<0&&(this.scrollOffset=0),this.notify(e);let t=this.getCommandWrittenOffset()??this.getScrollOffset();this._clampedAdjustment=this._clampedBy(t),this._scrollToOffset(t)},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?`width`:`height`]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset==`function`?this.options.initialOffset(this):this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=Rp(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,n,r,i,a,o,s)=>(this.prevLanes!==void 0&&this.prevLanes!==a&&(this.lanesChangedFlag=!0),this.prevLanes=a,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s}),{key:!1}),this.laneKey=(e,t)=>this.options.laneAssignmentMode===`measured`?t:e,this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=Rp(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],(e,t)=>{let{count:n,paddingStart:r,scrollMargin:i,getItemKey:a,enabled:o,lanes:s,laneAssignmentMode:c,gap:l}=e,u=s===1&&this.pendingResizes.length>0&&this.canShiftFromPendingResizes()&&this.pendingResizes.every(({index:e})=>Ip(this._singleLaneMeasurements.items[e])===a(e))?this.pendingResizes:null;this.builtMeasurementOptions=e,this.builtItemSizeCacheVersion=t,this.pendingResizes=[];let d=this.itemSizeCache;if(!o)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.initialMeasurementsCacheApplied=!1,[];if(c===`estimate`&&this.laneAssignments.size>n)for(let e of this.laneAssignments.keys())typeof e==`number`&&e>=n&&this.laneAssignments.delete(e);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),!this.initialMeasurementsCacheApplied&&this.measurementsCache.length===0&&!this.lanesSettling&&(this.initialMeasurementsCacheApplied=!0,this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size),s>1&&(c===`measured`||e.index>=s)&&e.index<n&&Number.isInteger(e.lane)&&e.lane>=0&&e.lane<s&&a(e.index)===e.key&&this.laneAssignments.set(this.laneKey(e.index,e.key),e.lane)}));let f=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===n&&(this.lanesSettling=!1),s===1&&u){let{flat:e,items:t,built:r}=this._singleLaneMeasurements,i=Array.from(new Set(u.map(e=>e.index))).sort((e,t)=>e-t),a=i.map(n=>{let r=d.get(Ip(t[n])),i=typeof r==`number`?r:this.options.estimateSize(n),a=i-e[n*2+1];return e[n*2+1]=i,a}),o=0;for(let t=0;t<i.length;t++){if(o+=a[t],o===0)continue;let r=t+1<i.length?i[t+1]+1:n;for(let n=i[t]+1;n<r;n++)e[n*2]+=o}let s=0;for(let e of r)e<i[0]?r[s++]=e:t[e]=Ip(t[e]);r.length=s,this._singleLaneMeasurements={flat:e,items:t,built:r};let c=Lp(t,e,r);return this.measurementsCache=c,c}if(s===1){let e=n*2,t=this._singleLaneMeasurements?.flat;if(!t||t.length<e){let n=new Float64Array(e);t&&f>0&&n.set(t.subarray(0,f*2)),t=n}let o=f===0?Array(n):this._singleLaneMeasurements.items.slice(),s;if(f===0)s=r+i;else{let e=f-1;s=t[e*2]+t[e*2+1]+l}for(let e=f;e<n;e++){let n=a(e);o[e]=n;let r=d.get(n),i=typeof r==`number`?r:this.options.estimateSize(e);t[e*2]=s,t[e*2+1]=i,s+=i+l}let c=f===0?[]:this._singleLaneMeasurements.built.filter(e=>e<f);this._singleLaneMeasurements={flat:t,items:o,built:c};let u=Lp(o,t,c);return this.measurementsCache=u,u}let p=this.measurementsCache.slice(0,f),m=Array(s).fill(void 0),h=new Float64Array(s),g=0;for(let e=0;e<f;e++){let t=p[e];t&&(m[t.lane]===void 0&&g++,m[t.lane]=e,h[t.lane]=t.end)}for(let e=f;e<n;e++){let t=a(e),n=this.laneKey(e,t),o=this.laneAssignments.get(n),u,f,_=c===`estimate`||d.has(t);if(o!==void 0&&this.options.lanes>1){u=o;let e=m[u],t=e===void 0?void 0:p[e];f=t?t.end+l:r+i}else if(g===s){let e=0,t=h[0],r=m[0];for(let n=1;n<s;n++){let i=h[n];(i<t||i===t&&m[n]<r)&&(e=n,t=i,r=m[n])}u=e,f=t+l,_&&this.laneAssignments.set(n,u)}else u=m.indexOf(void 0),f=r+i,_&&this.laneAssignments.set(n,u);let v=d.get(t),y=typeof v==`number`?v:this.options.estimateSize(e),b=f+y;p[e]={index:e,start:f,size:y,end:b,key:t,lane:u},m[u]===void 0&&g++,m[u]=e,h[u]=b}return this.measurementsCache=p,this.laneLastIndex=m,p},{key:!1,debug:()=>this.options.debug}),this.calculateRange=Rp(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes,this._getLayoutTotalSize()+this.options.scrollMargin,this._trailing],(e,t,n,r,i,a)=>{if(e.length===0||t===0)return this.range=null,null;let o=Math.max(i+a-t,0);return this.range=wm(e,t,Math.min(n,o),r,r===1&&this._singleLaneMeasurements!==null?this._singleLaneMeasurements.flat:null,this.laneLastIndex),this.range},{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=Rp(()=>{let e=null,t=null,n=this.calculateRange();return n&&(e=n.startIndex,t=n.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t,this.options.lanes]},(e,t,n,r,i,a)=>r===null||i===null?[]:e({startIndex:r,endIndex:i,overscan:t,count:n,lanes:a}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,n=e.getAttribute(t);return n?parseInt(n,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{if(this.scrollState?.phase!==`smooth`)return!0;let t=this.scrollState.index??this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;if(t!==void 0&&this.range){let n=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),r=Math.max(0,t-n),i=Math.min(this.options.count-1,t+n);return e>=r&&e<=i}return!0},this.remeasureMountedRows=()=>{this.elementsCache.forEach(e=>{this.observer.unobserve(e),this.observer.observe(e)})},this.dropDisconnected=()=>{this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))})},this.measureElement=e=>{if(!e){this.dropDisconnected(),this._dropQueued||(this._dropQueued=!0,queueMicrotask(()=>{this._dropQueued=!1,this.dropDisconnected()}));return}if(!e.isConnected&&!e.getAttribute(this.options.indexAttribute)){let t=this.observer.isDelivering();queueMicrotask(()=>{e.getAttribute(this.options.indexAttribute)?t?this.observer.asDelivery(()=>this.measureElement(e)):this.measureElement(e):this.indexFromElement(e)});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let n=this.options.getItemKey(t),r=this.elementsCache.get(n);if(r!==e){r&&this.observer.unobserve(r);let t=this.elementKeys.get(e);t!==void 0&&this.elementsCache.get(t)===e&&(this.elementsCache.delete(t),this.observer.unobserve(e)),this.observer.observe(e),this.elementsCache.set(n,e),this.elementKeys.set(e,n),t===void 0?r===void 0&&this.itemSizeCache.has(n)&&this._remountedNodes.add(e):this._remountedNodes.delete(e)}e.isConnected&&(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.onlyPendingResizesSinceBuild=()=>this.itemSizeCacheVersion===this.builtItemSizeCacheVersion+this.pendingResizes.length,this.canShiftFromPendingResizes=()=>(this.options.lanes===1?this._singleLaneMeasurements!==null:this.options.laneAssignmentMode===`estimate`)&&!this.lanesChangedFlag&&!this.lanesSettling&&this.getMeasurementOptions()===this.builtMeasurementOptions&&this.onlyPendingResizesSinceBuild(),this.callbackItem=(e,t,n,r)=>{let i=this.measurementsCache[e];return i&&i.start===n&&i.size===r?i:{index:e,key:t,start:n,size:r,end:n+r,lane:i?.lane??0}},this.resizeItem=(e,t)=>{var n;if(!this.isIndexInRange(e))return;this.getMeasurementOptions()===this.builtMeasurementOptions&&this.onlyPendingResizesSinceBuild()||this.getMeasurements();let r=0,i=this.options.lanes===1?0:this.measurementsCache[e]?.lane??0,a=this.options.anchorTo===`end`&&this.options.lanes===1&&!ym(this.scrollState)&&this.canShiftFromPendingResizes(),o=0;if(this._resizeBatch?.sync||a){if(this.canShiftFromPendingResizes())for(let t of this.pendingResizes)t.index<e&&t.lane===i&&(r+=t.delta),o+=t.delta;else this.getMeasurements()}let s,c,l,u=this._singleLaneMeasurements?.flat;if(this.options.lanes===1&&u!=null)l=this.options.getItemKey(e),c=u[e*2]+r,s=u[e*2+1];else{let t=this.measurementsCache[e];if(!t)return;l=t.key,c=t.start+r,s=t.size}let d=this.itemSizeCache.get(l)??s,f=t-d;if(f!==0){let r=a?this.singleLaneTotalSize(o):void 0,s=this.options.anchorTo===`end`&&!ym(this.scrollState)&&this.getVirtualDistanceFromEnd(r)<=this.options.scrollEndThreshold,u=s?r??this._getLayoutTotalSize():0,p=s&&a?this.singleLaneTotalSize(o+f):void 0,m=this.getScrollOffset(),h=this._measuringRemount||!this.itemSizeCache.has(l)?c<m:c+d<=m&&this.scrollDirection!==`backward`,g=!ym(this.scrollState)&&(this.shouldAdjustScrollPositionOnItemSizeChange===void 0?h:this.shouldAdjustScrollPositionOnItemSizeChange(this.callbackItem(e,l,c,d),f,this));(this.pendingMin===null||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(l,t),this.itemSizeCacheVersion++,this.pendingResizes.push({index:e,delta:f,lane:i});let _=!1;if(this._awaitingCommandReadBack()||(s?_=this.applyScrollAdjustment((p??this._getLayoutTotalSize())-u):g&&(_=this.applyScrollAdjustment(f))),this._resizeBatch){this._resizeBatch.notify=!0,(n=this._resizeBatch).sync||(n.sync=_);return}this.notify(_),this._noteClampMax(),this._flushHoldIfReady(!0),this._retryClampedAdjustment()}else if(!this.options.useCachedMeasurements){this.itemSizeCache.has(l)||this.itemSizeCache.set(l,t);let n=this.laneKey(e,l);if(this.options.lanes>1&&!this.laneAssignments.has(n)){let t=this.getMeasurements()[e];t&&this.laneAssignments.set(n,t.lane)}}},this.getVirtualItems=Rp(()=>[this.getVirtualIndexes(),this.getMeasurements(),this._holdOffset],(e,t,n)=>{let r=[];for(let i=0,a=e.length;i<a;i++){let a=t[e[i]];r.push(n===0?a:{...a,start:a.start-n,end:a.end-n})}return r},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(t.length===0)return;let n=this._singleLaneMeasurements?.flat,r=this.options.lanes===1&&n!=null;return zp(t[Sm(0,t.length-1,r?e=>n[e*2]:e=>zp(t[e]).start,e)])},this._noteClampMax=()=>{if(!this._awaitingCommandReadBack())return;let e=this._elementMaxScrollOffset();if(e===null)return;let t=this.pendingWrite,n=Math.max(e,0)+this._holdOffset;if(n>=t.target)return;let r=t.lowMaxes??=[];r[r.length-1]!==n&&r.push(n)},this.getMaxScrollOffset=()=>(this._elementMaxScrollOffset()??0)+this._holdOffset,this._toLayoutOffset=e=>{let t=e+this._holdOffset;return this.pendingScrollAnchor?.kind===`anchor`&&(t+=this.pendingScrollAnchor.delta),t},this._readTrailing=e=>{if(e===null)return;let t=e+this.getSize()-this._drawnListEnd;this._trailing=t>0?t:0},this._elementMaxScrollOffset=()=>{let e=this.scrollElement;if(e===null)return null;if(`scrollHeight`in e)return this.options.horizontal?e.scrollWidth-e.clientWidth:e.scrollHeight-e.clientHeight;if(`document`in e){let t=e.document.documentElement;return this.options.horizontal?t.scrollWidth-e.innerWidth:t.scrollHeight-e.innerHeight}return null},this._momentumStop=null,this._stopMomentum=e=>{let t=this.scrollElement,n=this.targetWindow;if(t===null||n===null)return;let r=`document`in t?t.document.scrollingElement:t;if(!r?.style)return;if(this._momentumStop){this._momentumStop.done=e;return}let{style:i}=r,a=this.options.horizontal?`overflow-x`:`overflow-y`,o=i.getPropertyValue(a),s=i.getPropertyPriority(a),c=()=>this.options.horizontal?r.clientHeight:r.clientWidth,l=c();if(i.setProperty(a,`hidden`,`important`),c()!==l){i.setProperty(a,o,s);return}let u={restore:()=>i.getPropertyValue(a)!==`hidden`||i.getPropertyPriority(a)!==`important`?!1:(i.setProperty(a,o,s),!0),done:e};this._momentumStop=u,n.requestAnimationFrame(()=>n.requestAnimationFrame(()=>{this._momentumStop===u&&(this._momentumStop=null,u.restore()&&u.done())}))},this._isUnscrollable=()=>{if(this._getLayoutTotalSize()+this.options.scrollMargin-this.getSize()>0||this._drawnListEnd!==Math.max(this._getLayoutTotalSize()-this._holdOffset,0)+this.options.scrollMargin)return!1;let e=this._elementMaxScrollOffset();return e!==null&&e<=.5},this._clampedBy=e=>{let t=this._elementMaxScrollOffset();if(t===null)return null;let n=t+this._holdOffset;return e>n+.5?{target:e,maxAtWrite:n}:null},this.getVirtualDistanceFromEnd=(e=this._getLayoutTotalSize())=>Math.max(e+this.options.scrollMargin-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,n=0)=>{if(!this.scrollElement)return 0;let r=this.getSize(),i=this.getScrollOffset();t===`auto`&&(t=e>=i+r?`end`:`start`),t===`center`?e+=(n-r)/2:t===`end`&&(e-=r);let a=this.getMaxScrollOffset();return Math.max(Math.min(a,e),0)},this.getOffsetForIndex=(e,t=`auto`)=>this._getOffsetForIndex(e,t),this.scrollToOffset=(e,{align:t=`start`,behavior:n=`auto`,onSettled:r}={})=>{this._startScroll({index:null,align:t},this.getOffsetForAlignment(e,t),n,`absolute`,r)},this.scrollToIndex=(e,{align:t=`auto`,behavior:n=`auto`,onSettled:r}={})=>{e=Math.max(0,Math.min(e,this.options.count-1));let i=this.getOffsetForIndex(e,t);if(!i){r&&queueMicrotask(()=>r(!1));return}let[a]=i,o=t===`auto`?this.getAutoEdge(e):void 0;this._startScroll({index:e,align:t,autoEdge:o},a,n,`absolute`,r)},this.scrollBy=(e,{behavior:t=`auto`,onSettled:n}={})=>{let r=this.getOffsetForAlignment((this.getCommandWrittenOffset()??this.getScrollOffset())+e,`start`);this._startScroll({index:null,align:`start`},r,t,`relative`,n)},this.scrollToEnd=({behavior:e=`auto`,onSettled:t}={})=>{this.options.count>0?this._startScroll({index:this.options.count-1,align:`end`,toEnd:!0},Math.max(this.getMaxScrollOffset(),0),e,`absolute`,t):this._startScroll({index:null,align:`start`,toEnd:!0},this.getOffsetForAlignment(Math.max(this.getTotalSize()-this.getSize(),0),`start`),e,`absolute`,t)},this.cancelScroll=()=>{this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null},this.getTotalSize=()=>{let e=Math.max(this._getLayoutTotalSize()-this._holdOffset,0);return this._drawnListEnd=e+this.options.scrollMargin,e},this.pendingItemForOffset=e=>{let{flat:t,items:n}=this._singleLaneMeasurements,r=e=>{let n=t[e*2];for(let t of this.pendingResizes)t.index<e&&(n+=t.delta);return n},i=Sm(0,this.options.count-1,r,e);for(;i+1<this.options.count&&r(i+1)===r(i);)i++;return{key:Ip(n[i]),start:r(i),index:i}},this.singleLaneTotalSize=e=>{let t=this._singleLaneMeasurements.flat,n=this.options.count-1;return Math.max(t[n*2]+t[n*2+1]+e-this.options.scrollMargin+this.options.paddingEnd,0)},this._getLayoutTotalSize=()=>{let e=this.getMeasurements(),t;if(e.length===0)t=this.options.scrollMargin+this.options.paddingStart;else if(this.options.lanes===1){let n=e.length-1,r=this._singleLaneMeasurements?.flat;t=r==null?e[n]?.end??0:r[n*2]+r[n*2+1]}else{t=-1/0;for(let n of this.laneLastIndex)n!==void 0&&(t=Math.max(t,e[n].end))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(this.itemSizeCache.size===0)return e;let t=this.getMeasurements(),n=this.options.lanes===1?this._singleLaneMeasurements?.items:null;for(let r=0;r<t.length;r++){let i=n?Ip(n[r]):t[r].key;if(this.itemSizeCache.has(i)){let n=t[r];e.push({index:n.index,key:n.key,start:n.start,size:n.size,end:n.end,lane:n.lane})}}return e},this._scrollToOffset=(e,{adjustments:t,behavior:n}={})=>{let r={target:e+(t??0),smooth:n===`smooth`};return this.pendingWrite=r,this.options.scrollToFn(e-this._holdOffset,{behavior:n,adjustments:t},this),r},this.getCommandWrittenOffset=()=>this.scrollState!==null&&this.pendingWrite!==null&&!this.pendingWrite.smooth?this.pendingWrite.target:null,this._awaitingCommandReadBack=()=>{let e=this.getCommandWrittenOffset();return!(Yp()&&this._iosGesture.dragging())&&e!==null&&!Bp(e,this.getScrollOffset())},this._followOffsetTarget=e=>{this.scrollState!==null&&this.scrollState.index==null&&(this.scrollState.lastTargetOffset+=e)},this._landedBeforeAnchor=(e,t)=>e.phase!==`queued`&&(e.stableFrames>0||Bp(this.getScrollOffset()-t,e.lastTargetOffset)),this._followAnchor=e=>{this._followOffsetTarget(e);let t=this.scrollState;t?.index!=null&&!t.toEnd&&this._landedBeforeAnchor(t,e)&&(t.reached=!0,this.scrollState=null)},this.measure=({keepMeasured:e=!1}={})=>{this.pendingMin=null,e||(this.itemSizeCache.clear(),this.laneAssignments.clear()),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}get scrollState(){return this._scrollState}set scrollState(e){let t=this._scrollState;if(this._scrollState=e,t?.phase===`smooth`&&e?.phase!==`smooth`&&this.remeasureMountedRows(),t!==null&&t!==e&&t.onSettled){let{onSettled:e,reached:n=!1}=t;queueMicrotask(()=>e(n))}}get scrollAdjustments(){return 0}applyScrollAdjustment(e,t){if(e===0)return!1;if(this._followOffsetTarget(e),this._canWriteScroll()){let n=this.getScrollOffset();this._clampedAdjustment=this._clampedBy(n+e);let r=this._scrollToOffset(n,{adjustments:e,behavior:t});r.target<0&&(r.target=0);let i=this.scrollState;return i!==null&&i.index==null&&i.lastTargetOffset<0&&(i.lastTargetOffset=0),this.scrollOffset!==null&&(this.pendingWrite===r&&(this.scrollOffset+=e),this.scrollOffset<0&&(this.scrollOffset=0)),!0}return this._holdOffset+=e,this.scrollOffset!==null&&(this.scrollOffset+=e),!0}scheduleScrollReconcile(){this.targetWindow?this.rafId??=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()}):this.scrollState=null}getScrollStateTarget(e){let t=e.index==null?void 0:e.toEnd?[Math.max(this.getMaxScrollOffset(),0)]:this._getOffsetForIndex(e.index,e.align,e.autoEdge);return t?t[0]:e.lastTargetOffset}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.options.count===0&&this.scrollState.index!=null&&!this.scrollState.toEnd||this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}if(this.scrollState.phase===`queued`){this.scheduleScrollReconcile();return}this.scrollState.toEnd&&this.scrollState.index==null&&this.options.count>0&&(this.scrollState.index=this.options.count-1,this.scrollState.align=`end`),this.getMeasurements();let e=this.getScrollStateTarget(this.scrollState),t=this.scrollState.index==null?1:this.options.useAnimationFrameWithResizeObserver?3:2,n=e!==this.scrollState.lastTargetOffset;if(!n&&Bp(e,this.getScrollOffset())){if(this.scrollState.phase===`smooth`?(this.scrollState.phase=`smoothLanded`,this.remeasureMountedRows()):this.scrollState.phase===`smoothFinishing`&&(this.scrollState.phase=`instant`),this.scrollState.stableFrames++,this.scrollState.stableFrames>=t){let t=this.scrollState;t.reached=!0,this.getScrollOffset()!==e&&this._scrollToOffset(e,{behavior:`auto`}),this.scrollState===t&&(this.scrollState=null);return}}else if(this.scrollState.stableFrames=0,n){let t=this.getSize()||600,n=Math.abs(e-this.getScrollOffset()),r=ym(this.scrollState)&&n>t;this.scrollState.lastTargetOffset=e,r?this.scrollState.phase=`smooth`:this.scrollState.phase===`smooth`?(this.scrollState.phase=`smoothFinishing`,this.remeasureMountedRows()):this.scrollState.phase===`smoothLanded`&&(this.scrollState.phase=`instant`),this._clampedAdjustment=null,this._scrollToOffset(e,{behavior:r?`smooth`:`auto`})}else this.scrollState.index!=null&&this.scrollState.phase===`instant`&&this.pendingWrite===null&&this._canWriteScroll()&&(this._clampedAdjustment=null,this._scrollToOffset(e,{behavior:`auto`}));this.scheduleScrollReconcile()}getAutoEdge(e){let t=this.getMeasurements()[Math.max(0,Math.min(e,this.options.count-1))];if(!t)return;let n=this.getSize(),r=this.getScrollOffset(),i=r+this.options.scrollPaddingStart,a=r+n-this.options.scrollPaddingEnd;if(!(n>0&&t.size>a-i&&t.start<=i&&t.end>=a)){if(t.end>=a)return`end`;if(t.start<=i)return`start`}}_getOffsetForIndex(e,t,n=t===`auto`?this.getAutoEdge(e):void 0){e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getSize(),i=this.getScrollOffset(),a=this.getMeasurements()[e];if(!a)return;if(t===`auto`){if(n===void 0)return[i,t];let e=r<=0||a.size<=r-this.options.scrollPaddingStart-this.options.scrollPaddingEnd;t=n===`end`&&e?`end`:`start`}if(t===`end`&&e===this.options.count-1){let e=this.getMaxScrollOffset(),{lanes:n,paddingEnd:i,scrollMargin:o,scrollPaddingStart:s,scrollPaddingEnd:c}=this.options,l=a.end+c-r,u=e-i+c;if(n>1&&Math.min(u,e)+s>a.start){let e=this._getLayoutTotalSize()+o-i;u=Math.max(u-(e-a.end),l)}return u=Math.min(u,e),u+s>=a.end&&(u=l),[Math.max(Math.min(u,e),0),t]}let o=t===`end`?a.end+this.options.scrollPaddingEnd:a.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(o,t,a.size),t]}_startScroll(e,t,n,r,i){this._wheelTimer!==null&&this.targetWindow&&(this.targetWindow.clearTimeout(this._wheelTimer),this._wheelTimer=null,this.scrollState=null,this._flushHoldIfReady(!0)),this.pendingScrollAnchor=null,this._clampedAdjustment=null;let a=this._iosGesture.tail();if(r===`absolute`&&a!==null){if(a===`fling`&&Qp()){this._stopMomentum(()=>{this.scrollState?.phase!==`queued`||this._iosGesture.tail()!==`fling`||this._reportedOverscroll||(this._iosGesture.end(),this._flushHoldIfReady(!0),this._writeAwaitingCommand())}),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,phase:`queued`,behavior:n,samples:[],onSettled:i},this.scheduleScrollReconcile();return}this._iosGesture.end()}t<this._holdOffset&&this._canWriteScroll()&&(this.scrollState=null,this._flushHoldIfReady(!0),this._clampedAdjustment=null,t=Math.min(t,Math.max(this.getMaxScrollOffset(),0))),this.scrollState={...e,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,behavior:n,phase:vm(n,e.index!=null&&Bp(t,this.getScrollOffset())),onSettled:i},this._scrollToOffset(t,{behavior:n}),this.scheduleScrollReconcile()}},Sm=(e,t,n,r)=>{for(;e<=t;){let i=(e+t)/2|0,a=n(i);if(a<r)e=i+1;else if(a>r)t=i-1;else return i}return e>0?e-1:0};function Cm(e,t,n){let r=0;for(;r<=t;){let i=(r+t)/2|0,a=e[i*2];if(a<n)r=i+1;else if(a>n)t=i-1;else return i}return r>0?r-1:0}function wm(e,t,n,r,i,a){let o=e.length-1;if(e.length<=r)return{startIndex:0,endIndex:o};if(r===1&&i!==null){let e=Cm(i,o,n),r=e,a=n+t;for(;r<o&&i[r*2]+i[r*2+1]<a;)r++;return{startIndex:e,endIndex:r}}let s=Sm(0,o,t=>e[t].start,n),c=s;if(r===1)for(;c<o&&e[c].end<n+t;)c++;else if(r>1){let i=Array(r).fill(0);for(;c<o&&i.some((e,r)=>e<n+t&&(a[r]??-1)>=c);){let t=e[c];i[t.lane]=t.end,c++}let l=Array(r).fill(n+t);for(;s>=0&&l.some(e=>e>=n);){let t=e[s];l[t.lane]=t.start,s--}s=Math.max(0,s-s%r),c=Math.min(o,c+(r-1-c%r))}return{startIndex:s,endIndex:c}}var Tm=typeof document<`u`?z.useLayoutEffect:z.useEffect;function Em({useFlushSync:e=!0,directDomUpdates:t=!1,directDomUpdatesMode:n=`transform`,...r}){let[,i]=z.useReducer(e=>e+1,0),a=z.useRef(i).current,o=z.useRef({enabled:t,mode:n,container:null,lastSize:null,lastPositions:new WeakMap,renderedRange:null});o.current.enabled=t,o.current.mode=n;let s=z.useRef(!1),c=e=>{let t=o.current;if(!t.enabled||!t.container)return;let n=e.getTotalSize();if(n!==t.lastSize){t.lastSize=n;let r=e.options.horizontal?`width`:`height`;t.container.style[r]=`${n}px`}},l=(e,t,n)=>{let r=o.current,i=!!e.options.horizontal,a=t.start-e.options.scrollMargin;r.lastPositions.get(n)!==a&&(r.lastPositions.set(n,a),r.mode===`transform`?n.style.transform=i?`translate3d(${a}px, 0, 0)`:`translate3d(0, ${a}px, 0)`:n.style[i?`left`:`top`]=`${a}px`)},u=e=>{let t=o.current;if(t.enabled&&t.container){c(e);for(let t of e.getVirtualItems()){let n=e.elementsCache.get(t.key);n&&l(e,t,n)}}},d={...r,onChange:(t,n)=>{var i;let c=o.current,l=!0;if(c.enabled){u(t);let e=t.range,n=c.renderedRange;l=!n||n.isScrolling!==t.isScrolling||n.startIndex!==e?.startIndex||n.endIndex!==e?.endIndex}l&&(e&&n&&!s.current?(0,St.flushSync)(a):a()),(i=r.onChange)==null||i.call(r,t,n)}},[f]=z.useState(()=>{let e=new xm(d),t=e.measureElement;return e.measureElement=n=>{s.current=!0;try{t(n)}finally{s.current=!1}let r=o.current;if(n!==null&&r.enabled&&r.container){let t=e.measurementsCache[e.indexFromElement(n)];t&&l(e,t,n)}},Object.assign(e,{containerRef:t=>{let n=o.current;n.container=t,n.lastSize=null,t!==null&&u(e)}})});if(f.setOptions(d),t){let e=f.calculateRange();o.current.renderedRange=e&&{startIndex:e.startIndex,endIndex:e.endIndex,isScrolling:f.isScrolling}}return Tm(()=>f._didMount(),[]),Tm(()=>(c(f),f._willUpdate())),Tm(()=>{u(f)}),f}function Dm(e){return Em({observeElementRect:sm,observeElementOffset:fm,scrollToFn:_m,...e})}var Om=e(r(((e,t)=>{(function(n){var r;typeof e==`object`?t.exports=n():typeof define==`function`&&define.amd?define(n):(typeof window<`u`?r=window:typeof global<`u`?r=global:typeof self<`u`&&(r=self),r.objectHash=n())})(function(){return function e(t,r,i){function a(s,c){if(!r[s]){if(!t[s]){var l=typeof n==`function`&&n;if(!c&&l)return l(s,!0);if(o)return o(s,!0);throw Error(`Cannot find module '`+s+`'`)}c=r[s]={exports:{}},t[s][0].call(c.exports,function(e){var n=t[s][1][e];return a(n||e)},c,c.exports,e,t,r,i)}return r[s].exports}for(var o=typeof n==`function`&&n,s=0;s<i.length;s++)a(i[s]);return a}({1:[function(e,t,n){(function(r,i,a,o,s,c,l,u,d){var f=e(`crypto`);function p(e,t){t=g(e,t);var n;return(n=t.algorithm===`passthrough`?new y:f.createHash(t.algorithm)).write===void 0&&(n.write=n.update,n.end=n.update),v(t,n).dispatch(e),n.update||n.end(``),n.digest?n.digest(t.encoding===`buffer`?void 0:t.encoding):(e=n.read(),t.encoding===`buffer`?e:e.toString(t.encoding))}(n=t.exports=p).sha1=function(e){return p(e)},n.keys=function(e){return p(e,{excludeValues:!0,algorithm:`sha1`,encoding:`hex`})},n.MD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`})},n.keysMD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`,excludeValues:!0})};var m=f.getHashes?f.getHashes().slice():[`sha1`,`md5`],h=(m.push(`passthrough`),[`buffer`,`hex`,`binary`,`base64`]);function g(e,t){var n={};if(n.algorithm=(t||={}).algorithm||`sha1`,n.encoding=t.encoding||`hex`,n.excludeValues=!!t.excludeValues,n.algorithm=n.algorithm.toLowerCase(),n.encoding=n.encoding.toLowerCase(),n.ignoreUnknown=!0===t.ignoreUnknown,n.respectType=!1!==t.respectType,n.respectFunctionNames=!1!==t.respectFunctionNames,n.respectFunctionProperties=!1!==t.respectFunctionProperties,n.unorderedArrays=!0===t.unorderedArrays,n.unorderedSets=!1!==t.unorderedSets,n.unorderedObjects=!1!==t.unorderedObjects,n.replacer=t.replacer||void 0,n.excludeKeys=t.excludeKeys||void 0,e===void 0)throw Error(`Object argument required.`);for(var r=0;r<m.length;++r)m[r].toLowerCase()===n.algorithm.toLowerCase()&&(n.algorithm=m[r]);if(m.indexOf(n.algorithm)===-1)throw Error(`Algorithm "`+n.algorithm+`"  not supported. supported values: `+m.join(`, `));if(h.indexOf(n.encoding)===-1&&n.algorithm!==`passthrough`)throw Error(`Encoding "`+n.encoding+`"  not supported. supported values: `+h.join(`, `));return n}function _(e){if(typeof e==`function`)return/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e))!=null}function v(e,t,n){n||=[];function r(e){return t.update?t.update(e,`utf8`):t.write(e,`utf8`)}return{dispatch:function(t){return this[`_`+((t=e.replacer?e.replacer(t):t)===null?`null`:typeof t)](t)},_object:function(t){var i,o=Object.prototype.toString.call(t),s=/\[object (.*)\]/i.exec(o);if(s=(s=s?s[1]:`unknown:[`+o+`]`).toLowerCase(),0<=(o=n.indexOf(t)))return this.dispatch(`[CIRCULAR:`+o+`]`);if(n.push(t),a!==void 0&&a.isBuffer&&a.isBuffer(t))return r(`buffer:`),r(t);if(s===`object`||s===`function`||s===`asyncfunction`)return o=Object.keys(t),e.unorderedObjects&&(o=o.sort()),!1===e.respectType||_(t)||o.splice(0,0,`prototype`,`__proto__`,`constructor`),e.excludeKeys&&(o=o.filter(function(t){return!e.excludeKeys(t)})),r(`object:`+o.length+`:`),i=this,o.forEach(function(n){i.dispatch(n),r(`:`),e.excludeValues||i.dispatch(t[n]),r(`,`)});if(!this[`_`+s]){if(e.ignoreUnknown)return r(`[`+s+`]`);throw Error(`Unknown object type "`+s+`"`)}this[`_`+s](t)},_array:function(t,i){i=i===void 0?!1!==e.unorderedArrays:i;var a=this;if(r(`array:`+t.length+`:`),!i||t.length<=1)return t.forEach(function(e){return a.dispatch(e)});var o=[],i=t.map(function(t){var r=new y,i=n.slice();return v(e,r,i).dispatch(t),o=o.concat(i.slice(n.length)),r.read().toString()});return n=n.concat(o),i.sort(),this._array(i,!1)},_date:function(e){return r(`date:`+e.toJSON())},_symbol:function(e){return r(`symbol:`+e.toString())},_error:function(e){return r(`error:`+e.toString())},_boolean:function(e){return r(`bool:`+e.toString())},_string:function(e){r(`string:`+e.length+`:`),r(e.toString())},_function:function(t){r(`fn:`),_(t)?this.dispatch(`[native]`):this.dispatch(t.toString()),!1!==e.respectFunctionNames&&this.dispatch(`function-name:`+String(t.name)),e.respectFunctionProperties&&this._object(t)},_number:function(e){return r(`number:`+e.toString())},_xml:function(e){return r(`xml:`+e.toString())},_null:function(){return r(`Null`)},_undefined:function(){return r(`Undefined`)},_regexp:function(e){return r(`regex:`+e.toString())},_uint8array:function(e){return r(`uint8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint8clampedarray:function(e){return r(`uint8clampedarray:`),this.dispatch(Array.prototype.slice.call(e))},_int8array:function(e){return r(`int8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint16array:function(e){return r(`uint16array:`),this.dispatch(Array.prototype.slice.call(e))},_int16array:function(e){return r(`int16array:`),this.dispatch(Array.prototype.slice.call(e))},_uint32array:function(e){return r(`uint32array:`),this.dispatch(Array.prototype.slice.call(e))},_int32array:function(e){return r(`int32array:`),this.dispatch(Array.prototype.slice.call(e))},_float32array:function(e){return r(`float32array:`),this.dispatch(Array.prototype.slice.call(e))},_float64array:function(e){return r(`float64array:`),this.dispatch(Array.prototype.slice.call(e))},_arraybuffer:function(e){return r(`arraybuffer:`),this.dispatch(new Uint8Array(e))},_url:function(e){return r(`url:`+e.toString())},_map:function(t){return r(`map:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_set:function(t){return r(`set:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_file:function(e){return r(`file:`),this.dispatch([e.name,e.size,e.type,e.lastModfied])},_blob:function(){if(e.ignoreUnknown)return r(`[blob]`);throw Error(`Hashing Blob objects is currently not supported
(see https://github.com/puleos/object-hash/issues/26)
Use "options.replacer" or "options.ignoreUnknown"
`)},_domwindow:function(){return r(`domwindow`)},_bigint:function(e){return r(`bigint:`+e.toString())},_process:function(){return r(`process`)},_timer:function(){return r(`timer`)},_pipe:function(){return r(`pipe`)},_tcp:function(){return r(`tcp`)},_udp:function(){return r(`udp`)},_tty:function(){return r(`tty`)},_statwatcher:function(){return r(`statwatcher`)},_securecontext:function(){return r(`securecontext`)},_connection:function(){return r(`connection`)},_zlib:function(){return r(`zlib`)},_context:function(){return r(`context`)},_nodescript:function(){return r(`nodescript`)},_httpparser:function(){return r(`httpparser`)},_dataview:function(){return r(`dataview`)},_signal:function(){return r(`signal`)},_fsevent:function(){return r(`fsevent`)},_tlswrap:function(){return r(`tlswrap`)}}}function y(){return{buf:``,write:function(e){this.buf+=e},end:function(e){this.buf+=e},read:function(){return this.buf}}}n.writeToStream=function(e,t,n){return n===void 0&&(n=t,t={}),v(t=g(e,t),n).dispatch(e)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/fake_9a5aa49d.js`,`/`)},{buffer:3,crypto:5,lYpoI2:11}],2:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){(function(e){var t=typeof Uint8Array<`u`?Uint8Array:Array,n=43,r=47,i=48,a=97,o=65,s=45,c=95;function l(e){return e=e.charCodeAt(0),e===n||e===s?62:e===r||e===c?63:e<i?-1:e<i+10?e-i+26+26:e<o+26?e-o:e<a+26?e-a+26:void 0}e.toByteArray=function(e){var n,r;if(0<e.length%4)throw Error(`Invalid string. Length must be a multiple of 4`);var i=e.length,i=e.charAt(i-2)===`=`?2:+(e.charAt(i-1)===`=`),a=new t(3*e.length/4-i),o=0<i?e.length-4:e.length,s=0;function c(e){a[s++]=e}for(n=0;n<o;n+=4)c((16711680&(r=l(e.charAt(n))<<18|l(e.charAt(n+1))<<12|l(e.charAt(n+2))<<6|l(e.charAt(n+3))))>>16),c((65280&r)>>8),c(255&r);return i==2?c(255&(r=l(e.charAt(n))<<2|l(e.charAt(n+1))>>4)):i==1&&(c((r=l(e.charAt(n))<<10|l(e.charAt(n+1))<<4|l(e.charAt(n+2))>>2)>>8&255),c(255&r)),a},e.fromByteArray=function(e){var t,n,r,i,a=e.length%3,o=``;function s(e){return`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.charAt(e)}for(t=0,r=e.length-a;t<r;t+=3)n=(e[t]<<16)+(e[t+1]<<8)+e[t+2],o+=s((i=n)>>18&63)+s(i>>12&63)+s(i>>6&63)+s(63&i);switch(a){case 1:o=(o+=s((n=e[e.length-1])>>2))+s(n<<4&63)+`==`;break;case 2:o=(o=(o+=s((n=(e[e.length-2]<<8)+e[e.length-1])>>10))+s(n>>4&63))+s(n<<2&63)+`=`}return o}})(n===void 0?this.base64js={}:n)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js`,`/node_modules/gulp-browserify/node_modules/base64-js/lib`)},{buffer:3,lYpoI2:11}],3:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var d=e(`base64-js`),f=e(`ieee754`);function i(e,t,n){if(!(this instanceof i))return new i(e,t,n);var r,a,o,s,c=typeof e;if(t===`base64`&&c==`string`)for(e=(s=e).trim?s.trim():s.replace(/^\s+|\s+$/g,``);e.length%4!=0;)e+=`=`;if(c==`number`)r=te(e);else if(c==`string`)r=i.byteLength(e,t);else{if(c!=`object`)throw Error(`First argument needs to be a number, array or string.`);r=te(e.length)}if(i._useTypedArrays?a=i._augment(new Uint8Array(r)):((a=this).length=r,a._isBuffer=!0),i._useTypedArrays&&typeof e.byteLength==`number`)a._set(e);else if(ne(s=e)||i.isBuffer(s)||s&&typeof s==`object`&&typeof s.length==`number`)for(o=0;o<r;o++)i.isBuffer(e)?a[o]=e.readUInt8(o):a[o]=e[o];else if(c==`string`)a.write(e,0,t);else if(c==`number`&&!i._useTypedArrays&&!n)for(o=0;o<r;o++)a[o]=0;return a}function p(e,t,n,r){return i._charsWritten=j(function(e){for(var t=[],n=0;n<e.length;n++)t.push(255&e.charCodeAt(n));return t}(t),e,n,r)}function m(e,t,n,r){return i._charsWritten=j(function(e){for(var t,n,r=[],i=0;i<e.length;i++)n=e.charCodeAt(i),t=n>>8,n%=256,r.push(n),r.push(t);return r}(t),e,n,r)}function h(e,t,n){var r=``;n=Math.min(e.length,n);for(var i=t;i<n;i++)r+=String.fromCharCode(e[i]);return r}function g(e,t,n,r){r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+1<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(i=e[t],t+1<r&&(i|=e[t+1]<<8)):(i=e[t]<<8,t+1<r&&(i|=e[t+1])),i}function _(e,t,n,r){r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+3<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(t+2<r&&(i=e[t+2]<<16),t+1<r&&(i|=e[t+1]<<8),i|=e[t],t+3<r&&(i+=e[t+3]<<24>>>0)):(t+1<r&&(i=e[t+1]<<16),t+2<r&&(i|=e[t+2]<<8),t+3<r&&(i|=e[t+3]),i+=e[t]<<24>>>0),i}function v(e,t,n,r){if(r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+1<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=g(e,t,n,!0),32768&r?-1*(65535-r+1):r}function y(e,t,n,r){if(r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t!=null,`missing offset`),M(t+3<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=_(e,t,n,!0),2147483648&r?-1*(4294967295-r+1):r}function b(e,t,n,r){return r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t+3<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,23,4)}function x(e,t,n,r){return r||(M(typeof n==`boolean`,`missing or invalid endian`),M(t+7<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,52,8)}function S(e,t,n,r,i){if(i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+1<e.length,`trying to write beyond buffer length`),ae(t,65535)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,2);a<o;a++)e[n+a]=(t&255<<8*(r?a:1-a))>>>8*(r?a:1-a)}function C(e,t,n,r,i){if(i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+3<e.length,`trying to write beyond buffer length`),ae(t,4294967295)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,4);a<o;a++)e[n+a]=t>>>8*(r?a:3-a)&255}function w(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+1<e.length,`Trying to write beyond buffer length`),oe(t,32767,-32768)),e.length<=n||S(e,0<=t?t:65535+t+1,n,r,i)}function T(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+3<e.length,`Trying to write beyond buffer length`),oe(t,2147483647,-2147483648)),e.length<=n||C(e,0<=t?t:4294967295+t+1,n,r,i)}function E(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+3<e.length,`Trying to write beyond buffer length`),se(t,34028234663852886e22,-34028234663852886e22)),e.length<=n||f.write(e,t,n,r,23,4)}function ee(e,t,n,r,i){i||(M(t!=null,`missing value`),M(typeof r==`boolean`,`missing or invalid endian`),M(n!=null,`missing offset`),M(n+7<e.length,`Trying to write beyond buffer length`),se(t,17976931348623157e292,-17976931348623157e292)),e.length<=n||f.write(e,t,n,r,52,8)}n.Buffer=i,n.SlowBuffer=i,n.INSPECT_MAX_BYTES=50,i.poolSize=8192,i._useTypedArrays=function(){try{var e=new Uint8Array(new ArrayBuffer(0));return e.foo=function(){return 42},e.foo()===42&&typeof e.subarray==`function`}catch{return!1}}(),i.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`binary`:case`base64`:case`raw`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},i.isBuffer=function(e){return!(e==null||!e._isBuffer)},i.byteLength=function(e,t){var n;switch(e+=``,t||`utf8`){case`hex`:n=e.length/2;break;case`utf8`:case`utf-8`:n=re(e).length;break;case`ascii`:case`binary`:case`raw`:n=e.length;break;case`base64`:n=A(e).length;break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:n=2*e.length;break;default:throw Error(`Unknown encoding`)}return n},i.concat=function(e,t){if(M(ne(e),`Usage: Buffer.concat(list, [totalLength])
list should be an Array.`),e.length===0)return new i(0);if(e.length===1)return e[0];if(typeof t!=`number`)for(a=t=0;a<e.length;a++)t+=e[a].length;for(var n=new i(t),r=0,a=0;a<e.length;a++){var o=e[a];o.copy(n,r),r+=o.length}return n},i.prototype.write=function(e,t,n,r){isFinite(t)?isFinite(n)||(r=n,n=void 0):(l=r,r=t,t=n,n=l),t=Number(t)||0;var a,o,s,c,l=this.length-t;switch((!n||l<(n=Number(n)))&&(n=l),r=String(r||`utf8`).toLowerCase()){case`hex`:a=function(e,t,n,r){n=Number(n)||0;var a=e.length-n;(!r||a<(r=Number(r)))&&(r=a),M((a=t.length)%2==0,`Invalid hex string`),a/2<r&&(r=a/2);for(var o=0;o<r;o++){var s=parseInt(t.substr(2*o,2),16);M(!isNaN(s),`Invalid hex string`),e[n+o]=s}return i._charsWritten=2*o,o}(this,e,t,n);break;case`utf8`:case`utf-8`:o=this,s=t,c=n,a=i._charsWritten=j(re(e),o,s,c);break;case`ascii`:case`binary`:a=p(this,e,t,n);break;case`base64`:o=this,s=t,c=n,a=i._charsWritten=j(A(e),o,s,c);break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:a=m(this,e,t,n);break;default:throw Error(`Unknown encoding`)}return a},i.prototype.toString=function(e,t,n){var r,i,a,o,s=this;if(e=String(e||`utf8`).toLowerCase(),t=Number(t)||0,(n=n===void 0?s.length:Number(n))===t)return``;switch(e){case`hex`:r=function(e,t,n){var r=e.length;(!t||t<0)&&(t=0),(!n||n<0||r<n)&&(n=r);for(var i=``,a=t;a<n;a++)i+=k(e[a]);return i}(s,t,n);break;case`utf8`:case`utf-8`:r=function(e,t,n){var r=``,i=``;n=Math.min(e.length,n);for(var a=t;a<n;a++)e[a]<=127?(r+=ie(i)+String.fromCharCode(e[a]),i=``):i+=`%`+e[a].toString(16);return r+ie(i)}(s,t,n);break;case`ascii`:case`binary`:r=h(s,t,n);break;case`base64`:i=s,o=n,r=(a=t)===0&&o===i.length?d.fromByteArray(i):d.fromByteArray(i.slice(a,o));break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:r=function(e,t,n){for(var r=e.slice(t,n),i=``,a=0;a<r.length;a+=2)i+=String.fromCharCode(r[a]+256*r[a+1]);return i}(s,t,n);break;default:throw Error(`Unknown encoding`)}return r},i.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}},i.prototype.copy=function(e,t,n,r){if(t||=0,(r=r||r===0?r:this.length)!==(n||=0)&&e.length!==0&&this.length!==0){M(n<=r,`sourceEnd < sourceStart`),M(0<=t&&t<e.length,`targetStart out of bounds`),M(0<=n&&n<this.length,`sourceStart out of bounds`),M(0<=r&&r<=this.length,`sourceEnd out of bounds`),r>this.length&&(r=this.length);var a=(r=e.length-t<r-n?e.length-t+n:r)-n;if(a<100||!i._useTypedArrays)for(var o=0;o<a;o++)e[o+t]=this[o+n];else e._set(this.subarray(n,n+a),t)}},i.prototype.slice=function(e,t){var n=this.length;if(e=O(e,n,0),t=O(t,n,n),i._useTypedArrays)return i._augment(this.subarray(e,t));for(var r=t-e,a=new i(r,void 0,!0),o=0;o<r;o++)a[o]=this[o+e];return a},i.prototype.get=function(e){return console.log(`.get() is deprecated. Access using array indexes instead.`),this.readUInt8(e)},i.prototype.set=function(e,t){return console.log(`.set() is deprecated. Access using array indexes instead.`),this.writeUInt8(e,t)},i.prototype.readUInt8=function(e,t){if(t||(M(e!=null,`missing offset`),M(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return this[e]},i.prototype.readUInt16LE=function(e,t){return g(this,e,!0,t)},i.prototype.readUInt16BE=function(e,t){return g(this,e,!1,t)},i.prototype.readUInt32LE=function(e,t){return _(this,e,!0,t)},i.prototype.readUInt32BE=function(e,t){return _(this,e,!1,t)},i.prototype.readInt8=function(e,t){if(t||(M(e!=null,`missing offset`),M(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return 128&this[e]?-1*(255-this[e]+1):this[e]},i.prototype.readInt16LE=function(e,t){return v(this,e,!0,t)},i.prototype.readInt16BE=function(e,t){return v(this,e,!1,t)},i.prototype.readInt32LE=function(e,t){return y(this,e,!0,t)},i.prototype.readInt32BE=function(e,t){return y(this,e,!1,t)},i.prototype.readFloatLE=function(e,t){return b(this,e,!0,t)},i.prototype.readFloatBE=function(e,t){return b(this,e,!1,t)},i.prototype.readDoubleLE=function(e,t){return x(this,e,!0,t)},i.prototype.readDoubleBE=function(e,t){return x(this,e,!1,t)},i.prototype.writeUInt8=function(e,t,n){n||(M(e!=null,`missing value`),M(t!=null,`missing offset`),M(t<this.length,`trying to write beyond buffer length`),ae(e,255)),t>=this.length||(this[t]=e)},i.prototype.writeUInt16LE=function(e,t,n){S(this,e,t,!0,n)},i.prototype.writeUInt16BE=function(e,t,n){S(this,e,t,!1,n)},i.prototype.writeUInt32LE=function(e,t,n){C(this,e,t,!0,n)},i.prototype.writeUInt32BE=function(e,t,n){C(this,e,t,!1,n)},i.prototype.writeInt8=function(e,t,n){n||(M(e!=null,`missing value`),M(t!=null,`missing offset`),M(t<this.length,`Trying to write beyond buffer length`),oe(e,127,-128)),t>=this.length||(0<=e?this.writeUInt8(e,t,n):this.writeUInt8(255+e+1,t,n))},i.prototype.writeInt16LE=function(e,t,n){w(this,e,t,!0,n)},i.prototype.writeInt16BE=function(e,t,n){w(this,e,t,!1,n)},i.prototype.writeInt32LE=function(e,t,n){T(this,e,t,!0,n)},i.prototype.writeInt32BE=function(e,t,n){T(this,e,t,!1,n)},i.prototype.writeFloatLE=function(e,t,n){E(this,e,t,!0,n)},i.prototype.writeFloatBE=function(e,t,n){E(this,e,t,!1,n)},i.prototype.writeDoubleLE=function(e,t,n){ee(this,e,t,!0,n)},i.prototype.writeDoubleBE=function(e,t,n){ee(this,e,t,!1,n)},i.prototype.fill=function(e,t,n){if(t||=0,n||=this.length,M(typeof(e=typeof(e||=0)==`string`?e.charCodeAt(0):e)==`number`&&!isNaN(e),`value is not a number`),M(t<=n,`end < start`),n!==t&&this.length!==0){M(0<=t&&t<this.length,`start out of bounds`),M(0<=n&&n<=this.length,`end out of bounds`);for(var r=t;r<n;r++)this[r]=e}},i.prototype.inspect=function(){for(var e=[],t=this.length,r=0;r<t;r++)if(e[r]=k(this[r]),r===n.INSPECT_MAX_BYTES){e[r+1]=`...`;break}return`<Buffer `+e.join(` `)+`>`},i.prototype.toArrayBuffer=function(){if(typeof Uint8Array>`u`)throw Error(`Buffer.toArrayBuffer not supported in this browser`);if(i._useTypedArrays)return new i(this).buffer;for(var e=new Uint8Array(this.length),t=0,n=e.length;t<n;t+=1)e[t]=this[t];return e.buffer};var D=i.prototype;function O(e,t,n){return typeof e==`number`?t<=(e=~~e)?t:0<=e||0<=(e+=t)?e:0:n}function te(e){return(e=~~Math.ceil(+e))<0?0:e}function ne(e){return(Array.isArray||function(e){return Object.prototype.toString.call(e)===`[object Array]`})(e)}function k(e){return e<16?`0`+e.toString(16):e.toString(16)}function re(e){for(var t=[],n=0;n<e.length;n++){var r=e.charCodeAt(n);if(r<=127)t.push(e.charCodeAt(n));else for(var i=n,a=(55296<=r&&r<=57343&&n++,encodeURIComponent(e.slice(i,n+1)).substr(1).split(`%`)),o=0;o<a.length;o++)t.push(parseInt(a[o],16))}return t}function A(e){return d.toByteArray(e)}function j(e,t,n,r){for(var i=0;i<r&&!(i+n>=t.length||i>=e.length);i++)t[i+n]=e[i];return i}function ie(e){try{return decodeURIComponent(e)}catch{return`�`}}function ae(e,t){M(typeof e==`number`,`cannot write a non-number as a number`),M(0<=e,`specified a negative value for writing an unsigned value`),M(e<=t,`value is larger than maximum value for type`),M(Math.floor(e)===e,`value has a fractional component`)}function oe(e,t,n){M(typeof e==`number`,`cannot write a non-number as a number`),M(e<=t,`value larger than maximum allowed value`),M(n<=e,`value smaller than minimum allowed value`),M(Math.floor(e)===e,`value has a fractional component`)}function se(e,t,n){M(typeof e==`number`,`cannot write a non-number as a number`),M(e<=t,`value larger than maximum allowed value`),M(n<=e,`value smaller than minimum allowed value`)}function M(e,t){if(!e)throw Error(t||`Failed assertion`)}i._augment=function(e){return e._isBuffer=!0,e._get=e.get,e._set=e.set,e.get=D.get,e.set=D.set,e.write=D.write,e.toString=D.toString,e.toLocaleString=D.toString,e.toJSON=D.toJSON,e.copy=D.copy,e.slice=D.slice,e.readUInt8=D.readUInt8,e.readUInt16LE=D.readUInt16LE,e.readUInt16BE=D.readUInt16BE,e.readUInt32LE=D.readUInt32LE,e.readUInt32BE=D.readUInt32BE,e.readInt8=D.readInt8,e.readInt16LE=D.readInt16LE,e.readInt16BE=D.readInt16BE,e.readInt32LE=D.readInt32LE,e.readInt32BE=D.readInt32BE,e.readFloatLE=D.readFloatLE,e.readFloatBE=D.readFloatBE,e.readDoubleLE=D.readDoubleLE,e.readDoubleBE=D.readDoubleBE,e.writeUInt8=D.writeUInt8,e.writeUInt16LE=D.writeUInt16LE,e.writeUInt16BE=D.writeUInt16BE,e.writeUInt32LE=D.writeUInt32LE,e.writeUInt32BE=D.writeUInt32BE,e.writeInt8=D.writeInt8,e.writeInt16LE=D.writeInt16LE,e.writeInt16BE=D.writeInt16BE,e.writeInt32LE=D.writeInt32LE,e.writeInt32BE=D.writeInt32BE,e.writeFloatLE=D.writeFloatLE,e.writeFloatBE=D.writeFloatBE,e.writeDoubleLE=D.writeDoubleLE,e.writeDoubleBE=D.writeDoubleBE,e.fill=D.fill,e.inspect=D.inspect,e.toArrayBuffer=D.toArrayBuffer,e}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/buffer/index.js`,`/node_modules/gulp-browserify/node_modules/buffer`)},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=4,f=new i(d);f.fill(0),t.exports={hash:function(e,t,n,r){for(var a=t(function(e,t){e.length%d!=0&&(n=e.length+(d-e.length%d),e=i.concat([e,f],n));for(var n,r=[],a=t?e.readInt32BE:e.readInt32LE,o=0;o<e.length;o+=d)r.push(a.call(e,o));return r}(e=i.isBuffer(e)?e:new i(e),r),8*e.length),t=r,o=new i(n),s=t?o.writeInt32BE:o.writeInt32LE,c=0;c<a.length;c++)s.call(o,a[c],4*c,!0);return o}}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],5:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=e(`./sha`),f=e(`./sha256`),p=e(`./rng`),m={sha1:d,sha256:f,md5:e(`./md5`)},h=64,g=new i(h);function _(e,t){var n=m[e||=`sha1`],r=[];return n||v(`algorithm:`,e,`is not yet supported`),{update:function(e){return i.isBuffer(e)||(e=new i(e)),r.push(e),e.length,this},digest:function(e){var a=i.concat(r),a=t?function(e,t,n){i.isBuffer(t)||(t=new i(t)),i.isBuffer(n)||(n=new i(n)),t.length>h?t=e(t):t.length<h&&(t=i.concat([t,g],h));for(var r=new i(h),a=new i(h),o=0;o<h;o++)r[o]=54^t[o],a[o]=92^t[o];return n=e(i.concat([r,n])),e(i.concat([a,n]))}(n,t,a):n(a);return r=null,e?a.toString(e):a}}}function v(){var e=[].slice.call(arguments).join(` `);throw Error([e,`we accept pull requests`,`http://github.com/dominictarr/crypto-browserify`].join(`
`))}g.fill(0),n.createHash=function(e){return _(e)},n.createHmac=_,n.randomBytes=function(e,t){if(!t||!t.call)return new i(p(e));try{t.call(this,void 0,new i(p(e)))}catch(e){t(e)}};var y,b=[`createCredentials`,`createCipher`,`createCipheriv`,`createDecipher`,`createDecipheriv`,`createSign`,`createVerify`,`createDiffieHellman`,`pbkdf2`],x=function(e){n[e]=function(){v(`sorry,`,e,`is not implemented yet`)}};for(y in b)x(b[y],y)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;for(var n=1732584193,r=-271733879,i=-1732584194,a=271733878,o=0;o<e.length;o+=16){var s=n,c=r,l=i,u=a,n=m(n,r,i,a,e[o+0],7,-680876936),a=m(a,n,r,i,e[o+1],12,-389564586),i=m(i,a,n,r,e[o+2],17,606105819),r=m(r,i,a,n,e[o+3],22,-1044525330);n=m(n,r,i,a,e[o+4],7,-176418897),a=m(a,n,r,i,e[o+5],12,1200080426),i=m(i,a,n,r,e[o+6],17,-1473231341),r=m(r,i,a,n,e[o+7],22,-45705983),n=m(n,r,i,a,e[o+8],7,1770035416),a=m(a,n,r,i,e[o+9],12,-1958414417),i=m(i,a,n,r,e[o+10],17,-42063),r=m(r,i,a,n,e[o+11],22,-1990404162),n=m(n,r,i,a,e[o+12],7,1804603682),a=m(a,n,r,i,e[o+13],12,-40341101),i=m(i,a,n,r,e[o+14],17,-1502002290),n=h(n,r=m(r,i,a,n,e[o+15],22,1236535329),i,a,e[o+1],5,-165796510),a=h(a,n,r,i,e[o+6],9,-1069501632),i=h(i,a,n,r,e[o+11],14,643717713),r=h(r,i,a,n,e[o+0],20,-373897302),n=h(n,r,i,a,e[o+5],5,-701558691),a=h(a,n,r,i,e[o+10],9,38016083),i=h(i,a,n,r,e[o+15],14,-660478335),r=h(r,i,a,n,e[o+4],20,-405537848),n=h(n,r,i,a,e[o+9],5,568446438),a=h(a,n,r,i,e[o+14],9,-1019803690),i=h(i,a,n,r,e[o+3],14,-187363961),r=h(r,i,a,n,e[o+8],20,1163531501),n=h(n,r,i,a,e[o+13],5,-1444681467),a=h(a,n,r,i,e[o+2],9,-51403784),i=h(i,a,n,r,e[o+7],14,1735328473),n=g(n,r=h(r,i,a,n,e[o+12],20,-1926607734),i,a,e[o+5],4,-378558),a=g(a,n,r,i,e[o+8],11,-2022574463),i=g(i,a,n,r,e[o+11],16,1839030562),r=g(r,i,a,n,e[o+14],23,-35309556),n=g(n,r,i,a,e[o+1],4,-1530992060),a=g(a,n,r,i,e[o+4],11,1272893353),i=g(i,a,n,r,e[o+7],16,-155497632),r=g(r,i,a,n,e[o+10],23,-1094730640),n=g(n,r,i,a,e[o+13],4,681279174),a=g(a,n,r,i,e[o+0],11,-358537222),i=g(i,a,n,r,e[o+3],16,-722521979),r=g(r,i,a,n,e[o+6],23,76029189),n=g(n,r,i,a,e[o+9],4,-640364487),a=g(a,n,r,i,e[o+12],11,-421815835),i=g(i,a,n,r,e[o+15],16,530742520),n=_(n,r=g(r,i,a,n,e[o+2],23,-995338651),i,a,e[o+0],6,-198630844),a=_(a,n,r,i,e[o+7],10,1126891415),i=_(i,a,n,r,e[o+14],15,-1416354905),r=_(r,i,a,n,e[o+5],21,-57434055),n=_(n,r,i,a,e[o+12],6,1700485571),a=_(a,n,r,i,e[o+3],10,-1894986606),i=_(i,a,n,r,e[o+10],15,-1051523),r=_(r,i,a,n,e[o+1],21,-2054922799),n=_(n,r,i,a,e[o+8],6,1873313359),a=_(a,n,r,i,e[o+15],10,-30611744),i=_(i,a,n,r,e[o+6],15,-1560198380),r=_(r,i,a,n,e[o+13],21,1309151649),n=_(n,r,i,a,e[o+4],6,-145523070),a=_(a,n,r,i,e[o+11],10,-1120210379),i=_(i,a,n,r,e[o+2],15,718787259),r=_(r,i,a,n,e[o+9],21,-343485551),n=v(n,s),r=v(r,c),i=v(i,l),a=v(a,u)}return[n,r,i,a]}function p(e,t,n,r,i,a){return v((t=v(v(t,e),v(r,a)))<<i|t>>>32-i,n)}function m(e,t,n,r,i,a,o){return p(t&n|~t&r,e,t,i,a,o)}function h(e,t,n,r,i,a,o){return p(t&r|n&~r,e,t,i,a,o)}function g(e,t,n,r,i,a,o){return p(t^n^r,e,t,i,a,o)}function _(e,t,n,r,i,a,o){return p(n^(t|~r),e,t,i,a,o)}function v(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}t.exports=function(e){return d.hash(e,f,16)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u;t.exports=u||function(e){for(var t,n=Array(e),r=0;r<e;r++)!(3&r)&&(t=4294967296*Math.random()),n[r]=t>>>((3&r)<<3)&255;return n}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],8:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var n,r,i,a=Array(80),o=1732584193,s=-271733879,c=-1732584194,l=271733878,u=-1009589776,d=0;d<e.length;d+=16){for(var f=o,h=s,g=c,_=l,v=u,y=0;y<80;y++){a[y]=y<16?e[d+y]:m(a[y-3]^a[y-8]^a[y-14]^a[y-16],1);var b=p(p(m(o,5),(b=s,r=c,i=l,(n=y)<20?b&r|~b&i:!(n<40)&&n<60?b&r|b&i|r&i:b^r^i)),p(p(u,a[y]),(n=y)<20?1518500249:n<40?1859775393:n<60?-1894007588:-899497514)),u=l,l=c,c=m(s,30),s=o,o=b}o=p(o,f),s=p(s,h),c=p(c,g),l=p(l,_),u=p(u,v)}return[o,s,c,l,u]}function p(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function m(e,t){return e<<t|e>>>32-t}t.exports=function(e){return d.hash(e,f,20,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){function d(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function f(e,t){var n,r=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],i=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],a=Array(64);e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var o,s,c=0;c<e.length;c+=16){for(var l=i[0],u=i[1],f=i[2],p=i[3],g=i[4],_=i[5],v=i[6],y=i[7],b=0;b<64;b++)a[b]=b<16?e[b+c]:d(d(d((s=a[b-2],m(s,17)^m(s,19)^h(s,10)),a[b-7]),(s=a[b-15],m(s,7)^m(s,18)^h(s,3))),a[b-16]),n=d(d(d(d(y,m(s=g,6)^m(s,11)^m(s,25)),g&_^~g&v),r[b]),a[b]),o=d(m(o=l,2)^m(o,13)^m(o,22),l&u^l&f^u&f),y=v,v=_,_=g,g=d(p,n),p=f,f=u,u=l,l=d(n,o);i[0]=d(l,i[0]),i[1]=d(u,i[1]),i[2]=d(f,i[2]),i[3]=d(p,i[3]),i[4]=d(g,i[4]),i[5]=d(_,i[5]),i[6]=d(v,i[6]),i[7]=d(y,i[7])}return i}var p=e(`./helpers`),m=function(e,t){return e>>>t|e<<32-t},h=function(e,t){return e>>>t};t.exports=function(e){return p.hash(e,f,32,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){n.read=function(e,t,n,r,i){var a,o,s=8*i-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,i=e[t+d];for(d+=f,a=i&(1<<-u)-1,i>>=-u,u+=s;0<u;a=256*a+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;0<u;o=256*o+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else{if(a===c)return o?NaN:1/0*(i?-1:1);o+=2**r,a-=l}return(i?-1:1)*o*2**(a-r)},n.write=function(e,t,n,r,i,a){var o,s,c=8*a-i-1,l=(1<<c)-1,u=l>>1,d=i===23?2**-24-2**-77:0,f=r?0:a-1,p=r?1:-1,a=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=l):(o=Math.floor(Math.log(t)/Math.LN2),t*(r=2**-o)<1&&(o--,r*=2),2<=(t+=1<=o+u?d/r:d*2**(1-u))*r&&(o++,r/=2),l<=o+u?(s=0,o=l):1<=o+u?(s=(t*r-1)*2**i,o+=u):(s=t*2**(u-1)*2**i,o=0));8<=i;e[n+f]=255&s,f+=p,s/=256,i-=8);for(o=o<<i|s,c+=i;0<c;e[n+f]=255&o,f+=p,o/=256,c-=8);e[n+f-p]|=128*a}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/ieee754/index.js`,`/node_modules/gulp-browserify/node_modules/ieee754`)},{buffer:3,lYpoI2:11}],11:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u,d,f;function p(){}(e=t.exports={}).nextTick=(d=typeof window<`u`&&window.setImmediate,f=typeof window<`u`&&window.postMessage&&window.addEventListener,d?function(e){return window.setImmediate(e)}:f?(u=[],window.addEventListener(`message`,function(e){var t=e.source;t!==window&&t!==null||e.data!==`process-tick`||(e.stopPropagation(),0<u.length&&u.shift()())},!0),function(e){u.push(e),window.postMessage(`process-tick`,`*`)}):function(e){setTimeout(e,0)}),e.title=`browser`,e.browser=!0,e.env={},e.argv=[],e.on=p,e.addListener=p,e.once=p,e.off=p,e.removeListener=p,e.removeAllListeners=p,e.emit=p,e.binding=function(e){throw Error(`process.binding is not supported`)},e.cwd=function(){return`/`},e.chdir=function(e){throw Error(`process.chdir is not supported`)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/process/browser.js`,`/node_modules/gulp-browserify/node_modules/process`)},{buffer:3,lYpoI2:11}]},{},[1])(1)})}))(),1);L(),L(),L();var km=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Am=e=>Array.isArray(e)?[...e]:km(e)?F({},e):{};function jm(e,t,n){let r=t.split(`.`),i=F({},e),a=i;for(let e=0;e<r.length;e++){let[t,i]=r[e].replace(`]`,``).split(`[`),o=e===r.length-1;if(i!==void 0){a[t]=Array.isArray(a[t])?[...a[t]]:[];let e=Number(i);if(o){a[t][e]=n;continue}a[t][e]=Am(a[t][e]),a=a[t][e]}else o?a[t]=n:(a[t]=Am(a[t]),a=a[t])}return i}L(),L();var Mm={Button:`_Button_oe4qj_1`,"Button--medium":`_Button--medium_oe4qj_34`,"Button--large":`_Button--large_oe4qj_62`,"Button-icon":`_Button-icon_oe4qj_89`,"Button--primary":`_Button--primary_oe4qj_93`,"Button--disabled":`_Button--disabled_oe4qj_123`,"Button--secondary":`_Button--secondary_oe4qj_135`,"Button--flush":`_Button--flush_oe4qj_171`,"Button--fullWidth":`_Button--fullWidth_oe4qj_179`,"Button-spinner":`_Button-spinner_oe4qj_184`};L();var Nm=/^(data-.*)$/,Pm=e=>{let t={};for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&Nm.test(n)&&(t[n]=e[n]);return t},Fm=R(`Button`,Mm),Im=e=>{var t=e,{children:n,href:r,onClick:i,variant:a=`primary`,type:o,disabled:s,tabIndex:c,newTab:l,fullWidth:u,icon:d,size:f=`medium`,loading:p=!1}=t,m=ut(t,[`children`,`href`,`onClick`,`variant`,`type`,`disabled`,`tabIndex`,`newTab`,`fullWidth`,`icon`,`size`,`loading`]);let[h,g]=(0,z.useState)(p);(0,z.useEffect)(()=>g(p),[p]);let _=r?`a`:o?`button`:`span`,v=Pm(m);return(0,B.jsxs)(_,I(F({className:Fm({primary:a===`primary`,secondary:a===`secondary`,disabled:s,fullWidth:u,[f]:!0}),onClick:e=>{i&&(g(!0),Promise.resolve(i(e)).then(()=>{g(!1)}))},type:o,disabled:s||h,tabIndex:c,target:l?`_blank`:void 0,rel:l?`noreferrer`:void 0,href:r},v),{children:[d&&(0,B.jsx)(`div`,{className:Fm(`icon`),children:d}),n,h&&(0,B.jsx)(`div`,{className:Fm(`spinner`),children:(0,B.jsx)(ue,{size:14})})]}))};L(),L();var Lm={InputWrapper:`_InputWrapper_1e4q5_2`,"Input-label":`_Input-label_1e4q5_21`,"Input-labelIcon":`_Input-labelIcon_1e4q5_33`,"Input-disabledIcon":`_Input-disabledIcon_1e4q5_40`,"Input-labelEndIcon":`_Input-labelEndIcon_1e4q5_45`,"Input-input":`_Input-input_1e4q5_56`,"Input-select":`_Input-select_1e4q5_88`,"Input-selectIcon":`_Input-selectIcon_1e4q5_98`,Input:`_Input_1e4q5_2`,"Input--readOnly":`_Input--readOnly_1e4q5_138`,"Input-radioGroupItems":`_Input-radioGroupItems_1e4q5_177`,"Input-radio":`_Input-radio_1e4q5_177`,"Input-radioInner":`_Input-radioInner_1e4q5_206`,"Input-radioInput":`_Input-radioInput_1e4q5_288`,"Input-checkboxGroupItems":`_Input-checkboxGroupItems_1e4q5_318`,"Input-checkbox":`_Input-checkbox_1e4q5_318`,"Input-checkboxInput":`_Input-checkboxInput_1e4q5_338`},Rm=R(`Input`,Lm),zm=({children:e,icon:t,endIcon:n,label:r,el:i=`label`,readOnly:a,className:o})=>{let s=i,c=A(`field-readonly`);return(0,B.jsxs)(s,{className:o,children:[(0,B.jsxs)(`div`,{className:Rm(`label`),children:[t?(0,B.jsx)(`div`,{className:Rm(`labelIcon`),children:t}):(0,B.jsx)(B.Fragment,{}),r,a&&(0,B.jsx)(`div`,{className:Rm(`disabledIcon`),title:c,children:(0,B.jsx)(be,{size:`12`})}),n?(0,B.jsx)(`div`,{className:Rm(`labelEndIcon`),children:n}):(0,B.jsx)(B.Fragment,{})]}),e]})},Bm=({children:e,icon:t,endIcon:n,label:r,el:i=`label`,readOnly:a})=>{let o=N(e=>e.overrides),s=(0,z.useMemo)(()=>o.fieldLabel||zm,[o]);return r?(0,B.jsx)(s,{label:r,icon:t,endIcon:n,className:Rm({readOnly:a}),readOnly:a,el:i,children:e}):(0,B.jsx)(B.Fragment,{children:e})};L(),L();var Vm=(...e)=>[...e].filter(Boolean).join(` `);L();var Hm=()=>{if(z.useId!==void 0)return z.useId();let[e]=(0,z.useState)(pe());return e};L();var Um={"FieldGroup-box":`_FieldGroup-box_gwfyv_1`,"FieldGroup-box--card":`_FieldGroup-box--card_gwfyv_9`,"FieldGroup-fieldset":`_FieldGroup-fieldset_gwfyv_16`,"FieldGroup-box--flush":`_FieldGroup-box--flush_gwfyv_42`,"FieldGroup--collapsed":`_FieldGroup--collapsed_gwfyv_85`,"FieldGroup--expanded":`_FieldGroup--expanded_gwfyv_90`,"FieldGroup-toggle":`_FieldGroup-toggle_gwfyv_94`,"FieldGroup--flush":`_FieldGroup--flush_gwfyv_119`,"FieldGroup-toggleIcon":`_FieldGroup-toggleIcon_gwfyv_138`};L();var Wm=({fieldGroupKey:e,defaultExpanded:t=!1})=>{let n=N(e=>e.dispatch),r=xe(),i=N(t=>t.state.ui.expandedFieldGroups[e]),[a,o]=(0,z.useState)(t);return{expanded:r?i??t:a,toggleExpanded:(0,z.useCallback)(()=>{r?n({type:`setUi`,ui:n=>({expandedFieldGroups:I(F({},n.expandedFieldGroups),{[e]:!(n.expandedFieldGroups[e]??t)})})}):o(e=>!e)},[r,n,e,t]),unsetExpanded:(0,z.useCallback)(()=>{r&&n({type:`setUi`,ui:t=>{let n=F({},t.expandedFieldGroups);return delete n[e],{expandedFieldGroups:n}}})},[r,n,e])}},Gm=R(`FieldGroup`,Um),Km=R(`FieldGroup-box`,Um),qm=({variant:e=`flush`,collapsible:t=!1,label:n,icon:r,children:i,Label:a=Bm,readOnly:o,expanded:s=!1,onToggle:c})=>{let l=Hm();if(!z.Children.toArray(i).some(e=>typeof e!=`string`||e.trim()!==``))return null;let u=(0,B.jsx)(`div`,{id:l,className:Km({flush:e===`flush`,card:e===`card`}),children:(0,B.jsx)(`fieldset`,{className:Gm(`fieldset`),children:i})});if(t){let t=(0,B.jsx)(`span`,{className:Gm(`toggleIcon`),children:(0,B.jsx)(Me,{size:16})});return(0,B.jsxs)(`div`,{className:Gm({collapsed:!s,expanded:s,flush:e===`flush`}),"data-puck-field-group-collapsible":!0,children:[(0,B.jsx)(`button`,{type:`button`,className:Gm(`toggle`),"aria-expanded":s,"aria-controls":s?l:void 0,onClick:()=>c?.(!s),children:n?(0,B.jsx)(Bm,{label:n,icon:r,endIcon:t,el:`div`,readOnly:o}):(0,B.jsx)(zm,{label:``,icon:r,endIcon:t,el:`div`,readOnly:o})}),s&&u]})}return(0,B.jsx)(`div`,{className:Gm({flush:e===`flush`}),children:(0,B.jsx)(a,{label:n,icon:r,el:`div`,readOnly:o,children:u})})},Jm=({children:e,className:t,collapsible:n=!1})=>(0,B.jsx)(`div`,{className:Vm(Gm(`item`),t),"data-puck-field-group-collapsible":n||void 0,children:e});L(),L(),L(),L(),L();var Ym={ArrayField:`_ArrayField_xob4n_5`,"ArrayField--isDraggingFrom":`_ArrayField--isDraggingFrom_xob4n_30`,"ArrayField-addButton":`_ArrayField-addButton_xob4n_38`,"ArrayField--hasItems":`_ArrayField--hasItems_xob4n_58`,"ArrayField-inner":`_ArrayField-inner_xob4n_93`,ArrayFieldItem:`_ArrayFieldItem_xob4n_101`,"ArrayFieldItem--isDragging":`_ArrayFieldItem--isDragging_xob4n_110`,"ArrayFieldItem--isExpanded":`_ArrayFieldItem--isExpanded_xob4n_114`,"ArrayFieldItem-summary":`_ArrayFieldItem-summary_xob4n_132`,"ArrayFieldItem--noFields":`_ArrayFieldItem--noFields_xob4n_167`,"ArrayField--addDisabled":`_ArrayField--addDisabled_xob4n_176`,"ArrayFieldItem-body":`_ArrayFieldItem-body_xob4n_228`,"ArrayFieldItem-fieldset":`_ArrayFieldItem-fieldset_xob4n_237`,"ArrayFieldItem-rhs":`_ArrayFieldItem-rhs_xob4n_253`,"ArrayFieldItem-actions":`_ArrayFieldItem-actions_xob4n_259`};L(),L();function Xm(e,t){let n=(0,z.useContext)(e);if(!n)throw Error(`useContextStore must be used inside context`);return k(n,Mt(t))}function Zm(e){return({children:t,value:n})=>{let[r]=(0,z.useState)(()=>We(()=>n));return(0,B.jsx)(e.Provider,{value:r,children:t})}}function Qm(e){let t=(0,z.createContext)(We(Ke(()=>e)));return{ctx:t,Provider:Zm(t)}}var $m=Qm({}),eh=()=>(0,z.useContext)($m.ctx);function th(e){let t=(0,z.useContext)($m.ctx);if(!t)throw Error(`useContextStore must be used inside context`);return k(t,Mt(e))}L(),L();var nh=R(`DragIcon`,{DragIcon:`_DragIcon_5e515_1`,"DragIcon--disabled":`_DragIcon--disabled_5e515_10`}),rh=({isDragDisabled:e})=>(0,B.jsx)(`div`,{className:nh({disabled:e}),children:(0,B.jsx)(`svg`,{viewBox:`0 0 20 20`,width:`12`,fill:`currentColor`,children:(0,B.jsx)(`path`,{d:`M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z`})})});L(),L(),L();var ih=e=>{let{event:t,source:n}=e,r=t?.target??null;return!!(n?.handle&&cc(r)&&n.handle.contains(r))},{Delay:ah,Distance:oh}=Ru,sh=[new ah({value:200,tolerance:10})],ch=[new ah({value:200,tolerance:10}),new oh({value:5})],lh=({other:e=ch,mouse:t,touch:n=sh,activatorElements:r}={touch:sh,other:ch})=>{let[i]=(0,z.useState)(()=>[Hu.configure({activatorElements:r,activationConstraints(r,i){let{pointerType:a}=r;return a===`mouse`&&ih({event:r,source:i})?typeof t==`function`?t(r,i):t:a===`touch`?typeof n==`function`?n(r,i):n:typeof e==`function`?e(r,i):e}})]);return i};L(),L(),L();var uh=`increasing`,dh=(e,t)=>{let{dragOperation:n,droppable:r}=e,{shape:i}=r,{position:a}=n,o=n.shape?.current;if(!o||!i)return null;let s=i.center,c=Math.sqrt((s.x-t.x)**2+(s.y-t.y)**2),l=Math.sqrt((s.x-a.current.x)**2+(s.y-a.current.y)**2);return uh=l===c?uh:l<c?`decreasing`:`increasing`,o.center,r.id.toString(),uh===`decreasing`?{id:r.id,value:1,type:va.Collision}:null};L();var fh=(e,t)=>e===`dynamic`?Math.abs(t.y)>Math.abs(t.x)?t.y===0?null:t.y>0?`down`:`up`:t.x===0?null:t.x>0?`right`:`left`:e===`x`?t.x===0?null:t.x>0?`right`:`left`:t.y===0?null:t.y>0?`down`:`up`;L();var ph=(e,t,n,r=0)=>{let i=e.boundingRectangle,a=t.center;if(n===`down`){let e=r*t.boundingRectangle.height;return i.bottom>=a.y+e}if(n===`up`){let e=r*t.boundingRectangle.height;return i.top<a.y-e}if(n===`left`){let e=r*t.boundingRectangle.width;return a.x-e>=i.left}let o=r*t.boundingRectangle.width;return i.right-o>=a.x};L();var mh=10,hh={current:{x:0,y:0},delta:{x:0,y:0},previous:{x:0,y:0},direction:null},gh=(e,t=`dynamic`)=>(hh.current=e,hh.delta={x:e.x-hh.previous.x,y:e.y-hh.previous.y},hh.direction=fh(t,hh.delta)||hh.direction,(Math.abs(hh.delta.x)>mh||Math.abs(hh.delta.y)>mh)&&(hh.previous=Ar.from(e)),hh);L();var _h=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Ar.distance(t.shape.center,n),type:va.PointerIntersection,priority:_a.High}:null},vh=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?jr.from(r.current.boundingRectangle).corners:void 0,o=jr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Ar.distance(Ar.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:va.Collision,priority:_a.Normal}};L();var yh=We(()=>({fallbackEnabled:!1})),bh=``,xh=(e,t=.05,n=()=>!1)=>r=>{let{dragOperation:i,droppable:a}=r,{position:o}=i,s=i.shape?.current,{shape:c}=a;if(!s||!c)return null;if(n()&&o?.current){let{x:e,y:t}=s.center,{left:n,top:r,width:i,height:a}=s.boundingRectangle;s=new jr(n+(o.current.x-e),r+(o.current.y-t),i,a)}let{center:l}=s,{fallbackEnabled:u}=yh.getState(),d=gh(o.current,e),f={direction:d.direction},{center:p}=c,m=ph(s,c,d.direction,t);if(i.source?.id===a.id){let e=dh(r,d.previous);if(a.id.toString(),e)return I(F({},e),{priority:_a.Highest,data:f})}let h=s.intersectionArea(c),g=h/c.area;if(h&&m){a.id.toString(),d.direction;let e={id:a.id,value:g,priority:_a.High,type:va.Collision},t=bh===a.id;return bh=``,I(F({},e),{id:t?`flush`:e.id,data:f})}if(u&&i.source?.id!==a.id){let t=c.boundingRectangle.right>s.boundingRectangle.left&&c.boundingRectangle.left<s.boundingRectangle.right,n=c.boundingRectangle.bottom>s.boundingRectangle.top&&c.boundingRectangle.top<s.boundingRectangle.bottom;if(e===`y`&&t||n){let t=vh(r);if(t)return f.direction=fh(e,{x:s.center.x-(a.shape?.center.x||0),y:s.center.y-(a.shape?.center.y||0)}),h?(a.id.toString(),bh=a.id,I(F({},t),{priority:_a.Low,data:f})):(a.id.toString(),I(F({},t),{priority:_a.Lowest,data:f}))}}return a.id.toString(),null};L();var Sh=(e,t=`ltr`)=>e===`up`||t===`ltr`&&e===`left`||t===`rtl`&&e===`right`?`before`:`after`,Ch=({position:e,sourceIndex:t,targetIndex:n,isSameZone:r})=>{let i=n;return r&&i>=t&&--i,e===`after`&&(i+=1),i},wh=({children:e,onDragStart:t,onDragEnd:n,onMove:r})=>{let i=lh({mouse:[new Ru.Distance({value:5})]});return(0,B.jsx)(Id,{sensors:i,onDragStart:e=>t(e.operation.source?.id.toString()??``),onDragOver:(e,t)=>{e.preventDefault();let{operation:n}=e,{source:i,target:a}=n;if(!i||!a)return;let o=i.data.index,s=a.data.index,c=t.collisionObserver.collisions[0]?.data;o!==s&&i.id!==a.id&&r({source:o,target:Ch({position:Sh(c?.direction),sourceIndex:o,targetIndex:s,isSameZone:!0})})},onDragEnd:()=>{setTimeout(()=>{n()},250)},children:e})},Th=({id:e,index:t,disabled:n,children:r,type:i=`item`})=>{let{ref:a,isDragging:o,isDropping:s,handleRef:c}=Pp({id:e,type:i,index:t,disabled:n,data:{index:t},collisionDetector:xh(`y`)});return r({isDragging:o,isDropping:s,ref:a,handleRef:c})};L();var Eh=(0,z.createContext)({}),Dh=()=>{let e=(0,z.useContext)(Eh);return I(F({},e),{readOnlyFields:e.readOnlyFields||{}})},Oh=({children:e,name:t,subName:n,wildcardName:r=t,readOnlyFields:i})=>{let a=`${t}.${n}`,o=`${r}.${n}`,s=(0,z.useMemo)(()=>Object.keys(i).reduce((e,n)=>{if(n.indexOf(a)>-1||n.indexOf(o)>-1){let a=new RegExp(`^(${t}|${r}).`.replace(/\[/g,`\\[`).replace(/\]/g,`\\]`).replace(/\./g,`\\.`).replace(/\*/g,`\\*`)),o=n.replace(a,``);return I(F({},e),{[o]:i[n]})}return e},{}),[t,n,r,i]);return(0,B.jsx)(Eh.Provider,{value:{readOnlyFields:s,localName:n},children:e})};L();var kh=(e,t)=>t.split(`.`).reduce((e,t)=>{if(!e)return;let[n,r]=t.replace(`]`,``).split(`[`),i=e[n];return r&&i?i[parseInt(r)]:i},e);L(),L();var Ah=(e,t)=>t?e?.[t]===null:!1,jh=(e,t)=>!t||t.type===`slot`||Ah(e,t.type)?!1:t.visible??!0;L();var Mh=(0,z.memo)(({field:e,id:t,index:n,name:r,subName:i,localName:a,onChange:o,forceReadOnly:s})=>{let c=n===void 0?r:`${r}[${n}]`,l=r?`${c}.${i}`:i,u=n===void 0?a??i:`${a}[${n}]`,d=n===void 0?a:`${a}[*]`,f=`${u}.${i}`,p=`${d}.${i}`,{readOnlyFields:m}=Dh(),h=s||(m[l]===void 0?m[p]:m[f]),g=e.label||i;return(0,B.jsx)(Oh,{name:u,wildcardName:d,subName:i,readOnlyFields:m,children:(0,B.jsx)(gg,{name:l,label:g,id:t,readOnly:h,field:I(F({},e),{label:g}),onChange:(e,t)=>{o(e,t,i)}})})}),Nh=R(`ArrayField`,Ym),Ph=R(`ArrayFieldItem`,Ym),Fh=(0,z.memo)(({index:e,originalIndex:t,field:n,name:r})=>{let i=th(t=>kh(t,`${[r]}[${e}]`)),a=A(`field-arrayitem-summary`,{index:t});return(0,z.useMemo)(()=>i&&n.getItemSummary?n.getItemSummary(i,e):a,[i,n,t,e,a])}),Ih=(0,z.memo)(({id:e,arrayId:t,index:n,dragIndex:r,originalIndex:i,field:a,onChange:o,onToggleExpand:s,readOnly:c,actions:l,name:u,localName:d})=>{let f=N(e=>e.overrides.fieldTypes),p=N(n=>n.state.ui.arrayState[t]?.openId===e),m=N(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),h=(0,z.useMemo)(()=>a.arrayFields?Object.values(a.arrayFields).some(e=>jh(f,e)):!1,[a.arrayFields,f]);return(0,B.jsx)(Th,{id:e,index:r,disabled:c,children:({isDragging:t,ref:r,handleRef:f})=>(0,B.jsxs)(`div`,{ref:r,className:Ph({isExpanded:p&&h,isDragging:t,noFields:!h}),children:[(0,B.jsxs)(`div`,{ref:f,onClick:n=>{t||(n.preventDefault(),n.stopPropagation(),h&&s(e,p))},className:Ph(`summary`),children:[(0,B.jsx)(Fh,{index:n,originalIndex:i,field:a,name:u}),(0,B.jsxs)(`div`,{className:Ph(`rhs`),children:[!c&&(0,B.jsx)(`div`,{className:Ph(`actions`),children:l}),(0,B.jsx)(`div`,{children:(0,B.jsx)(rh,{})})]})]}),(0,B.jsx)(`div`,{className:Ph(`body`),children:p&&h&&(0,B.jsx)(`fieldset`,{className:Ph(`fieldset`),children:Object.keys(a.arrayFields).map(t=>{let r=a.arrayFields[t];return(0,B.jsx)(Mh,{id:`${e}_${t}`,name:u,index:n,subName:t,localName:d,field:r,onChange:o,forceReadOnly:!m},`${e}_${t}_${n}`)})})})]})})}),Lh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,readOnly:o,Label:s=e=>(0,B.jsx)(`div`,F({},e))})=>{let c=N(e=>e.setUi),u=P(),d=eh(),{localName:f=r}=Dh(),p=()=>kh(d.getState(),r)??[],m=(0,z.useCallback)(()=>{let{state:e}=u.getState(),t=e.ui.arrayState[n];if(t?.items?.length)return t;let r=p();return{items:Array.from(r||[]).map((e,t)=>({_originalIndex:t,_currentIndex:t,_arrayId:`${n}-${t}`})),openId:``}},[u,n,p,r]),h=th(()=>p().length),_=(0,z.useMemo)(m,[m]),v=N(e=>e.state.ui.arrayState[n]??_),y=P(),b=(0,z.useCallback)(e=>{let t=y.getState().state;return{arrayState:I(F({},t.ui.arrayState),{[n]:F(F({},m()),e)})}},[y]),x=(0,z.useCallback)(()=>m().items.reduce((e,t)=>t._originalIndex>e?t._originalIndex:e,-1),[]),S=(0,z.useCallback)(e=>{let t=x(),r=m(),i=Array.from(e||[]).map((e,i)=>{let a=r.items[i],o={_originalIndex:a?._originalIndex??t+1,_currentIndex:a?._currentIndex??i,_arrayId:r.items[i]?._arrayId||`${n}-${t+1}`};return o._originalIndex>t&&(t=o._originalIndex),o});return I(F({},r),{items:i})},[]),[C,w]=(0,z.useState)(``),T=!!C,E=(0,z.useRef)([]);(0,z.useEffect)(()=>{E.current=p()},[]);let ee=(0,z.useCallback)(t=>{if(e.type!==`array`||!e.arrayFields)return;let n=y.getState().config;return l({value:t,fields:e.arrayFields,mappers:{slot:({value:e})=>e.map(e=>de(e,n,!0))},config:n})},[y,e]),D=(0,z.useCallback)(()=>{let e=m(),t=e.items.map((e,t)=>I(F({},e),{_currentIndex:t})),r=y.getState().state,i={arrayState:I(F({},r.ui.arrayState),{[n]:I(F({},e),{items:t})})};c(i,!1)},[]),O=(0,z.useCallback)(e=>{let n=S(e);c(b(n),!1),t(e)},[S,c,b,t]);(0,z.useEffect)(()=>{let e=S(p());c(b(e),!1)},[h]);let te=A(`field-arrayitem-duplicate`),ne=A(`field-arrayitem-delete`);if(e.type!==`array`||!e.arrayFields)return null;let k=e.max!==void 0&&v?.items.length>=e.max||o;return(0,B.jsx)(s,{label:i||r,icon:a||(0,B.jsx)(_e,{size:16}),el:`div`,readOnly:o,children:(0,B.jsx)(wh,{onDragStart:e=>{E.current=p(),w(e),D()},onDragEnd:()=>{w(``),t(E.current);let e=d.getState();d.setState(jm(e,r,E.current)),D()},onMove:e=>{let t=m();if(t.items[e.source]._arrayId!==C)return;let r=Ve(E.current,e.source,e.target),i=Ve(t.items,e.source,e.target),a=y.getState().state,o={arrayState:I(F({},a.ui.arrayState),{[n]:I(F({},t),{items:i})})};c(o,!1),E.current=r},children:(0,B.jsxs)(`div`,{className:Nh({hasItems:h>0,addDisabled:k}),children:[v.items.length>0&&(0,B.jsx)(`div`,{className:Nh(`inner`),"data-dnd-container":!0,children:v.items.map((i,a)=>{let{_arrayId:s=`${n}-${a}`,_originalIndex:l=a,_currentIndex:u=a}=i;return(0,B.jsx)(Ih,{index:u,dragIndex:a,originalIndex:l,arrayId:n,id:s,readOnly:o,field:e,name:r,localName:f,onChange:(e,n,r)=>{let i=p(),o=Array.from(i||[])[a]||{};t(ze(i,a,I(F({},o),{[r]:e})),n)},onToggleExpand:(e,t)=>{c(b(t?{openId:``}:{openId:e}))},actions:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:Ph(`action`),children:(0,B.jsx)(Ge,{type:`button`,disabled:!!k,onClick:e=>{e.stopPropagation();let t=[...p()||[]],n=ee(t[a]);t.splice(a,0,n),O(t)},title:te,children:(0,B.jsx)(Be,{size:16})})}),(0,B.jsx)(`div`,{className:Ph(`action`),children:(0,B.jsx)(Ge,{type:`button`,disabled:e.min!==void 0&&e.min>=v.items.length,onClick:e=>{e.stopPropagation();let t=[...p()||[]];t.splice(a,1),O(t)},title:ne,children:(0,B.jsx)(He,{size:16})})})]})},s)})}),!k&&(0,B.jsx)(`button`,{type:`button`,className:Nh(`addButton`),onClick:()=>{if(T)return;let t=p()||[],n=typeof e.defaultItemProps==`function`?e.defaultItemProps(t.length):e.defaultItemProps??{},r=g(ee(n),e.arrayFields),i=[...t,r];O(i)},children:(0,B.jsx)(le,{size:21})})]})})})};L(),L();var Rh=(e,t=!0)=>th(n=>t?kh(n,e):void 0),zh=R(`Input`,Lm),Bh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let c=Rh(i);if(e.type!==`checkbox`||!e.options)return null;let l=Array.isArray(c)?c:[];return(0,B.jsx)(s,{icon:o||(0,B.jsx)(ae,{size:16}),label:a||i,readOnly:n,el:`div`,children:(0,B.jsx)(`div`,{className:zh(`checkboxGroupItems`),id:r,children:e.options.map(r=>(0,B.jsxs)(`label`,{className:zh(`checkbox`),children:[(0,B.jsx)(`input`,{type:`checkbox`,className:zh(`checkboxInput`),onChange:n=>{t(e.options.filter(e=>e.value===r.value?n.target.checked:l.includes(e.value)).map(e=>e.value))},disabled:n,checked:l.includes(r.value)}),(0,B.jsx)(`span`,{className:zh(`checkboxLabel`),children:r.label||r.value?.toString()})]},r.label+JSON.stringify(r.value)))})})};L(),L(),L();var Vh=e=>N(t=>t.state.ui.field.focus===e),Hh=(e,t,{tracked:n=!0,fallback:r}={})=>{let i=Rh(e,n),a=Vh(e),[o,s]=(0,z.useState)(i),c=(0,z.useCallback)((e,...n)=>{s(e),t(e,...n)},[t]);return(0,z.useEffect)(()=>{n&&(a||s(i))},[n,a,i]),n?[r!==void 0&&o==null?r:o,c]:[void 0,t]},Uh=R(`Input`,Lm),Wh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=Hh(i,t,{fallback:``});return(0,B.jsx)(s,{label:a||i,icon:o||(0,B.jsxs)(B.Fragment,{children:[e.type===`text`&&(0,B.jsx)(Ae,{size:16}),e.type===`number`&&(0,B.jsx)(at,{size:16})]}),readOnly:n,children:(0,B.jsx)(`input`,{className:Uh(`input`),autoComplete:`off`,type:e.type,title:a||i,name:i,value:c,onChange:t=>{if(e.type===`number`){let n=Number(t.currentTarget.value);if(e.min!==void 0&&n<e.min||e.max!==void 0&&n>e.max)return;l(n)}else l(t.currentTarget.value)},readOnly:n,tabIndex:n?-1:void 0,id:r,min:e.type===`number`?e.min:void 0,max:e.type===`number`?e.max:void 0,placeholder:e.type===`text`||e.type===`number`?e.placeholder:void 0,step:e.type===`number`?e.step:void 0})})};L(),L(),L();var Gh={"ExternalInput-actions":`_ExternalInput-actions_143vl_1`,"ExternalInput-button":`_ExternalInput-button_143vl_5`,"ExternalInput--dataSelected":`_ExternalInput--dataSelected_143vl_34`,"ExternalInput--readOnly":`_ExternalInput--readOnly_143vl_41`,"ExternalInput-detachButton":`_ExternalInput-detachButton_143vl_48`,ExternalInput:`_ExternalInput_143vl_1`,ExternalInputModal:`_ExternalInputModal_143vl_118`,"ExternalInputModal-grid":`_ExternalInputModal-grid_143vl_128`,"ExternalInputModal--filtersToggled":`_ExternalInputModal--filtersToggled_143vl_139`,"ExternalInputModal-filters":`_ExternalInputModal-filters_143vl_144`,"ExternalInputModal-masthead":`_ExternalInputModal-masthead_143vl_164`,"ExternalInputModal-tableWrapper":`_ExternalInputModal-tableWrapper_143vl_173`,"ExternalInputModal-table":`_ExternalInputModal-table_143vl_173`,"ExternalInputModal-thead":`_ExternalInputModal-thead_143vl_189`,"ExternalInputModal-th":`_ExternalInputModal-th_143vl_189`,"ExternalInputModal-td":`_ExternalInputModal-td_143vl_204`,"ExternalInputModal-tr":`_ExternalInputModal-tr_143vl_210`,"ExternalInputModal-tbody":`_ExternalInputModal-tbody_143vl_217`,"ExternalInputModal--hasData":`_ExternalInputModal--hasData_143vl_244`,"ExternalInputModal-loadingBanner":`_ExternalInputModal-loadingBanner_143vl_248`,"ExternalInputModal--isLoading":`_ExternalInputModal--isLoading_143vl_265`,"ExternalInputModal-searchForm":`_ExternalInputModal-searchForm_143vl_269`,"ExternalInputModal-search":`_ExternalInputModal-search_143vl_269`,"ExternalInputModal-searchIcon":`_ExternalInputModal-searchIcon_143vl_306`,"ExternalInputModal-searchIconText":`_ExternalInputModal-searchIconText_143vl_333`,"ExternalInputModal-searchInput":`_ExternalInputModal-searchInput_143vl_343`,"ExternalInputModal-searchActions":`_ExternalInputModal-searchActions_143vl_358`,"ExternalInputModal-searchActionIcon":`_ExternalInputModal-searchActionIcon_143vl_371`,"ExternalInputModal-footerContainer":`_ExternalInputModal-footerContainer_143vl_375`,"ExternalInputModal-footer":`_ExternalInputModal-footer_143vl_375`,"ExternalInputModal-field":`_ExternalInputModal-field_143vl_388`};L(),L();var Kh=R(`Modal`,{Modal:`_Modal_g5xob_1`,"Modal--isOpen":`_Modal--isOpen_g5xob_15`,"Modal-inner":`_Modal-inner_g5xob_19`}),qh=({children:e,onClose:t,isOpen:n})=>{let[r,i]=(0,z.useState)(null);return(0,z.useEffect)(()=>{i(document.getElementById(`puck-portal-root`))},[]),r?(0,St.createPortal)((0,B.jsx)(`div`,{className:Kh({isOpen:n}),onClick:t,children:(0,B.jsx)(`div`,{className:Kh(`inner`),onClick:e=>e.stopPropagation(),children:e})}),r):(0,B.jsx)(`div`,{})};L(),L();var Jh=R(`Heading`,{Heading:`_Heading_97eh4_1`,"Heading--xxxxl":`_Heading--xxxxl_97eh4_12`,"Heading--xxxl":`_Heading--xxxl_97eh4_18`,"Heading--xxl":`_Heading--xxl_97eh4_22`,"Heading--xl":`_Heading--xl_97eh4_26`,"Heading--l":`_Heading--l_97eh4_30`,"Heading--m":`_Heading--m_97eh4_34`,"Heading--s":`_Heading--s_97eh4_38`,"Heading--xs":`_Heading--xs_97eh4_42`}),Yh=({children:e,rank:t,size:n=`m`})=>{let r=t?`h${t}`:`span`;return(0,B.jsx)(r,{className:Jh({[n]:!0}),children:e})};L();var Xh=R(`ExternalInput`,Gh),$=R(`ExternalInputModal`,Gh),Zh=({count:e})=>{let t=A(`field-external-result-singular`,{count:e}),n=A(`field-external-result-plural`,{count:e});return(0,B.jsx)(`span`,{className:$(`footer`),children:e===1?t:n})},Qh={},$h=({field:e,onChange:t,value:n=null,name:r,id:i,readOnly:a})=>{let{mapProp:o=e=>e,mapRow:s=e=>e,filterFields:c}=e||{},{enabled:l}=e.cache??{enabled:!0},[u,d]=(0,z.useState)([]),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(!0),g=!!c,[_,v]=(0,z.useState)(e.initialFilters||{}),[y,b]=(0,z.useState)(g),x=(0,z.useMemo)(()=>u.map(s),[u]),S=(0,z.useMemo)(()=>{let e=new Set;for(let t of x)for(let n of Object.keys(t))(typeof t[n]==`string`||typeof t[n]==`number`||(0,z.isValidElement)(t[n]))&&e.add(n);return Array.from(e)},[x]),[C,w]=(0,z.useState)(e.initialQuery||``),T=(0,z.useCallback)((t,n)=>lt(null,null,function*(){h(!0);let r=`${i}-${t}-${JSON.stringify(n)}`,a;a=l&&Qh[r]?Qh[r]:yield e.fetchList({query:t,filters:n}),a&&(d(a),h(!1),l&&(Qh[r]=a))}),[i,e]),E=(0,z.useCallback)(t=>e.renderFooter?e.renderFooter(t):(0,B.jsx)(Zh,{count:t.items.length}),[e.renderFooter]);(0,z.useEffect)(()=>{T(C,_)},[]);let ee=A(`field-external-item`),D=A(`field-external-search`),O=A(`field-external-togglefilters`),te=A(`field-external-selectdata`);return(0,B.jsxs)(`div`,{className:Xh({dataSelected:!!n,modalVisible:f,readOnly:a}),id:i,children:[(0,B.jsxs)(`div`,{className:Xh(`actions`),children:[(0,B.jsx)(`button`,{type:`button`,onClick:()=>p(!0),className:Xh(`button`),disabled:a,children:n?e.getItemSummary?e.getItemSummary(n):ee:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(me,{size:`16`}),(0,B.jsx)(`span`,{children:e.placeholder})]})}),n&&(0,B.jsx)(`button`,{type:`button`,className:Xh(`detachButton`),onClick:()=>{t(null)},disabled:a,children:(0,B.jsx)(ct,{size:16})})]}),(0,B.jsx)(qh,{onClose:()=>p(!1),isOpen:f,children:(0,B.jsxs)(`form`,{className:$({isLoading:m,loaded:!m,hasData:x.length>0,filtersToggled:y}),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),T(C,_)},children:[(0,B.jsx)(`div`,{className:$(`masthead`),children:e.showSearch?(0,B.jsxs)(`div`,{className:$(`searchForm`),children:[(0,B.jsxs)(`label`,{className:$(`search`),children:[(0,B.jsx)(`span`,{className:$(`searchIconText`),children:D}),(0,B.jsx)(`div`,{className:$(`searchIcon`),children:(0,B.jsx)(Ee,{size:`18`})}),(0,B.jsx)(`input`,{className:$(`searchInput`),name:`q`,type:`search`,placeholder:e.placeholder,onChange:e=>{w(e.currentTarget.value)},autoComplete:`off`,value:C})]}),(0,B.jsxs)(`div`,{className:$(`searchActions`),children:[(0,B.jsx)(Im,{type:`submit`,loading:m,fullWidth:!0,children:D}),g&&(0,B.jsx)(`div`,{className:$(`searchActionIcon`),children:(0,B.jsx)(Ge,{type:`button`,title:O,onClick:e=>{e.preventDefault(),e.stopPropagation(),b(!y)},children:(0,B.jsx)(ye,{size:20})})})]})]}):(0,B.jsx)(Yh,{rank:`2`,size:`xs`,children:e.placeholder||te})}),(0,B.jsxs)(`div`,{className:$(`grid`),children:[g&&(0,B.jsx)(`div`,{className:$(`filters`),children:g&&Object.keys(c).map(e=>{let t=c[e];return(0,B.jsx)(`div`,{className:$(`field`),children:(0,B.jsx)(zm,{label:t.label||e,children:(0,B.jsx)(vg,{field:t,id:`external_field_${e}_filter`,value:_[e],onChange:t=>{v(n=>{let r=I(F({},n),{[e]:t});return T(C,r),r})}})})},e)})}),(0,B.jsxs)(`div`,{className:$(`tableWrapper`),children:[(0,B.jsxs)(`table`,{className:$(`table`),children:[(0,B.jsx)(`thead`,{className:$(`thead`),children:(0,B.jsx)(`tr`,{className:$(`tr`),children:S.map(e=>(0,B.jsx)(`th`,{className:$(`th`),style:{textAlign:`left`},children:e},e))})}),(0,B.jsx)(`tbody`,{className:$(`tbody`),children:x.map((e,n)=>(0,B.jsx)(`tr`,{style:{whiteSpace:`nowrap`},className:$(`tr`),onClick:()=>{t(o(u[n])),p(!1)},children:S.map(t=>(0,B.jsx)(`td`,{className:$(`td`),children:e[t]},t))},n))})]}),(0,B.jsx)(`div`,{className:$(`loadingBanner`),children:(0,B.jsx)(ue,{size:24})})]})]}),(0,B.jsx)(`div`,{className:$(`footerContainer`),children:(0,B.jsx)(E,{items:x})})]})})]})},eg=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,Label:o,readOnly:s})=>{let c=Rh(r),l=e,u=e,d=A(`field-external-selectdata`);return(0,z.useEffect)(()=>{u.adaptor&&console.error("Warning: The `adaptor` API is deprecated. Please use updated APIs on the `external` field instead. This will be a breaking change in a future release.")},[]),e.type===`external`?(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(me,{size:16}),el:`div`,children:(0,B.jsx)($h,{name:r,field:I(F({},l),{placeholder:u.adaptor?.name?`Select from ${u.adaptor.name}`:l.placeholder||d,mapProp:u.adaptor?.mapProp||l.mapProp,mapRow:l.mapRow,fetchList:u.adaptor?.fetchList?()=>lt(null,null,function*(){return yield u.adaptor.fetchList(u.adaptorParams)}):l.fetchList}),onChange:t,value:c,id:n,readOnly:s})}):null};L();var tg=R(`Input`,Lm),ng=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let c=Rh(i);return e.type!==`radio`||!e.options?null:(0,B.jsx)(s,{icon:o||(0,B.jsx)(Ie,{size:16}),label:a||i,readOnly:n,el:`div`,children:(0,B.jsx)(`div`,{className:tg(`radioGroupItems`),id:r,children:e.options.map(e=>(0,B.jsxs)(`label`,{className:tg(`radio`),children:[(0,B.jsx)(`input`,{type:`radio`,className:tg(`radioInput`),value:JSON.stringify({value:e.value}),name:i,onChange:e=>{t(JSON.parse(e.target.value).value)},disabled:n,checked:c===e.value}),(0,B.jsx)(`div`,{className:tg(`radioInner`),children:e.label||e.value?.toString()})]},e.label+e.value))})})};L();var rg=R(`Input`,Lm),ig=({field:e,onChange:t,label:n,labelIcon:r,Label:i,id:a,name:o=a,readOnly:s})=>{let c=Rh(o);return e.type!==`select`||!e.options?null:(0,B.jsx)(i,{label:n||o,icon:r||(0,B.jsx)(Me,{size:16}),readOnly:s,children:(0,B.jsxs)(`div`,{className:rg(`select`),children:[(0,B.jsx)(`select`,{id:a,title:n||o,className:rg(`input`),disabled:s,onChange:e=>{t(JSON.parse(e.target.value).value)},value:JSON.stringify({value:c}),children:e.options.map(e=>(0,B.jsx)(`option`,{label:e.label,value:JSON.stringify({value:e.value})},e.label+JSON.stringify(e.value)))}),(0,B.jsx)(Me,{size:18,className:rg(`selectIcon`)})]})})};L();var ag=R(`Input`,Lm),og=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=Hh(i,t,{fallback:``});return(0,B.jsx)(s,{label:a||i,icon:o||(0,B.jsx)(Ae,{size:16}),readOnly:n,children:(0,B.jsx)(`textarea`,{id:r,className:ag(`input`),autoComplete:`off`,name:i,value:c,onChange:e=>l(e.currentTarget.value),readOnly:n,tabIndex:n?-1:void 0,rows:5,placeholder:e.type===`textarea`?e.placeholder:void 0})})};L(),L();var sg=(0,z.memo)(e=>(0,B.jsx)(yt,I(F({},e),{editor:null,menu:(0,B.jsx)(te,{field:e.field,editor:null,editorState:null,readOnly:e.readOnly??!1}),children:(0,B.jsx)(`div`,{className:`rich-text`,dangerouslySetInnerHTML:{__html:y(e.content,e.field.options)},contentEditable:!0})})));sg.displayName=`EditorFallback`;var cg=(0,z.lazy)(()=>_t(()=>import(`./Editor-2JZINCXP-BIg1nYxP.js`).then(e=>({default:e.Editor})),__vite__mapDeps([15,1,16,9,6,14,5,7,8,10,2,3,4,11,12,13]))),lg=({onChange:e,readOnly:t=!1,id:n,name:r=n,label:i,labelIcon:a,Label:o,field:s})=>{let c={onChange:e,content:Rh(r),readOnly:t,field:s,id:n,name:r};return(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(Ae,{size:16}),readOnly:t,el:`div`,children:(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(sg,F({},c)),children:(0,B.jsx)(cg,F({},c))})})})};L(),L();var ug=(e,t)=>e.type===`object`&&!!e.collapsible&&!t?.object&&Object.values(e.objectFields??{}).some(e=>jh(t,e)),dg=({field:e,onChange:t,id:n,name:r,label:i,labelIcon:a,Label:o,readOnly:s,expanded:c,onToggle:l})=>{let u=r??n,{localName:d=u}=Dh(),f=eh(),p=N(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),m=N(e=>e.overrides.fieldTypes),h=()=>kh(f.getState(),u)??{};if(e.type!==`object`||!e.objectFields)return null;let g=Object.keys(e.objectFields).filter(t=>jh(m,e.objectFields[t])),_={label:i||r,icon:a||(0,B.jsx)(Oe,{size:16}),readOnly:s};return g.length===0?(0,B.jsx)(o,I(F({},_),{el:`div`})):(0,B.jsx)(qm,I(F({},_),{Label:o,variant:e.variant??`card`,collapsible:e.collapsible,expanded:c,onToggle:l,children:g.map(r=>{let i=e.objectFields[r],a=`${d}.${r}`;return(0,B.jsx)(Jm,{collapsible:ug(i,m),children:(0,B.jsx)(Mh,{id:`${n}_${r}`,name:u,subName:r,localName:d,field:i,forceReadOnly:!p,onChange:(e,n,r)=>{let i=h();i[r]!==e&&t(I(F({},i),{[r]:e}),n)}})},a)})}))},fg=R(`Input`,Lm),pg=R(`InputWrapper`,Lm),mg={array:Lh,external:eg,object:dg,select:ig,textarea:og,radio:ng,checkbox:Bh,text:Wh,number:Wh,richtext:lg};function hg(e){let t=N(e=>e.dispatch),n=N(e=>e.overrides),r=N(Mt(e=>e.selectedItem?.readOnly)),i=(0,z.useContext)(Eh),{id:a,Label:o=Bm}=e,s=e.field,c=s.label,l=s.labelIcon,u=Hm(),d=a||u,f=(0,z.useMemo)(()=>I(F({},n.fieldTypes),{custom:n.fieldTypes?.custom,array:n.fieldTypes?.array||mg.array,external:n.fieldTypes?.external||mg.external,object:n.fieldTypes?.object||mg.object,select:n.fieldTypes?.select||mg.select,textarea:n.fieldTypes?.textarea||mg.textarea,radio:n.fieldTypes?.radio||mg.radio,checkbox:n.fieldTypes?.checkbox||mg.checkbox,text:n.fieldTypes?.text||mg.text,number:n.fieldTypes?.number||mg.number,richtext:n.fieldTypes?.richtext||mg.richtext}),[n]),p=s.type===`custom`||!!n.fieldTypes?.[s.type],m=e.name??d,h=eh(),[g,_]=Hh(m,(0,z.useMemo)(()=>p?(t,n)=>{var r;(r=e.onChange)==null||r.call(e,t,n),h.setState(jm(h.getState(),m,t))}:e.onChange,[p,e.onChange,m,h]),{tracked:p}),v=(0,z.useMemo)(()=>I(F({},e),{field:s,label:c,labelIcon:l,Label:o,id:d,value:g,onChange:_}),[e,s,c,l,o,d,g,_]),y=(0,z.useCallback)(e=>{v.name&&(e.target.nodeName===`INPUT`||e.target.nodeName===`TEXTAREA`)&&(e.stopPropagation(),t({type:`setUi`,ui:{field:{focus:v.name}}}))},[v.name]),b=(0,z.useCallback)(e=>{`name`in e.target&&t({type:`setUi`,ui:{field:{focus:null}}})},[]),x=(0,z.useMemo)(()=>s.type!==`custom`&&s.type!==`slot`?mg[s.type]:e=>null,[s.type]),S=s.type===`custom`?s.key:void 0,C=(0,z.useMemo)(()=>{if(s.type===`custom`&&!f[s.type])return s.render?s.render:null;if(s.type!==`slot`)return f[s.type]},[s.type,S,f]);if(!jh(n.fieldTypes,s))return null;if(!C)throw Error(`Field type for ${s.type} did not exist.`);return(0,B.jsx)(Eh.Provider,{value:{readOnlyFields:i.readOnlyFields||r||{},localName:i.localName??v.name},children:(0,B.jsx)(`div`,{className:pg(),"data-puck-field-group-collapsible":ug(s,n.fieldTypes)||void 0,onFocus:y,onBlur:b,onClick:e=>{e.stopPropagation()},children:(0,B.jsx)(C,I(F({},v),{children:(0,B.jsx)(x,F({},v))}))})})}function gg(e){let t=N(t=>`${t.selectedItem?.type||`root`}.${e.name}`),n=e.field,{expanded:r,toggleExpanded:i}=Wm({fieldGroupKey:t,defaultExpanded:n.type===`object`?n.defaultExpanded:void 0}),a=F({},e);return n.type===`object`&&(a.expanded=r,a.onToggle=i),(0,B.jsx)(hg,F({},a))}function _g(e){var t=e,{value:n}=t,r=ut(t,[`value`]);let i=(0,z.useMemo)(()=>e=>(0,B.jsx)(`div`,I(F({},e),{className:fg({readOnly:r.readOnly})})),[r.readOnly]),a=eh(),o=r.field,{expanded:s,toggleExpanded:c,unsetExpanded:l}=Wm({fieldGroupKey:r.id,defaultExpanded:o.type===`object`?o.defaultExpanded:void 0});(0,z.useEffect)(()=>()=>l(),[l,r.id]);let u=(0,z.useCallback)(e=>{r.id&&(a.setState({[r.id]:e}),r.onChange(e))},[a,r.onChange,r.id]);(0,z.useEffect)(()=>{r.id&&a.setState({[r.id]:n})},[r.id,n,a]);let d=I(F({},r),{onChange:u,Label:i});return r.field.type===`object`&&(d.expanded=s,d.onToggle=c),(0,B.jsx)(hg,F({},d))}function vg(e){let t=Hm();return e.field.type===`slot`?null:(0,B.jsx)($m.Provider,{value:{[t]:e.value},children:(0,B.jsx)(_g,I(F({},e),{id:t}))})}L(),L();var yg=(e,t)=>!!(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING),bg=(e,t)=>e.every((n,r)=>r===0||yg(t(e[r-1]),t(n)))?e:[...e].sort((e,n)=>yg(t(e),t(n))?-1:1);L();var xg=(e,t)=>e instanceof(e.ownerDocument?.defaultView?.Element??Element)&&(e.matches(`[${t}]`)||!!e.querySelector(`[${t}]`));L();var Sg={"Tabs-list":`_Tabs-list_x7mqh_1`,"Tabs-tab":`_Tabs-tab_x7mqh_14`,"Tabs-tab--selected":`_Tabs-tab--selected_x7mqh_32`},Cg=R(`Tabs`,Sg),wg=R(`Tabs-tab`,Sg),Tg=(0,z.createContext)(null),Eg=({value:e,onChange:t,children:n})=>{let r=Hm(),[i,a]=(0,z.useState)([]),o=(0,z.useRef)([]),s=(0,z.useRef)(null),c=(0,z.useCallback)(e=>(o.current=[...o.current,e],a(t=>bg([...t,e],e=>e.marker)),()=>{o.current=o.current.filter(t=>t!==e),a(t=>t.filter(t=>t!==e))}),[]),l=i.length>1;(0,z.useLayoutEffect)(()=>{if(!l||!s.current)return;let e=new MutationObserver(e=>{e.some(e=>Array.from(e.addedNodes).some(e=>xg(e,`data-puck-tab-marker`)))&&(0,St.flushSync)(()=>a(e=>bg(e,e=>e.marker)))});return e.observe(s.current,{childList:!0,subtree:!0}),()=>e.disconnect()},[l]);let u=i.findIndex(t=>t.value===e),d=Math.max(u,0),f=i[d]?.value;(0,z.useLayoutEffect)(()=>{let n=o.current;if(n.length===0||n.some(t=>t.value===e))return;let r=bg(n,e=>e.marker)[0];t(r.value,{reason:`missing`})},[i,e,t]),(0,z.useEffect)(()=>{let e=i.map(e=>e.value);new Set(e).size!==e.length&&console.warn("Each `FieldTab` needs a unique `value`, which defaults to its `label`")},[i]);let p=e=>t(e,{reason:`selected`}),m=e=>{var t;let n=i.length,r={ArrowRight:(d+1)%n,ArrowLeft:(d-1+n)%n,Home:0,End:n-1}[e.key];r!==void 0&&(e.preventDefault(),p(i[r].value),(t=e.currentTarget.querySelectorAll(`[role="tab"]`)[r])==null||t.focus())},h=(0,z.useMemo)(()=>({selected:f,register:c}),[f,c]),g=i.length>0,_=`${r}-panel`,v=e=>`${r}-tab-${e}`;return(0,B.jsxs)(Tg.Provider,{value:h,children:[g&&(0,B.jsx)(`div`,{role:`tablist`,"data-puck-tablist":!0,className:Cg(`list`),onKeyDown:m,children:i.map((e,t)=>{let n=t===d;return(0,B.jsx)(`button`,{id:v(t),type:`button`,role:`tab`,"aria-selected":n,"aria-controls":_,tabIndex:n?0:-1,className:wg({selected:n}),onClick:()=>p(e.value),children:e.label},e.value)})}),(0,B.jsx)(`div`,{ref:s,id:_,role:g?`tabpanel`:void 0,"aria-labelledby":g?v(d):void 0,"data-puck-tabpanel":!0,children:n})]})};L(),L(),L(),L();function Dg(e){let t={x:0,y:0},n=e;for(;n&&n!==document.documentElement;){let e=n.parentElement;e&&(t.x+=e.scrollLeft,t.y+=e.scrollTop),n=e}return t}L();var Og=(e,t=[])=>{let n=P();return(0,z.useCallback)(()=>{let t=()=>{},r=n=>{n?e(!1):(setTimeout(()=>{e(!0)},0),t&&t())},i=n.getState().state.ui.isDragging;return r(i),i&&(t=n.subscribe(e=>e.state.ui.isDragging,e=>{r(e)})),t},[n,...t])};L();var kg=e=>{let t=e;for(;t&&t!==document.documentElement;){if(getComputedStyle(t).position===`fixed`)return!0;t=t.parentElement}return!1};L();function Ag(e,t){typeof e==`function`?e(t):e&&typeof e==`object`&&`current`in e&&(e.current=t)}function jg(e,t){e.forEach(e=>{Ag(e,t)})}L();var Mg=(0,z.createContext)(null),Ng=(0,z.createContext)(We(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,draggingFromHandle:!1,staticDrag:!1,registerRootVirtualizer:()=>{},unregisterRootVirtualizer:()=>{},scrollToComponent:()=>!1}))),Pg=({children:e,store:t})=>(0,B.jsx)(Ng.Provider,{value:t,children:e}),Fg=({children:e,value:t})=>{let n=N(e=>e.dispatch),r=(0,z.useCallback)(e=>{n({type:`registerZone`,zone:e})},[n]),i=(0,z.useMemo)(()=>F({registerZone:r},t),[t]);return(0,B.jsx)(B.Fragment,{children:i&&(0,B.jsx)(Mg.Provider,{value:i,children:e})})};L(),L(),L();var Ig=()=>{if(typeof window>`u`)return;let e=document.querySelector(`#preview-frame`);return e?.tagName===`IFRAME`?e.contentDocument||document:e?.ownerDocument||document};L(),L();var Lg=e=>typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e,Rg=e=>`[data-puck-component="${Lg(e)}"]`,zg=e=>`[data-puck-dropzone="${Lg(e)}"]`,Bg=`data-puck-drag-handle`,Vg=`[${Bg}]`,Hg={duration:250,easing:`ease`},Ug=10,Wg=e=>e.defaultView?.matchMedia(`(prefers-reduced-motion: reduce)`).matches??!1,Gg=(e,{zones:t,itemId:n,targetZone:r,getExpectedOrder:i,initialExpectedOrder:a=[]},o)=>{let s=new Set(a),c=0,l=()=>{let a=e.querySelector(zg(r)),u=i(),d=n??u.find(e=>!s.has(e)),f=d?a?.querySelector(`:scope > ${Rg(d)}:not([data-dnd-dragging]):not([data-dnd-placeholder])`)??null:null,p=a?Array.from(a.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>e.getAttribute(`data-puck-component`)):[],m=new Set(p),h=u.filter(e=>m.has(e)),g=p.length===h.length&&p.every((e,t)=>e===h[t]),_=t.every(t=>t===r||!d||!e.querySelector(`${zg(t)} > ${Rg(d)}`));(!f||!g||!_)&&c<Ug?(c++,requestAnimationFrame(l)):o(f)};requestAnimationFrame(l)},Kg=(e,t)=>{let n={x:0,y:0,scaleX:1,scaleY:1},r=e.ownerDocument.defaultView?.frameElement;for(;r&&r!==t;){let e=r.getBoundingClientRect(),t=r.offsetWidth?e.width/r.offsetWidth:1,i=r.offsetHeight?e.height/r.offsetHeight:1;n.x+=e.left,n.y+=e.top,n.scaleX*=t,n.scaleY*=i,r=r.ownerDocument.defaultView?.frameElement}return n},qg=(e,t)=>{let n=e.getBoundingClientRect();if(e.ownerDocument===t)return n;let r=Kg(e,t.defaultView?.frameElement??null);return{left:n.left*r.scaleX+r.x,top:n.top*r.scaleY+r.y,width:n.width*r.scaleX,height:n.height*r.scaleY}},Jg=({element:e,feedbackElement:t,placeholder:n,translate:r})=>{if(Wg(t.ownerDocument))return;let i=n??e,a={frameTransform:t.ownerDocument===i.ownerDocument?null:void 0},o=new ic(t,a),s=new ic(i,a),c=zs(As(t).translate)??r,l={x:c.x-(o.center.x-s.center.x),y:c.y-(o.center.y-s.center.y)};return t.setAttribute(`data-dnd-dropping`,``),t.animate({translate:[`${c.x}px ${c.y}px 0`,`${l.x}px ${l.y}px 0`]},Hg).finished.catch(()=>void 0).then(()=>{t.removeAttribute(`data-dnd-dropping`)})},Yg=({feedbackElement:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=e.ownerDocument,a=Ig()??i;if(Wg(i))return;let o=e.getBoundingClientRect(),s=r(),c=e.cloneNode(!0);c.removeAttribute(`id`),c.removeAttribute(`popover`),c.removeAttribute(`data-puck-component`),c.removeAttribute(`data-puck-dnd`),c.removeAttribute(`data-dnd-dragging`),c.setAttribute(`inert`,`true`),Object.assign(c.style,{position:`fixed`,left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,height:`${o.height}px`,margin:`0`,overflow:`hidden`,pointerEvents:`none`,transform:`none`,transition:`none`,translate:`none`,zIndex:`2147483647`});let l=a.createElement(`style`);l.textContent=`
    ${t?`${Rg(t)} { visibility: hidden !important; }`:``}
    [data-puck-overlay] { opacity: 0 !important; }
  `,a.head.appendChild(l),i.body.appendChild(c);let u=()=>{c.remove(),l.remove()};Gg(a,{zones:[n],itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:s},e=>{if(!e){u();return}let n=e.getAttribute(`data-puck-component`);!t&&n&&(l.textContent+=`
          ${Rg(n)} { visibility: hidden !important; }
        `);let r=qg(e,i);c.animate({left:[`${o.left}px`,`${r.left}px`],top:[`${o.top}px`,`${r.top}px`],width:[`${o.width}px`,`${r.width}px`],height:[`${o.height}px`,`${r.height}px`]},I(F({},Hg),{fill:`forwards`})).finished.catch(()=>void 0).then(u)})},Xg=(e,t)=>{let n=e.source.manager?.dragOperation;if(!((n?.canceled??!1)||n?.target?.type===`void`)&&t)Yg(I(F({},t),{feedbackElement:e.feedbackElement}));else return Jg(e)};L();var Zg=(e,t)=>e.indexes.zones[t]?.contentIds??[],Qg=(e,t)=>{let n=P();return(0,z.useCallback)(r=>{let i=Object.values(e.getState().previewIndex??{}),a=t?i.find(e=>e?.props.id===t&&!e.ghost):i.find(e=>e?.type===`insert`),o=t?a?.linePlaceholder||a?.type===`insert`:!!a;return Xg(r,a&&o?{itemId:a.type===`move`?t:void 0,targetZone:a.zone,getExpectedOrder:()=>Zg(n.getState().state,a.zone)}:void 0)},[n,e,t])};L(),L();var $g=({componentRef:e,getComponentStyle:t,draggingFromHandle:n})=>{let r=(0,z.useRef)(null),i=(0,z.useRef)(null),a=(0,z.useCallback)(e=>{var t;(t=i.current)==null||t.removeAttribute(Bg),i.current=e,e?.setAttribute(Bg,``)},[]);return(0,z.useEffect)(()=>{if(!n)return;let i=e?.current,a=i?.ownerDocument.defaultView;if(!i||!a)return;let o=()=>{let e=r.current;if(i.hasAttribute(`data-dnd-dragging`)&&e){let t=i.getBoundingClientRect();Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,height:`${t.height}px`,width:`${t.width}px`,position:`fixed`}),ys(e)&&(e.setAttribute(`popover`,`manual`),bs(e))}},s=new a.MutationObserver(()=>{o()});return s.observe(i,{attributes:!0,attributeFilter:[`style`,`data-dnd-dropping`]}),o(),()=>{s.disconnect();let e=r.current,n=t();e&&(xs(e),e.removeAttribute(`popover`)),e&&n&&(Object.assign(e.style,n),e.style.position=n.position??``)}},[t,n,e.current]),{handleRef:i,assignHandleRef:a,overlayRef:r}};L();var e_=()=>{let e=N(e=>e.status),t=(0,z.useRef)(!1);return(0,z.useEffect)(()=>{let e=Ig();if(!e)return;let n=e=>{let n=e.target;t.current=!!(n?.closest)?.call(n,Vg)},r=()=>{t.current=!1},i={capture:!0};return e.addEventListener(`pointerdown`,n,i),e.addEventListener(`pointerup`,r,i),e.addEventListener(`pointercancel`,r,i),()=>{e.removeEventListener(`pointerdown`,n,i),e.removeEventListener(`pointerup`,r,i),e.removeEventListener(`pointercancel`,r,i)}},[e]),{getIsDraggingFromHandle:(0,z.useCallback)(()=>t.current,[])}};L();var t_=R(`DraggableComponent`,{DraggableComponent:`_DraggableComponent_ckmoo_1`,"DraggableComponent-overlayWrapper":`_DraggableComponent-overlayWrapper_ckmoo_19`,"DraggableComponent-overlay":`_DraggableComponent-overlay_ckmoo_19`,"DraggableComponent-loadingOverlay":`_DraggableComponent-loadingOverlay_ckmoo_51`,"DraggableComponent--hover":`_DraggableComponent--hover_ckmoo_67`,"DraggableComponent--isSelected":`_DraggableComponent--isSelected_ckmoo_85`,"DraggableComponent-actionsOverlay":`_DraggableComponent-actionsOverlay_ckmoo_102`,"DraggableComponent-actions":`_DraggableComponent-actions_ckmoo_102`,"DraggableComponent-actionsAction":`_DraggableComponent-actionsAction_ckmoo_124`}),n_=100,r_=8,i_=r_*6.5,a_=-(i_-8),o_=r_,s_=({label:e,children:t,parentAction:n,dragHandle:r})=>(0,B.jsxs)(Xe,{children:[(0,B.jsxs)(Xe.Group,{children:[n,e&&(0,B.jsx)(Xe.Label,{label:e})]}),(0,B.jsx)(Xe.Group,{children:t}),r&&(0,B.jsx)(Xe.Group,{children:r})]}),c_=({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),l_=({children:e,depth:t,componentType:n,id:r,index:i,zoneCompound:a,isLoading:o=!1,isSelected:s=!1,debug:c,label:l,autoDragAxis:u,userDragAxis:d,inDroppableZone:f=!0,itemRef:p})=>{let m=N(e=>e.selectedItem?.props.id===r?e.zoomConfig.zoom:1),h=N(e=>e._experimentalFullScreenCanvas),g=N(e=>e.overrides),_=N(e=>e.dnd?.enableDragHandle??!1),v=N(e=>e.dispatch),y=N(e=>e.iframe),b=(0,z.useRef)(0),x=(0,z.useContext)(Mg),[S,C]=(0,z.useState)({}),w=(0,z.useCallback)((e,t)=>{var n;(n=x?.registerLocalZone)==null||n.call(x,e,t),C(n=>I(F({},n),{[e]:t}))},[C]),T=(0,z.useCallback)(e=>{var t;(t=x?.unregisterLocalZone)==null||t.call(x,e),C(t=>{let n=F({},t);return delete n[e],n})},[C]),E=Object.values(S).filter(Boolean).length>0,ee=N(Mt(e=>e.state.indexes.nodes[r]?.path)),D=N(Mt(e=>{let t=he({index:i,zone:a},e.state);return e.permissions.getPermissions({item:t})})),O=(0,z.useContext)(Ng),te=P(),[ne,k]=(0,z.useState)(d||u),re=(0,z.useMemo)(()=>xh(ne,.05,()=>O.getState().staticDrag||O.getState().draggingFromHandle),[ne,O]),j=(0,z.useRef)(null),ie=(0,z.useCallback)(()=>{if(!j.current)return;let e=j.current,t=e.getBoundingClientRect(),n=y.enabled?null:e.closest(`[data-puck-preview]`),r=kg(e),i=n?.getBoundingClientRect(),a=n?Dg(n):{x:0,y:0},o=r?{x:0,y:0}:Dg(e),s=r?{x:0,y:0}:{x:o.x-a.x-(i?.left??0),y:o.y-a.y-(i?.top??0)};return{left:`${t.left+s.x}px`,top:`${t.top+s.y}px`,height:`${t.height}px`,width:`${t.width}px`,position:r?`fixed`:void 0}},[y.enabled]),ae=Qg(O,r),oe=Xm(Ng,e=>e.draggingFromHandle&&e.draggedItem?.id===r),{handleRef:se,assignHandleRef:M,overlayRef:ce}=$g({componentRef:j,getComponentStyle:ie,draggingFromHandle:oe}),{ref:le,isDragging:de,sortable:fe}=Pp({id:r,index:i,handle:se,group:a,type:`component`,data:{areaId:x?.areaId,zone:a,index:i,componentType:n,containsActiveZone:E,depth:t,path:ee||[],inDroppableZone:f},collisionPriority:t,collisionDetector:re,transition:{duration:200,easing:`cubic-bezier(0.2, 0, 0, 1)`},plugins:e=>[...e,Yl.configure({feedback:`clone`,dropAnimation:ae})]}),pe=(0,z.useCallback)(e=>{le(e),j.current!==e&&(j.current=e,me(e=>e+1),p&&jg([p],e))},[p,le]);(0,z.useEffect)(()=>{let e=O.getState().enabledIndex[a];fe.droppable.disabled=!e,fe.draggable.disabled=!D.drag;let t=O.subscribe(e=>{fe.droppable.disabled=!e.enabledIndex[a]});return j.current&&!D.drag?(j.current.setAttribute(`data-puck-disabled`,``),()=>{var e;(e=j.current)==null||e.removeAttribute(`data-puck-disabled`),t()}):t},[D.drag,a]);let[,me]=(0,z.useState)(0),[ge,_e]=(0,z.useState)();(0,z.useEffect)(()=>{_e(y.enabled?j.current?.ownerDocument.body:j.current?.closest(`[data-puck-preview]`)??document.body)},[y.enabled]);let[ve,ye]=(0,z.useState)(),be=(0,z.useRef)(null),xe=(0,z.useRef)(null),Se=(0,z.useCallback)(()=>{ye(ie()),p&&jg([p],j.current)},[ie,p]),Ce=(0,z.useCallback)(()=>{xe.current??=requestAnimationFrame(()=>{xe.current=null,Se()})},[Se]);(0,z.useEffect)(()=>()=>{xe.current!=null&&(cancelAnimationFrame(xe.current),xe.current=null)},[]),(0,z.useEffect)(()=>{if(j.current){let e=new ResizeObserver(()=>{Ce()});return e.observe(j.current),()=>{e.disconnect()}}},[Ce,p]);let we=N(e=>e.nodes.registerNode),Te=N(e=>e.nodes.unregisterNode),Ee=(0,z.useCallback)(()=>{Ve(!1)},[]),De=(0,z.useCallback)(()=>{Ve(!0)},[]),Oe=(0,z.useRef)({sync:()=>null,hideOverlay:()=>null,showOverlay:()=>null});(0,z.useLayoutEffect)(()=>{Oe.current.sync=Se,Oe.current.hideOverlay=Ee,Oe.current.showOverlay=De},[Ee,De,Se]),(0,z.useEffect)(()=>(we(r,Oe.current),()=>{Te(r)}),[r,we,Te]);let ke=(0,z.useMemo)(()=>g.actionBar||s_,[g.actionBar]),Ae=(0,z.useMemo)(()=>g.componentOverlay||c_,[g.componentOverlay]),je=(0,z.useCallback)(e=>{O.getState().draggedItem||(e.target.closest(`[data-puck-overlay-portal]`)||e.stopPropagation(),v(h?{type:`setUi`,ui:{itemSelector:s?null:{index:i,zone:a}}}:{type:`setUi`,ui:{itemSelector:{index:i,zone:a}}}))},[i,a,r,s,h]),Me=(0,z.useCallback)(()=>{let{nodes:e,zones:t}=te.getState().state.indexes,n=e[r],i=n?.parentId?e[n?.parentId]:null;if(!i||!n.parentId)return;let a=`${i.parentId}:${i.zone}`,o=t[a].contentIds.indexOf(n.parentId);v({type:`setUi`,ui:{itemSelector:{zone:a,index:o}}})},[x,ee]),Ne=(0,z.useCallback)(()=>{v({type:`duplicate`,sourceIndex:i,sourceZone:a})},[i,a]),Pe=(0,z.useCallback)(()=>{v({type:`remove`,index:i,zone:a})},[i,a]),[Fe,Ie]=(0,z.useState)(!1),Le=Xm(Ng,e=>e.hoveringComponent===r);(0,z.useEffect)(()=>{if(!j.current)return;let e=j.current,t=e=>{O.getState().draggedItem?Ie(!!de):Ie(!0),e.stopPropagation()},n=e=>{e.stopPropagation(),Ie(!1)};return e.setAttribute(`data-puck-component`,r),e.setAttribute(`data-puck-dnd`,r),e.style.position=`relative`,e.addEventListener(`click`,je),e.addEventListener(`mouseover`,t),e.addEventListener(`mouseout`,n),()=>{e.removeAttribute(`data-puck-component`),e.removeAttribute(`data-puck-dnd`),e.removeEventListener(`click`,je),e.removeEventListener(`mouseover`,t),e.removeEventListener(`mouseout`,n)}},[j.current,je,E,a,r,de,f]);let[ze,Ve]=(0,z.useState)(!1),[Ue,We]=(0,z.useState)(!0),[Ge,Ke]=(0,z.useTransition)();(0,z.useEffect)(()=>{Ke(()=>{Fe||Le||s?(Ce(),Ve(!0),Je(!1)):Ve(!1)})},[Fe,Le,s,y]);let[qe,Je]=(0,z.useState)(!1),Ye=Og(e=>{e?Ke(()=>{Se(),We(!0)}):We(!1)});(0,z.useEffect)(()=>{de&&Je(!0)},[de]),(0,z.useEffect)(()=>{if(qe)return Ye()},[qe,Ye]),(0,z.useEffect)(()=>{if(!Ue||!(s||de))return;let e=j.current;if(!e)return;let t=e.ownerDocument,n=t.defaultView;if(!n)return;b.current=0,Ce();let r=()=>Ce(),i=()=>Ce();t.addEventListener(`scroll`,r,!0),n.addEventListener(`resize`,i);let a=0,o=e=>{if(e-b.current>=n_){b.current=e;let t=j.current;if(t){let e=t.getBoundingClientRect(),n=be.current;(!n||Math.abs(e.x-n.x)>.5||Math.abs(e.y-n.y)>.5||Math.abs(e.width-n.width)>.5||Math.abs(e.height-n.height)>.5)&&(be.current=e,Ce())}}a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{t.removeEventListener(`scroll`,r,!0),n.removeEventListener(`resize`,i),cancelAnimationFrame(a)}},[Ue,s,de,Ce]);let Ze=(0,z.useCallback)(e=>{if(e&&e.ownerDocument.defaultView){let t=e.getBoundingClientRect(),n=t.x<0,r=t.y<0;n&&(e.style.transformOrigin=`left top`,e.style.left=`0px`),r&&(e.style.top=`12px`,n||(e.style.transformOrigin=`right top`))}},[m]);(0,z.useEffect)(()=>{if(d)k(d);else{if(j.current){let e=window.getComputedStyle(j.current);if(e.display===`inline`||e.display===`inline-block`){k(`x`);return}}k(u)}},[j,d,u]);let Qe=A(`action-selectparent`),$e=A(`action-drag`),et=A(`action-duplicate`),tt=A(`action-delete`),nt=(0,z.useMemo)(()=>x?.areaId&&x?.areaId!==`root`&&(0,B.jsx)(Xe.Action,{onClick:Me,label:Qe,children:(0,B.jsx)(Re,{size:16})}),[x?.areaId,Qe]),rt=(0,z.useMemo)(()=>_&&D.drag?(0,B.jsx)(Xe.DragHandle,{ref:M,label:$e}):void 0,[_,D.drag,M,$e]),it=(0,z.useMemo)(()=>_&&D.drag?M:void 0,[_,D.drag,M]),at=(0,z.useMemo)(()=>I(F({},x),{areaId:r,zoneCompound:a,index:i,depth:t+1,registerLocalZone:w,unregisterLocalZone:T}),[x,r,a,i,t,w,T]),ot=N(e=>e.currentRichText?.inlineComponentId===r?e.currentRichText:null),st=D.duplicate||D.delete;return(0,B.jsxs)(Fg,{value:at,children:[(Ue&&ze||oe)&&(0,St.createPortal)((0,B.jsxs)(`div`,{className:`${t_({isSelected:s||oe,hover:Fe||Le})} notranslate`,style:F({},ve),"data-puck-overlay":!0,translate:`no`,ref:ce,children:[!oe&&(0,B.jsxs)(B.Fragment,{children:[c,o&&(0,B.jsx)(`div`,{className:t_(`loadingOverlay`),children:(0,B.jsx)(ue,{})})]}),(s||oe)&&(0,B.jsx)(`div`,{className:t_(`actionsOverlay`),style:{top:i_/m,pointerEvents:oe?`none`:void 0},children:(0,B.jsx)(`div`,{className:t_(`actions`),style:{transform:`scale(${1/m}`,top:a_/m,right:0,paddingLeft:o_,paddingRight:o_},ref:Ze,children:(0,B.jsxs)(ke,{parentAction:nt,label:l,dragHandle:rt,dragHandleRef:it,children:[ot&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(xt,{editor:ot.editor,field:ot.field,inline:!0,readOnly:!1}),st&&(0,B.jsx)(Xe.Separator,{})]}),D.duplicate&&(0,B.jsx)(Xe.Action,{onClick:Ne,label:et,children:(0,B.jsx)(Be,{className:t_(`actionsAction`)})}),D.delete&&(0,B.jsx)(Xe.Action,{onClick:Pe,label:tt,children:(0,B.jsx)(He,{className:t_(`actionsAction`)})})]})})}),!oe&&(0,B.jsx)(`div`,{className:t_(`overlayWrapper`),children:(0,B.jsx)(Ae,{componentId:r,componentType:n,hover:Fe,isSelected:s,children:(0,B.jsx)(`div`,{className:t_(`overlay`)})})})]}),ge||document.body),e(pe)]})};L();var u_={DropZone:`_DropZone_wc2ks_1`,"DropZone--hasChildren":`_DropZone--hasChildren_wc2ks_11`,"DropZone--isAreaSelected":`_DropZone--isAreaSelected_wc2ks_24`,"DropZone--hoveringOverArea":`_DropZone--hoveringOverArea_wc2ks_25`,"DropZone--isRootZone":`_DropZone--isRootZone_wc2ks_25`,"DropZone-item":`_DropZone-item_wc2ks_39`,"DropZone-linePlaceholder":`_DropZone-linePlaceholder_wc2ks_43`,"DropZone-hitbox":`_DropZone-hitbox_wc2ks_55`,"DropZone--isEnabled":`_DropZone--isEnabled_wc2ks_63`,"DropZone--isAnimating":`_DropZone--isAnimating_wc2ks_74`};L();var d_=(e,{allow:t,disallow:n})=>{if(!e)return!0;let r=new Set(t),i=new Set(n);return n?(i.has(e)&&r.has(e)&&i.delete(e),!i.has(e)):!t||r.has(e)};L(),L();var f_={Drawer:`_Drawer_1jh2z_1`,"Drawer-draggable":`_Drawer-draggable_1jh2z_9`,"DrawerItem-draggable":`_DrawerItem-draggable_1jh2z_13`,"DrawerItem--disabled":`_DrawerItem--disabled_1jh2z_29`,DrawerItem:`_DrawerItem_1jh2z_13`,"Drawer--isDraggingFrom":`_Drawer--isDraggingFrom_1jh2z_39`,"DrawerItem-name":`_DrawerItem-name_1jh2z_63`};L(),L(),L();function p_(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function m_(e,t){let n=()=>performance.now(),r,i=0;return function(...a){let o=n(),s=this;o-i>=t?(e.apply(s,a),i=o):(r?.(),r=p_(()=>{e.apply(s,a),i=n()},t-(o-i)))}}L();var h_=class{constructor(e,t){this.scaleFactor=1,this.frameEl=null,this.frameRect=null,this.target=e,this.original=t,this.frameEl=document.querySelector(`iframe#preview-frame`),this.frameEl&&(this.frameRect=this.frameEl.getBoundingClientRect(),this.scaleFactor=this.frameRect.width/(this.frameEl.contentWindow?.innerWidth||1))}get x(){return this.original.x}get y(){return this.original.y}get global(){return document!==this.target.ownerDocument&&this.frameRect?{x:this.x*this.scaleFactor+this.frameRect.left,y:this.y*this.scaleFactor+this.frameRect.top}:this.original}get frame(){return document===this.target.ownerDocument&&this.frameRect?{x:(this.x-this.frameRect.left)/this.scaleFactor,y:(this.y-this.frameRect.top)/this.scaleFactor}:this.original}};L();var g_=typeof PointerEvent<`u`?PointerEvent:Event,__=class extends g_{constructor(e,t){super(e,t),this._originalTarget=null,this.originalTarget=t.originalTarget}set originalTarget(e){this._originalTarget=e}get originalTarget(){return this._originalTarget}},v_=e=>e.sort((e,t)=>{let n=e.data,r=t.data;return n.depth>r.depth?1:r.depth>n.depth?-1:0}),y_=e=>{let t=e?.id;if(!e)return null;if(e.type===`component`){let n=e.data;t=n.containsActiveZone?null:n.zone}else if(e.type===`void`)return`void`;return t},b_=e=>{if(!e)return null;let t=e;return t.nodeType===Node.DOCUMENT_NODE?t.documentElement:t.ownerDocument?e:null},x_=6,S_=(e,t)=>{let n=[],r=e.target.ownerDocument.elementsFromPoint(e.x,e.y),i=r.find(e=>e.getAttribute(`data-puck-preview`)),a=r.find(e=>e.getAttribute(`data-puck-drawer`));if(a&&(r=[a]),i){let t=Ig();t&&(r=t.elementsFromPoint(e.frame.x,e.frame.y))}if(r)for(let i=0;i<r.length;i++){let a=r[i],o=a.getAttribute(`data-puck-dropzone`),s=a.getAttribute(`data-puck-dnd`),c=a.hasAttribute(`data-puck-dnd-void`);if(x_&&(o||s)&&!c){let t=a.getBoundingClientRect(),n={left:t.left+x_,right:t.right-x_,top:t.top+x_,bottom:t.bottom-x_};if(e.frame.x<n.left||e.frame.x>n.right||e.frame.y>n.bottom||e.frame.y<n.top)continue}if(o){let e=t.registry.droppables.get(o);e&&n.push(e)}if(s){let e=t.registry.droppables.get(s);e&&n.push(e)}}return n},C_=(e,t)=>{let n=S_(e,t);if(n.length>0){let e=v_(n),r=t.dragOperation.source,i=e.findIndex(e=>e.id===r?.id),a=r?.id,o=[...e];a&&i>-1&&o.splice(i,1),o=o.filter(e=>{let t=e.data;if(a&&i>-1&&t.path.indexOf(a)>-1)return!1;if(e.type===`dropzone`){let t=e.data;if(!t.isDroppableTarget||t.areaId===a)return!1}else if(e.type===`component`&&!e.data.inDroppableZone)return!1;return!0}),o.reverse();let s=o[0];if(!s)return{zone:null,area:null};let c=s.data,l=`containsActiveZone`in c;return{zone:y_(s),area:l&&c.containsActiveZone?o[0].id:o[0]?.data.areaId}}return{zone:f,area:O}},w_=({onChange:e},t)=>class extends yi{constructor(n,r){super(n),typeof window<`u`&&this.registerEffect(()=>{let r=m_(r=>{let i=b_(r instanceof __&&r.originalTarget||r.target);if(!i)return;let a=new h_(i,{x:r.clientX,y:r.clientY});document.elementsFromPoint(a.global.x,a.global.y).some(e=>e.id===t)&&e(C_(a,n),n)},50),i=e=>{r(e)};return document.body.addEventListener(`pointermove`,i,{capture:!0}),()=>{document.body.removeEventListener(`pointermove`,i,{capture:!0})}})}};L();var T_=({zones:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=Ig();if(!i||Wg(i))return()=>{};let a=Array.from(new Set(e)).map(e=>`${zg(e)} > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`).join(`, `),o=()=>{let e=new Map;return i.querySelectorAll(a).forEach(n=>{let r=n.getAttribute(`data-puck-component`);r&&r!==t&&e.set(r,{el:n,rect:n.getBoundingClientRect()})}),e},s=o(),c=r();return()=>{Gg(i,{zones:e,itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:c},()=>{o().forEach(({el:e,rect:t},n)=>{let r=s.get(n)?.rect;if(!r)return;let i=r.x-t.x,a=r.y-t.y;Math.abs(i)<1&&Math.abs(a)<1||e.animate({translate:[`${i}px ${a}px 0`,`0px 0px 0`]},Hg)})})}};L();var E_=(e,{isDraggingBetweenSlots:t=!1,isNewComponent:n=!1,isDraggingFromHandle:r=!1}={})=>e===`auto`?t||n||r?`static`:`fluid`:e;L(),L(),L();var D_=(e,t)=>{let n=e.indexes.nodes[t];if(!n||n.data.type===`root`||t===`root`)return;let r=`${n.parentId}:${n.zone}`;return{zone:r,index:e.indexes.zones[r].contentIds.indexOf(t)}};function O_(e,t,n=`force`,r=!1,i){return lt(this,null,function*(){let a=yield t().resolveComponentData(e,n);if(!a.didChange&&!r)return;if(a.node.type===`root`||a.node.props.id===`root`){t().dispatch({type:`replaceRoot`,root:ke(a.node),ui:i});return}let s=D_(t().state,a.node.props.id);s?t().dispatch({type:`replace`,data:o(a.node),destinationIndex:s.index,destinationZone:s.zone,ui:i}):console.warn(`Warning: Could not find component with id "${e.props.id}" to resolve its data. Component may have been removed or the id is invalid.`)})}var k_=(e,t,n,r)=>lt(null,null,function*(){let{getState:i}=r,a={type:`insert`,componentType:e,destinationIndex:n,destinationZone:t,id:pe(e)},o=i().state,s=oe(o,a,i()),c=i().dispatch;c(I(F({},a),{recordHistory:!0}));let l={index:n,zone:t};c({type:`setUi`,ui:{itemSelector:l}});let u=he(l,s);u&&(yield O_(u,i,`insert`))});L();var A_=(e,t,n,r)=>lt(null,null,function*(){let i=r.getState().dispatch;i({type:`move`,sourceIndex:t.index,sourceZone:t.zone??f,destinationIndex:n.index,destinationZone:n.zone??f,recordHistory:!1});let a=r.getState().state.indexes.nodes[e]?.data;a&&(yield O_(a,r.getState,`move`))});L();function j_(e){function t(e){return e?e.getAttribute(`dir`)||t(e.parentElement):`ltr`}return e?t(e):`ltr`}L(),L(),L();var M_=(e,t,n)=>Math.max(t,Math.min(n,e)),N_=(e,t)=>{let n=M_(e.x,Math.min(t.x1,t.x2),Math.max(t.x1,t.x2)),r=M_(e.y,Math.min(t.y1,t.y2),Math.max(t.y1,t.y2));return Math.hypot(e.x-n,e.y-r)};L();var P_=e=>{let t=e.replace(/\[[^\]]*\]/g,` `).trim();return t&&t!==`none`?t.split(/\s+/).length:0},F_=(e,t,n=t.getComputedStyle(e))=>{let r=n.display,i=j_(e)===`rtl`;if(r===`flex`||r===`inline-flex`){let e=n.flexDirection;if(e.startsWith(`row`)){let t=e===`row-reverse`;return{axis:`x`,reversed:i?!t:t}}return{axis:`y`,reversed:e===`column-reverse`}}return(r===`grid`||r===`inline-grid`)&&(n.gridAutoFlow.startsWith(`column`)||P_(n.gridTemplateColumns)>1)?{axis:`x`,reversed:i}:{axis:`y`,reversed:!1}},I_=({axis:e,reversed:t})=>{let n=e===`x`,r=t?-1:1;return{horizontal:n,reversed:t,forward:r,start:e=>n?t?e.right:e.left:t?e.bottom:e.top,end:e=>n?t?e.left:e.right:t?e.top:e.bottom,isBefore:(e,t)=>r>0?e<=t:e>=t}},L_=(e,t,n)=>{let r=e.ownerDocument.defaultView;if(!r)return null;let i=new Map(n.map((e,t)=>[e,t])),a=Array.from(e.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>({index:i.get(e.getAttribute(`data-puck-component`)??``)??-1,el:e})).filter(e=>e.index!==-1).sort((e,t)=>e.index-t.index).map(({index:e,el:t})=>({index:e,rect:t.getBoundingClientRect()}));if(a.length===0)return 0;let{horizontal:o,reversed:s,start:c,end:l}=I_(F_(e,r)),u=(e,t,n,r=[n])=>{let i=1/0,a=-1/0;for(let e of r)i=Math.min(i,o?e.top:e.left),a=Math.max(a,o?e.bottom:e.right);return o?{index:e,x1:t,x2:t,y1:n.top,y2:n.bottom,laneStart:i,laneEnd:a}:{index:e,x1:n.left,x2:n.right,y1:t,y2:t,laneStart:i,laneEnd:a}},d=[],f=(e,t,n)=>{let r=n===`before`?c(t):l(t);return u(e,r,t)};for(let e=0;e<=a.length;e++){let t=a[e-1],n=a[e];if(!n)d.push(f(t.index+1,t.rect,`after`));else if(!t)d.push(f(n.index,n.rect,`before`));else if(n.index-t.index>1)d.push(f(t.index+1,t.rect,`after`)),d.push(f(n.index,n.rect,`before`));else if(s?l(t.rect)<c(n.rect):l(t.rect)>c(n.rect))d.push(f(n.index,n.rect,`before`)),d.push(f(n.index,t.rect,`after`));else{let e=(l(t.rect)+c(n.rect))/2;d.push(u(n.index,e,n.rect,[t.rect,n.rect]))}}let p=o?t.y:t.x,m=null,h=1/0,g=null,_=1/0;for(let e of d){let n=N_(t,e);n<h&&(h=n,m=e),p>=e.laneStart&&p<=e.laneEnd&&n<_&&(_=n,g=e)}return(g??m)?.index??null};L();var R_=(e,t)=>{let n=document.querySelector(`iframe#preview-frame`);if(!n||e.ownerDocument!==n.contentDocument)return t;let r=n.getBoundingClientRect(),i=r.width/(n.contentWindow?.innerWidth||1);return i>0?{x:(t.x-r.left)/i,y:(t.y-r.top)/i}:t},z_=e=>{let t=P(),n=(0,z.useRef)(null),r=(0,z.useCallback)(t=>{let n=Ig()?.querySelector(`[data-puck-entry]`);t?n?.setAttribute(`data-puck-line-drag`,`true`):n?.removeAttribute(`data-puck-line-drag`),e.setState({staticDrag:t})},[e]),i=(0,z.useCallback)((e,n)=>{let r=Ig()?.querySelector(zg(e));return r?L_(r,R_(r,n.dragOperation.position.current),Zg(t.getState().state,e)):null},[t]),a=(0,z.useCallback)(n=>{let{previewIndex:r={}}=e.getState(),i=Object.values(r).find(e=>e?.linePlaceholder);if(!i)return;let a=Ig()?.querySelector(zg(i.zone));if(!a)return;let o=R_(a,n.dragOperation.position.current),s=a.getBoundingClientRect();if(!(o.x>=s.left&&o.x<=s.right&&o.y>=s.top&&o.y<=s.bottom))return;let c=L_(a,o,Zg(t.getState().state,i.zone));c!==null&&c!==i.index&&e.setState({previewIndex:I(F({},r),{[i.zone]:I(F({},i),{index:c})})})},[t,e]),o=(0,z.useCallback)(()=>{var e;(e=n.current)==null||e.call(n),n.current=null},[]),s=(0,z.useCallback)(e=>{o();let t=Ig();if(!t)return;let r=null,i=()=>{r===null&&(r=requestAnimationFrame(()=>{r=null,a(e)}))};t.addEventListener(`scroll`,i,{capture:!0,passive:!0}),n.current=()=>{r!==null&&cancelAnimationFrame(r),t.removeEventListener(`scroll`,i,{capture:!0})}},[o,a]);return(0,z.useEffect)(()=>o,[o]),{getTargetIndex:i,setActive:r,startScrollTracking:s,stopScrollTracking:o,update:a}},B_=(0,z.createContext)({dragListeners:{}});function V_(e,t,n=[]){let{setDragListeners:r}=(0,z.useContext)(B_);(0,z.useEffect)(()=>{r&&r(n=>I(F({},n),{[e]:[...n[e]||[],t]}))},n)}var H_=100,U_=e=>{let t=(0,z.useRef)(null);return(0,z.useCallback)(n=>{yh.setState({fallbackEnabled:!1});let r=pe();t.current=r,setTimeout(()=>{t.current===r&&(yh.setState({fallbackEnabled:!0}),n.collisionObserver.forceUpdate(!0))},e)},[])},W_=({children:e,disableAutoScroll:t,behavior:n=`auto`})=>{let r=N(e=>e.dispatch),i=N(e=>e.instanceId),a=P(),o=(0,z.useRef)(null),s=U_(100),{getIsDraggingFromHandle:c}=e_(),[l]=(0,z.useState)(()=>{let e=new Map;return We(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,draggingFromHandle:!1,staticDrag:!1,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:(t,n)=>{e.set(t,n)},unregisterRootVirtualizer:t=>{e.delete(t)},scrollToComponent:t=>{let n=Array.from(e.values());if(n.length>0)for(let e of n){let n=e.resolveIndex(t);n<0||e.virtualizer.scrollToIndex(n,{behavior:`auto`,align:`auto`})}else(Ig()?.querySelector(Rg(t)))?.scrollIntoView({behavior:`smooth`})}}))}),u=(0,z.useCallback)(e=>{let{zoneDepthIndex:t={},areaDepthIndex:n={}}=l.getState()||{},r=Object.keys(t).length>0,i=Object.keys(n).length>0,a=!1,o=!1;return(e.zone&&!t[e.zone]||!e.zone&&r)&&(a=!0),(e.area&&!n[e.area]||!e.area&&i)&&(o=!0),{zoneChanged:a,areaChanged:o}},[l]),d=(0,z.useCallback)((e,t)=>{let{zoneChanged:n,areaChanged:r}=u(e);(n||r)&&(l.setState({zoneDepthIndex:e.zone?{[e.zone]:!0}:{},areaDepthIndex:e.area?{[e.area]:!0}:{}}),s(t),setTimeout(()=>{t.collisionObserver.forceUpdate(!0)},50),o.current=null)},[l]),f=Ct(d,H_),p=()=>{f.cancel(),o.current=null};(0,z.useEffect)(()=>{},[]);let[m]=(0,z.useState)(()=>[...t?Ju.plugins.filter(e=>e!==xu):Ju.plugins,w_({onChange:(e,t)=>{let n=l.getState(),{zoneChanged:r,areaChanged:i}=u(e),a=t.dragOperation.status.dragging;if(i||r){let t={},n={};e.zone&&(t={[e.zone]:!0}),e.area&&(n={[e.area]:!0}),l.setState({nextZoneDepthIndex:t,nextAreaDepthIndex:n})}if(e.zone!==`void`&&n?.zoneDepthIndex.void)d(e,t);else if(i){if(a){let n=o.current;n&&n.area===e.area&&n.zone===e.zone||(p(),f(e,t),o.current=e)}else p(),d(e,t)}else r&&d(e,t),p()}},i)]),h=lh({activatorElements:e=>e.handle&&e.handle!==e.element?[e.element,e.handle]:[e.element],mouse:(e,t)=>ih({event:e,source:t})?[new Ru.Distance({value:5})]:void 0}),[g,_]=(0,z.useState)({}),v=(0,z.useRef)(null),y=(0,z.useRef)(void 0),{getTargetIndex:b,setActive:x,startScrollTracking:S,stopScrollTracking:C,update:w}=z_(l),T=(0,z.useMemo)(()=>({mode:`edit`,areaId:`root`,depth:0}),[]);return(0,B.jsx)(B_.Provider,{value:{dragListeners:g,setDragListeners:_},children:(0,B.jsx)(Id,{plugins:m,sensors:h,onDragEnd:(e,t)=>{C(),(Ig()?.querySelector(`[data-puck-entry]`))?.removeAttribute(`data-puck-dragging`);let{source:n,target:i}=e.operation;if(!n){x(!1),l.setState({draggedItem:null,draggingFromHandle:!1});return}let{zone:o,index:s}=n.data,{previewIndex:c={}}=l.getState()||{},u=Object.values(c).find(e=>e?.props.id===n.id&&!e.ghost)??null,d=!e.canceled&&i?.type!==`void`&&u?.linePlaceholder?T_({zones:y.current?[y.current.zone,u.zone]:[u.zone],itemId:u.type===`move`?u.props.id:void 0,targetZone:u.zone,getExpectedOrder:()=>Zg(a.getState().state,u.zone)}):null,f=()=>{var n,c;if(x(!1),l.setState({draggedItem:null,draggingFromHandle:!1}),e.canceled||i?.type===`void`){l.setState({previewIndex:{}}),(n=g.dragend)==null||n.forEach(n=>{n(e,t)}),r({type:`setUi`,ui:{itemSelector:null,isDragging:!1}});return}let f=u&&u.linePlaceholder&&y.current&&u.zone===y.current.zone&&u.index>y.current.index?u.index-1:u?.index??s;u&&(l.setState({previewIndex:{}}),u.type===`insert`?k_(u.componentType,u.zone,u.index,a):y.current&&A_(u.props.id,y.current,I(F({},u),{index:f}),a),d?.());let p=y.current?.zone!==u?.zone||y.current?.index!==f;r({type:`setUi`,ui:{itemSelector:u?{index:f,zone:u.zone}:{index:s,zone:o},isDragging:!1},recordHistory:p}),(c=g.dragend)==null||c.forEach(n=>{n(e,t)})},p;p=tn(()=>{n.status===`idle`&&(f(),p?.())})},onDragMove:(e,t)=>{var n;w(t),(n=g.dragmove)==null||n.forEach(n=>{n(e,t)})},onDragOver:(e,t)=>{var r;if(e.preventDefault(),!l.getState()?.draggedItem)return;p();let{source:i,target:o}=e.operation;if(!o||!i||o.type===`void`)return;let[s]=i.id.split(`:`),[c]=o.id.split(`:`),u=i.data,d=u.zone,f=u.index,m=``,h=0;if(o.type===`component`){let e=o.data;m=e.zone;let n=t.collisionObserver.collisions[0]?.data;h=Ch({position:Sh(n?.direction,j_(o.element)),sourceIndex:f,targetIndex:e.index,isSameZone:d===m})}else m=o.id.toString(),h=0;let _=a.getState().state.indexes.nodes[o.id]?.path||[];if(!(c===s||_.find(e=>{let[t]=e.split(`:`);return t===s}))){if(v.current===`new`){let e=E_(n,{isNewComponent:!0})===`static`;e&&(h=b(m,t)??h),x(e),l.setState({previewIndex:{[m]:{componentType:u.componentType,type:`insert`,index:h,zone:m,element:i.element,props:{id:i.id.toString()},linePlaceholder:e}}})}else{y.current||={zone:u.zone,index:u.index};let e=he(y.current,a.getState().state);if(e){let r=y.current.zone,a=r!==m,o=E_(n,{isDraggingBetweenSlots:a,isDraggingFromHandle:l.getState().draggingFromHandle})===`static`;o&&(h=b(m,t)??h),x(o);let s={[m]:{componentType:u.componentType,type:`move`,index:h,zone:m,props:e.props,element:i.element,linePlaceholder:o}};if(o&&a){let t=l.getState().previewIndex[r],n=y.current.index;t&&!t.linePlaceholder&&(n=t.index),s[r]={componentType:u.componentType,type:`move`,index:n,zone:r,props:e.props,element:i.element,ghost:!0}}l.setState({previewIndex:s})}}(r=g.dragover)==null||r.forEach(n=>{n(e,t)})}},onDragStart:(e,t)=>{var r;n!==`fluid`&&S(t);let{source:i}=e.operation;if(i?.type===`component`){let e=i.data,t={zone:e.zone,index:e.index};y.current=t;let r=he(t,a.getState().state);if(r){let t=E_(n,{isDraggingFromHandle:l.getState().draggingFromHandle})===`static`;x(t),l.setState({previewIndex:{[e.zone]:{componentType:e.componentType,type:`move`,index:e.index,zone:e.zone,props:r.props,element:i.element,linePlaceholder:t}}})}}(r=g.dragstart)==null||r.forEach(n=>{n(e,t)})},onBeforeDragStart:e=>{let t=e.operation.source?.type===`drawer`;v.current=t?`new`:`existing`,y.current=void 0,l.setState({draggedItem:e.operation.source,draggingFromHandle:c()}),a.getState().selectedItem?.props.id===e.operation.source?.id?r({type:`setUi`,ui:{isDragging:!0},recordHistory:!1}):r({type:`setUi`,ui:{itemSelector:null,isDragging:!0},recordHistory:!1}),(Ig()?.querySelector(`[data-puck-entry]`))?.setAttribute(`data-puck-dragging`,`true`),x(!1)},children:(0,B.jsx)(Pg,{store:l,children:(0,B.jsx)(Fg,{value:T,children:e})})})})},G_=({children:e,disableAutoScroll:t,behavior:n})=>N(e=>e.status)===`LOADING`?e:(0,B.jsx)(W_,{disableAutoScroll:t,behavior:n,children:e}),K_=R(`Drawer`,f_),q_=R(`DrawerItem`,f_),J_=({children:e,name:t,label:n,dragRef:r,isDragDisabled:i})=>{let a=(0,z.useMemo)(()=>e||(({children:e})=>(0,B.jsx)(`div`,{className:q_(`default`),children:e})),[e]);return(0,B.jsx)(`div`,{className:q_({disabled:i}),ref:r,onMouseDown:e=>e.preventDefault(),"data-testid":r?`drawer-item:${t}`:``,"data-puck-drawer-item":!0,children:(0,B.jsx)(a,{name:t,children:(0,B.jsx)(`div`,{className:q_(`draggableWrapper`),children:(0,B.jsxs)(`div`,{className:q_(`draggable`),children:[(0,B.jsx)(`div`,{className:q_(`name`),children:n??t}),(0,B.jsx)(`div`,{className:q_(`icon`),children:(0,B.jsx)(rh,{})})]})})})})},Y_=({children:e,name:t,label:n,id:r,isDragDisabled:i})=>{let a=Qg((0,z.useContext)(Ng)),{ref:o}=Bd({id:r,data:{componentType:t},disabled:i,type:`drawer`,plugins:[Yl.configure({dropAnimation:a})]});return(0,B.jsx)(`div`,{className:K_(`draggable`),children:(0,B.jsx)(J_,{name:t,label:n,dragRef:o,isDragDisabled:i,children:e})})},X_=({name:e,children:t,id:n,label:r,index:i,isDragDisabled:a})=>{let o=n||e,[s,c]=(0,z.useState)(pe(o));return i!==void 0&&console.error("Warning: The `index` prop on Drawer.Item is deprecated and no longer required."),V_(`dragend`,()=>{c(pe(o))},[o]),(0,B.jsx)(`div`,{children:(0,B.jsx)(Y_,{name:e,label:r,id:s,isDragDisabled:a,children:t})},s)},Z_=({children:e,droppableId:t,direction:n})=>{t&&console.error("Warning: The `droppableId` prop on Drawer is deprecated and no longer required."),n&&console.error("Warning: The `direction` prop on Drawer is deprecated and no longer required to achieve multi-directional dragging.");let r=Hm(),{ref:i}=_f({id:r,type:`void`,collisionPriority:0});return(0,B.jsx)(`div`,{className:K_(),ref:i,"data-puck-dnd":r,"data-puck-drawer":!0,"data-puck-dnd-void":!0,children:e})};Z_.Item=X_,L();var Q_=(e,t)=>e.getState().state.indexes.zones[t].contentIds.length,$_=({zoneCompound:e,userMinEmptyHeight:t,ref:n})=>{let r=P(),[i,a]=(0,z.useState)(0),[o,s]=(0,z.useState)(!1),{draggedItem:c,isZone:l}=Xm(Ng,t=>({draggedItem:t.draggedItem?.data.zone===e?t.draggedItem:null,isZone:t.draggedItem?.data.zone===e})),u=(0,z.useRef)(0),d=Og(t=>{if(t){let t=Q_(r,e);if(a(0),t||u.current===0){s(!1);return}let n=r.getState().selectedItem,i=r.getState().state.indexes.zones,o=r.getState().nodes;o.setOverlayVisible(n?.props.id,!1),setTimeout(()=>{let t=i[e]?.contentIds||[];o.syncNodes(t),n&&setTimeout(()=>{o.syncNode(n.props.id),o.setOverlayVisible(n.props.id,!0)},200),s(!1)},100)}},[r,i,e]);(0,z.useEffect)(()=>{if(c&&n.current&&l){let t=n.current.getBoundingClientRect();return u.current=Q_(r,e),a(t.height),s(!0),d()}},[n.current,c,d]);let f=isNaN(Number(t))?t:`${t}px`;return[i?`${i}px`:f,o]};L(),L();function ev(e,t){let n=Rd();return(0,z.useCallback)((...t)=>lt(null,null,function*(){return yield n?.renderer.rendering,e(...t)}),[...t,n])}var tv=(e,t)=>{let n=(0,z.useContext)(Ng),r=Xm(Ng,e=>e.previewIndex[t]),i=N(e=>e.state.ui.isDragging),[a,o]=(0,z.useState)(e),[s,c]=(0,z.useState)(r),l=ev((e,t,n,r,i,a)=>{(!n||i)&&(t&&!t.linePlaceholder?o(ve(e.filter(e=>e!==t.props.id),t.index,t.props.id)):o(i&&!a?e.filter(e=>e!==r):e),c(t))},[]);return(0,z.useEffect)(()=>{let t=n.getState(),a=t.draggedItem?.id,o=Object.values(t.previewIndex||{}),s=o.length>0,c=o.some(e=>e?.linePlaceholder);l(e,r,i,a,s,c)},[e,r,i]),[a,s]};L();var nv=`dynamic`,rv=`x`,iv=`y`,av=(e,t)=>{let n=N(e=>e.status),[r,i]=(0,z.useState)(t||iv),a=(0,z.useCallback)(()=>{if(e.current){let t=window.getComputedStyle(e.current);t.display===`grid`?i(nv):t.display===`flex`&&t.flexDirection===`row`?i(rv):i(iv)}},[e.current]);return(0,z.useEffect)(()=>{let e=()=>{a()};return window.addEventListener(`viewportchange`,e),()=>{window.removeEventListener(`viewportchange`,e)}},[]),(0,z.useEffect)(a,[n,t]),[r,a]};L();var ov=({componentId:e,zone:t})=>{let n=N(e=>e.config),r=N(e=>e.metadata),i=N(Mt(n=>{let r=n.state.indexes;return(r.zones[`${e}:${t}`]?.contentIds??[]).map(e=>r.nodes[e].flatData)}));return(0,B.jsx)(v,{content:i,zone:t,config:n,metadata:r})};L(),L();function sv(e,t,n,r,i){let a=(0,z.useRef)(null),o=(0,z.useRef)(null),s=(0,z.useRef)(t.props),c=(0,z.useMemo)(()=>d(n,r,i),[n,r,i]),l=(0,z.useMemo)(()=>{let n=(t.type===`root`?e.root:e.components?.[t.type])?.fields??{},r=a.current!==c,i,l=!1;if(!o.current||r)for(let e in t.props)n[e]?.type===`slot`&&(l=!0);else{i=[`id`];let e=new Set([...Object.keys(t.props),...Object.keys(o.current)]);for(let r of e)t.props[r]!==o.current[r]&&(i.push(r),n[r]?.type===`slot`&&(l=!0))}let u=E(t,c,e,!1,l,i).props;return o.current=t.props,a.current=c,s.current=i?F(F({},s.current),u):u,s.current},[e,t,c]);return(0,z.useMemo)(()=>F(F({},t.props),l),[t.props,l])}L(),L(),L();var cv=(e,t={})=>{if(!e)return;let{disableDrag:n=!1,disableDragOnFocus:r=!0}=t,i=e=>{e.stopPropagation()};e.addEventListener(`mouseover`,i,{capture:!0});let a=()=>{setTimeout(()=>{e.addEventListener(`pointerdown`,i,{capture:!0})},200)},o=()=>{e.removeEventListener(`pointerdown`,i,{capture:!0})};return n?e.addEventListener(`pointerdown`,i,{capture:!0}):r&&(e.addEventListener(`focus`,a,{capture:!0}),e.addEventListener(`blur`,o,{capture:!0})),e.setAttribute(`data-puck-overlay-portal`,`true`),()=>{e.removeEventListener(`mouseover`,i,{capture:!0}),n?e.removeEventListener(`pointerdown`,i,{capture:!0}):r&&(e.removeEventListener(`focus`,a,{capture:!0}),e.removeEventListener(`blur`,o,{capture:!0})),e.removeAttribute(`data-puck-overlay-portal`)}};L();var lv=R(`InlineTextField`,{InlineTextField:`_InlineTextField_blawx_1`}),uv=(0,z.memo)(({placeholder:e,propPath:t,componentId:n,value:r,isReadOnly:i,opts:a={}})=>{let o=(0,z.useRef)(null),s=P(),c=a.disableLineBreaks??!1;(0,z.useEffect)(()=>{let e=s.getState(),i=e.state.indexes.nodes[n].data;if(!e.getComponentConfig(i.type))throw Error(`InlineTextField Error: No config defined for ${i.type}`);if(o.current){let e=r??``;e&&e===o.current.innerText||o.current.replaceChildren(e);let i=cv(o.current),a=e=>lt(null,null,function*(){let r=s.getState().state.indexes.nodes[n],i=e.target.innerText;c&&(i=i.replaceAll(/\n/gm,``));let a=jm(r.data.props,t,i);yield O_(I(F({},r.data),{props:a}),s.getState,`replace`,!0)});return o.current.addEventListener(`input`,a),()=>{var e;(e=o.current)==null||e.removeEventListener(`input`,a),i?.()}}},[s,o.current,r,c]);let[l,u]=(0,z.useState)(!1),[d,f]=(0,z.useState)(!1);return(0,B.jsx)(`span`,{className:lv(),"data-placeholder":e,ref:o,contentEditable:l||d?`plaintext-only`:`false`,onClick:e=>{e.preventDefault(),e.stopPropagation()},onClickCapture:e=>{e.preventDefault(),e.stopPropagation();let t=D_(s.getState().state,n);s.getState().setUi({itemSelector:t})},onKeyDown:e=>{e.stopPropagation(),(c&&e.key===`Enter`||i)&&e.preventDefault()},onKeyUp:e=>{e.stopPropagation(),e.preventDefault()},onMouseOverCapture:()=>u(!0),onMouseOutCapture:()=>u(!1),onFocus:()=>f(!0),onBlur:()=>f(!1)})}),dv=()=>({text:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,B.jsx)(uv,{propPath:r,componentId:t,value:e,opts:{disableLineBreaks:!0},isReadOnly:i,placeholder:n.placeholder}):e,textarea:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,B.jsx)(uv,{propPath:r,componentId:t,value:e,isReadOnly:i,placeholder:n.placeholder}):e,custom:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable&&typeof e==`string`?(0,B.jsx)(uv,{propPath:r,componentId:t,value:e,isReadOnly:i}):e});L();var fv=(0,z.lazy)(()=>_t(()=>import(`./Editor-2JZINCXP-BIg1nYxP.js`).then(e=>({default:e.Editor})),__vite__mapDeps([15,1,16,9,6,14,5,7,8,10,2,3,4,11,12,13]))),pv=(0,z.lazy)(()=>_t(()=>import(`./Render-H3USS5FU-DnYg1UGI.js`).then(e=>({default:e.RichTextRender})),__vite__mapDeps([17,1,16,9,6,14,5,7,8,10]))),mv=(0,z.memo)(({value:e,componentId:t,propPath:n,field:r,id:i})=>{let a=(0,z.useRef)(null),o=P(),s=e=>{e.preventDefault(),e.stopPropagation()},c=e=>{e.preventDefault(),e.stopPropagation();let n=D_(o.getState().state,t);o.getState().setUi({itemSelector:n})};(0,z.useEffect)(()=>{if(!a.current)return;let e=cv(a.current,{disableDragOnFocus:!0});return()=>e?.()},[a.current]);let l=(0,z.useCallback)((e,r)=>lt(null,null,function*(){let i=o.getState().state.indexes.nodes[t],a=jm(i.data.props,n,e);yield O_(I(F({},i.data),{props:a}),o.getState,`replace`,!0,r)}),[o,t,n]),u=(0,z.useCallback)(e=>{o.setState({currentRichText:{inlineComponentId:t,inline:!0,field:r,editor:e,id:i}})},[r,t]);if(!r.contentEditable)return(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(b,{content:e,field:r}),children:(0,B.jsx)(pv,{content:e,field:r})});let d={content:e,onChange:l,field:r,inline:!0,onFocus:u,id:i,name:n};return(0,B.jsx)(`div`,{ref:a,onClick:s,onClickCapture:c,children:(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(sg,F({},d)),children:(0,B.jsx)(fv,F({},d))})})});mv.displayName=`InlineEditorWrapper`;var hv=()=>({richtext:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>{let{contentEditable:a=!0,tiptap:o}=n;if(a===!1||i)return(0,B.jsx)(pv,{content:e,field:n});let s=`${t}_${n.type}_${r}`;return(0,B.jsx)(mv,{value:e,componentId:t,propPath:r,field:n,id:s},s)}}),gv=({component:e})=>{let t=N(e=>e.config),n=N(e=>e.plugins),r=N(e=>e.fieldTransforms),i=e.props.id,a=N(e=>e.componentState[i]?.loadingCount>0),o=N(Mt(e=>e.state.indexes.nodes[i]?.data.readOnly));return sv(t,e,(0,z.useMemo)(()=>F(F(F(F(F({},C(Av,e=>(0,B.jsx)(ov,{componentId:i,zone:e.zone}))),dv()),hv()),n.reduce((e,t)=>(t.fieldTransforms&&Object.keys(t.fieldTransforms).forEach(n=>{e[n]=t.fieldTransforms[n]}),e),{})),r),[n,r,i]),o,a)};L(),L();function _v(e,t,n=[]){if(Object.is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;let r=new Set(n),i=Object.keys(e).filter(e=>!r.has(e)),a=Object.keys(t).filter(e=>!r.has(e));if(i.length!==a.length)return!1;for(let n=0;n<i.length;n++){let r=i[n];if(!Object.prototype.hasOwnProperty.call(t,r))return!1;let a=e[r],o=t[r];if(!Object.is(a,o))return!1}return!0}var vv=(0,z.memo)(({Component:e,componentProps:t})=>(0,B.jsx)(e,F({},t)),(e,t)=>{let n=!0;return`puck`in e.componentProps&&`puck`in t.componentProps&&(n=_(e.componentProps.puck,t.componentProps.puck)),e.Component===t.Component&&_v(e.componentProps,t.componentProps,[`puck`])&&n});L();var yv=5,bv=320,xv=new Map,Sv=e=>xv.get(e)??bv,Cv=(e,t)=>{t<=0||xv.set(e,t)},wv=({contentIds:e,zoneCompound:t,renderItem:n})=>{let r=N(e=>e.selectedItem?.props.id??null),i=Ig(),a=(0,z.useContext)(Ng),o=Xm(Ng,e=>{let t=e.draggedItem?.id;return t?String(t):null}),s=Xm(Ng,e=>{if(e.draggedItem?.id){let[t]=Object.entries(e.previewIndex??{}).find(([,e])=>!e?.ghost)??[];return t?.split(`:`)[0]}return null}),c=i?.defaultView,l=(0,z.useRef)(new Map),u=P(),d=(0,z.useCallback)(t=>{if(!t||t===`root`)return-1;let n=e.indexOf(t);if(n>-1)return n;let r=u.getState().state.indexes.nodes?.[t]?.path??[];for(let t=r.length-1;t>=0;--t){let n=r[t]?.split(`:`)[0];if(!n||n===`root`)continue;let i=e.indexOf(n);if(i>-1)return i}return-1},[u,e]),f=(0,z.useMemo)(()=>{let e=new Set;return[r,o,s].forEach(t=>{let n=d(t);n>-1&&e.add(n)}),Array.from(e).sort((e,t)=>e-t)},[s,o,d,r]),p=(0,z.useCallback)(e=>{let t=om(e);return f.forEach(e=>{t.includes(e)||t.push(e)}),t.sort((e,t)=>e-t),t},[f]),m=Dm({count:e.length,getItemKey:t=>e[t],estimateSize:t=>Sv(e[t]),getScrollElement:()=>c??null,overscan:yv,observeElementRect:(e,t)=>c?lm(e,t):sm(e,t),observeElementOffset:(e,t)=>c?pm(e,t):fm(e,t),scrollToFn:(e,t,n)=>c?gm(e,t,n):_m(e,t,n),rangeExtractor:p,initialOffset:()=>c?c.scrollY:0});(0,z.useEffect)(()=>(a.getState().registerRootVirtualizer(t,{resolveIndex:e=>d(e),virtualizer:m}),()=>{a.getState().unregisterRootVirtualizer(t)}),[d,m,t,a]);let h=(0,z.useCallback)(e=>{let t=l.current.get(e);if(t)return t;let n=t=>{if(!t)return;let n=Math.ceil(t.getBoundingClientRect().height)||bv;typeof n==`number`&&n>0&&Cv(e,n)};return l.current.set(e,n),n},[]);(0,z.useEffect)(()=>{let t=new Set(e);Array.from(l.current.keys()).forEach(e=>{t.has(e)||l.current.delete(e)})},[e]);let g=m.getVirtualItems(),_=m.getTotalSize(),v=(0,z.useMemo)(()=>{let t=[],r=0,i=-1;g.forEach(a=>{if(!a)return;let o=e[a.index],s=Math.max(a.start-r,0);s>0&&t.push((0,B.jsx)(`div`,{style:{height:`${s}px`}},`gap:${i}:${a.index}`)),t.push(n({componentId:o,index:a.index,measureRef:h(o)})),r=a.end,i=a.index});let a=Math.max(_-r,0);return a>0&&t.push((0,B.jsx)(`div`,{style:{height:`${a}px`}},`gap:${i}:end`)),t},[_,g,h]);return(0,B.jsx)(B.Fragment,{children:v})};L();var Tv=R(`DropZone`,u_),Ev=`var(--puck-line-placeholder-width, 2px)`,Dv=({zoneRef:e,contentIds:t,index:n})=>{let[r,i]=(0,z.useState)();return(0,z.useLayoutEffect)(()=>{let r=e.current,a=r?.ownerDocument.defaultView;if(!r||!a)return;let o=e=>e?a.getComputedStyle(e):void 0,s=e=>parseFloat(e??``)||0,c=e=>{let n=t[e];if(n===void 0)return;let i=r.querySelector(`:scope > ${Rg(n)}:not([data-dnd-dragging])`);if(i)return{el:i,rect:i.getBoundingClientRect()}},l=r.getBoundingClientRect(),u=a.getComputedStyle(r),d=c(n-1),f=c(n),p=f??d,{horizontal:m,reversed:h,forward:g,start:_,end:v,isBefore:y}=I_(F_(r,a,u)),b=s(m?u.columnGap:u.rowGap),x=(e,t)=>{let n=t===`start`==!h?m?`marginLeft`:`marginTop`:m?`marginRight`:`marginBottom`;return s(o(e)?.[n])},S=s(u.borderLeftWidth),C=s(u.borderTopWidth),w=s(u.borderRightWidth),T=s(u.borderBottomWidth),E;E=f?d&&y(v(d.rect),_(f.rect))?(v(d.rect)+_(f.rect))/2:_(f.rect)-g*(Math.max(x(f.el,`start`),b)/2):d?v(d.rect)+g*(Math.max(x(d.el,`end`),b)/2):m?h?l.right-w-s(u.paddingRight):l.left+S+s(u.paddingLeft):h?l.bottom-T-s(u.paddingBottom):l.top+C+s(u.paddingTop),i(m?{top:(p?.rect.top??l.top+C+s(u.paddingTop))-l.top+r.scrollTop-C,height:p?.rect.height??l.height-C-T-s(u.paddingTop)-s(u.paddingBottom),left:M_(E-l.left+r.scrollLeft-S,0,r.scrollWidth),width:Ev,transform:`translateX(-50%)`}:{left:(p?.rect.left??l.left+S+s(u.paddingLeft))-l.left+r.scrollLeft-S,width:p?.rect.width??l.width-S-w-s(u.paddingLeft)-s(u.paddingRight),top:M_(E-l.top+r.scrollTop-C,0,r.scrollHeight),height:Ev,transform:`translateY(-50%)`})},[e,t,n]),r?(0,B.jsx)(`div`,{className:Tv(`linePlaceholder`),style:r,"data-puck-line-placeholder":!0}):null},Ov=R(`DropZone`,u_),kv=({element:e,label:t,override:n})=>e?(0,B.jsx)(`div`,{dangerouslySetInnerHTML:{__html:e.outerHTML}}):(0,B.jsx)(J_,{name:t,children:n}),Av=e=>(0,B.jsx)(Mv,F({},e)),jv=(0,z.memo)(({zoneCompound:e,componentId:t,index:n,dragAxis:r,collisionAxis:i,inDroppableZone:a,itemRef:o})=>{let s=N(e=>e.metadata),{depth:c=1}=(0,z.useContext)(Mg)??{},l=(0,z.useContext)(Ng),d=N(Mt(e=>e.state.indexes.nodes[t]?.flatData.props)),f=N(e=>e.state.indexes.nodes[t]?.data.type),p=P(),m=(0,z.useMemo)(()=>{if(d)return u({type:f,props:d});let n=l.getState().previewIndex[e];return t===n?.props.id?{type:n.componentType,props:n.props,previewType:n.type,element:n.element}:null},[p,t,e,f,d]),h=N(e=>m?.type?e.config.components[m.type]:null),g=(0,z.useMemo)(()=>({renderDropZone:Av,isEditing:!0,dragRef:null,metadata:F(F({},s),h?.metadata)}),[s,h?.metadata]),_=N(e=>e.overrides),v=N(e=>e.componentState[t]?.loadingCount>0),y=N(e=>e.selectedItem?.props.id===t||!1),b=A(`label-component`),x=A(`canvas-noconfig`,{type:(m?.type)?.toString()??``}),S=h?.label??m?.type.toString()??b,C=(0,z.useMemo)(()=>I(F(F({},h?.defaultProps),m?.props),{puck:g,editMode:!0}),[h?.defaultProps,m?.props,g]),w=gv({component:(0,z.useMemo)(()=>({type:m?.type??f,props:C}),[m?.type,f,C])});if(!m)return;let T=h?h.render:()=>(0,B.jsx)(`div`,{style:{padding:48,textAlign:`center`},children:x}),E=m.type,ee=`previewType`in m&&m.previewType===`insert`;return(0,B.jsx)(l_,{id:t,componentType:E,zoneCompound:e,depth:c+1,index:n,isLoading:v,isSelected:y,label:S,autoDragAxis:r,userDragAxis:i,inDroppableZone:a,itemRef:o,children:e=>h?.inline&&!ee?(0,B.jsx)(vv,{Component:T,componentProps:I(F({},w),{puck:I(F({},w.puck),{dragRef:e})})}):(0,B.jsx)(`div`,{ref:e,children:ee?(0,B.jsx)(kv,{label:S,override:_.componentItem??_.drawerItem,element:`element`in m&&m.element?m.element:void 0}):(0,B.jsx)(vv,{Component:T,componentProps:w})})})}),Mv=(0,z.forwardRef)(function(e,t){let{props:{zone:n,allow:r,disallow:i,style:a,className:o,minEmptyHeight:s=`128px`,collisionAxis:c,as:l},forwardableProps:u}=x(e),d=(0,z.useContext)(Mg),p=P(),{areaId:m,depth:h=0,registerLocalZone:g,unregisterLocalZone:_}=d??{},v=N(Mt(e=>m?e.state.indexes.nodes[m]?.path:null)),y=f;m&&n!==`root:default-zone`&&(y=`${m}:${n}`);let b=y===`root:default-zone`||n===`root:default-zone`||m===`root`,S=Xm(Ng,e=>e.nextAreaDepthIndex[m||``]),C=N(Mt(e=>e.state.indexes.zones[y]?.contentIds)),w=N(Mt(e=>e.state.indexes.zones[y]?.type));(0,z.useEffect)(()=>{(!w||w===`dropzone`)&&d?.registerZone&&d?.registerZone(y)},[w,p]),(0,z.useEffect)(()=>{w===`dropzone`&&y!==`root:default-zone`&&console.warn(`DropZones have been deprecated in favor of slot fields and will be removed in a future version of Puck. Please see the migration guide: https://www.puckeditor.com/docs/guides/migrations/dropzones-to-slots`)},[w]);let T=(0,z.useMemo)(()=>C||[],[C]),E=(0,z.useRef)(null),ee=(0,z.useCallback)(e=>d_(e,{allow:r,disallow:i}),[r,i]),D=Xm(Ng,e=>{let t=e.draggedItem?.data.componentType;return ee(t)}),O=S||b,te=Xm(Ng,e=>{let t=!0;return t=e.zoneDepthIndex[y]??!1,t&&=D,t});(0,z.useEffect)(()=>(g&&g(y,D||te),()=>{_&&_(y)}),[D,te,y]);let[ne,k]=tv(T,y),re=k&&!k.linePlaceholder?1:0,A=ne.length===re,j=te&&A,ie=(0,z.useContext)(Ng);(0,z.useEffect)(()=>{let{enabledIndex:e}=ie.getState();ie.setState({enabledIndex:I(F({},e),{[y]:te})})},[te,ie,y]);let{ref:ae}=_f({id:y,collisionPriority:te?h:0,disabled:!j,collisionDetector:_h,type:`dropzone`,data:{areaId:m,depth:h,isDroppableTarget:D,path:v||[]}}),oe=N(e=>e?.selectedItem&&m===e?.selectedItem.props.id),[se]=av(E,c),[M,ce]=$_({zoneCompound:y,userMinEmptyHeight:s,ref:E}),le=(0,z.useCallback)(e=>{jg([E,ae,t],e)},[ae]),ue=N(e=>e._experimentalVirtualization),de=l??`div`,fe=ue&&(m??`root`)===`root`&&h===0;return(0,B.jsxs)(de,I(F({},u),{className:`${Ov({isRootZone:b,hoveringOverArea:O,isEnabled:te,isAreaSelected:oe,hasChildren:T.length>0,isAnimating:ce})}${o?` ${o}`:``}`,ref:le,"data-testid":`dropzone:${y}`,"data-puck-dropzone":y,style:I(F({},a),{"--puck-slot-min-empty-height":M,backgroundColor:a?.backgroundColor}),children:[fe?(0,B.jsx)(wv,{contentIds:ne,zoneCompound:y,renderItem:e=>(0,B.jsx)(jv,{zoneCompound:y,componentId:e.componentId,dragAxis:se,index:e.index,collisionAxis:c,inDroppableZone:D,itemRef:e.measureRef},e.componentId)}):ne.map((e,t)=>(0,B.jsx)(jv,{zoneCompound:y,componentId:e,dragAxis:se,index:t,collisionAxis:c,inDroppableZone:D},e)),k?.linePlaceholder&&(0,B.jsx)(Dv,{zoneRef:E,contentIds:T,index:k.index})]}))}),Nv=({config:e,item:t,metadata:n,fieldTransforms:r})=>{let i=e.components[t.type],a=T(e,t,t=>(0,B.jsx)(v,I(F({},t),{config:e,metadata:n,fieldTransforms:r})),r),o=(0,z.useMemo)(()=>({areaId:a.id,depth:1}),[a.id]);return(0,B.jsx)(Fg,{value:o,children:(0,B.jsx)(i.render,I(F({},a),{puck:I(F({},a.puck),{renderDropZone:Pv,metadata:F(F({},n),i.metadata)})}))},a.id)},Pv=e=>(0,B.jsx)(Fv,F({},e)),Fv=(0,z.forwardRef)(function(e,t){let{props:{className:n,style:r,zone:i,as:a},forwardableProps:o}=x(e),s=(0,z.useContext)(Mg),{areaId:l=`root`}=s||{},{config:u,data:d,metadata:f,fieldTransforms:p}=(0,z.useContext)(Rv),m=`${l}:${i}`,h=d?.content||[];(0,z.useEffect)(()=>{h||s?.registerZone&&s?.registerZone(m)},[h]);let g=a??`div`;return!d||!u?null:(m!==`root:default-zone`&&(h=c(d,m).zones[m]),(0,B.jsx)(g,I(F({},o),{className:n,style:r,ref:t,children:h.map(e=>u.components[e.type]?(0,B.jsx)(Nv,{config:u,item:e,metadata:f,fieldTransforms:p},e.props.id):null)})))}),Iv=e=>(0,B.jsx)(Lv,F({},e)),Lv=(0,z.forwardRef)(function(e,t){return(0,z.useContext)(Mg)?.mode===`edit`?(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(Mv,I(F({},e),{ref:t}))}):(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(Fv,I(F({},e),{ref:t}))})}),Rv=z.createContext({config:{components:{}},data:{root:{},content:[]},metadata:{}});function zv({config:e,data:t,metadata:n={},fieldTransforms:r}){let i=r,a=I(F({},t),{root:t.root||{},content:t.content||[]}),o=`props`in a.root?a.root.props:a.root,s=o?.title||``,c=I(F({},o),{puck:{renderDropZone:Iv,isEditing:!1,dragRef:null,metadata:n},title:s,editMode:!1,id:`puck-root`}),l=T(e,{type:`root`,props:c},t=>(0,B.jsx)(S,I(F({},t),{config:e,metadata:n,fieldTransforms:i})),i),u=(0,z.useMemo)(()=>({mode:`render`,depth:0}),[]);return e.root?.render?(0,B.jsx)(Rv.Provider,{value:{config:e,data:a,metadata:n,fieldTransforms:i},children:(0,B.jsx)(Fg,{value:u,children:(0,B.jsx)(e.root.render,I(F({},l),{children:(0,B.jsx)(Pv,{zone:D})}))})}):(0,B.jsx)(Rv.Provider,{value:{config:e,data:a,metadata:n,fieldTransforms:i},children:(0,B.jsx)(Fg,{value:u,children:(0,B.jsx)(Pv,{zone:D})})})}L(),L();function Bv(e,t,n){return lt(this,null,function*(){let r=t().state.indexes.nodes[e];r?yield O_(r.data,t,n):console.warn(`Warning: Could not find component with id "${e}" to resolve its data. Component may have been removed or the id is invalid.`)})}L();function Vv(e,t,n){return lt(this,null,function*(){let r=he(e,t().state);r?yield O_(o(r),t,n):console.warn(`Warning: Could not find component for selector "${JSON.stringify(e)}" to resolve its data. Component may have been removed or the selector is invalid.`)})}var Hv=(e,t)=>{let n={back:e.history.back,forward:e.history.forward,setHistories:e.history.setHistories,setHistoryIndex:e.history.setHistoryIndex,hasPast:e.history.hasPast(),hasFuture:e.history.hasFuture(),histories:e.history.histories,index:e.history.index},r={appState:M(e.state),config:e.config,dispatch:e.dispatch,getPermissions:e.permissions.getPermissions,refreshPermissions:e.permissions.refreshPermissions,resolveDataById:(e,n)=>Bv(e,t,n),resolveDataBySelector:(e,n)=>Vv(e,t,n),history:n,selectedItem:e.selectedItem||null,getItemBySelector:t=>he(t,e.state),getItemById:t=>e.state.indexes.nodes[t].data,getSelectorForId:t=>D_(e.state,t),getParentById:t=>{let n=e.state.indexes.nodes[t].parentId;if(n===null)return;let r=e.state.indexes.nodes[n];if(r)return r.data},dictionary:e.dictionary};return r.__private={appState:e.state},r},Uv=(0,z.createContext)(null),Wv=e=>({state:e.state,config:e.config,dispatch:e.dispatch,permissions:e.permissions,history:e.history,selectedItem:e.selectedItem,dictionary:e.dictionary}),Gv=e=>{let[t]=(0,z.useState)(()=>We(()=>Hv(Wv(e.getState()),e.getState)));return(0,z.useEffect)(()=>e.subscribe(e=>Wv(e),n=>{t.setState(Hv(n,e.getState))}),[]),t};L(),L(),L(),L(),L();var Kv=R(`ComponentList`,{ComponentList:`_ComponentList_htktj_1`,"ComponentList--isExpanded":`_ComponentList--isExpanded_htktj_5`,"ComponentList-content":`_ComponentList-content_htktj_9`,"ComponentList-title":`_ComponentList-title_htktj_17`,"ComponentList-titleIcon":`_ComponentList-titleIcon_htktj_63`}),qv=({name:e,label:t})=>{let n=N(e=>e.overrides),r=N(t=>t.permissions.getPermissions({type:e}).insert);return(0,z.useEffect)(()=>{n.componentItem&&console.warn("The `componentItem` override has been deprecated and renamed to `drawerItem`")},[n]),(0,B.jsx)(Z_.Item,{label:t,name:e,isDragDisabled:!r,children:n.componentItem??n.drawerItem})},Jv=({children:e,title:t,id:n})=>{let r=N(e=>e.config),i=N(e=>e.setUi),a=N(e=>e.state.ui.componentList),{expanded:o=!0}=a[n]||{},s=`puck-drawer-category-${n}`,c=A(`drawer-category-collapse`,{title:t??``}),l=A(`drawer-category-expand`,{title:t??``});return(0,B.jsxs)(`div`,{className:Kv({isExpanded:o}),children:[t&&(0,B.jsxs)(`button`,{type:`button`,className:Kv(`title`),"aria-expanded":o,"aria-controls":s,onClick:()=>i({componentList:I(F({},a),{[n]:I(F({},a[n]),{expanded:!o})})}),title:o?c:l,children:[(0,B.jsx)(`div`,{children:t}),(0,B.jsx)(`div`,{className:Kv(`titleIcon`),children:o?(0,B.jsx)(tt,{size:12}):(0,B.jsx)(Me,{size:12})})]}),(0,B.jsx)(`div`,{className:Kv(`content`),id:s,children:(0,B.jsx)(Z_,{children:e||Object.keys(r.components).map(e=>(0,B.jsx)(qv,{label:r.components[e].label??e,name:e},e))})})]})};Jv.Item=qv;var Yv=()=>{let[e,t]=(0,z.useState)(),n=N(e=>e.config),r=N(e=>e.state.ui.componentList),i=A(`drawer-category-other`);return(0,z.useEffect)(()=>{if(Object.keys(r).length>0){let e=[],a;a=Object.entries(r).map(([t,r])=>!r.components||(r.components.forEach(t=>{e.push(t)}),r.visible===!1)?null:(0,B.jsx)(Jv,{id:t,title:n.categories?.[t]?.title||r.title||t,children:r.components.map((e,t)=>{let r=n.components[e]||{};return(0,B.jsx)(Jv.Item,{label:r.label??e,name:e,index:t},e)})},t));let o=Object.keys(n.components).filter(t=>e.indexOf(t)===-1);o.length>0&&!r.other?.components&&r.other?.visible!==!1&&a.push((0,B.jsx)(Jv,{id:`other`,title:r.other?.title||i,children:o.map((e,t)=>{let r=n.components[e]||{};return(0,B.jsx)(Jv.Item,{name:e,label:r.label??e,index:t},e)})},`other`)),t(a)}},[n.categories,n.components,r,i]),e},Xv=()=>{let e=N(e=>e.overrides),t=Yv(),n=(0,z.useMemo)(()=>(e.components&&console.warn("The `components` override has been deprecated and renamed to `drawer`"),e.components||e.drawer||`div`),[e]);return(0,B.jsx)(n,{children:t||(0,B.jsx)(Jv,{id:`all`})})};L();var Zv=R(`BlocksPlugin`,{BlocksPlugin:`_BlocksPlugin_9af19_1`}),Qv=(e={})=>({name:`blocks`,label:e.label??`Blocks`,render:()=>(0,B.jsx)(`div`,{className:Zv(),children:(0,B.jsx)(Xv,{})}),icon:e.icon??(0,B.jsx)(je,{})});L(),L(),L();var $v=(e,t)=>Object.keys(e.indexes.zones).filter(e=>e.split(`:`)[0]===t);L(),L(),L(),L(),L(),L(),L();function ey(e,t){if(typeof e!=`string`)throw Error(`Can't get field definition for path (${e}): Path should be a string`);if(!t||typeof t!=`object`)return;let n=e.split(/\.|\[\d+\]/).filter(Boolean),r=t,i;for(let e=0;e<n.length;e++){let t=n[e];if(i=r[t],e===n.length-1)return i;if(!i||(i.type!==`object`||!i.objectFields)&&(i.type!==`array`||!i.arrayFields))return;i.type===`object`&&(r=i.objectFields),i.type===`array`&&(r=i.arrayFields)}}var ty=(e,t,n)=>{let[r,i]=e.split(`:`);if(!i)return;let a=n[r]?.data.type;return ey(i,(a&&a!==`root`?t.components[a]:t.root)?.fields)},ny={},ry=(e,t,n)=>{if(n.zones[e]?.type!==`slot`)return ny;let r=ty(e,t,n.nodes);return r?.type===`slot`?{allow:r.allow,disallow:r.disallow}:ny},iy=`outline-item`,ay=`outline-zone`,oy=(e,t,n)=>{let r=e.get(t);if(r!==void 0)return r;let i=n();return e.set(t,i),i},sy=(e,t,n,r,i)=>oy(e,`zone:${t}`,()=>d_(n,ry(t,r,i))),cy=(e,t,n,r,i)=>oy(e,`childZones:${t}`,()=>Object.keys(i.zones).some(a=>a.startsWith(`${t}:`)&&sy(e,a,n,r,i))),ly=(e,t,n,r)=>oy(e,`subtree:${t}`,()=>t===n||(r[t]?.path||[]).some(e=>e.split(`:`)[0]===n)),uy=(e,t)=>n=>{if(n.type!==iy)return!1;let r=n.data,i=e.outlineStore.getState().acceptCache,{config:a,state:o}=e.appStore.getState(),s=o.indexes;return ly(i,t.kind===`row`?t.itemId:t.zoneCompound.split(`:`)[0],r.itemId,s.nodes)?!1:t.kind===`zone`?sy(i,t.zoneCompound,r.componentType,a,s):sy(i,t.zoneCompound,r.componentType,a,s)||cy(i,t.itemId,r.componentType,a,s)};L();var dy=600,fy=()=>{let e=null,t=null,n=()=>{e!==null&&(clearTimeout(e),e=null),t=null};return We((r,i)=>({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map,startDrag:e=>r({status:`dragging`,draggedRow:e,acceptCache:new Map}),setTarget:(e,t)=>{let n=i();(n.indicator?.targetId!==e.targetId||n.indicator?.position!==e.position||n.drop?.zone!==t.zone||n.drop?.index!==t.index)&&r({indicator:e,drop:t})},clearTarget:()=>{(i().indicator!==null||i().drop!==null)&&r({indicator:null,drop:null})},scheduleExpand:(a,o)=>{t===a||i().tempExpandedIds.has(a)||(n(),t=a,r({expandCandidateId:a}),e=setTimeout(()=>{e=null,t=null,r(e=>({tempExpandedIds:new Set(e.tempExpandedIds).add(a),expandCandidateId:null})),o()},dy))},cancelPendingExpand:()=>{n(),i().expandCandidateId!==null&&r({expandCandidateId:null})},endDrag:()=>{n(),r({status:`dropping`,indicator:null,drop:null,expandCandidateId:null})},reset:()=>{n(),r({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map})}}))},py=(0,z.createContext)(fy()),my=()=>(0,z.useContext)(py),hy=e=>Xm(py,e),gy=({kind:e,zoneCompound:t})=>{let n=P(),r=my(),i=`${e}:${t}`,{ref:a}=_f({id:i,type:ay,accept:(0,z.useMemo)(()=>uy({appStore:n,outlineStore:r},{kind:`zone`,zoneCompound:t}),[n,r,t]),collisionDetector:_h,data:{kind:`zone`,zoneCompound:t}}),o=hy(e=>e.indicator?.targetId===i);return(0,z.useMemo)(()=>({isDropTarget:o,ref:a}),[o,a])};L(),L();var _y=R(`DropLine`,{DropLine:`_DropLine_eyz3q_2`,"DropLine--top":`_DropLine--top_eyz3q_12`,"DropLine--bottom":`_DropLine--bottom_eyz3q_16`,"DropLine--outset":`_DropLine--outset_eyz3q_20`}),vy=({edge:e,outset:t})=>(0,B.jsx)(`div`,{className:_y({top:e===`top`,bottom:e===`bottom`,outset:!!t})});L(),L(),L(),L();var yy=R(`LayerTree`,{"LayerTree-helper":`_LayerTree-helper_1m7e4_2`,"LayerTree-helperRoot":`_LayerTree-helperRoot_1m7e4_11`}),by=({zoneCompound:e})=>{let{ref:t,isDropTarget:n}=gy({kind:`empty`,zoneCompound:e}),r=A(`outline-empty`),[i]=e.split(`:`),a=i===O;return(0,B.jsxs)(`li`,{className:Vm(yy(`helper`),a?yy(`helperRoot`):void 0),"data-puck-drop-target":n||void 0,ref:t,children:[r,n&&(0,B.jsx)(vy,{edge:`top`})]})};L(),L();var xy=()=>{let e=(0,z.useRef)(null);return(0,z.useCallback)(t=>{var n;if((n=e.current)==null||n.disconnect(),e.current=null,!t)return;let r=()=>{var n;(n=e.current)==null||n.observe(t,{attributeFilter:[`aria-pressed`]})};e.current=new MutationObserver(()=>{var n;t.getAttribute(`aria-pressed`)!==null&&((n=e.current)==null||n.disconnect(),t.removeAttribute(`aria-pressed`),r())}),r()},[])},Sy=({componentType:e,index:t,itemId:n,zoneCompound:r})=>{let i=P(),a=my(),o=(0,z.useMemo)(()=>uy({appStore:i,outlineStore:a},{kind:`row`,itemId:n,zoneCompound:r}),[i,a,n,r]),s=(0,z.useMemo)(()=>xh(`y`),[]),{handleRef:c,ref:l,isDragSource:u}=Pp({id:n,index:t,group:r,type:iy,accept:o,data:{kind:`row`,itemId:n,zoneCompound:r,index:t,componentType:e},collisionPriority:1,collisionDetector:s,transition:{duration:0},plugins:e=>[...e,Yl.configure({feedback:`clone`,dropAnimation:null})]}),{indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}=hy(e=>({indicatorPosition:e.indicator?.targetId===n?e.indicator.position:null,isExpandCandidate:e.expandCandidateId===n,isTempExpanded:e.tempExpandedIds.has(n)})),m=xy();return{rowRef:(0,z.useCallback)(e=>{l(e),c(e),m(e)},[l,c,m]),isDragSource:u,indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}};L();var Cy={Layer:`_Layer_onfgu_1`,"Layer-inner":`_Layer-inner_onfgu_8`,"Layer--isSortable":`_Layer--isSortable_onfgu_18`,"Layer-content":`_Layer-content_onfgu_22`,"Layer-clickable":`_Layer-clickable_onfgu_29`,"Layer-caret":`_Layer-caret_onfgu_57`,"Layer--containsZone":`_Layer--containsZone_onfgu_68`,"Layer-title":`_Layer-title_onfgu_76`,"Layer-name":`_Layer-name_onfgu_85`,"Layer-icon":`_Layer-icon_onfgu_91`,"Layer-zones":`_Layer-zones_onfgu_101`,"Layer--isExpanded":`_Layer--isExpanded_onfgu_106`,"Layer--isSelected":`_Layer--isSelected_onfgu_115`,"Layer--isExpandCandidate":`_Layer--isExpandCandidate_onfgu_138`,"Layer--isDragSource":`_Layer--isDragSource_onfgu_143`};L(),L();var wy=R(`LayerActions`,{LayerActions:`_LayerActions_d90t9_2`,"LayerActions--visible":`_LayerActions--visible_d90t9_18`}),Ty=({node:e,visible:t})=>{let n=N(e=>e.dispatch),r=my(),i=N(Mt(t=>{let n=he({index:e.index,zone:e.zoneCompound},t.state),r=t.permissions.getPermissions({item:n});return{delete:r.delete,duplicate:r.duplicate}})),a=A(`outline-item-duplicate`),o=A(`outline-item-delete`),s=(0,z.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`remove`,index:e.index,zone:e.zoneCompound})},[n,r,e]),c=(0,z.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`duplicate`,sourceIndex:e.index,sourceZone:e.zoneCompound})},[n,r,e.index,e.zoneCompound]);return!i.delete&&!i.duplicate?null:(0,B.jsxs)(`div`,{className:wy({visible:t}),children:[i.duplicate&&(0,B.jsx)(Ge,{onClick:c,title:a,type:`button`,children:(0,B.jsx)(Be,{})}),i.delete&&(0,B.jsx)(Ge,{onClick:s,title:o,type:`button`,children:(0,B.jsx)(He,{})})]})},Ey=R(`Layer`,Cy),Dy=(0,z.forwardRef)(function({dataIndex:e,depth:t,isSelected:n,node:r,selectedId:i},a){let o=N(e=>e.dispatch),s=N(e=>e.state.ui.itemExpanded?.[r.itemId]??!1),c=Xm(Ng,e=>e.hoveringComponent===r.itemId),l=N(e=>{let t=he({index:r.index,zone:r.zoneCompound},e.state);return e.permissions.getPermissions({item:t})?.drag}),{indicatorPosition:u,isDragSource:d,isExpandCandidate:f,isTempExpanded:p,rowRef:m}=Sy({componentType:r.componentType,index:r.index,itemId:r.itemId,zoneCompound:r.zoneCompound}),h=(0,z.useContext)(Ng),g=my(),_=A(`outline-item-collapse`),v=A(`outline-item-expand`),y=r.childZones.length>0,b=(0,z.useCallback)(e=>{o({type:`setUi`,ui:{itemSelector:e}})},[o]),x=s||p,S=u!==null,C=r.childZones.length!==1;return(0,B.jsxs)(`li`,{ref:a,className:Ey({containsZone:y,isDragSource:d,isExpandCandidate:f,isExpanded:x,isHovering:c,isSelected:n,isSortable:l}),"data-index":e,"data-puck-layer-tree-id":r.itemId,children:[S&&(0,B.jsx)(vy,{edge:u===`before`?`top`:`bottom`,outset:!0}),(0,B.jsxs)(`div`,{role:`group`,className:Ey(`inner`),ref:m,onMouseEnter:e=>{e.stopPropagation(),g.getState().status===`idle`&&h.setState({hoveringComponent:r.itemId})},onMouseLeave:e=>{e.stopPropagation(),h.setState({hoveringComponent:null})},children:[(0,B.jsx)(`div`,{className:Ey(`caret`),children:(0,B.jsx)(Ge,{onClick:e=>{e.stopPropagation(),g.getState().status===`idle`&&o({type:`setUi`,ui:e=>{let t=F({},e.itemExpanded);return e.itemExpanded?.[r.itemId]?delete t[r.itemId]:t[r.itemId]=!0,{itemExpanded:t}},recordHistory:!1})},title:s?_:v,type:`button`,children:(0,B.jsx)(qe,{})})}),(0,B.jsxs)(`div`,{className:Ey(`content`),children:[(0,B.jsx)(`button`,{type:`button`,className:Ey(`clickable`),onClick:()=>{g.getState().status===`idle`&&(b({index:r.index,zone:r.zoneCompound}),h.getState().scrollToComponent(r.itemId))},children:(0,B.jsxs)(`div`,{className:Ey(`title`),children:[(0,B.jsx)(`div`,{className:Ey(`icon`),children:r.componentType===`Text`||r.componentType===`Heading`?(0,B.jsx)(Ae,{}):(0,B.jsx)(fe,{})}),(0,B.jsx)(`div`,{className:Ey(`name`),children:r.label})]})}),(0,B.jsx)(Ty,{node:r,visible:c&&!d})]})]}),y&&x&&r.childZones.map(e=>(0,B.jsx)(`div`,{className:Ey(`zones`),children:(0,B.jsx)(Hy,{depth:C?t+1:t,selectedId:i,tree:C?e:I(F({},e),{label:void 0})})},e.zoneCompound))]})});L();var Oy={LayerTree:`_LayerTree_o5tyt_1`,"LayerTree--nested":`_LayerTree--nested_o5tyt_12`},ky=R(`LayerTree`,Oy),Ay=({depth:e,selectedId:t,tree:n})=>(0,B.jsxs)(`ul`,{className:ky({nested:e>0}),children:[n.items.length===0&&(0,B.jsx)(by,{zoneCompound:n.zoneCompound}),n.items.map(n=>(0,B.jsx)(Dy,{depth:e,isSelected:t===n.itemId,node:n,selectedId:t},n.itemId))]});L();var jy=R(`LayerTree`,Oy),My=32,Ny=8,Py=new Map,Fy=e=>Py.get(e)??My,Iy=(e,t)=>{t<=0||Py.set(e,t)},Ly=e=>{let t=e?.parentElement??null;for(;t;){let{overflow:e,overflowY:n}=getComputedStyle(t);if([e,n].some(e=>/auto|scroll/.test(e)))return t;t=t.parentElement}return null},Ry=({depth:e,selectedId:t,tree:n})=>{let r=(0,z.useRef)(null),i=hy(e=>e.draggedRow?.zoneCompound===n.zoneCompound?e.draggedRow.index:null),a=(0,z.useCallback)(e=>{let t=om(e);return i!==null&&!t.includes(i)&&(t.push(i),t.sort((e,t)=>e-t)),t},[i]),o=Dm({count:n.items.length,estimateSize:e=>Fy(n.items[e].itemId),getItemKey:e=>n.items[e].itemId,getScrollElement:()=>Ly(r.current),overscan:Ny,rangeExtractor:a,measureElement:e=>{let t=Math.ceil(e.getBoundingClientRect().height),n=e.dataset.puckLayerTreeId;return n&&Iy(n,t),t||My}}),s=o.getVirtualItems(),c=o.getTotalSize(),l=[],u=0,d=-1;s.forEach(r=>{let i=n.items[r.index],a=Math.max(r.start-u,0);a>0&&l.push((0,B.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${a}px`}},`gap:${n.zoneCompound}:${d}:${r.index}`)),l.push((0,B.jsx)(Dy,{dataIndex:r.index,depth:e,isSelected:t===i.itemId,node:i,ref:o.measureElement,selectedId:t},i.itemId)),u=r.end,d=r.index});let f=Math.max(c-u,0);return f>0&&l.push((0,B.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${f}px`}},`gap:${n.zoneCompound}:${d}:end`)),(0,B.jsxs)(`ul`,{className:jy({nested:e>0}),ref:r,children:[n.items.length===0&&(0,B.jsx)(by,{zoneCompound:n.zoneCompound}),l]})};L();var zy=R(`LayerTree`,{"LayerTree-zoneTitle":`_LayerTree-zoneTitle_fvhlh_2`,"LayerTree-zoneIcon":`_LayerTree-zoneIcon_fvhlh_19`}),By=25,Vy=({label:e,zoneCompound:t})=>{let{ref:n,isDropTarget:r}=gy({kind:`label`,zoneCompound:t});return(0,B.jsxs)(`div`,{className:zy(`zoneTitle`),"data-puck-drop-target":r||void 0,ref:n,children:[(0,B.jsx)(`div`,{className:zy(`zoneIcon`),children:(0,B.jsx)(Ue,{})}),e,r&&(0,B.jsx)(vy,{edge:`bottom`})]})},Hy=({depth:e,selectedId:t,tree:n})=>{let r=e===0&&n.items.length>=By;return(0,B.jsxs)(B.Fragment,{children:[n.label&&(0,B.jsx)(Vy,{label:n.label,zoneCompound:n.zoneCompound}),r?(0,B.jsx)(Ry,{depth:e,selectedId:t,tree:n}):(0,B.jsx)(Ay,{depth:e,selectedId:t,tree:n})]})};L(),L(),L();function Uy(e,t){return Object.keys(t).some(t=>t.startsWith(`${e}:`))}var Wy=2,Gy=60,Ky=(e,t)=>{let n,r=0,i=0,a=()=>{let o=Ig()?.querySelector(`[data-puck-component="${e}"]`),s=o?o.getBoundingClientRect().top:null;r=s===n?r+1:0,n=s,i+=1,r>=Wy||i>=Gy?t(e):requestAnimationFrame(a)};requestAnimationFrame(a)},qy=e=>{if(typeof document>`u`)return;let t=document.getElementById(`preview-frame`);e?t?.setAttribute(`data-puck-outline-dragging`,`true`):t?.removeAttribute(`data-puck-outline-dragging`)},Jy=(e,t)=>{let n=e.operation.source,r=n?.data;if(!n||!r)return;let i=t.appStore.getState(),a=he({zone:r.zoneCompound,index:r.index},i.state);!a||!i.permissions.getPermissions({item:a}).drag?e.preventDefault():(t.outlineDndStore.getState().startDrag({itemId:r.itemId,zoneCompound:r.zoneCompound,index:r.index,componentType:r.componentType}),qy(!0),i.dispatch({type:`setUi`,ui:{isDragging:!0},recordHistory:!1}))},Yy=(e,t,n)=>{let r=n.outlineDndStore.getState(),i=r.draggedRow;if(!i)return;let a=e.operation.target;if(!a){r.cancelPendingExpand(),r.clearTarget();return}let o=a.data;if(o.kind===`zone`){r.cancelPendingExpand(),r.setTarget({targetId:a.id.toString(),position:`inside`},{zone:o.zoneCompound,index:0});return}let{config:s,state:c}=n.appStore.getState(),l=c.indexes,u=r.acceptCache;if(sy(u,o.zoneCompound,i.componentType,s,l)){let e=t.collisionObserver.collisions[0]?.data,n=Sh(e?.direction);r.setTarget({targetId:a.id.toString(),position:n},{zone:o.zoneCompound,index:Ch({position:n,sourceIndex:i.index,targetIndex:o.index,isSameZone:o.zoneCompound===i.zoneCompound})})}else r.clearTarget();let d=!!c.ui.itemExpanded?.[o.itemId]||r.tempExpandedIds.has(o.itemId),f=Uy(o.itemId,l.zones);!d&&f?r.scheduleExpand(o.itemId,()=>{requestAnimationFrame(()=>t.collisionObserver.forceUpdate(!0))}):r.cancelPendingExpand()},Xy=(e,t)=>{let{source:n}=e.operation,r=t.outlineDndStore.getState(),i=r.draggedRow,a=e.canceled?null:r.drop,o=t.appStore.getState().dispatch;if(qy(!1),i&&a){A_(i.itemId,{zone:i.zoneCompound,index:i.index},{zone:a.zone,index:a.index},t.appStore);let e=a.zone!==i.zoneCompound||a.index!==i.index;o({type:`setUi`,ui:{itemSelector:{zone:a.zone,index:a.index},isDragging:!1},recordHistory:e}),Ky(i.itemId,t.scrollToComponent)}else o({type:`setUi`,ui:{isDragging:!1},recordHistory:!1});r.endDrag();let s=()=>t.outlineDndStore.getState().reset();if(!n||n.status===`idle`)s();else{let e=tn(()=>{n.status===`idle`&&(s(),e?.())})}},Zy=[],Qy=({children:e})=>{let t=P(),n=(0,z.useContext)(Ng),[r]=(0,z.useState)(()=>fy()),i=N(e=>e.dnd?.disableOutlineDrag??!1),a=lh({mouse:[new Ru.Distance({value:5})]}),o=(0,z.useMemo)(()=>({outlineDndStore:r,appStore:t,scrollToComponent:e=>n.getState().scrollToComponent(e)}),[r,t,n]);return(0,B.jsx)(py.Provider,{value:r,children:(0,B.jsx)(Id,{sensors:i?Zy:a,onBeforeDragStart:e=>{Jy(e,o)},onDragOver:(e,t)=>{e.preventDefault(),Yy(e,t,o)},onDragMove:(e,t)=>{Yy(e,t,o)},onDragEnd:e=>{Xy(e,o)},children:e})})};L();var $y={LayerTreeRoot:`_LayerTreeRoot_1qowl_1`};L();var eb=e=>{let t={};return Object.keys(e).forEach(e=>{let[n]=e.split(`:`);n&&(t[n]||(t[n]=[]),t[n].push(e))}),t},tb=(e,t,n,r)=>{if(r!==void 0)return r;let[,i]=e.split(`:`);if(i)return ty(e,n,t)?.label??i},nb=({config:e,itemId:t,index:n,nodes:r,zoneCompound:i,zones:a,zonesByParent:o,componentFallbackLabel:s})=>{let c=(r[t]?.data.type)?.toString()??s,l=e.components[c]?.label??c;return{childZones:(o[t]||[]).map(t=>rb({config:e,nodes:r,zoneCompound:t,zones:a,zonesByParent:o})),componentType:c,index:n,itemId:t,label:l,zoneCompound:i}},rb=({config:e,label:t,nodes:n,zoneCompound:r,zones:i,zonesByParent:a=eb(i),componentFallbackLabel:o})=>({items:(i[r]?.contentIds??[]).map((t,o)=>nb({config:e,itemId:t,index:o,nodes:n,zoneCompound:r,zones:i,zonesByParent:a})),label:tb(r,n,e,t),zoneCompound:r}),ib=R(`LayerTreeRoot`,$y),ab=({selectedId:e,trees:t})=>{let n=N(e=>e.dnd?.disableOutlineDrag??!1);return(0,B.jsx)(Qy,{children:(0,B.jsx)(`div`,{className:ib(),"data-puck-dnd-disabled":n||void 0,children:t.map(t=>(0,B.jsx)(Hy,{depth:0,selectedId:e,tree:t},t.zoneCompound))})})};L(),L();var ob=R(`CollapseAll`,{CollapseAll:`_CollapseAll_1r4cy_1`,"CollapseAll-icon":`_CollapseAll-icon_1r4cy_5`,"CollapseAll--visible":`_CollapseAll--visible_1r4cy_10`});function sb({className:e}){let t=N(e=>Object.keys(e.state.ui.itemExpanded??{}).length>0),n=N(e=>e.dispatch),r=A(`outline-header-collapseall`);return(0,B.jsx)(`div`,{className:Vm(ob({visible:t}),e),children:(0,B.jsx)(Ge,{title:r,onClick:()=>{n({type:`setUi`,ui:{itemExpanded:{}}})},children:(0,B.jsx)(Pe,{className:ob(`icon`)})})})}var cb=sb;L(),L();var lb=R(`OutlineHeader`,{OutlineHeader:`_OutlineHeader_ntv8r_1`}),ub=({children:e,title:t})=>{let n=A(`outline-header-title`);return(0,B.jsxs)(`div`,{className:lb(),children:[(0,B.jsx)(Yh,{rank:`2`,size:`xs`,children:n??t}),e]})};L();var db=R(`OutlineWrapper`,{OutlineWrapper:`_OutlineWrapper_b9ln0_1`,"OutlineWrapper-collapseAll":`_OutlineWrapper-collapseAll_b9ln0_9`,"OutlineWrapper-layers":`_OutlineWrapper-layers_b9ln0_15`}),fb=({children:e})=>(0,B.jsx)(`div`,{className:db(),children:e}),pb=()=>{let e=N(e=>e.overrides.outline),t=N(e=>e.config),n=N(e=>e.state.indexes.nodes),r=N(e=>e.state.indexes.zones),i=N(e=>e.selectedItem?.props.id||null),a=A(`label-component`),o=N(Mt(e=>$v(e.state,`root`))),s=(0,z.useMemo)(()=>o.map(e=>rb({config:t,label:o.length===1?``:e.split(`:`)[1],nodes:n,zoneCompound:e,zones:r,componentFallbackLabel:a})),[t,n,o,r,a]),c=(0,z.useMemo)(()=>e||fb,[e]);return(0,B.jsxs)(c,{children:[(0,B.jsx)(ub,{children:(0,B.jsx)(cb,{className:db(`collapseAll`)})}),(0,B.jsx)(`div`,{className:db(`layers`),children:(0,B.jsx)(ab,{selectedId:i,trees:s})})]})};L();var mb=R(`OutlinePlugin`,{OutlinePlugin:`_OutlinePlugin_1ylsc_1`}),hb=(e={})=>({name:`outline`,label:e.label??`Outline`,render:()=>(0,B.jsx)(`div`,{className:mb(),children:(0,B.jsx)(pb,{})}),icon:e.icon??(0,B.jsx)(Ue,{})});L(),L(),L();var gb={Breadcrumbs:`_Breadcrumbs_8c6w5_1`,"Breadcrumbs-breadcrumbLabel":`_Breadcrumbs-breadcrumbLabel_8c6w5_7`,"Breadcrumbs-breadcrumb":`_Breadcrumbs-breadcrumb_8c6w5_7`};L();var _b=e=>{let t=N(e=>e.selectedItem?.props.id),n=N(e=>e.config),r=N(e=>e.state.indexes.nodes[t]?.path),i=P(),a=A(`label-page`),o=A(`label-component`);return(0,z.useMemo)(()=>{let t=r?.map(e=>{let[t]=e.split(`:`);if(t===`root`)return{label:n?.root?.label||a,selector:null};let r=i.getState().state.indexes.nodes[t],s=r.path[r.path.length-1],c=(i.getState().state.indexes.zones[s]?.contentIds||[]).indexOf(t);return{label:r?n.components[r.data.type]?.label??r.data.type:o,selector:r?{index:c,zone:r.path[r.path.length-1]}:null}})||[];return e?t.slice(t.length-e):t},[r,e,a,o])},vb=R(`Breadcrumbs`,gb),yb=({children:e,numParents:t=1})=>{let n=N(e=>e.setUi),r=_b(t);return r.length===0?null:(0,B.jsxs)(`div`,{className:vb(),children:[r.map((e,t)=>(0,B.jsxs)(`div`,{className:vb(`breadcrumb`),children:[(0,B.jsx)(`button`,{type:`button`,className:vb(`breadcrumbLabel`),onClick:()=>n({itemSelector:e.selector}),children:e.label}),(0,B.jsx)(qe,{size:16})]},t)),e]})};L(),L();var bb=R(`PuckFields`,{PuckFields:`_PuckFields_1tz2l_1`,"PuckFields--isLoading":`_PuckFields--isLoading_1tz2l_6`,"PuckFields-loadingOverlay":`_PuckFields-loadingOverlay_1tz2l_10`,"PuckFields-loadingOverlayInner":`_PuckFields-loadingOverlayInner_1tz2l_25`,"PuckFields-field":`_PuckFields-field_1tz2l_32`,"PuckFields-rows":`_PuckFields-rows_1tz2l_37`,"PuckFields--wrapFields":`_PuckFields--wrapFields_1tz2l_41`}),xb=e=>e.fields.id===(e.selectedItem?.props.id||`root`),Sb=(e,t)=>(n,r)=>lt(null,null,function*(){let{dispatch:i,state:a,selectedItem:o,resolveComponentData:s}=t.getState(),{data:c,ui:l}=a,{itemSelector:u}=l,d=c.root.props||c.root,f=o?o.props:d,p=I(F({},f),{[e]:n});if(o&&u){let e=yield s(I(F({},o),{props:p}),`replace`),n=D_(t.getState().state,o.props.id);if(!n)return;i({type:`replace`,destinationIndex:n.index,destinationZone:n.zone||`root:default-zone`,data:e.node,ui:r})}else c.root.props?i({type:`replaceRoot`,root:(yield s(I(F({},c.root),{props:p}),`replace`)).node,ui:F(F({},l),r),recordHistory:!0}):i({type:`setData`,data:{root:p}})}),Cb=({fieldName:e})=>{let t=N(e=>e.overrides.fieldTypes),n=N(t=>t.fields.fields[e]),r=N(t=>((t.selectedItem?t.selectedItem.readOnly:t.state.data.root.readOnly)||{})[e]),i=N(t=>n?t.selectedItem?`${t.selectedItem.props.id}_${n.type}_${e}`:`root_${n.type}_${e}`:null),a=N(Mt(e=>{let{selectedItem:t,permissions:n}=e;return t?n.getPermissions({item:t}):n.getPermissions({root:!0})})),o=P(),s=(0,z.useCallback)(Sb(e,o),[e]),c=(0,z.useContext)($m.ctx);return(0,z.useEffect)(()=>o.subscribe(t=>t.getCurrentData().props?.[e],t=>{c.setState({[e]:t})}),[o,c]),!i||!jh(t,n)?null:(0,B.jsx)(Jm,{className:bb(`field`),collapsible:ug(n,t),children:(0,B.jsx)(gg,{field:n,name:e,id:i,readOnly:!a.edit||r,onChange:s})},i)},wb=(0,z.memo)(({fieldName:e})=>{let t=P(),n=(0,z.useMemo)(()=>{let n=t.getState().getCurrentData().props?.[e];return{[e]:n}},[]);return(0,B.jsx)($m.Provider,{value:n,children:(0,B.jsx)(Cb,{fieldName:e})})}),Tb=({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),Eb=({fields:e})=>(0,B.jsx)(B.Fragment,{children:Object.values(e)}),Db=({fields:e})=>{let t=N(xb),n=N(e=>e.getComponentConfig(e.selectedItem?.type)?.renderFields)??Eb;return(0,B.jsx)(`div`,{className:bb(`rows`),children:t&&(0,B.jsx)(n,{fields:e})})},Ob=({children:e})=>{let t=P(),n=N(e=>e.state.ui.fieldTab),r=(0,z.useCallback)((e,{reason:n})=>{let r=t.getState();(n!==`missing`||xb(r))&&r.state.ui.fieldTab!==e&&r.dispatch({type:`setUi`,ui:{fieldTab:e}})},[t]);return(0,B.jsx)(Eg,{value:n,onChange:r,children:e})},kb=(0,z.memo)(({wrapFields:e=!0})=>{let t=N(e=>e.overrides),n=N(e=>((e.selectedItem?e.componentState[e.selectedItem.props.id]?.loadingCount:e.componentState.root?.loadingCount)??0)>0),r=N(Mt(e=>e.state.ui.itemSelector)),i=N(e=>e.selectedItem?.props.id),a=P();Se(a,i);let o=N(xb),s=N(e=>e.fields.loading),c=N(Mt(e=>{let{fields:t}=e.fields;return Object.keys(t).filter(n=>jh(e.overrides.fieldTypes,t[n]))})),l=(0,z.useMemo)(()=>{let e={};return o&&c.forEach(t=>{e[t]=(0,B.jsx)(wb,{fieldName:t},t)}),e},[o,c]),u=s||n,d=(0,z.useMemo)(()=>t.fields||Tb,[t]);return(0,B.jsxs)(`form`,{className:bb({wrapFields:e}),onSubmit:e=>{e.preventDefault()},children:[(0,B.jsx)(Ob,{children:(0,B.jsx)(d,{isLoading:u,itemSelector:r,fields:l,children:(0,B.jsx)(Db,{fields:l})})}),u&&(0,B.jsx)(`div`,{className:bb(`loadingOverlay`),children:(0,B.jsx)(`div`,{className:bb(`loadingOverlayInner`),children:(0,B.jsx)(ue,{size:16})})})]})});L();var Ab=R(`FieldsPlugin`,{FieldsPlugin:`_FieldsPlugin_1q574_1`,"FieldsPlugin-header":`_FieldsPlugin-header_1q574_7`}),jb=()=>{let e=A(`label-page`);return N(e=>{let t=e.selectedItem;return t?e.config.components[t.type]?.label??t.type:null})??e},Mb=({desktopSideBar:e=`right`,label:t,icon:n}={})=>({name:`fields`,label:t??`Fields`,render:()=>(0,B.jsxs)(`div`,{className:Ab(),children:[(0,B.jsx)(`div`,{className:Ab(`header`),children:(0,B.jsx)(yb,{numParents:2,children:(0,B.jsx)(jb,{})})}),(0,B.jsx)(kb,{})]}),icon:n??(0,B.jsx)(ce,{}),mobileOnly:e===`right`});L(),L(),L(),L(),L();var Nb=`@import "https://cdn.puck.run/editor/inter.css";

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
}`,Pb=`/* styles/color.css */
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
}`,Fb=`data-puck-style-source`,Ib=`puck`,Lb=`data-puck-style-id`,Rb={uiDefault:`ui-default`,iframeInteractions:`iframe-styles`},zb=new WeakMap,Bb=e=>{if(e)return e;if(typeof document<`u`)return document},Vb=e=>{let t=zb.get(e);if(t)return t;let n=new Map;return zb.set(e,n),n},Hb=(e,t,n=!1)=>{let r=e.head;r&&(t.parentElement===r?(n&&r.firstChild!==t&&r.prepend(t),!n&&r.lastChild!==t&&r.append(t)):n?r.prepend(t):r.append(t))},Ub=(e,t,n,r=!1)=>{let i=e.createElement(`style`);return i.setAttribute(Fb,Ib),i.setAttribute(Lb,t),i.textContent=n,Hb(e,i,r),i},Wb=e=>e?.getAttribute(Fb)===Ib,Gb=e=>{let t=Bb(e?.document);(0,z.useInsertionEffect)(()=>{if(!e||!t)return;let n=Vb(t),r=n.get(e.id);if(r)r.count+=1,r.el.textContent!==e.cssText&&(r.el.textContent=e.cssText),Hb(t,r.el,e.prepend);else{let r=Ub(t,e.id,e.cssText,e.prepend);n.set(e.id,{count:1,el:r})}return()=>{let t=n.get(e.id);t&&(--t.count,t.count<=0&&(t.el.remove(),n.delete(e.id)))}},[e?.cssText,e?.id,e?.prepend,e?.document,t])},Kb=null,qb=()=>Kb===null?typeof document>`u`?!1:(Kb=getComputedStyle(document.documentElement).getPropertyValue(`--_puck-styles-loaded`).trim()!==``,Kb):Kb,Jb=()=>{Gb(qb()?null:{cssText:Nb,id:Rb.uiDefault,prepend:!0}),(0,z.useEffect)(()=>{},[])},Yb=e=>{Gb(e?{cssText:Pb,document:e,id:Rb.iframeInteractions}:null)},Xb=`style, link[rel="stylesheet"]`,Zb=`data-puck-style-mirror`,Qb=e=>!e.matches(Xb)||Wb(e)?!1:e.tagName!==`STYLE`||!!e.innerHTML.trim(),$b=e=>{let t=[];return e.querySelectorAll(Xb).forEach(e=>{Qb(e)&&t.push(e)}),t},ex=e=>Array.from(document.styleSheets).find(t=>t.ownerNode.href===e.href),tx=e=>{if(e)try{return Array.from(e.cssRules).map(e=>e.cssText).join(``)}catch{console.warn(`Access to stylesheet %s is denied. Ignoring…`,e.href)}return``},nx=(e,t)=>{let n=e.attributes;n?.length>0&&Array.from(n).forEach(e=>{t.setAttribute(e.name,e.value)})},rx=e=>setTimeout(e,0),ix=({children:e,debug:t=!1,onStylesLoaded:n=()=>null,syncHostStyles:r=!0})=>{let{document:i,window:a}=ox();return Yb(i),(0,z.useEffect)(()=>{if(!a||!i)return()=>{};let e=[],o={},s=()=>{e.forEach(({mirror:e})=>{e.remove()}),e=[],Array.from(i.head.querySelectorAll(`[${Zb}="true"]`)).forEach(e=>{e.remove()}),Object.keys(o).forEach(e=>{delete o[e]})},c=t=>e.findIndex(e=>e.original===t),l=(e,n=!1)=>lt(null,null,function*(){let r;if(e.nodeName===`LINK`&&n){r=document.createElement(`style`),r.type=`text/css`;let n=ex(e);n||=(yield new Promise(t=>{let n=()=>{t(),e.removeEventListener(`load`,n)};e.addEventListener(`load`,n)}),ex(e));let i=tx(n);if(!i){t&&console.warn(`Tried to load styles for link element, but couldn't find them. Skipping...`);return}r.innerHTML=i,r.setAttribute(`data-href`,e.getAttribute(`href`))}else r=e.cloneNode(!0);return r.setAttribute(Zb,`true`),r}),u=n=>lt(null,null,function*(){let r=c(n);if(r>-1){t&&console.log(`Tried to add an element that was already mirrored. Updating instead...`),e[r].mirror.innerText=n.innerText;return}let a=yield l(n);if(!a)return;let s=(0,Om.default)(a.outerHTML);o[s]?t&&console.log(`iframe already contains element that is being mirrored. Skipping...`):(o[s]=!0,i.head.append(a),e.push({original:n,mirror:a}),t&&console.log(`Added style node ${n.outerHTML}`))}),d=n=>{var r;let i=c(n);if(i===-1){t&&console.log(`Tried to remove an element that did not exist. Skipping...`);return}let a=(0,Om.default)(n.outerHTML);(r=e[i]?.mirror)==null||r.remove(),delete o[a],t&&console.log(`Removed style node ${n.outerHTML}`)},f=new MutationObserver(e=>{e.forEach(e=>{e.type===`childList`&&(e.addedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&Qb(t)&&rx(()=>u(t))}}),e.removedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&t.matches(Xb)&&!Wb(t)&&rx(()=>d(t))}}))})});if(!r)return n(),()=>{f.disconnect(),s()};let p=a.parent.document,m=$b(p),h=[],g=0,_=p.getElementsByTagName(`html`)[0];nx(_,i.documentElement);let v=p.getElementsByTagName(`body`)[0];return nx(v,i.body),Promise.all(m.map((t,n)=>lt(null,null,function*(){if(t.nodeName===`LINK`){let e=t.href;if(h.indexOf(e)>-1)return;h.push(e)}let n=yield l(t);if(n)return e.push({original:t,mirror:n}),n}))).then(e=>{let t=e.filter(e=>e!==void 0);t.forEach(e=>{e.onload=()=>{g+=1,g>=t.length&&n()},e.onerror=()=>{let r=e instanceof HTMLLinkElement?e.href:void 0;console.warn(`AutoFrame couldn't load a stylesheet${r?`: ${r}`:``}. This can happen if the parent document's stylesheet is blocked by the iframe's CSP, returns a non-2xx status, or fails to reach the network.`),g+=1,g>=t.length&&n()}}),i.head.querySelectorAll(`[${Zb}="true"]`).forEach(e=>{e.remove()}),i.head.append(...t),t.forEach(e=>{e.nodeName===`STYLE`&&(g+=1)}),g>=t.length&&n(),f.observe(p.head,{childList:!0,subtree:!0}),t.forEach(e=>{let t=(0,Om.default)(e.outerHTML);o[t]=!0})}),()=>{f.disconnect(),s()}},[r]),(0,B.jsx)(B.Fragment,{children:e})},ax=(0,z.createContext)({}),ox=()=>(0,z.useContext)(ax);function sx(e){var t=e,{children:n,className:r,debug:i,id:a,onReady:o=()=>{},onNotReady:s=()=>{},frameRef:c,syncHostStyles:l=!0}=t,u=ut(t,[`children`,`className`,`debug`,`id`,`onReady`,`onNotReady`,`frameRef`,`syncHostStyles`]);let[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)({}),[h,g]=(0,z.useState)(),[_,v]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{d&&v(!l)},[d,l]),(0,z.useEffect)(()=>{if(c.current){let e=c.current.contentDocument,t=c.current.contentWindow;m({document:e||void 0,window:t||void 0}),g(c.current.contentDocument?.getElementById(`frame-root`)),e&&t&&_?o():s()}},[c,d,_]),(0,B.jsx)(`iframe`,I(F({},u),{className:r,id:a,srcDoc:`<!DOCTYPE html><html><head></head><body><div id="frame-root" data-puck-entry translate="no" class="notranslate"></div></body></html>`,ref:c,onLoad:()=>{f(!0)},children:(0,B.jsx)(ax.Provider,{value:p,children:d&&h&&(0,B.jsx)(ix,{debug:i,onStylesLoaded:()=>v(!0),syncHostStyles:l,children:(0,St.createPortal)(n,h)})})}))}sx.displayName=`AutoFrame`;var cx=sx;L();var lx=()=>{let e=N(e=>e.config),t=N(e=>e.metadata),n=N(e=>e.state.data),r=N(e=>e.fieldTransforms);return(0,B.jsx)(zv,{data:n,config:e,metadata:t,fieldTransforms:r})};L();var ux=()=>{let e=N(Mt(e=>e.state.indexes.nodes.root?.flatData.props)),t=N(e=>e.config),n=N(e=>e.metadata),r=gv({component:(0,z.useMemo)(()=>{let t=o({props:e??{}});return u(t)},[e])}),i=(0,z.useMemo)(()=>I(F({},r),{children:(0,B.jsx)(Iv,{zone:f}),puck:{renderDropZone:Iv,isEditing:!0,dragRef:null,metadata:n},editMode:!0}),[r,n]);return t.root?.render?t.root?.render(I(F({},i),{id:`puck-root`})):(0,B.jsx)(B.Fragment,{children:i.children})};L();var dx=R(`PuckPreview`,{PuckPreview:`_PuckPreview_zbic3_1`,"PuckPreview-frame":`_PuckPreview-frame_zbic3_6`}),fx=e=>{let t=N(e=>e.status);(0,z.useEffect)(()=>{if(e.current&&t===`READY`){let t=e.current,n=e=>{let n=new __(`pointermove`,I(F({},e),{bubbles:!0,cancelable:!1,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,originalTarget:e.target}));t.dispatchEvent(n)},r=()=>{var e;i(),(e=t.contentDocument)==null||e.addEventListener(`pointermove`,n,{capture:!0})},i=()=>{var e;(e=t.contentDocument)==null||e.removeEventListener(`pointermove`,n)};return r(),()=>{i()}}},[t])},px=e=>{let t=N(e=>e.state.ui.previewMode),n=N(e=>e.status),r=N(e=>e.iframe.enabled);(0,z.useEffect)(()=>{(r?(e.current?.contentDocument)?.querySelector(`[data-puck-entry]`):e.current)?.setAttribute(`data-puck-preview-mode`,t)},[t,n,r])},mx=({id:e=`puck-preview`})=>{let t=N(e=>e.dispatch),n=N(e=>e.setStatus),r=N(e=>e.iframe),i=N(e=>e.overrides),a=N(e=>e.state.ui.previewMode===`edit`),o=(0,z.useMemo)(()=>i.iframe,[i]),s=(0,z.useRef)(null);fx(s),px(s);let c=a?(0,B.jsx)(ux,{}):(0,B.jsx)(lx,{});return(0,z.useEffect)(()=>{r.enabled||n(`READY`)},[r.enabled]),(0,B.jsx)(`div`,{className:dx(),id:e,"data-puck-preview":!0,onClick:e=>{let n=e.target;n.hasAttribute(`data-puck-component`)||n.hasAttribute(`data-puck-dropzone`)||n.hasAttribute(`data-puck-overlay-portal`)||n.closest(`[data-puck-viewport-controls]`)||t({type:`setUi`,ui:{itemSelector:null}})},children:r.enabled?(0,B.jsx)(cx,{id:`preview-frame`,className:dx(`frame`),"data-rfd-iframe":!0,syncHostStyles:r.syncHostStyles,onReady:()=>{n(`READY`)},onNotReady:()=>{n(`MOUNTED`)},frameRef:s,children:(0,B.jsx)(ax.Consumer,{children:({document:e})=>o?(0,B.jsx)(o,{document:e,children:c}):c})}):(0,B.jsx)(`div`,{id:`preview-frame`,className:`${dx(`frame`)} notranslate`,ref:s,"data-puck-entry":!0,translate:`no`,children:c})})};L(),L();var hx=(e,t)=>n=>{let r=t?t(n):n.children;return e?e(I(F({},n),{children:r})):r},gx=({overrides:e,plugins:t})=>{let n=F({},e);e?.fieldTypes&&(n.fieldTypes=F({},e.fieldTypes));let r=F({},e?.fieldTypes);return t?.forEach(e=>{e.overrides&&Object.keys(e.overrides).forEach(t=>{let i=t;if(!e.overrides?.[i])return;if(i===`fieldTypes`){let t=e.overrides.fieldTypes;Object.keys(t).forEach(e=>{if(n.fieldTypes=n.fieldTypes||{},Ah(t,e)){n.fieldTypes[e]=null;return}let i=r[e],a=t[e],o=hx(a,i);n.fieldTypes[e]=o,r[e]=o});return}let a=n[i],o=hx(e.overrides[i],a);n[i]=o})}),n},_x=({overrides:e,plugins:t})=>(0,z.useMemo)(()=>gx({overrides:e,plugins:t}),[t,e]);L(),L();var vx={Puck:`_Puck_tzaxg_19`,"Puck-portal":`_Puck-portal_tzaxg_31`,PuckLayout:`_PuckLayout_tzaxg_36`,"PuckLayout-inner":`_PuckLayout-inner_tzaxg_40`,"Puck--hidePlugins":`_Puck--hidePlugins_tzaxg_73`,"PuckLayout--mounted":`_PuckLayout--mounted_tzaxg_78`,"PuckLayout--mobilePanelHeightToggle":`_PuckLayout--mobilePanelHeightToggle_tzaxg_82`,"PuckLayout--leftSideBarVisible":`_PuckLayout--leftSideBarVisible_tzaxg_82`,"PuckLayout--isExpanded":`_PuckLayout--isExpanded_tzaxg_90`,"PuckLayout--mobilePanelHeightMinContent":`_PuckLayout--mobilePanelHeightMinContent_tzaxg_110`,"PuckLayout--rightSideBarVisible":`_PuckLayout--rightSideBarVisible_tzaxg_137`,"PuckLayout-mounted":`_PuckLayout-mounted_tzaxg_156`,"PuckLayout-nav":`_PuckLayout-nav_tzaxg_197`,"PuckLayout-header":`_PuckLayout-header_tzaxg_217`,PuckPluginTab:`_PuckPluginTab_tzaxg_231`,"PuckPluginTab--visible":`_PuckPluginTab--visible_tzaxg_237`,"PuckPluginTab-body":`_PuckPluginTab-body_tzaxg_243`};L();var yx=({children:e})=>(0,B.jsx)(B.Fragment,{children:e});L();var bx=()=>{let e=P(),t=(0,z.useCallback)(()=>{let t=e.getState().dispatch;t({type:`setUi`,ui:e=>({previewMode:e.previewMode===`edit`?`interactive`:`edit`})})},[e]);ot({meta:!0,i:!0},t),ot({ctrl:!0,i:!0},t)};L(),L(),L();var xx=R(`MenuBar`,{MenuBar:`_MenuBar_1hxnj_1`,"MenuBar--menuOpen":`_MenuBar--menuOpen_1hxnj_14`,"MenuBar-inner":`_MenuBar-inner_1hxnj_29`,"MenuBar-history":`_MenuBar-history_1hxnj_45`});function Sx({menuOpen:e=!1,renderHeaderActions:t,setMenuOpen:n}){let r=N(e=>e.history.back),i=N(e=>e.history.forward),a=N(e=>e.history.hasFuture()),o=N(e=>e.history.hasPast()),s=A(`header-undo`),c=A(`header-redo`);return(0,B.jsx)(`div`,{className:xx({menuOpen:e}),onClick:e=>{let t=e.target;window.matchMedia(`(min-width: 638px)`).matches||t.tagName===`A`&&t.getAttribute(`href`)?.startsWith(`#`)&&n(!1)},children:(0,B.jsxs)(`div`,{className:xx(`inner`),children:[(0,B.jsxs)(`div`,{className:xx(`history`),children:[(0,B.jsx)(Ge,{type:`button`,title:s,disabled:!o,onClick:r,children:(0,B.jsx)(et,{size:21})}),(0,B.jsx)(Ge,{type:`button`,title:c,disabled:!a,onClick:i,children:(0,B.jsx)(De,{size:21})})]}),(0,B.jsx)(B.Fragment,{children:t&&t()})]})})}L();var Cx=R(`PuckHeader`,{PuckHeader:`_PuckHeader_c2nei_1`,"PuckHeader--hidePlugins":`_PuckHeader--hidePlugins_c2nei_21`,"PuckHeader-inner":`_PuckHeader-inner_c2nei_26`,"PuckHeader-toggle":`_PuckHeader-toggle_c2nei_46`,"PuckHeader-rightSideBarToggle":`_PuckHeader-rightSideBarToggle_c2nei_52`,"PuckHeader-leftSideBarToggle":`_PuckHeader-leftSideBarToggle_c2nei_53`,"PuckHeader-title":`_PuckHeader-title_c2nei_64`,"PuckHeader-path":`_PuckHeader-path_c2nei_68`,"PuckHeader-tools":`_PuckHeader-tools_c2nei_75`,"PuckHeader-menuButton":`_PuckHeader-menuButton_c2nei_81`,"PuckHeader--menuOpen":`_PuckHeader--menuOpen_c2nei_86`}),wx=(0,z.memo)(({hidePlugins:e})=>{let{onPublish:t,renderHeader:n,renderHeaderActions:r,headerTitle:i,headerPath:a,iframe:o}=pS(),s=N(e=>e.dispatch),c=P(),l=(0,z.useMemo)(()=>n?(console.warn("`renderHeader` is deprecated. Please use `overrides.header` and the `usePuck` hook instead"),e=>{var t=e,{actions:r}=t,i=ut(t,[`actions`]);let a=n,o=N(e=>e.state);return(0,B.jsx)(a,I(F({},i),{dispatch:s,state:o,children:r}))}):yx,[n]),u=(0,z.useMemo)(()=>r?(console.warn("`renderHeaderActions` is deprecated. Please use `overrides.headerActions` and the `usePuck` hook instead."),e=>{let t=r,n=N(e=>e.state);return(0,B.jsx)(t,I(F({},e),{dispatch:s,state:n}))}):yx,[r]),d=N(e=>e.overrides.header||l),f=N(e=>e.overrides.headerActions||u),[p,m]=(0,z.useState)(!1),h=N(e=>(e.state.indexes.nodes.root?.data).props.title??``),g=N(e=>e.state.ui.leftSideBarVisible),_=N(e=>e.state.ui.rightSideBarVisible),v=(0,z.useCallback)(e=>{let t=window.matchMedia(`(min-width: 638px)`).matches,n=e===`left`?g:_,r=e===`left`?`rightSideBarVisible`:`leftSideBarVisible`;s({type:`setUi`,ui:F({[`${e}SideBarVisible`]:!n},t?{}:{[r]:!1})})},[s,g,_]),y=A(`header-publish`),b=A(`label-page`),x=A(`header-toggle-leftsidebar`),S=A(`header-toggle-rightsidebar`),C=A(`header-toggle-menubar`);return(0,B.jsx)(d,{actions:(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(f,{children:(0,B.jsx)(Im,{onClick:()=>{let e=c.getState().state.data;t&&t(e)},icon:(0,B.jsx)(st,{size:`14px`}),children:y})})}),children:(0,B.jsx)(`header`,{className:Cx({leftSideBarVisible:g,rightSideBarVisible:_,hidePlugins:e}),children:(0,B.jsxs)(`div`,{className:Cx(`inner`),children:[(0,B.jsxs)(`div`,{className:Cx(`toggle`),children:[(0,B.jsx)(`div`,{className:Cx(`leftSideBarToggle`),children:(0,B.jsx)(Ge,{type:`button`,onClick:()=>{v(`left`)},title:x,children:(0,B.jsx)(Te,{focusable:`false`})})}),(0,B.jsx)(`div`,{className:Cx(`rightSideBarToggle`),children:(0,B.jsx)(Ge,{type:`button`,onClick:()=>{v(`right`)},title:S,children:(0,B.jsx)(se,{focusable:`false`})})})]}),(0,B.jsx)(`div`,{className:Cx(`title`),children:(0,B.jsxs)(Yh,{rank:`2`,size:`xs`,children:[i||h||b,a&&(0,B.jsxs)(B.Fragment,{children:[` `,(0,B.jsx)(`code`,{className:Cx(`path`),children:a})]})]})}),(0,B.jsxs)(`div`,{className:Cx(`tools`),children:[(0,B.jsx)(`div`,{className:Cx(`menuButton`),children:(0,B.jsx)(Ge,{type:`button`,onClick:()=>m(!p),title:C,children:p?(0,B.jsx)(tt,{focusable:`false`}):(0,B.jsx)(Me,{focusable:`false`})})}),(0,B.jsx)(Sx,{dispatch:s,onPublish:t,menuOpen:p,renderHeaderActions:()=>(0,B.jsx)(f,{children:(0,B.jsx)(Im,{onClick:()=>{let e=c.getState().state.data;t&&t(e)},icon:(0,B.jsx)(st,{size:`14px`}),children:y})}),setMenuOpen:m})]})]})})})});L(),L();var Tx=R(`SidebarSection`,{SidebarSection:`_SidebarSection_1fbnz_1`,"SidebarSection-title":`_SidebarSection-title_1fbnz_12`,"SidebarSection--noBorderTop":`_SidebarSection--noBorderTop_1fbnz_25`,"SidebarSection-content":`_SidebarSection-content_1fbnz_29`,"SidebarSection-breadcrumbLabel":`_SidebarSection-breadcrumbLabel_1fbnz_38`,"SidebarSection-breadcrumbs":`_SidebarSection-breadcrumbs_1fbnz_67`,"SidebarSection-breadcrumb":`_SidebarSection-breadcrumb_1fbnz_38`,"SidebarSection-heading":`_SidebarSection-heading_1fbnz_79`,"SidebarSection-loadingOverlay":`_SidebarSection-loadingOverlay_1fbnz_83`}),Ex=({children:e,title:t,background:n,showBreadcrumbs:r,noBorderTop:i,isLoading:a})=>(0,B.jsxs)(`div`,{className:Tx({noBorderTop:i}),style:{background:n},children:[(0,B.jsx)(`div`,{className:Tx(`title`),children:(0,B.jsxs)(`div`,{className:Tx(`breadcrumbs`),children:[r&&(0,B.jsx)(yb,{}),(0,B.jsx)(`div`,{className:Tx(`heading`),children:(0,B.jsx)(Yh,{rank:`2`,size:`xs`,children:t})})]})}),(0,B.jsx)(`div`,{className:Tx(`content`),children:e}),a&&(0,B.jsx)(`div`,{className:Tx(`loadingOverlay`),children:(0,B.jsx)(ue,{size:32})})]});L(),L(),L();var Dx={ViewportControls:`_ViewportControls_v26yb_1`,"ViewportControls--fullScreen":`_ViewportControls--fullScreen_v26yb_5`,"ViewportControls-toggleButton":`_ViewportControls-toggleButton_v26yb_14`,"ViewportControls-actions":`_ViewportControls-actions_v26yb_39`,"ViewportControls-actionsInner":`_ViewportControls-actionsInner_v26yb_43`,"ViewportControls--isExpanded":`_ViewportControls--isExpanded_v26yb_67`,"ViewportControls-divider":`_ViewportControls-divider_v26yb_72`,"ViewportControls-zoomSelect":`_ViewportControls-zoomSelect_v26yb_79`,"ViewportControls-zoom":`_ViewportControls-zoom_v26yb_79`,"ViewportButton-inner":`_ViewportButton-inner_v26yb_110`,"ViewportButton--isActive":`_ViewportButton--isActive_v26yb_118`},Ox={Smartphone:(0,B.jsx)(ne,{size:16}),Tablet:(0,B.jsx)(Ze,{size:16}),Monitor:(0,B.jsx)(Ce,{size:16}),FullWidth:(0,B.jsx)(rt,{size:16})},kx=R(`ViewportControls`,Dx),Ax=R(`ViewportButton`,Dx),jx=({children:e,title:t,onClick:n,isActive:r,disabled:i})=>(0,B.jsx)(`span`,{className:Ax({isActive:r}),suppressHydrationWarning:!0,children:(0,B.jsx)(Ge,{type:`button`,title:t,disabled:i||r,onClick:n,suppressHydrationWarning:!0,children:(0,B.jsx)(`span`,{className:Ax(`inner`),children:e})})}),Mx=[{label:`25%`,value:.25},{label:`50%`,value:.5},{label:`75%`,value:.75},{label:`100%`,value:1},{label:`125%`,value:1.25},{label:`150%`,value:1.5},{label:`200%`,value:2}],Nx=({viewport:e,isActive:t,onClick:n})=>{let r=A(`viewport-switch`,{label:e.label??``}),i=A(`viewport-switch-default`);return(0,B.jsx)(jx,{title:e.label?r:i,onClick:n,isActive:t,children:typeof e.icon==`string`?Ox[e.icon]||e.icon:e.icon||Ox.Smartphone})},Px=({autoZoom:e,zoom:t,onViewportChange:n,onZoom:r,fullScreen:i})=>{let a=N(e=>e.viewports),o=N(e=>e.state.ui.viewports),s=Mx.find(t=>t.value===e),c=A(`viewport-zoom-auto`,{zoom:(e*100).toFixed(0)}),l=(0,z.useMemo)(()=>[...Mx,...s?[]:[{value:e,label:c}]].filter(t=>t.value<=e).sort((e,t)=>e.value>t.value?1:-1),[e,c]),[u,d]=(0,z.useState)(o.current.width);(0,z.useEffect)(()=>{d(o.current.width)},[o.current]);let[f,p]=(0,z.useState)(!1),m=A(`viewport-zoom-out`),h=A(`viewport-zoom-in`),g=A(`viewport-toggle-menu`);return(0,B.jsxs)(`div`,{className:kx({isExpanded:f,fullScreen:i}),suppressHydrationWarning:!0,"data-puck-viewport-controls":!0,children:[(0,B.jsx)(`div`,{className:kx(`actions`),children:(0,B.jsxs)(`div`,{className:kx(`actionsInner`),children:[a.map((e,t)=>(0,B.jsx)(Nx,{viewport:e,onClick:()=>{d(e.width),n(e)},isActive:u===e.width},t)),(0,B.jsx)(`div`,{className:kx(`divider`)}),(0,B.jsx)(jx,{title:m,disabled:t<=l[0]?.value,onClick:()=>{r(l[Math.max(l.findIndex(e=>e.value===t)-1,0)].value)},children:(0,B.jsx)(nt,{size:16})}),(0,B.jsx)(jx,{title:h,disabled:t>=l[l.length-1]?.value,onClick:()=>{r(l[Math.min(l.findIndex(e=>e.value===t)+1,l.length-1)].value)},children:(0,B.jsx)(Je,{size:16})}),(0,B.jsxs)(`div`,{className:kx(`zoom`),children:[(0,B.jsx)(`div`,{className:kx(`divider`)}),(0,B.jsx)(`select`,{className:kx(`zoomSelect`),value:t.toString(),onChange:e=>{r(parseFloat(e.currentTarget.value))},children:l.map(e=>(0,B.jsx)(`option`,{value:e.value,label:e.label},e.label))})]})]})}),(0,B.jsx)(`button`,{className:kx(`toggleButton`),title:g,onClick:()=>p(e=>!e),children:f?(0,B.jsx)(Ne,{size:16}):(0,B.jsx)(Ce,{size:16})})]})};L();var Fx={PuckCanvas:`_PuckCanvas_zw9iy_1`,"PuckCanvas-controls":`_PuckCanvas-controls_zw9iy_18`,"PuckCanvas--fullScreen":`_PuckCanvas--fullScreen_zw9iy_23`,"PuckCanvas-inner":`_PuckCanvas-inner_zw9iy_34`,"PuckCanvas-root":`_PuckCanvas-root_zw9iy_43`,"PuckCanvas--ready":`_PuckCanvas--ready_zw9iy_68`,"PuckCanvas-loader":`_PuckCanvas-loader_zw9iy_73`,"PuckCanvas--showLoader":`_PuckCanvas--showLoader_zw9iy_84`};L();var Ix=(0,z.createContext)(null),Lx=({children:e})=>{let t=(0,z.useRef)(null),n=(0,z.useMemo)(()=>({frameRef:t}),[]);return(0,B.jsx)(Ix.Provider,{value:n,children:e})},Rx=()=>{let e=(0,z.useContext)(Ix);if(e===null)throw Error(`useCanvasFrame must be used within a FrameProvider`);return e},zx=R(`PuckCanvas`,Fx),Bx=!0,Vx=150,Hx=()=>{let{frameRef:e}=Rx(),t=ge(e),{viewports:n=h,ui:r}=pS(),{dispatch:i,overrides:a,setUi:o,zoomConfig:s,setZoomConfig:c,status:l,iframe:u,_experimentalFullScreenCanvas:d}=N(Mt(e=>({dispatch:e.dispatch,overrides:e.overrides,setUi:e.setUi,zoomConfig:e.zoomConfig,setZoomConfig:e.setZoomConfig,status:e.status,iframe:e.iframe,_experimentalFullScreenCanvas:e._experimentalFullScreenCanvas}))),{leftSideBarVisible:f,rightSideBarVisible:p,leftSideBarWidth:m,rightSideBarWidth:g,viewports:_}=N(Mt(e=>({leftSideBarVisible:e.state.ui.leftSideBarVisible,rightSideBarVisible:e.state.ui.rightSideBarVisible,leftSideBarWidth:e.state.ui.leftSideBarWidth,rightSideBarWidth:e.state.ui.rightSideBarWidth,viewports:e.state.ui.viewports}))),[v,y]=(0,z.useState)(!1),b=(0,z.useRef)(!1),x=(0,z.useMemo)(()=>({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),[]),S=(0,z.useMemo)(()=>a.preview||x,[a]),C=(0,z.useCallback)(()=>{if(e.current){let t=e.current,n=Qe(t);return{width:n.contentBox.width,height:n.contentBox.height}}return{width:0,height:0}},[e]);(0,z.useEffect)(()=>{t()},[e,f,p,m,g,_]),(0,z.useEffect)(()=>{let{height:e}=C();_.current.height===`auto`&&c(I(F({},s),{rootHeight:e/s.zoom}))},[s.zoom,C,c]),(0,z.useEffect)(()=>{Bx&&t()},[_.current.width,_]),(0,z.useEffect)(()=>{if(!e.current)return;let n=new ResizeObserver(()=>{b.current||t()});return n.observe(e.current),()=>{n.disconnect()}},[e.current]);let[w,T]=(0,z.useState)(!1);(0,z.useEffect)(()=>{setTimeout(()=>{T(!0)},500)},[]);let E=P();return(0,z.useEffect)(()=>{if(typeof window>`u`||r?.viewports?.current)return;let t=window.innerWidth,i=e.current?.getBoundingClientRect().width;if(!t||!i||n.length===0)return;let a=Object.values(n).find(e=>e.width===`100%`),o=!!a,s=Object.entries(n).filter(([e,t])=>t.width!==`100%`).map(([e,n])=>({key:e,diff:Math.abs(t-(typeof n.width==`string`?t:n.width)),value:n})).sort((e,t)=>e.diff>t.diff?1:-1)[0].value;if(s.width<i&&o&&(s=a),u.enabled){let e=E.getState(),t={state:I(F({},e.state),{ui:I(F({},e.state.ui),{viewports:I(F({},e.state.ui.viewports),{current:I(F({},e.state.ui.viewports.current),{height:s?.height||`auto`,width:s?.width})})})})},n=e.history;e.history.histories.length===1&&(n=I(F({},n),{histories:[t]})),E.setState(I(F({},t),{history:n}))}},[n,e.current,u,E,r?.viewports?.current]),(0,B.jsxs)(`div`,{className:zx({ready:l===`READY`||!u.enabled||!u.waitForStyles,showLoader:w,fullScreen:d}),onClick:e=>{let t=e.target;t.hasAttribute(`data-puck-component`)||t.hasAttribute(`data-puck-dropzone`)||t.hasAttribute(`data-puck-overlay-portal`)||t.closest(`[data-puck-viewport-controls]`)||i({type:`setUi`,ui:{itemSelector:null},recordHistory:!1})},children:[_.controlsVisible&&u.enabled&&(0,B.jsx)(`div`,{className:zx(`controls`),children:(0,B.jsx)(Px,{fullScreen:d,autoZoom:s.autoZoom,zoom:s.zoom,onViewportChange:e=>{y(!0),b.current=!0;let n=I(F({},e),{height:e.height||`auto`,zoom:s.zoom}),r={viewports:I(F({},_),{current:n})};o(r),Bx&&t({viewports:I(F({},_),{current:n})})},onZoom:e=>{y(!0),b.current=!0,c(I(F({},s),{zoom:e}))}})}),(0,B.jsxs)(`div`,{className:zx(`inner`),ref:e,children:[(0,B.jsx)(`div`,{className:zx(`root`),style:{width:u.enabled?_.current.width:`100%`,height:s.rootHeight,transform:u.enabled?`scale(${s.zoom})`:void 0,transition:v?`width ${Vx}ms ease-out, height ${Vx}ms ease-out, transform ${Vx}ms ease-out`:``,overflow:u.enabled?void 0:`auto`},suppressHydrationWarning:!0,id:`puck-canvas-root`,onTransitionEnd:()=>{y(!1),b.current=!1},children:(0,B.jsx)(S,{children:(0,B.jsx)(mx,{})})}),(0,B.jsx)(`div`,{className:zx(`loader`),children:(0,B.jsx)(ue,{size:24})})]})]})};L();function Ux(e,t){let[n,r]=(0,z.useState)(null),i=(0,z.useRef)(null),a=N(t=>e===`left`?t.state.ui.leftSideBarWidth:t.state.ui.rightSideBarWidth);return(0,z.useEffect)(()=>{if(typeof window<`u`&&!a)try{let n=localStorage.getItem(`puck-sidebar-widths`);if(n){let r=JSON.parse(n)[e];r&&t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:r}})}}catch(t){console.error(`Failed to load ${e} sidebar width from localStorage`,t)}},[t,e,a]),(0,z.useEffect)(()=>{a!==void 0&&r(a)},[a]),{width:n,setWidth:r,sidebarRef:i,handleResizeEnd:(0,z.useCallback)(n=>{t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:n}});let r={};try{let e=localStorage.getItem(`puck-sidebar-widths`);r=e?JSON.parse(e):{}}catch(t){console.error(`Failed to save ${e} sidebar width to localStorage`,t)}finally{localStorage.setItem(`puck-sidebar-widths`,JSON.stringify(I(F({},r),{[e]:n})))}window.dispatchEvent(new CustomEvent(`viewportchange`,{bubbles:!0,cancelable:!1}))},[t,e])}}L(),L(),L();var Wx=R(`ResizeHandle`,{ResizeHandle:`_ResizeHandle_144bf_2`,"ResizeHandle--left":`_ResizeHandle--left_144bf_16`,"ResizeHandle--right":`_ResizeHandle--right_144bf_20`}),Gx=({position:e,sidebarRef:t,onResize:n,onResizeEnd:r})=>{let{frameRef:i}=Rx(),a=ge(i),o=(0,z.useRef)(null),s=(0,z.useRef)(!1),c=(0,z.useRef)(0),l=(0,z.useRef)(0),u=(0,z.useRef)(null),d=(0,z.useCallback)(t=>{if(!s.current)return;let r=t.clientX-c.current,i=e===`left`?l.current+r:l.current-r;n(Math.max(192,i)),t.preventDefault()},[n,e]),f=(0,z.useCallback)(()=>{var e;s.current&&((e=u.current)==null||e.call(u),r(t.current?.getBoundingClientRect().width||0),a())},[r]),p=(0,z.useCallback)(e=>{s.current=!0,c.current=e.clientX,l.current=t.current?.getBoundingClientRect().width||0,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`;let n=document.createElement(`div`);n.id=`resize-overlay`,n.setAttribute(`data-resize-overlay`,``),document.body.appendChild(n),document.addEventListener(`mousemove`,d),document.addEventListener(`mouseup`,f),u.current=()=>{s.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``,n.remove(),document.removeEventListener(`mousemove`,d),document.removeEventListener(`mouseup`,f),u.current=null},e.preventDefault()},[e,d,f]);return(0,z.useEffect)(()=>()=>u.current?.call(u),[]),(0,B.jsx)(`div`,{ref:o,className:Wx({[e]:!0}),onMouseDown:p})};L();var Kx=R(`Sidebar`,{Sidebar:`_Sidebar_16oed_1`,"Sidebar--isVisible":`_Sidebar--isVisible_16oed_10`,"Sidebar--left":`_Sidebar--left_16oed_14`,"Sidebar--right":`_Sidebar--right_16oed_34`,"Sidebar-resizeHandle":`_Sidebar-resizeHandle_16oed_51`}),qx=({position:e,sidebarRef:t,isVisible:n,onResize:r,onResizeEnd:i,children:a})=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{ref:t,className:Kx({[e]:!0,isVisible:n}),children:a}),n&&(0,B.jsx)(`div`,{className:`${Kx(`resizeHandle`)}`,children:(0,B.jsx)(Gx,{position:e,sidebarRef:t,onResize:r,onResizeEnd:i})})]});L();var Jx=e=>{let t=e;for(;t&&t!==document.body;){let e=window.getComputedStyle(t);if(e.display===`none`||e.visibility===`hidden`||e.opacity===`0`||t.getAttribute(`aria-hidden`)===`true`||t.hasAttribute(`hidden`))return!1;t=t.parentElement}return!0},Yx=e=>{if(e instanceof HTMLElement)return!0;let t=e?.ownerDocument?.defaultView;return!!t&&e instanceof t.HTMLElement},Xx=e=>{if(e?.defaultPrevented)return!0;let t=(e?.composedPath)?.call(e)[0]||e?.target||document.activeElement;if(Yx(t)){let e=t.tagName.toLowerCase();if(e===`input`||e===`textarea`||e===`select`||t.isContentEditable)return!0;let n=t.getAttribute(`role`);if(n===`textbox`||n===`combobox`||n===`searchbox`||n===`listbox`||n===`grid`)return!0}let n=document.querySelector(`dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]`);return!!(n&&Jx(n))},Zx=()=>{let e=P(),t=(0,z.useCallback)(t=>{if(Xx(t))return!1;let{state:n,dispatch:r,permissions:i,selectedItem:a}=e.getState(),o=n.ui?.itemSelector;return o?.zone&&a&&i.getPermissions({item:a}).delete&&r({type:`remove`,index:o.index,zone:o.zone}),!0},[e]);ot({delete:!0},t),ot({backspace:!0},t)};L(),L();var Qx={Nav:`_Nav_vll2r_1`,"Nav-list":`_Nav-list_vll2r_5`,"Nav-mobileActions":`_Nav-mobileActions_vll2r_23`,"NavItem-link":`_NavItem-link_vll2r_39`,NavItem:`_NavItem_vll2r_39`,"NavItem-linkIcon":`_NavItem-linkIcon_vll2r_90`,"NavItem--active":`_NavItem--active_vll2r_100`,"NavItem--mobileOnly":`_NavItem--mobileOnly_vll2r_136`,"NavItem--desktopOnly":`_NavItem--desktopOnly_vll2r_141`},$x=R(`Nav`,Qx),eS=R(`NavItem`,Qx),tS=({label:e,icon:t,onClick:n,isActive:r,mobileOnly:i,desktopOnly:a})=>(0,B.jsx)(`li`,{className:eS({active:r,mobileOnly:i,desktopOnly:a}),children:n&&(0,B.jsxs)(`div`,{className:eS(`link`),onClick:n,children:[t&&(0,B.jsx)(`span`,{className:eS(`linkIcon`),children:t}),(0,B.jsx)(`span`,{className:eS(`linkLabel`),children:e})]})}),nS=({items:e,mobileActions:t})=>(0,B.jsxs)(`nav`,{className:$x(),children:[(0,B.jsx)(`ul`,{className:$x(`list`),children:Object.entries(e).map(([e,t])=>(0,B.jsx)(tS,F({},t),e))}),t&&(0,B.jsx)(`div`,{className:$x(`mobileActions`),children:t})]});L();var rS=e=>F({enabled:!0,waitForStyles:!0,syncHostStyles:!0},e),iS=R(`Puck`,vx),aS=R(`PuckLayout`,vx),oS=R(`PuckPluginTab`,vx),sS=typeof window>`u`?z.useEffect:z.useLayoutEffect,cS=()=>{let e=A(`label-page`),t=N(e=>e.selectedItem?e.config.components[e.selectedItem.type]?.label??e.selectedItem.type.toString():e.config.root?.label);return(0,B.jsx)(Ex,{noBorderTop:!0,showBreadcrumbs:!0,title:t||e,children:(0,B.jsx)(kb,{})})},lS=({children:e,visible:t,mobileOnly:n})=>(0,B.jsx)(`div`,{className:oS({visible:t,mobileOnly:n}),children:(0,B.jsx)(`div`,{className:oS(`body`),children:e})}),uS=({children:e})=>{let{iframe:t,initialHistory:n,plugins:r,height:i}=pS(),a=N(e=>e.dnd),o=(0,z.useMemo)(()=>rS(t),[t]);Jb();let s=N(e=>e.dispatch),c=N(e=>e.state.ui.leftSideBarVisible),l=N(e=>e.state.ui.rightSideBarVisible),u=N(e=>e.instanceId),{width:d,setWidth:f,sidebarRef:p,handleResizeEnd:m}=Ux(`left`,s),{width:h,setWidth:g,sidebarRef:_,handleResizeEnd:v}=Ux(`right`,s);(0,z.useEffect)(()=>{window.matchMedia(`(min-width: 638px)`).matches||s({type:`setUi`,ui:{leftSideBarVisible:!1,rightSideBarVisible:!1}});let e=()=>{window.matchMedia(`(min-width: 638px)`).matches||s({type:`setUi`,ui:e=>F(F({},e),e.rightSideBarVisible?{leftSideBarVisible:!1}:{})})};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let y=N(e=>e.overrides),b=(0,z.useMemo)(()=>y.puck||yx,[y]),[x,S]=(0,z.useState)(!1);sS(()=>{S(!0)},[]);let C=N(e=>e.status===`READY`);it(),(0,z.useEffect)(()=>{if(C&&o.enabled){let e=Ig();if(e)return Ye(e)}},[C,o.enabled]),bx(),Zx();let w={};d&&(w[`--puck-user-sidebar-left-width`]=`${d}px`),h&&(w[`--puck-user-sidebar-right-width`]=`${h}px`);let T=N(e=>e.setUi),E=N(e=>e.state.ui.plugin?.current),ee=P(),D=(0,z.useMemo)(()=>!!r?.find(e=>e.name===`legacy-side-bar`),[r]),O=A(`plugin-blocks`),te=A(`plugin-outline`),ne=A(`plugin-fields`),k=(0,z.useMemo)(()=>{let e={},t=[Qv({label:O}),hb({label:te})],n=e=>e.name===`legacy-side-bar`?-1:0,i=[...t,...r??[]].sort((e,t)=>n(e)-n(t));return r?.some(e=>e.name===`fields`)||i.push(Mb({label:ne})),i?.forEach(t=>{t.name&&t.render&&(e[t.name]&&delete e[t.name],e[t.name]={label:t.label??t.name,icon:t.icon??(0,B.jsx)($e,{}),onClick:()=>{t.name===E?T(c?{leftSideBarVisible:!1}:{leftSideBarVisible:!0}):t.name&&T({plugin:{current:t.name},leftSideBarVisible:!0})},isActive:c&&E===t.name,render:t.render,mobilePanelHeight:t.mobilePanelHeight??`toggle`,mobileOnly:D||t.mobileOnly,desktopOnly:t.name===`legacy-side-bar`||t.desktopOnly})}),e},[r,E,ee,c,O,te,ne]),j=k[E??Object.keys(k)[0]]?.mobilePanelHeight??`toggle`;(0,z.useEffect)(()=>{if(!E){let e=Object.keys(k);T({plugin:{current:e[0]}})}},[k,E]);let ie=k.fields&&k.fields.mobileOnly===!1,ae=N(e=>e.state.ui.mobilePanelExpanded??!1),oe=A(`layout-maximize`),se=A(`layout-minimize`);return(0,B.jsxs)(`div`,{className:`Puck notranslate ${iS({hidePlugins:D})}`,id:u,translate:`no`,style:{height:i,visibility:`hidden`},children:[(0,B.jsx)(G_,{disableAutoScroll:a?.disableAutoScroll,behavior:a?.behavior,children:(0,B.jsx)(b,{children:e||(0,B.jsx)(Lx,{children:(0,B.jsx)(`div`,{className:aS({leftSideBarVisible:c,mounted:x,rightSideBarVisible:!ie&&l,isExpanded:ae,mobilePanelHeightToggle:j===`toggle`,mobilePanelHeightMinContent:j===`min-content`}),style:{height:i},children:(0,B.jsxs)(`div`,{className:aS(`inner`),style:w,children:[(0,B.jsx)(`div`,{className:aS(`header`),children:(0,B.jsx)(wx,{hidePlugins:D})}),(0,B.jsx)(`div`,{className:aS(`nav`),children:(0,B.jsx)(nS,{items:k,mobileActions:c&&j===`toggle`&&(0,B.jsx)(Ge,{type:`button`,title:ae?se:oe,onClick:()=>{T({mobilePanelExpanded:!ae})},children:ae?(0,B.jsx)(we,{size:21}):(0,B.jsx)(re,{size:21})})})}),(0,B.jsx)(qx,{position:`left`,sidebarRef:p,isVisible:c,onResize:f,onResizeEnd:m,children:Object.entries(k).map(([e,{mobileOnly:t,render:n,label:r}])=>(0,B.jsx)(lS,{visible:E===e,mobileOnly:t,children:(0,B.jsx)(n,{})},e))}),(0,B.jsx)(Hx,{}),!ie&&(0,B.jsx)(qx,{position:`right`,sidebarRef:_,isVisible:l,onResize:g,onResizeEnd:v,children:(0,B.jsx)(cS,{})})]})})})})}),(0,B.jsx)(`div`,{id:`puck-portal-root`,className:iS(`portal`)})]})},dS=(0,z.createContext)({});function fS(e){return(0,B.jsx)(dS.Provider,{value:e,children:e.children})}var pS=()=>(0,z.useContext)(dS);function mS({children:e}){let{config:t,data:n,ui:r,onChange:i,permissions:a={},plugins:s,overrides:c,viewports:l=h,iframe:u,dnd:d,initialHistory:f,metadata:p,dictionary:g,onAction:v,fieldTransforms:y,_experimentalFullScreenCanvas:b,_experimentalVirtualization:x}=pS(),S=(0,z.useMemo)(()=>rS(u),[u]),[C]=(0,z.useState)(()=>{let e=F(F({},m.ui),r),i={};Object.keys(n?.root||{}).length>0&&!n?.root?.props&&console.warn("Warning: Defining props on `root` is deprecated. Please use `root.props`, or republish this page to migrate automatically.");let a=n?.root?.props||n?.root||{},s=F(F({},t.root?.defaultProps),a),c=de(o(I(F({},n?.root),{props:s})),t),l=I(F({},m),{data:I(F({},n),{root:I(F({},n?.root),{props:c.props}),content:n.content||[]}),ui:I(F(F({},e),i),{componentList:t.categories?Object.entries(t.categories).reduce((e,[t,n])=>I(F({},e),{[t]:{title:n.title,components:n.components,expanded:n.defaultExpanded,visible:n.visible}}),{}):{}})});return ee(l,t)}),{appendData:w=!0}=f||{},[T]=(0,z.useState)([...f?.histories||[],...w?[{state:C}]:[]].map(e=>{let n=F(F({},C),e.state);return e.state.indexes||(n=ee(n,t)),I(F({},e),{state:n})})),E=(0,z.useMemo)(()=>f?.index!==void 0&&f?.index>=0&&f?.index<T.length?f?.index:T.length-1,[]),D=T[E].state,O=_x({overrides:c,plugins:s}),te=(0,z.useMemo)(()=>{let e=(s||[]).reduce((e,t)=>F(F({},e),t.fieldTransforms),{});return F(F({},e),y)},[y,s]),ne=Hm(),k=(0,z.useCallback)(e=>({instanceId:ne,state:e,config:t,plugins:s||[],overrides:O,viewports:l,iframe:S,_experimentalFullScreenCanvas:!!b,_experimentalVirtualization:!!x,onAction:v,metadata:p,dictionary:g||{},dnd:d,fieldTransforms:te}),[ne,D,t,s,O,l,S,b,x,v,p,g,d,te]),[re]=(0,z.useState)(()=>Le(k(D)));(0,z.useEffect)(()=>{},[re]),(0,z.useEffect)(()=>{let e=re.getState().state;re.setState(F({},k(e)))},[k]),ie(re,{histories:T,index:E,initialAppState:D});let A=(0,z.useRef)(null);(0,z.useEffect)(()=>re.subscribe(e=>e.state.data,e=>{if(i){if(_(e,A.current))return;i(e),A.current=e}}),[i]),j(re,a);let ae=Gv(re);return(0,z.useEffect)(()=>{let{resolveAndCommitData:e}=re.getState();setTimeout(()=>{e()},0)},[]),(0,B.jsx)(Fe.Provider,{value:re,children:(0,B.jsx)(Uv.Provider,{value:ae,children:e})})}function hS(e){return(0,B.jsx)(fS,I(F({},e),{children:(0,B.jsx)(mS,I(F({},e),{children:(0,B.jsx)(uS,{children:e.children})}))}))}hS.Components=Xv,hS.Fields=kb,hS.Layout=uS,hS.Outline=pb,hS.Preview=mx,L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),L(),p(),L();var gS=t({default:()=>vS});function _S(e){return JSON.stringify([e.root.props,e.content])}function vS({post:e,onClose:t}){let n=(0,z.useRef)(null),r=(0,z.useRef)(null),[i]=(0,z.useState)(()=>({...e.data,root:{...e.data.root,props:{...ht,...e.data.root.props}}})),a=(0,z.useRef)(i),o=(0,z.useRef)(_S(i)),s=(0,z.useRef)(e.revision),c=(0,z.useRef)(!1),[l,u]=(0,z.useState)(!1),[d,f]=(0,z.useState)(``),[p,m]=(0,z.useState)(``),[h,g]=(0,z.useState)(!!e.publishedAt),[_,v]=(0,z.useState)(null);(0,z.useLayoutEffect)(()=>{let e=n.current;return e.showModal(),()=>e.close()},[]),(0,z.useEffect)(()=>{function e(e){(c.current||_S(a.current)!==o.current)&&(e.preventDefault(),e.returnValue=``)}return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[]);function y(){c.current||(_S(a.current)===o.current||window.confirm(`Discard unsaved changes to this post?`))&&t()}async function b(t,n){if(!c.current){c.current=!0,u(!0),f(``),m(``);try{let r=await pt(e.id,{data:t,revision:s.current,publish:n});s.current=r.revision,o.current=_S(t),f(n?`Post published.`:`Draft saved.`),n&&g(!0)}catch(e){m(e.message)}finally{c.current=!1,u(!1)}}}return(0,B.jsxs)(`dialog`,{ref:n,"aria-label":`Blog Puck Editor`,onCancel:e=>{e.preventDefault(),y()},className:`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-slate-900`,children:[(0,B.jsxs)(`div`,{className:`flex h-full flex-col`,children:[(0,B.jsxs)(`div`,{className:`flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 sm:px-5`,children:[(0,B.jsxs)(`div`,{className:`flex min-w-0 items-center gap-3`,children:[(0,B.jsxs)(`button`,{type:`button`,onClick:y,disabled:l,className:`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50`,children:[(0,B.jsx)(ft,{"aria-hidden":`true`,size:16}),` Back to posts`]}),(0,B.jsxs)(`span`,{className:`hidden truncate text-xs text-slate-500 md:inline`,children:[`/blog/`,e.slug]})]}),(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[d&&(0,B.jsx)(`span`,{role:`status`,className:`text-xs font-medium text-emerald-700`,children:d}),h&&(0,B.jsxs)(`a`,{href:`/blog/${e.slug}`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1 text-xs font-semibold text-orange-700 hover:underline`,children:[`View post `,(0,B.jsx)(gt,{"aria-hidden":`true`,size:13})]}),(0,B.jsxs)(`button`,{type:`button`,disabled:l,onClick:()=>{v(a.current),r.current.showModal()},className:`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold hover:bg-slate-200 disabled:opacity-50`,children:[(0,B.jsx)(mt,{"aria-hidden":`true`,size:16}),` Preview draft`]}),(0,B.jsx)(`button`,{type:`button`,disabled:l,onClick:()=>b(a.current,!1),className:`rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50`,children:l?`Saving…`:`Save draft`})]})]}),p&&(0,B.jsx)(`p`,{role:`alert`,className:`shrink-0 border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700`,children:p}),(0,B.jsx)(`div`,{className:`min-h-0 flex-1`,children:(0,B.jsx)(hS,{config:w,data:i,headerTitle:`Puck Editor`,height:`100%`,onChange:e=>{a.current=e},onPublish:e=>b(e,!0)})})]}),(0,B.jsxs)(`dialog`,{ref:r,"aria-label":`Draft preview`,onClose:()=>v(null),onCancel:e=>e.stopPropagation(),className:`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100`,children:[(0,B.jsxs)(`div`,{className:`sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-950`,children:[(0,B.jsx)(`h2`,{className:`text-sm font-semibold`,children:`Draft preview`}),(0,B.jsx)(`button`,{type:`button`,onClick:()=>r.current.close(),className:`rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800`,children:`Back to editor`})]}),_&&(0,B.jsx)(`article`,{children:(0,B.jsx)(zv,{config:w,data:_})})]})]})}export{vS as default,xt as i,Et as n,yt as r,gS as t};