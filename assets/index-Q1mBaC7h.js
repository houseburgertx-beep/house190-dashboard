function C0(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in e)){const l=Object.getOwnPropertyDescriptor(r,i);l&&Object.defineProperty(e,i,l.get?l:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const s of l.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();function k0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Xu={exports:{}},fl={},Zu={exports:{}},Q={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ni=Symbol.for("react.element"),_0=Symbol.for("react.portal"),z0=Symbol.for("react.fragment"),E0=Symbol.for("react.strict_mode"),P0=Symbol.for("react.profiler"),$0=Symbol.for("react.provider"),I0=Symbol.for("react.context"),T0=Symbol.for("react.forward_ref"),A0=Symbol.for("react.suspense"),N0=Symbol.for("react.memo"),R0=Symbol.for("react.lazy"),Zc=Symbol.iterator;function O0(e){return e===null||typeof e!="object"?null:(e=Zc&&e[Zc]||e["@@iterator"],typeof e=="function"?e:null)}var Ju={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ep=Object.assign,tp={};function kr(e,t,n){this.props=e,this.context=t,this.refs=tp,this.updater=n||Ju}kr.prototype.isReactComponent={};kr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};kr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function np(){}np.prototype=kr.prototype;function Ha(e,t,n){this.props=e,this.context=t,this.refs=tp,this.updater=n||Ju}var Qa=Ha.prototype=new np;Qa.constructor=Ha;ep(Qa,kr.prototype);Qa.isPureReactComponent=!0;var Jc=Array.isArray,rp=Object.prototype.hasOwnProperty,Ga={current:null},ip={key:!0,ref:!0,__self:!0,__source:!0};function op(e,t,n){var r,i={},l=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(l=""+t.key),t)rp.call(t,r)&&!ip.hasOwnProperty(r)&&(i[r]=t[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var c=Array(a),d=0;d<a;d++)c[d]=arguments[d+2];i.children=c}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:Ni,type:e,key:l,ref:s,props:i,_owner:Ga.current}}function D0(e,t){return{$$typeof:Ni,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ka(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ni}function M0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ed=/\/+/g;function Fl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?M0(""+e.key):t.toString(36)}function wo(e,t,n,r,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(l){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Ni:case _0:s=!0}}if(s)return s=e,i=i(s),e=r===""?"."+Fl(s,0):r,Jc(i)?(n="",e!=null&&(n=e.replace(ed,"$&/")+"/"),wo(i,t,n,"",function(d){return d})):i!=null&&(Ka(i)&&(i=D0(i,n+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(ed,"$&/")+"/")+e)),t.push(i)),1;if(s=0,r=r===""?".":r+":",Jc(e))for(var a=0;a<e.length;a++){l=e[a];var c=r+Fl(l,a);s+=wo(l,t,n,c,i)}else if(c=O0(e),typeof c=="function")for(e=c.call(e),a=0;!(l=e.next()).done;)l=l.value,c=r+Fl(l,a++),s+=wo(l,t,n,c,i);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Hi(e,t,n){if(e==null)return e;var r=[],i=0;return wo(e,r,"","",function(l){return t.call(n,l,i++)}),r}function F0(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ve={current:null},jo={transition:null},L0={ReactCurrentDispatcher:Ve,ReactCurrentBatchConfig:jo,ReactCurrentOwner:Ga};function lp(){throw Error("act(...) is not supported in production builds of React.")}Q.Children={map:Hi,forEach:function(e,t,n){Hi(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Hi(e,function(){t++}),t},toArray:function(e){return Hi(e,function(t){return t})||[]},only:function(e){if(!Ka(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Q.Component=kr;Q.Fragment=z0;Q.Profiler=P0;Q.PureComponent=Ha;Q.StrictMode=E0;Q.Suspense=A0;Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L0;Q.act=lp;Q.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ep({},e.props),i=e.key,l=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,s=Ga.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(c in t)rp.call(t,c)&&!ip.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&a!==void 0?a[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var d=0;d<c;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:Ni,type:e.type,key:i,ref:l,props:r,_owner:s}};Q.createContext=function(e){return e={$$typeof:I0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:$0,_context:e},e.Consumer=e};Q.createElement=op;Q.createFactory=function(e){var t=op.bind(null,e);return t.type=e,t};Q.createRef=function(){return{current:null}};Q.forwardRef=function(e){return{$$typeof:T0,render:e}};Q.isValidElement=Ka;Q.lazy=function(e){return{$$typeof:R0,_payload:{_status:-1,_result:e},_init:F0}};Q.memo=function(e,t){return{$$typeof:N0,type:e,compare:t===void 0?null:t}};Q.startTransition=function(e){var t=jo.transition;jo.transition={};try{e()}finally{jo.transition=t}};Q.unstable_act=lp;Q.useCallback=function(e,t){return Ve.current.useCallback(e,t)};Q.useContext=function(e){return Ve.current.useContext(e)};Q.useDebugValue=function(){};Q.useDeferredValue=function(e){return Ve.current.useDeferredValue(e)};Q.useEffect=function(e,t){return Ve.current.useEffect(e,t)};Q.useId=function(){return Ve.current.useId()};Q.useImperativeHandle=function(e,t,n){return Ve.current.useImperativeHandle(e,t,n)};Q.useInsertionEffect=function(e,t){return Ve.current.useInsertionEffect(e,t)};Q.useLayoutEffect=function(e,t){return Ve.current.useLayoutEffect(e,t)};Q.useMemo=function(e,t){return Ve.current.useMemo(e,t)};Q.useReducer=function(e,t,n){return Ve.current.useReducer(e,t,n)};Q.useRef=function(e){return Ve.current.useRef(e)};Q.useState=function(e){return Ve.current.useState(e)};Q.useSyncExternalStore=function(e,t,n){return Ve.current.useSyncExternalStore(e,t,n)};Q.useTransition=function(){return Ve.current.useTransition()};Q.version="18.3.1";Zu.exports=Q;var y=Zu.exports;const ve=k0(y),B0=C0({__proto__:null,default:ve},[y]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W0=y,q0=Symbol.for("react.element"),V0=Symbol.for("react.fragment"),U0=Object.prototype.hasOwnProperty,H0=W0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Q0={key:!0,ref:!0,__self:!0,__source:!0};function sp(e,t,n){var r,i={},l=null,s=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)U0.call(t,r)&&!Q0.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:q0,type:e,key:l,ref:s,props:i,_owner:H0.current}}fl.Fragment=V0;fl.jsx=sp;fl.jsxs=sp;Xu.exports=fl;var o=Xu.exports,Os={},ap={exports:{}},tt={},cp={exports:{}},dp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t($,N){var P=$.length;$.push(N);e:for(;0<P;){var F=P-1>>>1,U=$[F];if(0<i(U,N))$[F]=N,$[P]=U,P=F;else break e}}function n($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var N=$[0],P=$.pop();if(P!==N){$[0]=P;e:for(var F=0,U=$.length,R=U>>>1;F<R;){var H=2*(F+1)-1,rt=$[H],pe=H+1,Oe=$[pe];if(0>i(rt,P))pe<U&&0>i(Oe,rt)?($[F]=Oe,$[pe]=P,F=pe):($[F]=rt,$[H]=P,F=H);else if(pe<U&&0>i(Oe,P))$[F]=Oe,$[pe]=P,F=pe;else break e}}return N}function i($,N){var P=$.sortIndex-N.sortIndex;return P!==0?P:$.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var s=Date,a=s.now();e.unstable_now=function(){return s.now()-a}}var c=[],d=[],f=1,u=null,h=3,v=!1,w=!1,x=!1,C=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m($){for(var N=n(d);N!==null;){if(N.callback===null)r(d);else if(N.startTime<=$)r(d),N.sortIndex=N.expirationTime,t(c,N);else break;N=n(d)}}function S($){if(x=!1,m($),!w)if(n(c)!==null)w=!0,he(_);else{var N=n(d);N!==null&&be(S,N.startTime-$)}}function _($,N){w=!1,x&&(x=!1,g(b),b=-1),v=!0;var P=h;try{for(m(N),u=n(c);u!==null&&(!(u.expirationTime>N)||$&&!M());){var F=u.callback;if(typeof F=="function"){u.callback=null,h=u.priorityLevel;var U=F(u.expirationTime<=N);N=e.unstable_now(),typeof U=="function"?u.callback=U:u===n(c)&&r(c),m(N)}else r(c);u=n(c)}if(u!==null)var R=!0;else{var H=n(d);H!==null&&be(S,H.startTime-N),R=!1}return R}finally{u=null,h=P,v=!1}}var z=!1,k=null,b=-1,D=5,A=-1;function M(){return!(e.unstable_now()-A<D)}function ee(){if(k!==null){var $=e.unstable_now();A=$;var N=!0;try{N=k(!0,$)}finally{N?G():(z=!1,k=null)}}else z=!1}var G;if(typeof p=="function")G=function(){p(ee)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,O=ne.port2;ne.port1.onmessage=ee,G=function(){O.postMessage(null)}}else G=function(){C(ee,0)};function he($){k=$,z||(z=!0,G())}function be($,N){b=C(function(){$(e.unstable_now())},N)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_continueExecution=function(){w||v||(w=!0,he(_))},e.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<$?Math.floor(1e3/$):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function($){switch(h){case 1:case 2:case 3:var N=3;break;default:N=h}var P=h;h=N;try{return $()}finally{h=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function($,N){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var P=h;h=$;try{return N()}finally{h=P}},e.unstable_scheduleCallback=function($,N,P){var F=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?F+P:F):P=F,$){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=P+U,$={id:f++,callback:N,priorityLevel:$,startTime:P,expirationTime:U,sortIndex:-1},P>F?($.sortIndex=P,t(d,$),n(c)===null&&$===n(d)&&(x?(g(b),b=-1):x=!0,be(S,P-F))):($.sortIndex=U,t(c,$),w||v||(w=!0,he(_))),$},e.unstable_shouldYield=M,e.unstable_wrapCallback=function($){var N=h;return function(){var P=h;h=N;try{return $.apply(this,arguments)}finally{h=P}}}})(dp);cp.exports=dp;var G0=cp.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K0=y,et=G0;function E(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var up=new Set,ui={};function Fn(e,t){fr(e,t),fr(e+"Capture",t)}function fr(e,t){for(ui[e]=t,e=0;e<t.length;e++)up.add(t[e])}var Mt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ds=Object.prototype.hasOwnProperty,Y0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,td={},nd={};function X0(e){return Ds.call(nd,e)?!0:Ds.call(td,e)?!1:Y0.test(e)?nd[e]=!0:(td[e]=!0,!1)}function Z0(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function J0(e,t,n,r){if(t===null||typeof t>"u"||Z0(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ue(e,t,n,r,i,l,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=s}var Ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ne[e]=new Ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ne[t]=new Ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ne[e]=new Ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ne[e]=new Ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ne[e]=new Ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ne[e]=new Ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ne[e]=new Ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ne[e]=new Ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ne[e]=new Ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ya=/[\-:]([a-z])/g;function Xa(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ya,Xa);Ne[t]=new Ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ya,Xa);Ne[t]=new Ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ya,Xa);Ne[t]=new Ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ne[e]=new Ue(e,1,!1,e.toLowerCase(),null,!1,!1)});Ne.xlinkHref=new Ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ne[e]=new Ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function Za(e,t,n,r){var i=Ne.hasOwnProperty(t)?Ne[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(J0(t,n,i,r)&&(n=null),r||i===null?X0(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var qt=K0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qi=Symbol.for("react.element"),Qn=Symbol.for("react.portal"),Gn=Symbol.for("react.fragment"),Ja=Symbol.for("react.strict_mode"),Ms=Symbol.for("react.profiler"),pp=Symbol.for("react.provider"),fp=Symbol.for("react.context"),ec=Symbol.for("react.forward_ref"),Fs=Symbol.for("react.suspense"),Ls=Symbol.for("react.suspense_list"),tc=Symbol.for("react.memo"),Ht=Symbol.for("react.lazy"),hp=Symbol.for("react.offscreen"),rd=Symbol.iterator;function Or(e){return e===null||typeof e!="object"?null:(e=rd&&e[rd]||e["@@iterator"],typeof e=="function"?e:null)}var ue=Object.assign,Ll;function Gr(e){if(Ll===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ll=t&&t[1]||""}return`
`+Ll+e}var Bl=!1;function Wl(e,t){if(!e||Bl)return"";Bl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var i=d.stack.split(`
`),l=r.stack.split(`
`),s=i.length-1,a=l.length-1;1<=s&&0<=a&&i[s]!==l[a];)a--;for(;1<=s&&0<=a;s--,a--)if(i[s]!==l[a]){if(s!==1||a!==1)do if(s--,a--,0>a||i[s]!==l[a]){var c=`
`+i[s].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=s&&0<=a);break}}}finally{Bl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Gr(e):""}function e1(e){switch(e.tag){case 5:return Gr(e.type);case 16:return Gr("Lazy");case 13:return Gr("Suspense");case 19:return Gr("SuspenseList");case 0:case 2:case 15:return e=Wl(e.type,!1),e;case 11:return e=Wl(e.type.render,!1),e;case 1:return e=Wl(e.type,!0),e;default:return""}}function Bs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Gn:return"Fragment";case Qn:return"Portal";case Ms:return"Profiler";case Ja:return"StrictMode";case Fs:return"Suspense";case Ls:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case fp:return(e.displayName||"Context")+".Consumer";case pp:return(e._context.displayName||"Context")+".Provider";case ec:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case tc:return t=e.displayName||null,t!==null?t:Bs(e.type)||"Memo";case Ht:t=e._payload,e=e._init;try{return Bs(e(t))}catch{}}return null}function t1(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Bs(t);case 8:return t===Ja?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function pn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function mp(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function n1(e){var t=mp(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){r=""+s,l.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Gi(e){e._valueTracker||(e._valueTracker=n1(e))}function gp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=mp(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Fo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ws(e,t){var n=t.checked;return ue({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function id(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=pn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function xp(e,t){t=t.checked,t!=null&&Za(e,"checked",t,!1)}function qs(e,t){xp(e,t);var n=pn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Vs(e,t.type,n):t.hasOwnProperty("defaultValue")&&Vs(e,t.type,pn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function od(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Vs(e,t,n){(t!=="number"||Fo(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Kr=Array.isArray;function or(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+pn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Us(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(E(91));return ue({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ld(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(E(92));if(Kr(n)){if(1<n.length)throw Error(E(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:pn(n)}}function yp(e,t){var n=pn(t.value),r=pn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function sd(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function vp(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Hs(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?vp(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ki,wp=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ki=Ki||document.createElement("div"),Ki.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ki.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function pi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ei={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},r1=["Webkit","ms","Moz","O"];Object.keys(ei).forEach(function(e){r1.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ei[t]=ei[e]})});function jp(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ei.hasOwnProperty(e)&&ei[e]?(""+t).trim():t+"px"}function bp(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=jp(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var i1=ue({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qs(e,t){if(t){if(i1[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(E(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(E(61))}if(t.style!=null&&typeof t.style!="object")throw Error(E(62))}}function Gs(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ks=null;function nc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ys=null,lr=null,sr=null;function ad(e){if(e=Di(e)){if(typeof Ys!="function")throw Error(E(280));var t=e.stateNode;t&&(t=yl(t),Ys(e.stateNode,e.type,t))}}function Sp(e){lr?sr?sr.push(e):sr=[e]:lr=e}function Cp(){if(lr){var e=lr,t=sr;if(sr=lr=null,ad(e),t)for(e=0;e<t.length;e++)ad(t[e])}}function kp(e,t){return e(t)}function _p(){}var ql=!1;function zp(e,t,n){if(ql)return e(t,n);ql=!0;try{return kp(e,t,n)}finally{ql=!1,(lr!==null||sr!==null)&&(_p(),Cp())}}function fi(e,t){var n=e.stateNode;if(n===null)return null;var r=yl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var Xs=!1;if(Mt)try{var Dr={};Object.defineProperty(Dr,"passive",{get:function(){Xs=!0}}),window.addEventListener("test",Dr,Dr),window.removeEventListener("test",Dr,Dr)}catch{Xs=!1}function o1(e,t,n,r,i,l,s,a,c){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(f){this.onError(f)}}var ti=!1,Lo=null,Bo=!1,Zs=null,l1={onError:function(e){ti=!0,Lo=e}};function s1(e,t,n,r,i,l,s,a,c){ti=!1,Lo=null,o1.apply(l1,arguments)}function a1(e,t,n,r,i,l,s,a,c){if(s1.apply(this,arguments),ti){if(ti){var d=Lo;ti=!1,Lo=null}else throw Error(E(198));Bo||(Bo=!0,Zs=d)}}function Ln(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ep(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function cd(e){if(Ln(e)!==e)throw Error(E(188))}function c1(e){var t=e.alternate;if(!t){if(t=Ln(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return cd(i),e;if(l===r)return cd(i),t;l=l.sibling}throw Error(E(188))}if(n.return!==r.return)n=i,r=l;else{for(var s=!1,a=i.child;a;){if(a===n){s=!0,n=i,r=l;break}if(a===r){s=!0,r=i,n=l;break}a=a.sibling}if(!s){for(a=l.child;a;){if(a===n){s=!0,n=l,r=i;break}if(a===r){s=!0,r=l,n=i;break}a=a.sibling}if(!s)throw Error(E(189))}}if(n.alternate!==r)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function Pp(e){return e=c1(e),e!==null?$p(e):null}function $p(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=$p(e);if(t!==null)return t;e=e.sibling}return null}var Ip=et.unstable_scheduleCallback,dd=et.unstable_cancelCallback,d1=et.unstable_shouldYield,u1=et.unstable_requestPaint,ge=et.unstable_now,p1=et.unstable_getCurrentPriorityLevel,rc=et.unstable_ImmediatePriority,Tp=et.unstable_UserBlockingPriority,Wo=et.unstable_NormalPriority,f1=et.unstable_LowPriority,Ap=et.unstable_IdlePriority,hl=null,_t=null;function h1(e){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(hl,e,void 0,(e.current.flags&128)===128)}catch{}}var xt=Math.clz32?Math.clz32:x1,m1=Math.log,g1=Math.LN2;function x1(e){return e>>>=0,e===0?32:31-(m1(e)/g1|0)|0}var Yi=64,Xi=4194304;function Yr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function qo(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes,s=n&268435455;if(s!==0){var a=s&~i;a!==0?r=Yr(a):(l&=s,l!==0&&(r=Yr(l)))}else s=n&~i,s!==0?r=Yr(s):l!==0&&(r=Yr(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,l=t&-t,i>=l||i===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-xt(t),i=1<<n,r|=e[n],t&=~i;return r}function y1(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function v1(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes;0<l;){var s=31-xt(l),a=1<<s,c=i[s];c===-1?(!(a&n)||a&r)&&(i[s]=y1(a,t)):c<=t&&(e.expiredLanes|=a),l&=~a}}function Js(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Np(){var e=Yi;return Yi<<=1,!(Yi&4194240)&&(Yi=64),e}function Vl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ri(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-xt(t),e[t]=n}function w1(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-xt(n),l=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~l}}function ic(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-xt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var Z=0;function Rp(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Op,oc,Dp,Mp,Fp,ea=!1,Zi=[],tn=null,nn=null,rn=null,hi=new Map,mi=new Map,Gt=[],j1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ud(e,t){switch(e){case"focusin":case"focusout":tn=null;break;case"dragenter":case"dragleave":nn=null;break;case"mouseover":case"mouseout":rn=null;break;case"pointerover":case"pointerout":hi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mi.delete(t.pointerId)}}function Mr(e,t,n,r,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Di(t),t!==null&&oc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function b1(e,t,n,r,i){switch(t){case"focusin":return tn=Mr(tn,e,t,n,r,i),!0;case"dragenter":return nn=Mr(nn,e,t,n,r,i),!0;case"mouseover":return rn=Mr(rn,e,t,n,r,i),!0;case"pointerover":var l=i.pointerId;return hi.set(l,Mr(hi.get(l)||null,e,t,n,r,i)),!0;case"gotpointercapture":return l=i.pointerId,mi.set(l,Mr(mi.get(l)||null,e,t,n,r,i)),!0}return!1}function Lp(e){var t=Sn(e.target);if(t!==null){var n=Ln(t);if(n!==null){if(t=n.tag,t===13){if(t=Ep(n),t!==null){e.blockedOn=t,Fp(e.priority,function(){Dp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ta(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ks=r,n.target.dispatchEvent(r),Ks=null}else return t=Di(n),t!==null&&oc(t),e.blockedOn=n,!1;t.shift()}return!0}function pd(e,t,n){bo(e)&&n.delete(t)}function S1(){ea=!1,tn!==null&&bo(tn)&&(tn=null),nn!==null&&bo(nn)&&(nn=null),rn!==null&&bo(rn)&&(rn=null),hi.forEach(pd),mi.forEach(pd)}function Fr(e,t){e.blockedOn===t&&(e.blockedOn=null,ea||(ea=!0,et.unstable_scheduleCallback(et.unstable_NormalPriority,S1)))}function gi(e){function t(i){return Fr(i,e)}if(0<Zi.length){Fr(Zi[0],e);for(var n=1;n<Zi.length;n++){var r=Zi[n];r.blockedOn===e&&(r.blockedOn=null)}}for(tn!==null&&Fr(tn,e),nn!==null&&Fr(nn,e),rn!==null&&Fr(rn,e),hi.forEach(t),mi.forEach(t),n=0;n<Gt.length;n++)r=Gt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Gt.length&&(n=Gt[0],n.blockedOn===null);)Lp(n),n.blockedOn===null&&Gt.shift()}var ar=qt.ReactCurrentBatchConfig,Vo=!0;function C1(e,t,n,r){var i=Z,l=ar.transition;ar.transition=null;try{Z=1,lc(e,t,n,r)}finally{Z=i,ar.transition=l}}function k1(e,t,n,r){var i=Z,l=ar.transition;ar.transition=null;try{Z=4,lc(e,t,n,r)}finally{Z=i,ar.transition=l}}function lc(e,t,n,r){if(Vo){var i=ta(e,t,n,r);if(i===null)es(e,t,r,Uo,n),ud(e,r);else if(b1(i,e,t,n,r))r.stopPropagation();else if(ud(e,r),t&4&&-1<j1.indexOf(e)){for(;i!==null;){var l=Di(i);if(l!==null&&Op(l),l=ta(e,t,n,r),l===null&&es(e,t,r,Uo,n),l===i)break;i=l}i!==null&&r.stopPropagation()}else es(e,t,r,null,n)}}var Uo=null;function ta(e,t,n,r){if(Uo=null,e=nc(r),e=Sn(e),e!==null)if(t=Ln(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ep(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Uo=e,null}function Bp(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(p1()){case rc:return 1;case Tp:return 4;case Wo:case f1:return 16;case Ap:return 536870912;default:return 16}default:return 16}}var Xt=null,sc=null,So=null;function Wp(){if(So)return So;var e,t=sc,n=t.length,r,i="value"in Xt?Xt.value:Xt.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===i[l-r];r++);return So=i.slice(e,1<r?1-r:void 0)}function Co(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ji(){return!0}function fd(){return!1}function nt(e){function t(n,r,i,l,s){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=l,this.target=s,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(l):l[a]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Ji:fd,this.isPropagationStopped=fd,this}return ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ji)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ji)},persist:function(){},isPersistent:Ji}),t}var _r={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ac=nt(_r),Oi=ue({},_r,{view:0,detail:0}),_1=nt(Oi),Ul,Hl,Lr,ml=ue({},Oi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Lr&&(Lr&&e.type==="mousemove"?(Ul=e.screenX-Lr.screenX,Hl=e.screenY-Lr.screenY):Hl=Ul=0,Lr=e),Ul)},movementY:function(e){return"movementY"in e?e.movementY:Hl}}),hd=nt(ml),z1=ue({},ml,{dataTransfer:0}),E1=nt(z1),P1=ue({},Oi,{relatedTarget:0}),Ql=nt(P1),$1=ue({},_r,{animationName:0,elapsedTime:0,pseudoElement:0}),I1=nt($1),T1=ue({},_r,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),A1=nt(T1),N1=ue({},_r,{data:0}),md=nt(N1),R1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},D1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function M1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=D1[e])?!!t[e]:!1}function cc(){return M1}var F1=ue({},Oi,{key:function(e){if(e.key){var t=R1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Co(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?O1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cc,charCode:function(e){return e.type==="keypress"?Co(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Co(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),L1=nt(F1),B1=ue({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gd=nt(B1),W1=ue({},Oi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cc}),q1=nt(W1),V1=ue({},_r,{propertyName:0,elapsedTime:0,pseudoElement:0}),U1=nt(V1),H1=ue({},ml,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Q1=nt(H1),G1=[9,13,27,32],dc=Mt&&"CompositionEvent"in window,ni=null;Mt&&"documentMode"in document&&(ni=document.documentMode);var K1=Mt&&"TextEvent"in window&&!ni,qp=Mt&&(!dc||ni&&8<ni&&11>=ni),xd=" ",yd=!1;function Vp(e,t){switch(e){case"keyup":return G1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Up(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kn=!1;function Y1(e,t){switch(e){case"compositionend":return Up(t);case"keypress":return t.which!==32?null:(yd=!0,xd);case"textInput":return e=t.data,e===xd&&yd?null:e;default:return null}}function X1(e,t){if(Kn)return e==="compositionend"||!dc&&Vp(e,t)?(e=Wp(),So=sc=Xt=null,Kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return qp&&t.locale!=="ko"?null:t.data;default:return null}}var Z1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Z1[e.type]:t==="textarea"}function Hp(e,t,n,r){Sp(r),t=Ho(t,"onChange"),0<t.length&&(n=new ac("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var ri=null,xi=null;function J1(e){rf(e,0)}function gl(e){var t=Zn(e);if(gp(t))return e}function em(e,t){if(e==="change")return t}var Qp=!1;if(Mt){var Gl;if(Mt){var Kl="oninput"in document;if(!Kl){var wd=document.createElement("div");wd.setAttribute("oninput","return;"),Kl=typeof wd.oninput=="function"}Gl=Kl}else Gl=!1;Qp=Gl&&(!document.documentMode||9<document.documentMode)}function jd(){ri&&(ri.detachEvent("onpropertychange",Gp),xi=ri=null)}function Gp(e){if(e.propertyName==="value"&&gl(xi)){var t=[];Hp(t,xi,e,nc(e)),zp(J1,t)}}function tm(e,t,n){e==="focusin"?(jd(),ri=t,xi=n,ri.attachEvent("onpropertychange",Gp)):e==="focusout"&&jd()}function nm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gl(xi)}function rm(e,t){if(e==="click")return gl(t)}function im(e,t){if(e==="input"||e==="change")return gl(t)}function om(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:om;function yi(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ds.call(t,i)||!wt(e[i],t[i]))return!1}return!0}function bd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sd(e,t){var n=bd(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=bd(n)}}function Kp(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Kp(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yp(){for(var e=window,t=Fo();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fo(e.document)}return t}function uc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function lm(e){var t=Yp(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Kp(n.ownerDocument.documentElement,n)){if(r!==null&&uc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,l=Math.min(r.start,i);r=r.end===void 0?l:Math.min(r.end,i),!e.extend&&l>r&&(i=r,r=l,l=i),i=Sd(n,l);var s=Sd(n,r);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var sm=Mt&&"documentMode"in document&&11>=document.documentMode,Yn=null,na=null,ii=null,ra=!1;function Cd(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ra||Yn==null||Yn!==Fo(r)||(r=Yn,"selectionStart"in r&&uc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ii&&yi(ii,r)||(ii=r,r=Ho(na,"onSelect"),0<r.length&&(t=new ac("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Yn)))}function eo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Xn={animationend:eo("Animation","AnimationEnd"),animationiteration:eo("Animation","AnimationIteration"),animationstart:eo("Animation","AnimationStart"),transitionend:eo("Transition","TransitionEnd")},Yl={},Xp={};Mt&&(Xp=document.createElement("div").style,"AnimationEvent"in window||(delete Xn.animationend.animation,delete Xn.animationiteration.animation,delete Xn.animationstart.animation),"TransitionEvent"in window||delete Xn.transitionend.transition);function xl(e){if(Yl[e])return Yl[e];if(!Xn[e])return e;var t=Xn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xp)return Yl[e]=t[n];return e}var Zp=xl("animationend"),Jp=xl("animationiteration"),ef=xl("animationstart"),tf=xl("transitionend"),nf=new Map,kd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mn(e,t){nf.set(e,t),Fn(t,[e])}for(var Xl=0;Xl<kd.length;Xl++){var Zl=kd[Xl],am=Zl.toLowerCase(),cm=Zl[0].toUpperCase()+Zl.slice(1);mn(am,"on"+cm)}mn(Zp,"onAnimationEnd");mn(Jp,"onAnimationIteration");mn(ef,"onAnimationStart");mn("dblclick","onDoubleClick");mn("focusin","onFocus");mn("focusout","onBlur");mn(tf,"onTransitionEnd");fr("onMouseEnter",["mouseout","mouseover"]);fr("onMouseLeave",["mouseout","mouseover"]);fr("onPointerEnter",["pointerout","pointerover"]);fr("onPointerLeave",["pointerout","pointerover"]);Fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Fn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));function _d(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,a1(r,t,void 0,e),e.currentTarget=null}function rf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var s=r.length-1;0<=s;s--){var a=r[s],c=a.instance,d=a.currentTarget;if(a=a.listener,c!==l&&i.isPropagationStopped())break e;_d(i,a,d),l=c}else for(s=0;s<r.length;s++){if(a=r[s],c=a.instance,d=a.currentTarget,a=a.listener,c!==l&&i.isPropagationStopped())break e;_d(i,a,d),l=c}}}if(Bo)throw e=Zs,Bo=!1,Zs=null,e}function re(e,t){var n=t[aa];n===void 0&&(n=t[aa]=new Set);var r=e+"__bubble";n.has(r)||(of(t,e,2,!1),n.add(r))}function Jl(e,t,n){var r=0;t&&(r|=4),of(n,e,r,t)}var to="_reactListening"+Math.random().toString(36).slice(2);function vi(e){if(!e[to]){e[to]=!0,up.forEach(function(n){n!=="selectionchange"&&(dm.has(n)||Jl(n,!1,e),Jl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[to]||(t[to]=!0,Jl("selectionchange",!1,t))}}function of(e,t,n,r){switch(Bp(t)){case 1:var i=C1;break;case 4:i=k1;break;default:i=lc}n=i.bind(null,t,n,e),i=void 0,!Xs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function es(e,t,n,r,i){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(s===4)for(s=r.return;s!==null;){var c=s.tag;if((c===3||c===4)&&(c=s.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;s=s.return}for(;a!==null;){if(s=Sn(a),s===null)return;if(c=s.tag,c===5||c===6){r=l=s;continue e}a=a.parentNode}}r=r.return}zp(function(){var d=l,f=nc(n),u=[];e:{var h=nf.get(e);if(h!==void 0){var v=ac,w=e;switch(e){case"keypress":if(Co(n)===0)break e;case"keydown":case"keyup":v=L1;break;case"focusin":w="focus",v=Ql;break;case"focusout":w="blur",v=Ql;break;case"beforeblur":case"afterblur":v=Ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=E1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=q1;break;case Zp:case Jp:case ef:v=I1;break;case tf:v=U1;break;case"scroll":v=_1;break;case"wheel":v=Q1;break;case"copy":case"cut":case"paste":v=A1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=gd}var x=(t&4)!==0,C=!x&&e==="scroll",g=x?h!==null?h+"Capture":null:h;x=[];for(var p=d,m;p!==null;){m=p;var S=m.stateNode;if(m.tag===5&&S!==null&&(m=S,g!==null&&(S=fi(p,g),S!=null&&x.push(wi(p,S,m)))),C)break;p=p.return}0<x.length&&(h=new v(h,w,null,n,f),u.push({event:h,listeners:x}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",h&&n!==Ks&&(w=n.relatedTarget||n.fromElement)&&(Sn(w)||w[Ft]))break e;if((v||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,v?(w=n.relatedTarget||n.toElement,v=d,w=w?Sn(w):null,w!==null&&(C=Ln(w),w!==C||w.tag!==5&&w.tag!==6)&&(w=null)):(v=null,w=d),v!==w)){if(x=hd,S="onMouseLeave",g="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(x=gd,S="onPointerLeave",g="onPointerEnter",p="pointer"),C=v==null?h:Zn(v),m=w==null?h:Zn(w),h=new x(S,p+"leave",v,n,f),h.target=C,h.relatedTarget=m,S=null,Sn(f)===d&&(x=new x(g,p+"enter",w,n,f),x.target=m,x.relatedTarget=C,S=x),C=S,v&&w)t:{for(x=v,g=w,p=0,m=x;m;m=Wn(m))p++;for(m=0,S=g;S;S=Wn(S))m++;for(;0<p-m;)x=Wn(x),p--;for(;0<m-p;)g=Wn(g),m--;for(;p--;){if(x===g||g!==null&&x===g.alternate)break t;x=Wn(x),g=Wn(g)}x=null}else x=null;v!==null&&zd(u,h,v,x,!1),w!==null&&C!==null&&zd(u,C,w,x,!0)}}e:{if(h=d?Zn(d):window,v=h.nodeName&&h.nodeName.toLowerCase(),v==="select"||v==="input"&&h.type==="file")var _=em;else if(vd(h))if(Qp)_=im;else{_=nm;var z=tm}else(v=h.nodeName)&&v.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(_=rm);if(_&&(_=_(e,d))){Hp(u,_,n,f);break e}z&&z(e,h,d),e==="focusout"&&(z=h._wrapperState)&&z.controlled&&h.type==="number"&&Vs(h,"number",h.value)}switch(z=d?Zn(d):window,e){case"focusin":(vd(z)||z.contentEditable==="true")&&(Yn=z,na=d,ii=null);break;case"focusout":ii=na=Yn=null;break;case"mousedown":ra=!0;break;case"contextmenu":case"mouseup":case"dragend":ra=!1,Cd(u,n,f);break;case"selectionchange":if(sm)break;case"keydown":case"keyup":Cd(u,n,f)}var k;if(dc)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Kn?Vp(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(qp&&n.locale!=="ko"&&(Kn||b!=="onCompositionStart"?b==="onCompositionEnd"&&Kn&&(k=Wp()):(Xt=f,sc="value"in Xt?Xt.value:Xt.textContent,Kn=!0)),z=Ho(d,b),0<z.length&&(b=new md(b,e,null,n,f),u.push({event:b,listeners:z}),k?b.data=k:(k=Up(n),k!==null&&(b.data=k)))),(k=K1?Y1(e,n):X1(e,n))&&(d=Ho(d,"onBeforeInput"),0<d.length&&(f=new md("onBeforeInput","beforeinput",null,n,f),u.push({event:f,listeners:d}),f.data=k))}rf(u,t)})}function wi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ho(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,l=i.stateNode;i.tag===5&&l!==null&&(i=l,l=fi(e,n),l!=null&&r.unshift(wi(e,l,i)),l=fi(e,t),l!=null&&r.push(wi(e,l,i))),e=e.return}return r}function Wn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zd(e,t,n,r,i){for(var l=t._reactName,s=[];n!==null&&n!==r;){var a=n,c=a.alternate,d=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&d!==null&&(a=d,i?(c=fi(n,l),c!=null&&s.unshift(wi(n,c,a))):i||(c=fi(n,l),c!=null&&s.push(wi(n,c,a)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var um=/\r\n?/g,pm=/\u0000|\uFFFD/g;function Ed(e){return(typeof e=="string"?e:""+e).replace(um,`
`).replace(pm,"")}function no(e,t,n){if(t=Ed(t),Ed(e)!==t&&n)throw Error(E(425))}function Qo(){}var ia=null,oa=null;function la(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var sa=typeof setTimeout=="function"?setTimeout:void 0,fm=typeof clearTimeout=="function"?clearTimeout:void 0,Pd=typeof Promise=="function"?Promise:void 0,hm=typeof queueMicrotask=="function"?queueMicrotask:typeof Pd<"u"?function(e){return Pd.resolve(null).then(e).catch(mm)}:sa;function mm(e){setTimeout(function(){throw e})}function ts(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),gi(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);gi(t)}function on(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function $d(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var zr=Math.random().toString(36).slice(2),Ct="__reactFiber$"+zr,ji="__reactProps$"+zr,Ft="__reactContainer$"+zr,aa="__reactEvents$"+zr,gm="__reactListeners$"+zr,xm="__reactHandles$"+zr;function Sn(e){var t=e[Ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=$d(e);e!==null;){if(n=e[Ct])return n;e=$d(e)}return t}e=n,n=e.parentNode}return null}function Di(e){return e=e[Ct]||e[Ft],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Zn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function yl(e){return e[ji]||null}var ca=[],Jn=-1;function gn(e){return{current:e}}function le(e){0>Jn||(e.current=ca[Jn],ca[Jn]=null,Jn--)}function te(e,t){Jn++,ca[Jn]=e.current,e.current=t}var fn={},Le=gn(fn),Ge=gn(!1),$n=fn;function hr(e,t){var n=e.type.contextTypes;if(!n)return fn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},l;for(l in n)i[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Ke(e){return e=e.childContextTypes,e!=null}function Go(){le(Ge),le(Le)}function Id(e,t,n){if(Le.current!==fn)throw Error(E(168));te(Le,t),te(Ge,n)}function lf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(E(108,t1(e)||"Unknown",i));return ue({},n,r)}function Ko(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||fn,$n=Le.current,te(Le,e),te(Ge,Ge.current),!0}function Td(e,t,n){var r=e.stateNode;if(!r)throw Error(E(169));n?(e=lf(e,t,$n),r.__reactInternalMemoizedMergedChildContext=e,le(Ge),le(Le),te(Le,e)):le(Ge),te(Ge,n)}var At=null,vl=!1,ns=!1;function sf(e){At===null?At=[e]:At.push(e)}function ym(e){vl=!0,sf(e)}function xn(){if(!ns&&At!==null){ns=!0;var e=0,t=Z;try{var n=At;for(Z=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}At=null,vl=!1}catch(i){throw At!==null&&(At=At.slice(e+1)),Ip(rc,xn),i}finally{Z=t,ns=!1}}return null}var er=[],tr=0,Yo=null,Xo=0,ot=[],lt=0,In=null,Nt=1,Rt="";function wn(e,t){er[tr++]=Xo,er[tr++]=Yo,Yo=e,Xo=t}function af(e,t,n){ot[lt++]=Nt,ot[lt++]=Rt,ot[lt++]=In,In=e;var r=Nt;e=Rt;var i=32-xt(r)-1;r&=~(1<<i),n+=1;var l=32-xt(t)+i;if(30<l){var s=i-i%5;l=(r&(1<<s)-1).toString(32),r>>=s,i-=s,Nt=1<<32-xt(t)+i|n<<i|r,Rt=l+e}else Nt=1<<l|n<<i|r,Rt=e}function pc(e){e.return!==null&&(wn(e,1),af(e,1,0))}function fc(e){for(;e===Yo;)Yo=er[--tr],er[tr]=null,Xo=er[--tr],er[tr]=null;for(;e===In;)In=ot[--lt],ot[lt]=null,Rt=ot[--lt],ot[lt]=null,Nt=ot[--lt],ot[lt]=null}var Je=null,Ze=null,se=!1,gt=null;function cf(e,t){var n=st(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ad(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Je=e,Ze=on(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Je=e,Ze=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=In!==null?{id:Nt,overflow:Rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=st(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Je=e,Ze=null,!0):!1;default:return!1}}function da(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ua(e){if(se){var t=Ze;if(t){var n=t;if(!Ad(e,t)){if(da(e))throw Error(E(418));t=on(n.nextSibling);var r=Je;t&&Ad(e,t)?cf(r,n):(e.flags=e.flags&-4097|2,se=!1,Je=e)}}else{if(da(e))throw Error(E(418));e.flags=e.flags&-4097|2,se=!1,Je=e}}}function Nd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Je=e}function ro(e){if(e!==Je)return!1;if(!se)return Nd(e),se=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!la(e.type,e.memoizedProps)),t&&(t=Ze)){if(da(e))throw df(),Error(E(418));for(;t;)cf(e,t),t=on(t.nextSibling)}if(Nd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ze=on(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ze=null}}else Ze=Je?on(e.stateNode.nextSibling):null;return!0}function df(){for(var e=Ze;e;)e=on(e.nextSibling)}function mr(){Ze=Je=null,se=!1}function hc(e){gt===null?gt=[e]:gt.push(e)}var vm=qt.ReactCurrentBatchConfig;function Br(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(E(309));var r=n.stateNode}if(!r)throw Error(E(147,e));var i=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(s){var a=i.refs;s===null?delete a[l]:a[l]=s},t._stringRef=l,t)}if(typeof e!="string")throw Error(E(284));if(!n._owner)throw Error(E(290,e))}return e}function io(e,t){throw e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Rd(e){var t=e._init;return t(e._payload)}function uf(e){function t(g,p){if(e){var m=g.deletions;m===null?(g.deletions=[p],g.flags|=16):m.push(p)}}function n(g,p){if(!e)return null;for(;p!==null;)t(g,p),p=p.sibling;return null}function r(g,p){for(g=new Map;p!==null;)p.key!==null?g.set(p.key,p):g.set(p.index,p),p=p.sibling;return g}function i(g,p){return g=cn(g,p),g.index=0,g.sibling=null,g}function l(g,p,m){return g.index=m,e?(m=g.alternate,m!==null?(m=m.index,m<p?(g.flags|=2,p):m):(g.flags|=2,p)):(g.flags|=1048576,p)}function s(g){return e&&g.alternate===null&&(g.flags|=2),g}function a(g,p,m,S){return p===null||p.tag!==6?(p=cs(m,g.mode,S),p.return=g,p):(p=i(p,m),p.return=g,p)}function c(g,p,m,S){var _=m.type;return _===Gn?f(g,p,m.props.children,S,m.key):p!==null&&(p.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Ht&&Rd(_)===p.type)?(S=i(p,m.props),S.ref=Br(g,p,m),S.return=g,S):(S=Io(m.type,m.key,m.props,null,g.mode,S),S.ref=Br(g,p,m),S.return=g,S)}function d(g,p,m,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=ds(m,g.mode,S),p.return=g,p):(p=i(p,m.children||[]),p.return=g,p)}function f(g,p,m,S,_){return p===null||p.tag!==7?(p=zn(m,g.mode,S,_),p.return=g,p):(p=i(p,m),p.return=g,p)}function u(g,p,m){if(typeof p=="string"&&p!==""||typeof p=="number")return p=cs(""+p,g.mode,m),p.return=g,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Qi:return m=Io(p.type,p.key,p.props,null,g.mode,m),m.ref=Br(g,null,p),m.return=g,m;case Qn:return p=ds(p,g.mode,m),p.return=g,p;case Ht:var S=p._init;return u(g,S(p._payload),m)}if(Kr(p)||Or(p))return p=zn(p,g.mode,m,null),p.return=g,p;io(g,p)}return null}function h(g,p,m,S){var _=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return _!==null?null:a(g,p,""+m,S);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Qi:return m.key===_?c(g,p,m,S):null;case Qn:return m.key===_?d(g,p,m,S):null;case Ht:return _=m._init,h(g,p,_(m._payload),S)}if(Kr(m)||Or(m))return _!==null?null:f(g,p,m,S,null);io(g,m)}return null}function v(g,p,m,S,_){if(typeof S=="string"&&S!==""||typeof S=="number")return g=g.get(m)||null,a(p,g,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Qi:return g=g.get(S.key===null?m:S.key)||null,c(p,g,S,_);case Qn:return g=g.get(S.key===null?m:S.key)||null,d(p,g,S,_);case Ht:var z=S._init;return v(g,p,m,z(S._payload),_)}if(Kr(S)||Or(S))return g=g.get(m)||null,f(p,g,S,_,null);io(p,S)}return null}function w(g,p,m,S){for(var _=null,z=null,k=p,b=p=0,D=null;k!==null&&b<m.length;b++){k.index>b?(D=k,k=null):D=k.sibling;var A=h(g,k,m[b],S);if(A===null){k===null&&(k=D);break}e&&k&&A.alternate===null&&t(g,k),p=l(A,p,b),z===null?_=A:z.sibling=A,z=A,k=D}if(b===m.length)return n(g,k),se&&wn(g,b),_;if(k===null){for(;b<m.length;b++)k=u(g,m[b],S),k!==null&&(p=l(k,p,b),z===null?_=k:z.sibling=k,z=k);return se&&wn(g,b),_}for(k=r(g,k);b<m.length;b++)D=v(k,g,b,m[b],S),D!==null&&(e&&D.alternate!==null&&k.delete(D.key===null?b:D.key),p=l(D,p,b),z===null?_=D:z.sibling=D,z=D);return e&&k.forEach(function(M){return t(g,M)}),se&&wn(g,b),_}function x(g,p,m,S){var _=Or(m);if(typeof _!="function")throw Error(E(150));if(m=_.call(m),m==null)throw Error(E(151));for(var z=_=null,k=p,b=p=0,D=null,A=m.next();k!==null&&!A.done;b++,A=m.next()){k.index>b?(D=k,k=null):D=k.sibling;var M=h(g,k,A.value,S);if(M===null){k===null&&(k=D);break}e&&k&&M.alternate===null&&t(g,k),p=l(M,p,b),z===null?_=M:z.sibling=M,z=M,k=D}if(A.done)return n(g,k),se&&wn(g,b),_;if(k===null){for(;!A.done;b++,A=m.next())A=u(g,A.value,S),A!==null&&(p=l(A,p,b),z===null?_=A:z.sibling=A,z=A);return se&&wn(g,b),_}for(k=r(g,k);!A.done;b++,A=m.next())A=v(k,g,b,A.value,S),A!==null&&(e&&A.alternate!==null&&k.delete(A.key===null?b:A.key),p=l(A,p,b),z===null?_=A:z.sibling=A,z=A);return e&&k.forEach(function(ee){return t(g,ee)}),se&&wn(g,b),_}function C(g,p,m,S){if(typeof m=="object"&&m!==null&&m.type===Gn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Qi:e:{for(var _=m.key,z=p;z!==null;){if(z.key===_){if(_=m.type,_===Gn){if(z.tag===7){n(g,z.sibling),p=i(z,m.props.children),p.return=g,g=p;break e}}else if(z.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Ht&&Rd(_)===z.type){n(g,z.sibling),p=i(z,m.props),p.ref=Br(g,z,m),p.return=g,g=p;break e}n(g,z);break}else t(g,z);z=z.sibling}m.type===Gn?(p=zn(m.props.children,g.mode,S,m.key),p.return=g,g=p):(S=Io(m.type,m.key,m.props,null,g.mode,S),S.ref=Br(g,p,m),S.return=g,g=S)}return s(g);case Qn:e:{for(z=m.key;p!==null;){if(p.key===z)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){n(g,p.sibling),p=i(p,m.children||[]),p.return=g,g=p;break e}else{n(g,p);break}else t(g,p);p=p.sibling}p=ds(m,g.mode,S),p.return=g,g=p}return s(g);case Ht:return z=m._init,C(g,p,z(m._payload),S)}if(Kr(m))return w(g,p,m,S);if(Or(m))return x(g,p,m,S);io(g,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,p!==null&&p.tag===6?(n(g,p.sibling),p=i(p,m),p.return=g,g=p):(n(g,p),p=cs(m,g.mode,S),p.return=g,g=p),s(g)):n(g,p)}return C}var gr=uf(!0),pf=uf(!1),Zo=gn(null),Jo=null,nr=null,mc=null;function gc(){mc=nr=Jo=null}function xc(e){var t=Zo.current;le(Zo),e._currentValue=t}function pa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function cr(e,t){Jo=e,mc=nr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Qe=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(mc!==e)if(e={context:e,memoizedValue:t,next:null},nr===null){if(Jo===null)throw Error(E(308));nr=e,Jo.dependencies={lanes:0,firstContext:e}}else nr=nr.next=e;return t}var Cn=null;function yc(e){Cn===null?Cn=[e]:Cn.push(e)}function ff(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,yc(t)):(n.next=i.next,i.next=n),t.interleaved=n,Lt(e,r)}function Lt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Qt=!1;function vc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ot(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ln(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Lt(e,n)}return i=r.interleaved,i===null?(t.next=t,yc(r)):(t.next=i.next,i.next=t),r.interleaved=t,Lt(e,n)}function ko(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ic(e,n)}}function Od(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?i=l=s:l=l.next=s,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function el(e,t,n,r){var i=e.updateQueue;Qt=!1;var l=i.firstBaseUpdate,s=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var c=a,d=c.next;c.next=null,s===null?l=d:s.next=d,s=c;var f=e.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==s&&(a===null?f.firstBaseUpdate=d:a.next=d,f.lastBaseUpdate=c))}if(l!==null){var u=i.baseState;s=0,f=d=c=null,a=l;do{var h=a.lane,v=a.eventTime;if((r&h)===h){f!==null&&(f=f.next={eventTime:v,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var w=e,x=a;switch(h=t,v=n,x.tag){case 1:if(w=x.payload,typeof w=="function"){u=w.call(v,u,h);break e}u=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=x.payload,h=typeof w=="function"?w.call(v,u,h):w,h==null)break e;u=ue({},u,h);break e;case 2:Qt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[a]:h.push(a))}else v={eventTime:v,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(d=f=v,c=u):f=f.next=v,s|=h;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;h=a,a=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(f===null&&(c=u),i.baseState=c,i.firstBaseUpdate=d,i.lastBaseUpdate=f,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else l===null&&(i.shared.lanes=0);An|=s,e.lanes=s,e.memoizedState=u}}function Dd(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(E(191,i));i.call(r)}}}var Mi={},zt=gn(Mi),bi=gn(Mi),Si=gn(Mi);function kn(e){if(e===Mi)throw Error(E(174));return e}function wc(e,t){switch(te(Si,t),te(bi,e),te(zt,Mi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Hs(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Hs(t,e)}le(zt),te(zt,t)}function xr(){le(zt),le(bi),le(Si)}function mf(e){kn(Si.current);var t=kn(zt.current),n=Hs(t,e.type);t!==n&&(te(bi,e),te(zt,n))}function jc(e){bi.current===e&&(le(zt),le(bi))}var ce=gn(0);function tl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var rs=[];function bc(){for(var e=0;e<rs.length;e++)rs[e]._workInProgressVersionPrimary=null;rs.length=0}var _o=qt.ReactCurrentDispatcher,is=qt.ReactCurrentBatchConfig,Tn=0,de=null,Ce=null,Ee=null,nl=!1,oi=!1,Ci=0,wm=0;function De(){throw Error(E(321))}function Sc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!wt(e[n],t[n]))return!1;return!0}function Cc(e,t,n,r,i,l){if(Tn=l,de=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_o.current=e===null||e.memoizedState===null?Cm:km,e=n(r,i),oi){l=0;do{if(oi=!1,Ci=0,25<=l)throw Error(E(301));l+=1,Ee=Ce=null,t.updateQueue=null,_o.current=_m,e=n(r,i)}while(oi)}if(_o.current=rl,t=Ce!==null&&Ce.next!==null,Tn=0,Ee=Ce=de=null,nl=!1,t)throw Error(E(300));return e}function kc(){var e=Ci!==0;return Ci=0,e}function St(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ee===null?de.memoizedState=Ee=e:Ee=Ee.next=e,Ee}function dt(){if(Ce===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Ee===null?de.memoizedState:Ee.next;if(t!==null)Ee=t,Ce=e;else{if(e===null)throw Error(E(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Ee===null?de.memoizedState=Ee=e:Ee=Ee.next=e}return Ee}function ki(e,t){return typeof t=="function"?t(e):t}function os(e){var t=dt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=Ce,i=r.baseQueue,l=n.pending;if(l!==null){if(i!==null){var s=i.next;i.next=l.next,l.next=s}r.baseQueue=i=l,n.pending=null}if(i!==null){l=i.next,r=r.baseState;var a=s=null,c=null,d=l;do{var f=d.lane;if((Tn&f)===f)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var u={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(a=c=u,s=r):c=c.next=u,de.lanes|=f,An|=f}d=d.next}while(d!==null&&d!==l);c===null?s=r:c.next=a,wt(r,t.memoizedState)||(Qe=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do l=i.lane,de.lanes|=l,An|=l,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ls(e){var t=dt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do l=e(l,s.action),s=s.next;while(s!==i);wt(l,t.memoizedState)||(Qe=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function gf(){}function xf(e,t){var n=de,r=dt(),i=t(),l=!wt(r.memoizedState,i);if(l&&(r.memoizedState=i,Qe=!0),r=r.queue,_c(wf.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||Ee!==null&&Ee.memoizedState.tag&1){if(n.flags|=2048,_i(9,vf.bind(null,n,r,i,t),void 0,null),Pe===null)throw Error(E(349));Tn&30||yf(n,t,i)}return i}function yf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=de.updateQueue,t===null?(t={lastEffect:null,stores:null},de.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vf(e,t,n,r){t.value=n,t.getSnapshot=r,jf(t)&&bf(e)}function wf(e,t,n){return n(function(){jf(t)&&bf(e)})}function jf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wt(e,n)}catch{return!0}}function bf(e){var t=Lt(e,1);t!==null&&yt(t,e,1,-1)}function Md(e){var t=St();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ki,lastRenderedState:e},t.queue=e,e=e.dispatch=Sm.bind(null,de,e),[t.memoizedState,e]}function _i(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=de.updateQueue,t===null?(t={lastEffect:null,stores:null},de.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Sf(){return dt().memoizedState}function zo(e,t,n,r){var i=St();de.flags|=e,i.memoizedState=_i(1|t,n,void 0,r===void 0?null:r)}function wl(e,t,n,r){var i=dt();r=r===void 0?null:r;var l=void 0;if(Ce!==null){var s=Ce.memoizedState;if(l=s.destroy,r!==null&&Sc(r,s.deps)){i.memoizedState=_i(t,n,l,r);return}}de.flags|=e,i.memoizedState=_i(1|t,n,l,r)}function Fd(e,t){return zo(8390656,8,e,t)}function _c(e,t){return wl(2048,8,e,t)}function Cf(e,t){return wl(4,2,e,t)}function kf(e,t){return wl(4,4,e,t)}function _f(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function zf(e,t,n){return n=n!=null?n.concat([e]):null,wl(4,4,_f.bind(null,t,e),n)}function zc(){}function Ef(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Sc(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Pf(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Sc(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function $f(e,t,n){return Tn&21?(wt(n,t)||(n=Np(),de.lanes|=n,An|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Qe=!0),e.memoizedState=n)}function jm(e,t){var n=Z;Z=n!==0&&4>n?n:4,e(!0);var r=is.transition;is.transition={};try{e(!1),t()}finally{Z=n,is.transition=r}}function If(){return dt().memoizedState}function bm(e,t,n){var r=an(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Tf(e))Af(t,n);else if(n=ff(e,t,n,r),n!==null){var i=qe();yt(n,e,r,i),Nf(n,t,r)}}function Sm(e,t,n){var r=an(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Tf(e))Af(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var s=t.lastRenderedState,a=l(s,n);if(i.hasEagerState=!0,i.eagerState=a,wt(a,s)){var c=t.interleaved;c===null?(i.next=i,yc(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}finally{}n=ff(e,t,i,r),n!==null&&(i=qe(),yt(n,e,r,i),Nf(n,t,r))}}function Tf(e){var t=e.alternate;return e===de||t!==null&&t===de}function Af(e,t){oi=nl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Nf(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ic(e,n)}}var rl={readContext:ct,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useInsertionEffect:De,useLayoutEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useMutableSource:De,useSyncExternalStore:De,useId:De,unstable_isNewReconciler:!1},Cm={readContext:ct,useCallback:function(e,t){return St().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Fd,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,zo(4194308,4,_f.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zo(4194308,4,e,t)},useInsertionEffect:function(e,t){return zo(4,2,e,t)},useMemo:function(e,t){var n=St();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=St();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=bm.bind(null,de,e),[r.memoizedState,e]},useRef:function(e){var t=St();return e={current:e},t.memoizedState=e},useState:Md,useDebugValue:zc,useDeferredValue:function(e){return St().memoizedState=e},useTransition:function(){var e=Md(!1),t=e[0];return e=jm.bind(null,e[1]),St().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=de,i=St();if(se){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),Pe===null)throw Error(E(349));Tn&30||yf(r,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,Fd(wf.bind(null,r,l,e),[e]),r.flags|=2048,_i(9,vf.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=St(),t=Pe.identifierPrefix;if(se){var n=Rt,r=Nt;n=(r&~(1<<32-xt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ci++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=wm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},km={readContext:ct,useCallback:Ef,useContext:ct,useEffect:_c,useImperativeHandle:zf,useInsertionEffect:Cf,useLayoutEffect:kf,useMemo:Pf,useReducer:os,useRef:Sf,useState:function(){return os(ki)},useDebugValue:zc,useDeferredValue:function(e){var t=dt();return $f(t,Ce.memoizedState,e)},useTransition:function(){var e=os(ki)[0],t=dt().memoizedState;return[e,t]},useMutableSource:gf,useSyncExternalStore:xf,useId:If,unstable_isNewReconciler:!1},_m={readContext:ct,useCallback:Ef,useContext:ct,useEffect:_c,useImperativeHandle:zf,useInsertionEffect:Cf,useLayoutEffect:kf,useMemo:Pf,useReducer:ls,useRef:Sf,useState:function(){return ls(ki)},useDebugValue:zc,useDeferredValue:function(e){var t=dt();return Ce===null?t.memoizedState=e:$f(t,Ce.memoizedState,e)},useTransition:function(){var e=ls(ki)[0],t=dt().memoizedState;return[e,t]},useMutableSource:gf,useSyncExternalStore:xf,useId:If,unstable_isNewReconciler:!1};function ft(e,t){if(e&&e.defaultProps){t=ue({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function fa(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var jl={isMounted:function(e){return(e=e._reactInternals)?Ln(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=qe(),i=an(e),l=Ot(r,i);l.payload=t,n!=null&&(l.callback=n),t=ln(e,l,i),t!==null&&(yt(t,e,i,r),ko(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=qe(),i=an(e),l=Ot(r,i);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=ln(e,l,i),t!==null&&(yt(t,e,i,r),ko(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=qe(),r=an(e),i=Ot(n,r);i.tag=2,t!=null&&(i.callback=t),t=ln(e,i,r),t!==null&&(yt(t,e,r,n),ko(t,e,r))}};function Ld(e,t,n,r,i,l,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,s):t.prototype&&t.prototype.isPureReactComponent?!yi(n,r)||!yi(i,l):!0}function Rf(e,t,n){var r=!1,i=fn,l=t.contextType;return typeof l=="object"&&l!==null?l=ct(l):(i=Ke(t)?$n:Le.current,r=t.contextTypes,l=(r=r!=null)?hr(e,i):fn),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=jl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=l),t}function Bd(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&jl.enqueueReplaceState(t,t.state,null)}function ha(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},vc(e);var l=t.contextType;typeof l=="object"&&l!==null?i.context=ct(l):(l=Ke(t)?$n:Le.current,i.context=hr(e,l)),i.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(fa(e,t,l,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&jl.enqueueReplaceState(i,i.state,null),el(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function yr(e,t){try{var n="",r=t;do n+=e1(r),r=r.return;while(r);var i=n}catch(l){i=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:i,digest:null}}function ss(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ma(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var zm=typeof WeakMap=="function"?WeakMap:Map;function Of(e,t,n){n=Ot(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ol||(ol=!0,ka=r),ma(e,t)},n}function Df(e,t,n){n=Ot(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){ma(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ma(e,t),typeof r!="function"&&(sn===null?sn=new Set([this]):sn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Wd(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zm;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Bm.bind(null,e,t,n),t.then(e,e))}function qd(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Vd(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ot(-1,1),t.tag=2,ln(n,t,1))),n.lanes|=1),e)}var Em=qt.ReactCurrentOwner,Qe=!1;function We(e,t,n,r){t.child=e===null?pf(t,null,n,r):gr(t,e.child,n,r)}function Ud(e,t,n,r,i){n=n.render;var l=t.ref;return cr(t,i),r=Cc(e,t,n,r,l,i),n=kc(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Bt(e,t,i)):(se&&n&&pc(t),t.flags|=1,We(e,t,r,i),t.child)}function Hd(e,t,n,r,i){if(e===null){var l=n.type;return typeof l=="function"&&!Rc(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Mf(e,t,l,r,i)):(e=Io(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&i)){var s=l.memoizedProps;if(n=n.compare,n=n!==null?n:yi,n(s,r)&&e.ref===t.ref)return Bt(e,t,i)}return t.flags|=1,e=cn(l,r),e.ref=t.ref,e.return=t,t.child=e}function Mf(e,t,n,r,i){if(e!==null){var l=e.memoizedProps;if(yi(l,r)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=r=l,(e.lanes&i)!==0)e.flags&131072&&(Qe=!0);else return t.lanes=e.lanes,Bt(e,t,i)}return ga(e,t,n,r,i)}function Ff(e,t,n){var r=t.pendingProps,i=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},te(ir,Xe),Xe|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,te(ir,Xe),Xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,te(ir,Xe),Xe|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,te(ir,Xe),Xe|=r;return We(e,t,i,n),t.child}function Lf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ga(e,t,n,r,i){var l=Ke(n)?$n:Le.current;return l=hr(t,l),cr(t,i),n=Cc(e,t,n,r,l,i),r=kc(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Bt(e,t,i)):(se&&r&&pc(t),t.flags|=1,We(e,t,n,i),t.child)}function Qd(e,t,n,r,i){if(Ke(n)){var l=!0;Ko(t)}else l=!1;if(cr(t,i),t.stateNode===null)Eo(e,t),Rf(t,n,r),ha(t,n,r,i),r=!0;else if(e===null){var s=t.stateNode,a=t.memoizedProps;s.props=a;var c=s.context,d=n.contextType;typeof d=="object"&&d!==null?d=ct(d):(d=Ke(n)?$n:Le.current,d=hr(t,d));var f=n.getDerivedStateFromProps,u=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";u||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==r||c!==d)&&Bd(t,s,r,d),Qt=!1;var h=t.memoizedState;s.state=h,el(t,r,s,i),c=t.memoizedState,a!==r||h!==c||Ge.current||Qt?(typeof f=="function"&&(fa(t,n,f,r),c=t.memoizedState),(a=Qt||Ld(t,n,a,r,h,c,d))?(u||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),s.props=r,s.state=c,s.context=d,r=a):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,hf(e,t),a=t.memoizedProps,d=t.type===t.elementType?a:ft(t.type,a),s.props=d,u=t.pendingProps,h=s.context,c=n.contextType,typeof c=="object"&&c!==null?c=ct(c):(c=Ke(n)?$n:Le.current,c=hr(t,c));var v=n.getDerivedStateFromProps;(f=typeof v=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==u||h!==c)&&Bd(t,s,r,c),Qt=!1,h=t.memoizedState,s.state=h,el(t,r,s,i);var w=t.memoizedState;a!==u||h!==w||Ge.current||Qt?(typeof v=="function"&&(fa(t,n,v,r),w=t.memoizedState),(d=Qt||Ld(t,n,d,r,h,w,c)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,w,c),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,w,c)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),s.props=r,s.state=w,s.context=c,r=d):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return xa(e,t,n,r,l,i)}function xa(e,t,n,r,i,l){Lf(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return i&&Td(t,n,!1),Bt(e,t,l);r=t.stateNode,Em.current=t;var a=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=gr(t,e.child,null,l),t.child=gr(t,null,a,l)):We(e,t,a,l),t.memoizedState=r.state,i&&Td(t,n,!0),t.child}function Bf(e){var t=e.stateNode;t.pendingContext?Id(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Id(e,t.context,!1),wc(e,t.containerInfo)}function Gd(e,t,n,r,i){return mr(),hc(i),t.flags|=256,We(e,t,n,r),t.child}var ya={dehydrated:null,treeContext:null,retryLane:0};function va(e){return{baseLanes:e,cachePool:null,transitions:null}}function Wf(e,t,n){var r=t.pendingProps,i=ce.current,l=!1,s=(t.flags&128)!==0,a;if((a=s)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),te(ce,i&1),e===null)return ua(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,l?(r=t.mode,l=t.child,s={mode:"hidden",children:s},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=s):l=Cl(s,r,0,null),e=zn(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=va(n),t.memoizedState=ya,e):Ec(t,s));if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return Pm(e,t,s,r,a,i,n);if(l){l=r.fallback,s=t.mode,i=e.child,a=i.sibling;var c={mode:"hidden",children:r.children};return!(s&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=cn(i,c),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?l=cn(a,l):(l=zn(l,s,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,s=e.child.memoizedState,s=s===null?va(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},l.memoizedState=s,l.childLanes=e.childLanes&~n,t.memoizedState=ya,r}return l=e.child,e=l.sibling,r=cn(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ec(e,t){return t=Cl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function oo(e,t,n,r){return r!==null&&hc(r),gr(t,e.child,null,n),e=Ec(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Pm(e,t,n,r,i,l,s){if(n)return t.flags&256?(t.flags&=-257,r=ss(Error(E(422))),oo(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,i=t.mode,r=Cl({mode:"visible",children:r.children},i,0,null),l=zn(l,i,s,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&gr(t,e.child,null,s),t.child.memoizedState=va(s),t.memoizedState=ya,l);if(!(t.mode&1))return oo(e,t,s,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,l=Error(E(419)),r=ss(l,r,void 0),oo(e,t,s,r)}if(a=(s&e.childLanes)!==0,Qe||a){if(r=Pe,r!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|s)?0:i,i!==0&&i!==l.retryLane&&(l.retryLane=i,Lt(e,i),yt(r,e,i,-1))}return Nc(),r=ss(Error(E(421))),oo(e,t,s,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Wm.bind(null,e),i._reactRetry=t,null):(e=l.treeContext,Ze=on(i.nextSibling),Je=t,se=!0,gt=null,e!==null&&(ot[lt++]=Nt,ot[lt++]=Rt,ot[lt++]=In,Nt=e.id,Rt=e.overflow,In=t),t=Ec(t,r.children),t.flags|=4096,t)}function Kd(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),pa(e.return,t,n)}function as(e,t,n,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=i)}function qf(e,t,n){var r=t.pendingProps,i=r.revealOrder,l=r.tail;if(We(e,t,r.children,n),r=ce.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Kd(e,n,t);else if(e.tag===19)Kd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(te(ce,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&tl(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),as(t,!1,i,n,l);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&tl(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}as(t,!0,n,null,l);break;case"together":as(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Eo(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Bt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),An|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=cn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=cn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function $m(e,t,n){switch(t.tag){case 3:Bf(t),mr();break;case 5:mf(t);break;case 1:Ke(t.type)&&Ko(t);break;case 4:wc(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;te(Zo,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(te(ce,ce.current&1),t.flags|=128,null):n&t.child.childLanes?Wf(e,t,n):(te(ce,ce.current&1),e=Bt(e,t,n),e!==null?e.sibling:null);te(ce,ce.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return qf(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),te(ce,ce.current),r)break;return null;case 22:case 23:return t.lanes=0,Ff(e,t,n)}return Bt(e,t,n)}var Vf,wa,Uf,Hf;Vf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};wa=function(){};Uf=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,kn(zt.current);var l=null;switch(n){case"input":i=Ws(e,i),r=Ws(e,r),l=[];break;case"select":i=ue({},i,{value:void 0}),r=ue({},r,{value:void 0}),l=[];break;case"textarea":i=Us(e,i),r=Us(e,r),l=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Qo)}Qs(n,r);var s;n=null;for(d in i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&i[d]!=null)if(d==="style"){var a=i[d];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(ui.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in r){var c=r[d];if(a=i!=null?i[d]:void 0,r.hasOwnProperty(d)&&c!==a&&(c!=null||a!=null))if(d==="style")if(a){for(s in a)!a.hasOwnProperty(s)||c&&c.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in c)c.hasOwnProperty(s)&&a[s]!==c[s]&&(n||(n={}),n[s]=c[s])}else n||(l||(l=[]),l.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(l=l||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(l=l||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(ui.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&re("scroll",e),l||a===c||(l=[])):(l=l||[]).push(d,c))}n&&(l=l||[]).push("style",n);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Hf=function(e,t,n,r){n!==r&&(t.flags|=4)};function Wr(e,t){if(!se)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Im(e,t,n){var r=t.pendingProps;switch(fc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return Ke(t.type)&&Go(),Me(t),null;case 3:return r=t.stateNode,xr(),le(Ge),le(Le),bc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ro(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,gt!==null&&(Ea(gt),gt=null))),wa(e,t),Me(t),null;case 5:jc(t);var i=kn(Si.current);if(n=t.type,e!==null&&t.stateNode!=null)Uf(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(E(166));return Me(t),null}if(e=kn(zt.current),ro(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Ct]=t,r[ji]=l,e=(t.mode&1)!==0,n){case"dialog":re("cancel",r),re("close",r);break;case"iframe":case"object":case"embed":re("load",r);break;case"video":case"audio":for(i=0;i<Xr.length;i++)re(Xr[i],r);break;case"source":re("error",r);break;case"img":case"image":case"link":re("error",r),re("load",r);break;case"details":re("toggle",r);break;case"input":id(r,l),re("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},re("invalid",r);break;case"textarea":ld(r,l),re("invalid",r)}Qs(n,l),i=null;for(var s in l)if(l.hasOwnProperty(s)){var a=l[s];s==="children"?typeof a=="string"?r.textContent!==a&&(l.suppressHydrationWarning!==!0&&no(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(l.suppressHydrationWarning!==!0&&no(r.textContent,a,e),i=["children",""+a]):ui.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&re("scroll",r)}switch(n){case"input":Gi(r),od(r,l,!0);break;case"textarea":Gi(r),sd(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Qo)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=vp(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Ct]=t,e[ji]=r,Vf(e,t,!1,!1),t.stateNode=e;e:{switch(s=Gs(n,r),n){case"dialog":re("cancel",e),re("close",e),i=r;break;case"iframe":case"object":case"embed":re("load",e),i=r;break;case"video":case"audio":for(i=0;i<Xr.length;i++)re(Xr[i],e);i=r;break;case"source":re("error",e),i=r;break;case"img":case"image":case"link":re("error",e),re("load",e),i=r;break;case"details":re("toggle",e),i=r;break;case"input":id(e,r),i=Ws(e,r),re("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=ue({},r,{value:void 0}),re("invalid",e);break;case"textarea":ld(e,r),i=Us(e,r),re("invalid",e);break;default:i=r}Qs(n,i),a=i;for(l in a)if(a.hasOwnProperty(l)){var c=a[l];l==="style"?bp(e,c):l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&wp(e,c)):l==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&pi(e,c):typeof c=="number"&&pi(e,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(ui.hasOwnProperty(l)?c!=null&&l==="onScroll"&&re("scroll",e):c!=null&&Za(e,l,c,s))}switch(n){case"input":Gi(e),od(e,r,!1);break;case"textarea":Gi(e),sd(e);break;case"option":r.value!=null&&e.setAttribute("value",""+pn(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?or(e,!!r.multiple,l,!1):r.defaultValue!=null&&or(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Qo)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Me(t),null;case 6:if(e&&t.stateNode!=null)Hf(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(E(166));if(n=kn(Si.current),kn(zt.current),ro(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ct]=t,(l=r.nodeValue!==n)&&(e=Je,e!==null))switch(e.tag){case 3:no(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&no(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ct]=t,t.stateNode=r}return Me(t),null;case 13:if(le(ce),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(se&&Ze!==null&&t.mode&1&&!(t.flags&128))df(),mr(),t.flags|=98560,l=!1;else if(l=ro(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(E(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(E(317));l[Ct]=t}else mr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),l=!1}else gt!==null&&(Ea(gt),gt=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ce.current&1?ze===0&&(ze=3):Nc())),t.updateQueue!==null&&(t.flags|=4),Me(t),null);case 4:return xr(),wa(e,t),e===null&&vi(t.stateNode.containerInfo),Me(t),null;case 10:return xc(t.type._context),Me(t),null;case 17:return Ke(t.type)&&Go(),Me(t),null;case 19:if(le(ce),l=t.memoizedState,l===null)return Me(t),null;if(r=(t.flags&128)!==0,s=l.rendering,s===null)if(r)Wr(l,!1);else{if(ze!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=tl(e),s!==null){for(t.flags|=128,Wr(l,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,s=l.alternate,s===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=s.childLanes,l.lanes=s.lanes,l.child=s.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=s.memoizedProps,l.memoizedState=s.memoizedState,l.updateQueue=s.updateQueue,l.type=s.type,e=s.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return te(ce,ce.current&1|2),t.child}e=e.sibling}l.tail!==null&&ge()>vr&&(t.flags|=128,r=!0,Wr(l,!1),t.lanes=4194304)}else{if(!r)if(e=tl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Wr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!s.alternate&&!se)return Me(t),null}else 2*ge()-l.renderingStartTime>vr&&n!==1073741824&&(t.flags|=128,r=!0,Wr(l,!1),t.lanes=4194304);l.isBackwards?(s.sibling=t.child,t.child=s):(n=l.last,n!==null?n.sibling=s:t.child=s,l.last=s)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ge(),t.sibling=null,n=ce.current,te(ce,r?n&1|2:n&1),t):(Me(t),null);case 22:case 23:return Ac(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Xe&1073741824&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),null;case 24:return null;case 25:return null}throw Error(E(156,t.tag))}function Tm(e,t){switch(fc(t),t.tag){case 1:return Ke(t.type)&&Go(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xr(),le(Ge),le(Le),bc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return jc(t),null;case 13:if(le(ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return le(ce),null;case 4:return xr(),null;case 10:return xc(t.type._context),null;case 22:case 23:return Ac(),null;case 24:return null;default:return null}}var lo=!1,Fe=!1,Am=typeof WeakSet=="function"?WeakSet:Set,T=null;function rr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){fe(e,t,r)}else n.current=null}function ja(e,t,n){try{n()}catch(r){fe(e,t,r)}}var Yd=!1;function Nm(e,t){if(ia=Vo,e=Yp(),uc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var s=0,a=-1,c=-1,d=0,f=0,u=e,h=null;t:for(;;){for(var v;u!==n||i!==0&&u.nodeType!==3||(a=s+i),u!==l||r!==0&&u.nodeType!==3||(c=s+r),u.nodeType===3&&(s+=u.nodeValue.length),(v=u.firstChild)!==null;)h=u,u=v;for(;;){if(u===e)break t;if(h===n&&++d===i&&(a=s),h===l&&++f===r&&(c=s),(v=u.nextSibling)!==null)break;u=h,h=u.parentNode}u=v}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(oa={focusedElem:e,selectionRange:n},Vo=!1,T=t;T!==null;)if(t=T,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,T=e;else for(;T!==null;){t=T;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var x=w.memoizedProps,C=w.memoizedState,g=t.stateNode,p=g.getSnapshotBeforeUpdate(t.elementType===t.type?x:ft(t.type,x),C);g.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(S){fe(t,t.return,S)}if(e=t.sibling,e!==null){e.return=t.return,T=e;break}T=t.return}return w=Yd,Yd=!1,w}function li(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var l=i.destroy;i.destroy=void 0,l!==void 0&&ja(t,n,l)}i=i.next}while(i!==r)}}function bl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ba(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Qf(e){var t=e.alternate;t!==null&&(e.alternate=null,Qf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ct],delete t[ji],delete t[aa],delete t[gm],delete t[xm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Gf(e){return e.tag===5||e.tag===3||e.tag===4}function Xd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Gf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Sa(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qo));else if(r!==4&&(e=e.child,e!==null))for(Sa(e,t,n),e=e.sibling;e!==null;)Sa(e,t,n),e=e.sibling}function Ca(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ca(e,t,n),e=e.sibling;e!==null;)Ca(e,t,n),e=e.sibling}var Ie=null,ht=!1;function Vt(e,t,n){for(n=n.child;n!==null;)Kf(e,t,n),n=n.sibling}function Kf(e,t,n){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(hl,n)}catch{}switch(n.tag){case 5:Fe||rr(n,t);case 6:var r=Ie,i=ht;Ie=null,Vt(e,t,n),Ie=r,ht=i,Ie!==null&&(ht?(e=Ie,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ie.removeChild(n.stateNode));break;case 18:Ie!==null&&(ht?(e=Ie,n=n.stateNode,e.nodeType===8?ts(e.parentNode,n):e.nodeType===1&&ts(e,n),gi(e)):ts(Ie,n.stateNode));break;case 4:r=Ie,i=ht,Ie=n.stateNode.containerInfo,ht=!0,Vt(e,t,n),Ie=r,ht=i;break;case 0:case 11:case 14:case 15:if(!Fe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var l=i,s=l.destroy;l=l.tag,s!==void 0&&(l&2||l&4)&&ja(n,t,s),i=i.next}while(i!==r)}Vt(e,t,n);break;case 1:if(!Fe&&(rr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){fe(n,t,a)}Vt(e,t,n);break;case 21:Vt(e,t,n);break;case 22:n.mode&1?(Fe=(r=Fe)||n.memoizedState!==null,Vt(e,t,n),Fe=r):Vt(e,t,n);break;default:Vt(e,t,n)}}function Zd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Am),t.forEach(function(r){var i=qm.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function pt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var l=e,s=t,a=s;e:for(;a!==null;){switch(a.tag){case 5:Ie=a.stateNode,ht=!1;break e;case 3:Ie=a.stateNode.containerInfo,ht=!0;break e;case 4:Ie=a.stateNode.containerInfo,ht=!0;break e}a=a.return}if(Ie===null)throw Error(E(160));Kf(l,s,i),Ie=null,ht=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(d){fe(i,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Yf(t,e),t=t.sibling}function Yf(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(pt(t,e),bt(e),r&4){try{li(3,e,e.return),bl(3,e)}catch(x){fe(e,e.return,x)}try{li(5,e,e.return)}catch(x){fe(e,e.return,x)}}break;case 1:pt(t,e),bt(e),r&512&&n!==null&&rr(n,n.return);break;case 5:if(pt(t,e),bt(e),r&512&&n!==null&&rr(n,n.return),e.flags&32){var i=e.stateNode;try{pi(i,"")}catch(x){fe(e,e.return,x)}}if(r&4&&(i=e.stateNode,i!=null)){var l=e.memoizedProps,s=n!==null?n.memoizedProps:l,a=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{a==="input"&&l.type==="radio"&&l.name!=null&&xp(i,l),Gs(a,s);var d=Gs(a,l);for(s=0;s<c.length;s+=2){var f=c[s],u=c[s+1];f==="style"?bp(i,u):f==="dangerouslySetInnerHTML"?wp(i,u):f==="children"?pi(i,u):Za(i,f,u,d)}switch(a){case"input":qs(i,l);break;case"textarea":yp(i,l);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!l.multiple;var v=l.value;v!=null?or(i,!!l.multiple,v,!1):h!==!!l.multiple&&(l.defaultValue!=null?or(i,!!l.multiple,l.defaultValue,!0):or(i,!!l.multiple,l.multiple?[]:"",!1))}i[ji]=l}catch(x){fe(e,e.return,x)}}break;case 6:if(pt(t,e),bt(e),r&4){if(e.stateNode===null)throw Error(E(162));i=e.stateNode,l=e.memoizedProps;try{i.nodeValue=l}catch(x){fe(e,e.return,x)}}break;case 3:if(pt(t,e),bt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{gi(t.containerInfo)}catch(x){fe(e,e.return,x)}break;case 4:pt(t,e),bt(e);break;case 13:pt(t,e),bt(e),i=e.child,i.flags&8192&&(l=i.memoizedState!==null,i.stateNode.isHidden=l,!l||i.alternate!==null&&i.alternate.memoizedState!==null||(Ic=ge())),r&4&&Zd(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(Fe=(d=Fe)||f,pt(t,e),Fe=d):pt(t,e),bt(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!f&&e.mode&1)for(T=e,f=e.child;f!==null;){for(u=T=f;T!==null;){switch(h=T,v=h.child,h.tag){case 0:case 11:case 14:case 15:li(4,h,h.return);break;case 1:rr(h,h.return);var w=h.stateNode;if(typeof w.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(x){fe(r,n,x)}}break;case 5:rr(h,h.return);break;case 22:if(h.memoizedState!==null){eu(u);continue}}v!==null?(v.return=h,T=v):eu(u)}f=f.sibling}e:for(f=null,u=e;;){if(u.tag===5){if(f===null){f=u;try{i=u.stateNode,d?(l=i.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(a=u.stateNode,c=u.memoizedProps.style,s=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=jp("display",s))}catch(x){fe(e,e.return,x)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(x){fe(e,e.return,x)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:pt(t,e),bt(e),r&4&&Zd(e);break;case 21:break;default:pt(t,e),bt(e)}}function bt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Gf(n)){var r=n;break e}n=n.return}throw Error(E(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(pi(i,""),r.flags&=-33);var l=Xd(e);Ca(e,l,i);break;case 3:case 4:var s=r.stateNode.containerInfo,a=Xd(e);Sa(e,a,s);break;default:throw Error(E(161))}}catch(c){fe(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Rm(e,t,n){T=e,Xf(e)}function Xf(e,t,n){for(var r=(e.mode&1)!==0;T!==null;){var i=T,l=i.child;if(i.tag===22&&r){var s=i.memoizedState!==null||lo;if(!s){var a=i.alternate,c=a!==null&&a.memoizedState!==null||Fe;a=lo;var d=Fe;if(lo=s,(Fe=c)&&!d)for(T=i;T!==null;)s=T,c=s.child,s.tag===22&&s.memoizedState!==null?tu(i):c!==null?(c.return=s,T=c):tu(i);for(;l!==null;)T=l,Xf(l),l=l.sibling;T=i,lo=a,Fe=d}Jd(e)}else i.subtreeFlags&8772&&l!==null?(l.return=i,T=l):Jd(e)}}function Jd(e){for(;T!==null;){var t=T;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Fe||bl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Fe)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:ft(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Dd(t,l,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Dd(t,s,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&gi(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}Fe||t.flags&512&&ba(t)}catch(h){fe(t,t.return,h)}}if(t===e){T=null;break}if(n=t.sibling,n!==null){n.return=t.return,T=n;break}T=t.return}}function eu(e){for(;T!==null;){var t=T;if(t===e){T=null;break}var n=t.sibling;if(n!==null){n.return=t.return,T=n;break}T=t.return}}function tu(e){for(;T!==null;){var t=T;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{bl(4,t)}catch(c){fe(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(c){fe(t,i,c)}}var l=t.return;try{ba(t)}catch(c){fe(t,l,c)}break;case 5:var s=t.return;try{ba(t)}catch(c){fe(t,s,c)}}}catch(c){fe(t,t.return,c)}if(t===e){T=null;break}var a=t.sibling;if(a!==null){a.return=t.return,T=a;break}T=t.return}}var Om=Math.ceil,il=qt.ReactCurrentDispatcher,Pc=qt.ReactCurrentOwner,at=qt.ReactCurrentBatchConfig,Y=0,Pe=null,we=null,Ae=0,Xe=0,ir=gn(0),ze=0,zi=null,An=0,Sl=0,$c=0,si=null,He=null,Ic=0,vr=1/0,It=null,ol=!1,ka=null,sn=null,so=!1,Zt=null,ll=0,ai=0,_a=null,Po=-1,$o=0;function qe(){return Y&6?ge():Po!==-1?Po:Po=ge()}function an(e){return e.mode&1?Y&2&&Ae!==0?Ae&-Ae:vm.transition!==null?($o===0&&($o=Np()),$o):(e=Z,e!==0||(e=window.event,e=e===void 0?16:Bp(e.type)),e):1}function yt(e,t,n,r){if(50<ai)throw ai=0,_a=null,Error(E(185));Ri(e,n,r),(!(Y&2)||e!==Pe)&&(e===Pe&&(!(Y&2)&&(Sl|=n),ze===4&&Kt(e,Ae)),Ye(e,r),n===1&&Y===0&&!(t.mode&1)&&(vr=ge()+500,vl&&xn()))}function Ye(e,t){var n=e.callbackNode;v1(e,t);var r=qo(e,e===Pe?Ae:0);if(r===0)n!==null&&dd(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&dd(n),t===1)e.tag===0?ym(nu.bind(null,e)):sf(nu.bind(null,e)),hm(function(){!(Y&6)&&xn()}),n=null;else{switch(Rp(r)){case 1:n=rc;break;case 4:n=Tp;break;case 16:n=Wo;break;case 536870912:n=Ap;break;default:n=Wo}n=oh(n,Zf.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Zf(e,t){if(Po=-1,$o=0,Y&6)throw Error(E(327));var n=e.callbackNode;if(dr()&&e.callbackNode!==n)return null;var r=qo(e,e===Pe?Ae:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=sl(e,r);else{t=r;var i=Y;Y|=2;var l=eh();(Pe!==e||Ae!==t)&&(It=null,vr=ge()+500,_n(e,t));do try{Fm();break}catch(a){Jf(e,a)}while(!0);gc(),il.current=l,Y=i,we!==null?t=0:(Pe=null,Ae=0,t=ze)}if(t!==0){if(t===2&&(i=Js(e),i!==0&&(r=i,t=za(e,i))),t===1)throw n=zi,_n(e,0),Kt(e,r),Ye(e,ge()),n;if(t===6)Kt(e,r);else{if(i=e.current.alternate,!(r&30)&&!Dm(i)&&(t=sl(e,r),t===2&&(l=Js(e),l!==0&&(r=l,t=za(e,l))),t===1))throw n=zi,_n(e,0),Kt(e,r),Ye(e,ge()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(E(345));case 2:jn(e,He,It);break;case 3:if(Kt(e,r),(r&130023424)===r&&(t=Ic+500-ge(),10<t)){if(qo(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){qe(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=sa(jn.bind(null,e,He,It),t);break}jn(e,He,It);break;case 4:if(Kt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var s=31-xt(r);l=1<<s,s=t[s],s>i&&(i=s),r&=~l}if(r=i,r=ge()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Om(r/1960))-r,10<r){e.timeoutHandle=sa(jn.bind(null,e,He,It),r);break}jn(e,He,It);break;case 5:jn(e,He,It);break;default:throw Error(E(329))}}}return Ye(e,ge()),e.callbackNode===n?Zf.bind(null,e):null}function za(e,t){var n=si;return e.current.memoizedState.isDehydrated&&(_n(e,t).flags|=256),e=sl(e,t),e!==2&&(t=He,He=n,t!==null&&Ea(t)),e}function Ea(e){He===null?He=e:He.push.apply(He,e)}function Dm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],l=i.getSnapshot;i=i.value;try{if(!wt(l(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Kt(e,t){for(t&=~$c,t&=~Sl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-xt(t),r=1<<n;e[n]=-1,t&=~r}}function nu(e){if(Y&6)throw Error(E(327));dr();var t=qo(e,0);if(!(t&1))return Ye(e,ge()),null;var n=sl(e,t);if(e.tag!==0&&n===2){var r=Js(e);r!==0&&(t=r,n=za(e,r))}if(n===1)throw n=zi,_n(e,0),Kt(e,t),Ye(e,ge()),n;if(n===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,jn(e,He,It),Ye(e,ge()),null}function Tc(e,t){var n=Y;Y|=1;try{return e(t)}finally{Y=n,Y===0&&(vr=ge()+500,vl&&xn())}}function Nn(e){Zt!==null&&Zt.tag===0&&!(Y&6)&&dr();var t=Y;Y|=1;var n=at.transition,r=Z;try{if(at.transition=null,Z=1,e)return e()}finally{Z=r,at.transition=n,Y=t,!(Y&6)&&xn()}}function Ac(){Xe=ir.current,le(ir)}function _n(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,fm(n)),we!==null)for(n=we.return;n!==null;){var r=n;switch(fc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Go();break;case 3:xr(),le(Ge),le(Le),bc();break;case 5:jc(r);break;case 4:xr();break;case 13:le(ce);break;case 19:le(ce);break;case 10:xc(r.type._context);break;case 22:case 23:Ac()}n=n.return}if(Pe=e,we=e=cn(e.current,null),Ae=Xe=t,ze=0,zi=null,$c=Sl=An=0,He=si=null,Cn!==null){for(t=0;t<Cn.length;t++)if(n=Cn[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,l=n.pending;if(l!==null){var s=l.next;l.next=i,r.next=s}n.pending=r}Cn=null}return e}function Jf(e,t){do{var n=we;try{if(gc(),_o.current=rl,nl){for(var r=de.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}nl=!1}if(Tn=0,Ee=Ce=de=null,oi=!1,Ci=0,Pc.current=null,n===null||n.return===null){ze=1,zi=t,we=null;break}e:{var l=e,s=n.return,a=n,c=t;if(t=Ae,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,f=a,u=f.tag;if(!(f.mode&1)&&(u===0||u===11||u===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var v=qd(s);if(v!==null){v.flags&=-257,Vd(v,s,a,l,t),v.mode&1&&Wd(l,d,t),t=v,c=d;var w=t.updateQueue;if(w===null){var x=new Set;x.add(c),t.updateQueue=x}else w.add(c);break e}else{if(!(t&1)){Wd(l,d,t),Nc();break e}c=Error(E(426))}}else if(se&&a.mode&1){var C=qd(s);if(C!==null){!(C.flags&65536)&&(C.flags|=256),Vd(C,s,a,l,t),hc(yr(c,a));break e}}l=c=yr(c,a),ze!==4&&(ze=2),si===null?si=[l]:si.push(l),l=s;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var g=Of(l,c,t);Od(l,g);break e;case 1:a=c;var p=l.type,m=l.stateNode;if(!(l.flags&128)&&(typeof p.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(sn===null||!sn.has(m)))){l.flags|=65536,t&=-t,l.lanes|=t;var S=Df(l,a,t);Od(l,S);break e}}l=l.return}while(l!==null)}nh(n)}catch(_){t=_,we===n&&n!==null&&(we=n=n.return);continue}break}while(!0)}function eh(){var e=il.current;return il.current=rl,e===null?rl:e}function Nc(){(ze===0||ze===3||ze===2)&&(ze=4),Pe===null||!(An&268435455)&&!(Sl&268435455)||Kt(Pe,Ae)}function sl(e,t){var n=Y;Y|=2;var r=eh();(Pe!==e||Ae!==t)&&(It=null,_n(e,t));do try{Mm();break}catch(i){Jf(e,i)}while(!0);if(gc(),Y=n,il.current=r,we!==null)throw Error(E(261));return Pe=null,Ae=0,ze}function Mm(){for(;we!==null;)th(we)}function Fm(){for(;we!==null&&!d1();)th(we)}function th(e){var t=ih(e.alternate,e,Xe);e.memoizedProps=e.pendingProps,t===null?nh(e):we=t,Pc.current=null}function nh(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Tm(n,t),n!==null){n.flags&=32767,we=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ze=6,we=null;return}}else if(n=Im(n,t,Xe),n!==null){we=n;return}if(t=t.sibling,t!==null){we=t;return}we=t=e}while(t!==null);ze===0&&(ze=5)}function jn(e,t,n){var r=Z,i=at.transition;try{at.transition=null,Z=1,Lm(e,t,n,r)}finally{at.transition=i,Z=r}return null}function Lm(e,t,n,r){do dr();while(Zt!==null);if(Y&6)throw Error(E(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(w1(e,l),e===Pe&&(we=Pe=null,Ae=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||so||(so=!0,oh(Wo,function(){return dr(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=at.transition,at.transition=null;var s=Z;Z=1;var a=Y;Y|=4,Pc.current=null,Nm(e,n),Yf(n,e),lm(oa),Vo=!!ia,oa=ia=null,e.current=n,Rm(n),u1(),Y=a,Z=s,at.transition=l}else e.current=n;if(so&&(so=!1,Zt=e,ll=i),l=e.pendingLanes,l===0&&(sn=null),h1(n.stateNode),Ye(e,ge()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ol)throw ol=!1,e=ka,ka=null,e;return ll&1&&e.tag!==0&&dr(),l=e.pendingLanes,l&1?e===_a?ai++:(ai=0,_a=e):ai=0,xn(),null}function dr(){if(Zt!==null){var e=Rp(ll),t=at.transition,n=Z;try{if(at.transition=null,Z=16>e?16:e,Zt===null)var r=!1;else{if(e=Zt,Zt=null,ll=0,Y&6)throw Error(E(331));var i=Y;for(Y|=4,T=e.current;T!==null;){var l=T,s=l.child;if(T.flags&16){var a=l.deletions;if(a!==null){for(var c=0;c<a.length;c++){var d=a[c];for(T=d;T!==null;){var f=T;switch(f.tag){case 0:case 11:case 15:li(8,f,l)}var u=f.child;if(u!==null)u.return=f,T=u;else for(;T!==null;){f=T;var h=f.sibling,v=f.return;if(Qf(f),f===d){T=null;break}if(h!==null){h.return=v,T=h;break}T=v}}}var w=l.alternate;if(w!==null){var x=w.child;if(x!==null){w.child=null;do{var C=x.sibling;x.sibling=null,x=C}while(x!==null)}}T=l}}if(l.subtreeFlags&2064&&s!==null)s.return=l,T=s;else e:for(;T!==null;){if(l=T,l.flags&2048)switch(l.tag){case 0:case 11:case 15:li(9,l,l.return)}var g=l.sibling;if(g!==null){g.return=l.return,T=g;break e}T=l.return}}var p=e.current;for(T=p;T!==null;){s=T;var m=s.child;if(s.subtreeFlags&2064&&m!==null)m.return=s,T=m;else e:for(s=p;T!==null;){if(a=T,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bl(9,a)}}catch(_){fe(a,a.return,_)}if(a===s){T=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,T=S;break e}T=a.return}}if(Y=i,xn(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(hl,e)}catch{}r=!0}return r}finally{Z=n,at.transition=t}}return!1}function ru(e,t,n){t=yr(n,t),t=Of(e,t,1),e=ln(e,t,1),t=qe(),e!==null&&(Ri(e,1,t),Ye(e,t))}function fe(e,t,n){if(e.tag===3)ru(e,e,n);else for(;t!==null;){if(t.tag===3){ru(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(sn===null||!sn.has(r))){e=yr(n,e),e=Df(t,e,1),t=ln(t,e,1),e=qe(),t!==null&&(Ri(t,1,e),Ye(t,e));break}}t=t.return}}function Bm(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=qe(),e.pingedLanes|=e.suspendedLanes&n,Pe===e&&(Ae&n)===n&&(ze===4||ze===3&&(Ae&130023424)===Ae&&500>ge()-Ic?_n(e,0):$c|=n),Ye(e,t)}function rh(e,t){t===0&&(e.mode&1?(t=Xi,Xi<<=1,!(Xi&130023424)&&(Xi=4194304)):t=1);var n=qe();e=Lt(e,t),e!==null&&(Ri(e,t,n),Ye(e,n))}function Wm(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),rh(e,n)}function qm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(t),rh(e,n)}var ih;ih=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ge.current)Qe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Qe=!1,$m(e,t,n);Qe=!!(e.flags&131072)}else Qe=!1,se&&t.flags&1048576&&af(t,Xo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Eo(e,t),e=t.pendingProps;var i=hr(t,Le.current);cr(t,n),i=Cc(null,t,r,e,i,n);var l=kc();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ke(r)?(l=!0,Ko(t)):l=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,vc(t),i.updater=jl,t.stateNode=i,i._reactInternals=t,ha(t,r,e,n),t=xa(null,t,r,!0,l,n)):(t.tag=0,se&&l&&pc(t),We(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Eo(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Um(r),e=ft(r,e),i){case 0:t=ga(null,t,r,e,n);break e;case 1:t=Qd(null,t,r,e,n);break e;case 11:t=Ud(null,t,r,e,n);break e;case 14:t=Hd(null,t,r,ft(r.type,e),n);break e}throw Error(E(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ft(r,i),ga(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ft(r,i),Qd(e,t,r,i,n);case 3:e:{if(Bf(t),e===null)throw Error(E(387));r=t.pendingProps,l=t.memoizedState,i=l.element,hf(e,t),el(t,r,null,n);var s=t.memoizedState;if(r=s.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){i=yr(Error(E(423)),t),t=Gd(e,t,r,n,i);break e}else if(r!==i){i=yr(Error(E(424)),t),t=Gd(e,t,r,n,i);break e}else for(Ze=on(t.stateNode.containerInfo.firstChild),Je=t,se=!0,gt=null,n=pf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(mr(),r===i){t=Bt(e,t,n);break e}We(e,t,r,n)}t=t.child}return t;case 5:return mf(t),e===null&&ua(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,s=i.children,la(r,i)?s=null:l!==null&&la(r,l)&&(t.flags|=32),Lf(e,t),We(e,t,s,n),t.child;case 6:return e===null&&ua(t),null;case 13:return Wf(e,t,n);case 4:return wc(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=gr(t,null,r,n):We(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ft(r,i),Ud(e,t,r,i,n);case 7:return We(e,t,t.pendingProps,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,l=t.memoizedProps,s=i.value,te(Zo,r._currentValue),r._currentValue=s,l!==null)if(wt(l.value,s)){if(l.children===i.children&&!Ge.current){t=Bt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var a=l.dependencies;if(a!==null){s=l.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(l.tag===1){c=Ot(-1,n&-n),c.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?c.next=c:(c.next=f.next,f.next=c),d.pending=c}}l.lanes|=n,c=l.alternate,c!==null&&(c.lanes|=n),pa(l.return,n,t),a.lanes|=n;break}c=c.next}}else if(l.tag===10)s=l.type===t.type?null:l.child;else if(l.tag===18){if(s=l.return,s===null)throw Error(E(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),pa(s,n,t),s=l.sibling}else s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===t){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}We(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,cr(t,n),i=ct(i),r=r(i),t.flags|=1,We(e,t,r,n),t.child;case 14:return r=t.type,i=ft(r,t.pendingProps),i=ft(r.type,i),Hd(e,t,r,i,n);case 15:return Mf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ft(r,i),Eo(e,t),t.tag=1,Ke(r)?(e=!0,Ko(t)):e=!1,cr(t,n),Rf(t,r,i),ha(t,r,i,n),xa(null,t,r,!0,e,n);case 19:return qf(e,t,n);case 22:return Ff(e,t,n)}throw Error(E(156,t.tag))};function oh(e,t){return Ip(e,t)}function Vm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function st(e,t,n,r){return new Vm(e,t,n,r)}function Rc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Um(e){if(typeof e=="function")return Rc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ec)return 11;if(e===tc)return 14}return 2}function cn(e,t){var n=e.alternate;return n===null?(n=st(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Io(e,t,n,r,i,l){var s=2;if(r=e,typeof e=="function")Rc(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Gn:return zn(n.children,i,l,t);case Ja:s=8,i|=8;break;case Ms:return e=st(12,n,t,i|2),e.elementType=Ms,e.lanes=l,e;case Fs:return e=st(13,n,t,i),e.elementType=Fs,e.lanes=l,e;case Ls:return e=st(19,n,t,i),e.elementType=Ls,e.lanes=l,e;case hp:return Cl(n,i,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case pp:s=10;break e;case fp:s=9;break e;case ec:s=11;break e;case tc:s=14;break e;case Ht:s=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return t=st(s,n,t,i),t.elementType=e,t.type=r,t.lanes=l,t}function zn(e,t,n,r){return e=st(7,e,r,t),e.lanes=n,e}function Cl(e,t,n,r){return e=st(22,e,r,t),e.elementType=hp,e.lanes=n,e.stateNode={isHidden:!1},e}function cs(e,t,n){return e=st(6,e,null,t),e.lanes=n,e}function ds(e,t,n){return t=st(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Hm(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vl(0),this.expirationTimes=Vl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Oc(e,t,n,r,i,l,s,a,c){return e=new Hm(e,t,n,a,c),t===1?(t=1,l===!0&&(t|=8)):t=0,l=st(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vc(l),e}function Qm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function lh(e){if(!e)return fn;e=e._reactInternals;e:{if(Ln(e)!==e||e.tag!==1)throw Error(E(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ke(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(E(171))}if(e.tag===1){var n=e.type;if(Ke(n))return lf(e,n,t)}return t}function sh(e,t,n,r,i,l,s,a,c){return e=Oc(n,r,!0,e,i,l,s,a,c),e.context=lh(null),n=e.current,r=qe(),i=an(n),l=Ot(r,i),l.callback=t??null,ln(n,l,i),e.current.lanes=i,Ri(e,i,r),Ye(e,r),e}function kl(e,t,n,r){var i=t.current,l=qe(),s=an(i);return n=lh(n),t.context===null?t.context=n:t.pendingContext=n,t=Ot(l,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ln(i,t,s),e!==null&&(yt(e,i,s,l),ko(e,i,s)),s}function al(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function iu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Dc(e,t){iu(e,t),(e=e.alternate)&&iu(e,t)}function Gm(){return null}var ah=typeof reportError=="function"?reportError:function(e){console.error(e)};function Mc(e){this._internalRoot=e}_l.prototype.render=Mc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));kl(e,t,null,null)};_l.prototype.unmount=Mc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Nn(function(){kl(null,e,null,null)}),t[Ft]=null}};function _l(e){this._internalRoot=e}_l.prototype.unstable_scheduleHydration=function(e){if(e){var t=Mp();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gt.length&&t!==0&&t<Gt[n].priority;n++);Gt.splice(n,0,e),n===0&&Lp(e)}};function Fc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ou(){}function Km(e,t,n,r,i){if(i){if(typeof r=="function"){var l=r;r=function(){var d=al(s);l.call(d)}}var s=sh(t,r,e,0,null,!1,!1,"",ou);return e._reactRootContainer=s,e[Ft]=s.current,vi(e.nodeType===8?e.parentNode:e),Nn(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var d=al(c);a.call(d)}}var c=Oc(e,0,!1,null,null,!1,!1,"",ou);return e._reactRootContainer=c,e[Ft]=c.current,vi(e.nodeType===8?e.parentNode:e),Nn(function(){kl(t,c,n,r)}),c}function El(e,t,n,r,i){var l=n._reactRootContainer;if(l){var s=l;if(typeof i=="function"){var a=i;i=function(){var c=al(s);a.call(c)}}kl(t,s,e,i)}else s=Km(n,t,e,i,r);return al(s)}Op=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Yr(t.pendingLanes);n!==0&&(ic(t,n|1),Ye(t,ge()),!(Y&6)&&(vr=ge()+500,xn()))}break;case 13:Nn(function(){var r=Lt(e,1);if(r!==null){var i=qe();yt(r,e,1,i)}}),Dc(e,1)}};oc=function(e){if(e.tag===13){var t=Lt(e,134217728);if(t!==null){var n=qe();yt(t,e,134217728,n)}Dc(e,134217728)}};Dp=function(e){if(e.tag===13){var t=an(e),n=Lt(e,t);if(n!==null){var r=qe();yt(n,e,t,r)}Dc(e,t)}};Mp=function(){return Z};Fp=function(e,t){var n=Z;try{return Z=e,t()}finally{Z=n}};Ys=function(e,t,n){switch(t){case"input":if(qs(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=yl(r);if(!i)throw Error(E(90));gp(r),qs(r,i)}}}break;case"textarea":yp(e,n);break;case"select":t=n.value,t!=null&&or(e,!!n.multiple,t,!1)}};kp=Tc;_p=Nn;var Ym={usingClientEntryPoint:!1,Events:[Di,Zn,yl,Sp,Cp,Tc]},qr={findFiberByHostInstance:Sn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Xm={bundleType:qr.bundleType,version:qr.version,rendererPackageName:qr.rendererPackageName,rendererConfig:qr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:qt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Pp(e),e===null?null:e.stateNode},findFiberByHostInstance:qr.findFiberByHostInstance||Gm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ao=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ao.isDisabled&&ao.supportsFiber)try{hl=ao.inject(Xm),_t=ao}catch{}}tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ym;tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fc(t))throw Error(E(200));return Qm(e,t,null,n)};tt.createRoot=function(e,t){if(!Fc(e))throw Error(E(299));var n=!1,r="",i=ah;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Oc(e,1,!1,null,null,n,!1,r,i),e[Ft]=t.current,vi(e.nodeType===8?e.parentNode:e),new Mc(t)};tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=Pp(t),e=e===null?null:e.stateNode,e};tt.flushSync=function(e){return Nn(e)};tt.hydrate=function(e,t,n){if(!zl(t))throw Error(E(200));return El(null,e,t,!0,n)};tt.hydrateRoot=function(e,t,n){if(!Fc(e))throw Error(E(405));var r=n!=null&&n.hydratedSources||null,i=!1,l="",s=ah;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=sh(t,null,e,1,n??null,i,!1,l,s),e[Ft]=t.current,vi(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new _l(t)};tt.render=function(e,t,n){if(!zl(t))throw Error(E(200));return El(null,e,t,!1,n)};tt.unmountComponentAtNode=function(e){if(!zl(e))throw Error(E(40));return e._reactRootContainer?(Nn(function(){El(null,null,e,!1,function(){e._reactRootContainer=null,e[Ft]=null})}),!0):!1};tt.unstable_batchedUpdates=Tc;tt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!zl(n))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return El(e,t,n,!1,r)};tt.version="18.3.1-next-f1338f8080-20240426";function ch(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ch)}catch(e){console.error(e)}}ch(),ap.exports=tt;var Pa=ap.exports,lu=Pa;Os.createRoot=lu.createRoot,Os.hydrateRoot=lu.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ei(){return Ei=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ei.apply(null,arguments)}var Jt;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Jt||(Jt={}));const su="popstate";function Zm(e){e===void 0&&(e={});function t(r,i){let{pathname:l,search:s,hash:a}=r.location;return $a("",{pathname:l,search:s,hash:a},i.state&&i.state.usr||null,i.state&&i.state.key||"default")}function n(r,i){return typeof i=="string"?i:uh(i)}return eg(t,n,null,e)}function je(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function dh(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Jm(){return Math.random().toString(36).substr(2,8)}function au(e,t){return{usr:e.state,key:e.key,idx:t}}function $a(e,t,n,r){return n===void 0&&(n=null),Ei({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Er(t):t,{state:n,key:t&&t.key||r||Jm()})}function uh(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Er(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function eg(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:l=!1}=r,s=i.history,a=Jt.Pop,c=null,d=f();d==null&&(d=0,s.replaceState(Ei({},s.state,{idx:d}),""));function f(){return(s.state||{idx:null}).idx}function u(){a=Jt.Pop;let C=f(),g=C==null?null:C-d;d=C,c&&c({action:a,location:x.location,delta:g})}function h(C,g){a=Jt.Push;let p=$a(x.location,C,g);d=f()+1;let m=au(p,d),S=x.createHref(p);try{s.pushState(m,"",S)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;i.location.assign(S)}l&&c&&c({action:a,location:x.location,delta:1})}function v(C,g){a=Jt.Replace;let p=$a(x.location,C,g);d=f();let m=au(p,d),S=x.createHref(p);s.replaceState(m,"",S),l&&c&&c({action:a,location:x.location,delta:0})}function w(C){let g=i.location.origin!=="null"?i.location.origin:i.location.href,p=typeof C=="string"?C:uh(C);return p=p.replace(/ $/,"%20"),je(g,"No window.location.(origin|href) available to create URL for href: "+p),new URL(p,g)}let x={get action(){return a},get location(){return e(i,s)},listen(C){if(c)throw new Error("A history only accepts one active listener");return i.addEventListener(su,u),c=C,()=>{i.removeEventListener(su,u),c=null}},createHref(C){return t(i,C)},createURL:w,encodeLocation(C){let g=w(C);return{pathname:g.pathname,search:g.search,hash:g.hash}},push:h,replace:v,go(C){return s.go(C)}};return x}var cu;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(cu||(cu={}));function tg(e,t,n){return n===void 0&&(n="/"),ng(e,t,n)}function ng(e,t,n,r){let i=typeof t=="string"?Er(t):t,l=hh(i.pathname||"/",n);if(l==null)return null;let s=ph(e);rg(s);let a=null,c=mg(l);for(let d=0;a==null&&d<s.length;++d)a=pg(s[d],c);return a}function ph(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let i=(l,s,a)=>{let c={relativePath:a===void 0?l.path||"":a,caseSensitive:l.caseSensitive===!0,childrenIndex:s,route:l};c.relativePath.startsWith("/")&&(je(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let d=En([r,c.relativePath]),f=n.concat(c);l.children&&l.children.length>0&&(je(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),ph(l.children,t,f,d)),!(l.path==null&&!l.index)&&t.push({path:d,score:dg(d,l.index),routesMeta:f})};return e.forEach((l,s)=>{var a;if(l.path===""||!((a=l.path)!=null&&a.includes("?")))i(l,s);else for(let c of fh(l.path))i(l,s,c)}),t}function fh(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,i=n.endsWith("?"),l=n.replace(/\?$/,"");if(r.length===0)return i?[l,""]:[l];let s=fh(r.join("/")),a=[];return a.push(...s.map(c=>c===""?l:[l,c].join("/"))),i&&a.push(...s),a.map(c=>e.startsWith("/")&&c===""?"/":c)}function rg(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:ug(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const ig=/^:[\w-]+$/,og=3,lg=2,sg=1,ag=10,cg=-2,du=e=>e==="*";function dg(e,t){let n=e.split("/"),r=n.length;return n.some(du)&&(r+=cg),t&&(r+=lg),n.filter(i=>!du(i)).reduce((i,l)=>i+(ig.test(l)?og:l===""?sg:ag),r)}function ug(e,t){return e.length===t.length&&e.slice(0,-1).every((r,i)=>r===t[i])?e[e.length-1]-t[t.length-1]:0}function pg(e,t,n){let{routesMeta:r}=e,i={},l="/",s=[];for(let a=0;a<r.length;++a){let c=r[a],d=a===r.length-1,f=l==="/"?t:t.slice(l.length)||"/",u=fg({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},f),h=c.route;if(!u)return null;Object.assign(i,u.params),s.push({params:i,pathname:En([l,u.pathname]),pathnameBase:yg(En([l,u.pathnameBase])),route:h}),u.pathnameBase!=="/"&&(l=En([l,u.pathnameBase]))}return s}function fg(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=hg(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let l=i[0],s=l.replace(/(.)\/+$/,"$1"),a=i.slice(1);return{params:r.reduce((d,f,u)=>{let{paramName:h,isOptional:v}=f;if(h==="*"){let x=a[u]||"";s=l.slice(0,l.length-x.length).replace(/(.)\/+$/,"$1")}const w=a[u];return v&&!w?d[h]=void 0:d[h]=(w||"").replace(/%2F/g,"/"),d},{}),pathname:l,pathnameBase:s,pattern:e}}function hg(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),dh(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,a,c)=>(r.push({paramName:a,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,t?void 0:"i"),r]}function mg(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return dh(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function hh(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function gg(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:i=""}=typeof e=="string"?Er(e):e,l;return n?(n=xh(n),n.startsWith("/")?l=uu(n.substring(1),"/"):l=uu(n,t)):l=t,{pathname:l,search:vg(r),hash:wg(i)}}function uu(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?n.length>1&&n.pop():i!=="."&&n.push(i)}),n.length>1?n.join("/"):"/"}function us(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function xg(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function mh(e,t){let n=xg(e);return t?n.map((r,i)=>i===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function gh(e,t,n,r){r===void 0&&(r=!1);let i;typeof e=="string"?i=Er(e):(i=Ei({},e),je(!i.pathname||!i.pathname.includes("?"),us("?","pathname","search",i)),je(!i.pathname||!i.pathname.includes("#"),us("#","pathname","hash",i)),je(!i.search||!i.search.includes("#"),us("#","search","hash",i)));let l=e===""||i.pathname==="",s=l?"/":i.pathname,a;if(s==null)a=n;else{let u=t.length-1;if(!r&&s.startsWith("..")){let h=s.split("/");for(;h[0]==="..";)h.shift(),u-=1;i.pathname=h.join("/")}a=u>=0?t[u]:"/"}let c=gg(i,a),d=s&&s!=="/"&&s.endsWith("/"),f=(l||s===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||f)&&(c.pathname+="/"),c}const xh=e=>e.replace(/\/\/+/g,"/"),En=e=>xh(e.join("/")),yg=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),vg=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,wg=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function jg(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const yh=["post","put","patch","delete"];new Set(yh);const bg=["get",...yh];new Set(bg);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Pi(){return Pi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Pi.apply(null,arguments)}const Lc=y.createContext(null),Sg=y.createContext(null),Fi=y.createContext(null),Pl=y.createContext(null),Bn=y.createContext({outlet:null,matches:[],isDataRoute:!1}),vh=y.createContext(null);function Li(){return y.useContext(Pl)!=null}function Pr(){return Li()||je(!1),y.useContext(Pl).location}function wh(e){y.useContext(Fi).static||y.useLayoutEffect(e)}function $r(){let{isDataRoute:e}=y.useContext(Bn);return e?Og():Cg()}function Cg(){Li()||je(!1);let e=y.useContext(Lc),{basename:t,future:n,navigator:r}=y.useContext(Fi),{matches:i}=y.useContext(Bn),{pathname:l}=Pr(),s=JSON.stringify(mh(i,n.v7_relativeSplatPath)),a=y.useRef(!1);return wh(()=>{a.current=!0}),y.useCallback(function(d,f){if(f===void 0&&(f={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let u=gh(d,JSON.parse(s),l,f.relative==="path");e==null&&t!=="/"&&(u.pathname=u.pathname==="/"?t:En([t,u.pathname])),(f.replace?r.replace:r.push)(u,f.state,f)},[t,r,s,l,e])}function kg(e,t){return _g(e,t)}function _g(e,t,n,r){Li()||je(!1);let{navigator:i}=y.useContext(Fi),{matches:l}=y.useContext(Bn),s=l[l.length-1],a=s?s.params:{};s&&s.pathname;let c=s?s.pathnameBase:"/";s&&s.route;let d=Pr(),f;if(t){var u;let C=typeof t=="string"?Er(t):t;c==="/"||(u=C.pathname)!=null&&u.startsWith(c)||je(!1),f=C}else f=d;let h=f.pathname||"/",v=h;if(c!=="/"){let C=c.replace(/^\//,"").split("/");v="/"+h.replace(/^\//,"").split("/").slice(C.length).join("/")}let w=tg(e,{pathname:v}),x=Ig(w&&w.map(C=>Object.assign({},C,{params:Object.assign({},a,C.params),pathname:En([c,i.encodeLocation?i.encodeLocation(C.pathname).pathname:C.pathname]),pathnameBase:C.pathnameBase==="/"?c:En([c,i.encodeLocation?i.encodeLocation(C.pathnameBase).pathname:C.pathnameBase])})),l,n,r);return t&&x?y.createElement(Pl.Provider,{value:{location:Pi({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:Jt.Pop}},x):x}function zg(){let e=Rg(),t=jg(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return y.createElement(y.Fragment,null,y.createElement("h2",null,"Unexpected Application Error!"),y.createElement("h3",{style:{fontStyle:"italic"}},t),n?y.createElement("pre",{style:i},n):null,null)}const Eg=y.createElement(zg,null);class Pg extends y.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?y.createElement(Bn.Provider,{value:this.props.routeContext},y.createElement(vh.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function $g(e){let{routeContext:t,match:n,children:r}=e,i=y.useContext(Lc);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),y.createElement(Bn.Provider,{value:t},r)}function Ig(e,t,n,r){var i;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var l;if(!n)return null;if(n.errors)e=n.matches;else if((l=r)!=null&&l.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let s=e,a=(i=n)==null?void 0:i.errors;if(a!=null){let f=s.findIndex(u=>u.route.id&&(a==null?void 0:a[u.route.id])!==void 0);f>=0||je(!1),s=s.slice(0,Math.min(s.length,f+1))}let c=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let f=0;f<s.length;f++){let u=s[f];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(d=f),u.route.id){let{loaderData:h,errors:v}=n,w=u.route.loader&&h[u.route.id]===void 0&&(!v||v[u.route.id]===void 0);if(u.route.lazy||w){c=!0,d>=0?s=s.slice(0,d+1):s=[s[0]];break}}}return s.reduceRight((f,u,h)=>{let v,w=!1,x=null,C=null;n&&(v=a&&u.route.id?a[u.route.id]:void 0,x=u.route.errorElement||Eg,c&&(d<0&&h===0?(Dg("route-fallback"),w=!0,C=null):d===h&&(w=!0,C=u.route.hydrateFallbackElement||null)));let g=t.concat(s.slice(0,h+1)),p=()=>{let m;return v?m=x:w?m=C:u.route.Component?m=y.createElement(u.route.Component,null):u.route.element?m=u.route.element:m=f,y.createElement($g,{match:u,routeContext:{outlet:f,matches:g,isDataRoute:n!=null},children:m})};return n&&(u.route.ErrorBoundary||u.route.errorElement||h===0)?y.createElement(Pg,{location:n.location,revalidation:n.revalidation,component:x,error:v,children:p(),routeContext:{outlet:null,matches:g,isDataRoute:!0}}):p()},null)}var jh=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(jh||{}),bh=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(bh||{});function Tg(e){let t=y.useContext(Lc);return t||je(!1),t}function Ag(e){let t=y.useContext(Sg);return t||je(!1),t}function Ng(e){let t=y.useContext(Bn);return t||je(!1),t}function Sh(e){let t=Ng(),n=t.matches[t.matches.length-1];return n.route.id||je(!1),n.route.id}function Rg(){var e;let t=y.useContext(vh),n=Ag(),r=Sh();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function Og(){let{router:e}=Tg(jh.UseNavigateStable),t=Sh(bh.UseNavigateStable),n=y.useRef(!1);return wh(()=>{n.current=!0}),y.useCallback(function(i,l){l===void 0&&(l={}),n.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,Pi({fromRouteId:t},l)))},[e,t])}const pu={};function Dg(e,t,n){pu[e]||(pu[e]=!0)}function Mg(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function fu(e){let{to:t,replace:n,state:r,relative:i}=e;Li()||je(!1);let{future:l,static:s}=y.useContext(Fi),{matches:a}=y.useContext(Bn),{pathname:c}=Pr(),d=$r(),f=gh(t,mh(a,l.v7_relativeSplatPath),c,i==="path"),u=JSON.stringify(f);return y.useEffect(()=>d(JSON.parse(u),{replace:n,state:r,relative:i}),[d,u,i,n,r]),null}function K(e){je(!1)}function Fg(e){let{basename:t="/",children:n=null,location:r,navigationType:i=Jt.Pop,navigator:l,static:s=!1,future:a}=e;Li()&&je(!1);let c=t.replace(/^\/*/,"/"),d=y.useMemo(()=>({basename:c,navigator:l,static:s,future:Pi({v7_relativeSplatPath:!1},a)}),[c,a,l,s]);typeof r=="string"&&(r=Er(r));let{pathname:f="/",search:u="",hash:h="",state:v=null,key:w="default"}=r,x=y.useMemo(()=>{let C=hh(f,c);return C==null?null:{location:{pathname:C,search:u,hash:h,state:v,key:w},navigationType:i}},[c,f,u,h,v,w,i]);return x==null?null:y.createElement(Fi.Provider,{value:d},y.createElement(Pl.Provider,{children:n,value:x}))}function Lg(e){let{children:t,location:n}=e;return kg(Ia(t),n)}new Promise(()=>{});function Ia(e,t){t===void 0&&(t=[]);let n=[];return y.Children.forEach(e,(r,i)=>{if(!y.isValidElement(r))return;let l=[...t,i];if(r.type===y.Fragment){n.push.apply(n,Ia(r.props.children,l));return}r.type!==K&&je(!1),!r.props.index||!r.props.children||je(!1);let s={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(s.children=Ia(r.props.children,l)),n.push(s)}),n}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const Bg="6";try{window.__reactRouterVersion=Bg}catch{}const Wg="startTransition",hu=B0[Wg];function qg(e){let{basename:t,children:n,future:r,window:i}=e,l=y.useRef();l.current==null&&(l.current=Zm({window:i,v5Compat:!0}));let s=l.current,[a,c]=y.useState({action:s.action,location:s.location}),{v7_startTransition:d}=r||{},f=y.useCallback(u=>{d&&hu?hu(()=>c(u)):c(u)},[c,d]);return y.useLayoutEffect(()=>s.listen(f),[s,f]),y.useEffect(()=>Mg(r),[r]),y.createElement(Fg,{basename:t,children:n,location:a.location,navigationType:a.action,navigator:s,future:r})}var mu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(mu||(mu={}));var gu;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(gu||(gu={}));var ie="-ms-",ci="-moz-",X="-webkit-",Ch="comm",$l="rule",Bc="decl",Vg="@import",Ug="@namespace",kh="@keyframes",Hg="@layer",_h=Math.abs,Wc=String.fromCharCode,Ta=Object.assign;function Qg(e,t){return ke(e,0)^45?(((t<<2^ke(e,0))<<2^ke(e,1))<<2^ke(e,2))<<2^ke(e,3):0}function zh(e){return e.trim()}function Tt(e,t){return(e=t.exec(e))?e[0]:e}function W(e,t,n){return e.replace(t,n)}function To(e,t,n){return e.indexOf(t,n)}function ke(e,t){return e.charCodeAt(t)|0}function Rn(e,t,n){return e.slice(t,n)}function mt(e){return e.length}function Eh(e){return e.length}function Zr(e,t){return t.push(e),e}function Gg(e,t){return e.map(t).join("")}function xu(e,t){return e.filter(function(n){return!Tt(n,t)})}var Il=1,wr=1,Ph=0,ut=0,ye=0,Ir="";function Tl(e,t,n,r,i,l,s,a){return{value:e,root:t,parent:n,type:r,props:i,children:l,line:Il,column:wr,length:s,return:"",siblings:a}}function Ut(e,t){return Ta(Tl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function qn(e){for(;e.root;)e=Ut(e.root,{children:[e]});Zr(e,e.siblings)}function Kg(){return ye}function Yg(){return ye=ut>0?ke(Ir,--ut):0,wr--,ye===10&&(wr=1,Il--),ye}function vt(){return ye=ut<Ph?ke(Ir,ut++):0,wr++,ye===10&&(wr=1,Il++),ye}function en(){return ke(Ir,ut)}function Ao(){return ut}function Al(e,t){return Rn(Ir,e,t)}function $i(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Xg(e){return Il=wr=1,Ph=mt(Ir=e),ut=0,[]}function Zg(e){return Ir="",e}function ps(e){return zh(Al(ut-1,Aa(e===91?e+2:e===40?e+1:e)))}function Jg(e){for(;(ye=en())&&ye<33;)vt();return $i(e)>2||$i(ye)>3?"":" "}function ex(e,t){for(;--t&&vt()&&!(ye<48||ye>102||ye>57&&ye<65||ye>70&&ye<97););return Al(e,Ao()+(t<6&&en()==32&&vt()==32))}function Aa(e){for(;vt();)switch(ye){case e:return ut;case 34:case 39:e!==34&&e!==39&&Aa(ye);break;case 40:e===41&&Aa(e);break;case 92:vt();break}return ut}function tx(e,t){for(;vt()&&e+ye!==57;)if(e+ye===84&&en()===47)break;return"/*"+Al(t,ut-1)+"*"+Wc(e===47?e:vt())}function nx(e){for(;!$i(en());)vt();return Al(e,ut)}function rx(e){return Zg(No("",null,null,null,[""],e=Xg(e),0,[0],e))}function No(e,t,n,r,i,l,s,a,c){for(var d=0,f=0,u=s,h=0,v=0,w=0,x=1,C=1,g=1,p=0,m="",S=i,_=l,z=r,k=m;C;)switch(w=p,p=vt()){case 40:if(w!=108&&ke(k,u-1)==58){To(k+=W(ps(p),"&","&\f"),"&\f",_h(d?a[d-1]:0))!=-1&&(g=-1);break}case 34:case 39:case 91:k+=ps(p);break;case 9:case 10:case 13:case 32:k+=Jg(w);break;case 92:k+=ex(Ao()-1,7);continue;case 47:switch(en()){case 42:case 47:Zr(ix(tx(vt(),Ao()),t,n,c),c),($i(w||1)==5||$i(en()||1)==5)&&mt(k)&&Rn(k,-1,void 0)!==" "&&(k+=" ");break;default:k+="/"}break;case 123*x:a[d++]=mt(k)*g;case 125*x:case 59:case 0:switch(p){case 0:case 125:C=0;case 59+f:g==-1&&(k=W(k,/\f/g,"")),v>0&&(mt(k)-u||x===0&&w===47)&&Zr(v>32?vu(k+";",r,n,u-1,c):vu(W(k," ","")+";",r,n,u-2,c),c);break;case 59:k+=";";default:if(Zr(z=yu(k,t,n,d,f,i,a,m,S=[],_=[],u,l),l),p===123)if(f===0)No(k,t,z,z,S,l,u,a,_);else{switch(h){case 99:if(ke(k,3)===110)break;case 108:if(ke(k,2)===97)break;default:f=0;case 100:case 109:case 115:}f?No(e,z,z,r&&Zr(yu(e,z,z,0,0,i,a,m,i,S=[],u,_),_),i,_,u,a,r?S:_):No(k,z,z,z,[""],_,0,a,_)}}d=f=v=0,x=g=1,m=k="",u=s;break;case 58:u=1+mt(k),v=w;default:if(x<1){if(p==123)--x;else if(p==125&&x++==0&&Yg()==125)continue}switch(k+=Wc(p),p*x){case 38:g=f>0?1:(k+="\f",-1);break;case 44:a[d++]=(mt(k)-1)*g,g=1;break;case 64:en()===45&&(k+=ps(vt())),h=en(),f=u=mt(m=k+=nx(Ao())),p++;break;case 45:w===45&&mt(k)==2&&(x=0)}}return l}function yu(e,t,n,r,i,l,s,a,c,d,f,u){for(var h=i-1,v=i===0?l:[""],w=Eh(v),x=0,C=0,g=0;x<r;++x)for(var p=0,m=Rn(e,h+1,h=_h(C=s[x])),S=e;p<w;++p)(S=zh(C>0?v[p]+" "+m:W(m,/&\f/g,v[p])))&&(c[g++]=S);return Tl(e,t,n,i===0?$l:a,c,d,f,u)}function ix(e,t,n,r){return Tl(e,t,n,Ch,Wc(Kg()),Rn(e,2,-2),0,r)}function vu(e,t,n,r,i){return Tl(e,t,n,Bc,Rn(e,0,r),Rn(e,r+1,-1),r,i)}function $h(e,t,n){switch(Qg(e,t)){case 5103:return X+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return X+e+e;case 4855:return X+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ci+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return X+e+ci+e+ie+e+e;case 5936:switch(ke(e,t+11)){case 114:return X+e+ie+W(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return X+e+ie+W(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return X+e+ie+W(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return X+e+ie+e+e;case 6165:return X+e+ie+"flex-"+e+e;case 5187:return X+e+W(e,/(\w+).+(:[^]+)/,X+"box-$1$2"+ie+"flex-$1$2")+e;case 5443:return X+e+ie+"flex-item-"+W(e,/flex-|-self/g,"")+(Tt(e,/flex-|baseline/)?"":ie+"grid-row-"+W(e,/flex-|-self/g,""))+e;case 4675:return X+e+ie+"flex-line-pack"+W(e,/align-content|flex-|-self/g,"")+e;case 5548:return X+e+ie+W(e,"shrink","negative")+e;case 5292:return X+e+ie+W(e,"basis","preferred-size")+e;case 6060:return X+"box-"+W(e,"-grow","")+X+e+ie+W(e,"grow","positive")+e;case 4554:return X+W(e,/([^-])(transform)/g,"$1"+X+"$2")+e;case 6187:return W(W(W(e,/(zoom-|grab)/,X+"$1"),/(image-set)/,X+"$1"),e,"")+e;case 5495:case 3959:return W(e,/(image-set\([^]*)/,X+"$1$`$1");case 4968:return W(W(e,/(.+:)(flex-)?(.*)/,X+"box-pack:$3"+ie+"flex-pack:$3"),/space-between/,"justify")+X+e+e;case 4200:if(!Tt(e,/flex-|baseline/))return ie+"grid-column-align"+Rn(e,t)+e;break;case 2592:case 3360:return ie+W(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,i){return t=i,Tt(r.props,/grid-\w+-end/)})?~To(e+(n=n[t].value),"span",0)?e:ie+W(e,"-start","")+e+ie+"grid-row-span:"+(~To(n,"span",0)?Tt(n,/\d+/):+Tt(n,/\d+/)-+Tt(e,/\d+/))+";":ie+W(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return Tt(r.props,/grid-\w+-start/)})?e:ie+W(W(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return W(e,/(.+)-inline(.+)/,X+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(mt(e)-1-t>6)switch(ke(e,t+1)){case 109:if(ke(e,t+4)!==45)break;case 102:return W(e,/(.+:)(.+)-([^]+)/,"$1"+X+"$2-$3$1"+ci+(ke(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~To(e,"stretch",0)?$h(W(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return W(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,i,l,s,a,c,d){return ie+i+":"+l+d+(s?ie+i+"-span:"+(a?c:+c-+l)+d:"")+e});case 4949:if(ke(e,t+6)===121)return W(e,":",":"+X)+e;break;case 6444:switch(ke(e,ke(e,14)===45?18:11)){case 120:return W(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+X+(ke(e,14)===45?"inline-":"")+"box$3$1"+X+"$2$3$1"+ie+"$2box$3")+e;case 100:return W(e,":",":"+ie)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return W(e,"scroll-","scroll-snap-")+e}return e}function cl(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function ox(e,t,n,r){switch(e.type){case Hg:if(e.children.length)break;case Vg:case Ug:case Bc:return e.return=e.return||e.value;case Ch:return"";case kh:return e.return=e.value+"{"+cl(e.children,r)+"}";case $l:if(!mt(e.value=e.props.join(",")))return""}return mt(n=cl(e.children,r))?e.return=e.value+"{"+n+"}":""}function lx(e){var t=Eh(e);return function(n,r,i,l){for(var s="",a=0;a<t;a++)s+=e[a](n,r,i,l)||"";return s}}function sx(e){return function(t){t.root||(t=t.return)&&e(t)}}function ax(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Bc:e.return=$h(e.value,e.length,n);return;case kh:return cl([Ut(e,{value:W(e.value,"@","@"+X)})],r);case $l:if(e.length)return Gg(n=e.props,function(i){switch(Tt(i,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":qn(Ut(e,{props:[W(i,/:(read-\w+)/,":"+ci+"$1")]})),qn(Ut(e,{props:[i]})),Ta(e,{props:xu(n,r)});break;case"::placeholder":qn(Ut(e,{props:[W(i,/:(plac\w+)/,":"+X+"input-$1")]})),qn(Ut(e,{props:[W(i,/:(plac\w+)/,":"+ci+"$1")]})),qn(Ut(e,{props:[W(i,/:(plac\w+)/,ie+"input-$1")]})),qn(Ut(e,{props:[i]})),Ta(e,{props:xu(n,r)});break}return""})}}var ur={};function hn(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}var fs,hs;const jr=typeof process<"u"&&ur!==void 0&&(ur.REACT_APP_SC_ATTR||ur.SC_ATTR)||"data-styled",Ih="active",Th="data-styled-version",Nl="6.7.0",qc=`/*!sc*/
`,di=typeof window<"u"&&typeof document<"u";if(!ve.createContext)throw hn(19);function wu(e){if(typeof process<"u"&&ur!==void 0){const t=ur[e];if(t!==void 0&&t!=="")return t!=="false"}}const cx=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(hs=(fs=wu("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&fs!==void 0?fs:wu("SC_DISABLE_SPEEDY"))!==null&&hs!==void 0?hs:typeof process<"u"&&ur!==void 0&&!1),dx="sc-keyframes-",ux={};let Ro=new Map,dl=new Map,Oo=1;const co=e=>{if(Ro.has(e))return Ro.get(e);for(;dl.has(Oo);)Oo++;const t=Oo++;return Ro.set(e,t),dl.set(t,e),t},px=e=>dl.get(e),fx=(e,t)=>{Oo=t+1,Ro.set(e,t),dl.set(t,e)},Vc=Object.freeze([]),br=Object.freeze({});function Ah(e,t,n=br){return e.theme!==n.theme&&e.theme||t||n.theme}const hx=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,mx=/(^-|-$)/g;function Nh(e){return e.replace(hx,"-").replace(mx,"")}const gx=/(a)(d)/gi,ju=e=>String.fromCharCode(e+(e>25?39:97));function Rh(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=ju(t%52)+n;return(ju(t%52)+n).replace(gx,"$1-$2")}const Na=5381,Pn=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},Oh=e=>Pn(Na,e);function Dh(e){return Rh(Oh(e)>>>0)}function xx(e){return e.displayName||e.name||"Component"}function Ra(e){return typeof e=="string"&&!0}function yx(e){return Ra(e)?`styled.${e}`:`Styled(${xx(e)})`}const Mh=Symbol.for("react.memo"),vx=Symbol.for("react.forward_ref"),wx={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},jx={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Fh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},bx={[vx]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Mh]:Fh};function bu(e){return("type"in(t=e)&&t.type.$$typeof)===Mh?Fh:"$$typeof"in e?bx[e.$$typeof]:wx;var t}const Sx=Object.defineProperty,Cx=Object.getOwnPropertyNames,kx=Object.getOwnPropertySymbols,_x=Object.getOwnPropertyDescriptor,zx=Object.getPrototypeOf,Ex=Object.prototype;function Lh(e,t,n){if(typeof t!="string"){const r=zx(t);r&&r!==Ex&&Lh(e,r,n);const i=Cx(t).concat(kx(t)),l=bu(e),s=bu(t);for(let a=0;a<i.length;++a){const c=i[a];if(!(c in jx||n&&n[c]||s&&c in s||l&&c in l)){const d=_x(t,c);try{Sx(e,c,d)}catch{}}}}return e}function Tr(e){return typeof e=="function"}const Px=Symbol.for("react.forward_ref");function $x(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===Px&&(Oa(e)||e.styledComponentId===!0)}function Oa(e){const t=e.styledComponentId;return typeof t=="string"&&t.length>0}function Jr(e,t){return e&&t?e+" "+t:e||t||""}function Da(e,t){return e.join("")}function Ii(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Ma(e,t,n=!1){if(!n&&!Ii(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Ma(e[r],t[r]);else if(Ii(t))for(const r in t)e[r]=Ma(e[r],t[r]);return e}function Bh(e,t){Object.defineProperty(e,"toString",{value:t})}const Ix=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const i=this.groupSizes,l=i.length;let s=l;for(;e>=s;)if(s<<=1,s<0)throw hn(16,`${e}`);this.groupSizes=new Uint32Array(s),this.groupSizes.set(i),this.length=s;for(let a=l;a<s;a++)this.groupSizes[a]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,l=t.length;i<l;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let i=n;i<r;i++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let l=r;l<i;l++)t+=this.tag.getRule(l)+qc;return t}},Tx=`style[${jr}][${Th}="${Nl}"]`,Ax=new RegExp(`^${jr}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Su=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Fa=e=>{if(!e)return document;if(Su(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(Su(t))return t}return document},Nx=(e,t,n)=>{const r=n.split(",");let i;for(let l=0,s=r.length;l<s;l++)(i=r[l])&&e.registerName(t,i)},Rx=(e,t)=>{var n;const r=((n=t.textContent)!==null&&n!==void 0?n:"").split(qc),i=[];for(let l=0,s=r.length;l<s;l++){const a=r[l].trim();if(!a)continue;const c=a.match(Ax);if(c){const d=0|parseInt(c[1],10),f=c[2];d!==0&&(fx(f,d),Nx(e,f,c[3]),e.getTag().insertRules(d,i)),i.length=0}else i.push(a)}},ms=e=>{const n=Fa(e.options.target).querySelectorAll(Tx);for(let r=0,i=n.length;r<i;r++){const l=n[r];l&&l.getAttribute(jr)!==Ih&&(Rx(e,l),l.parentNode&&l.parentNode.removeChild(l))}};let Vr=!1;function Ox(){if(Vr!==!1)return Vr;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Vr=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return Vr=t.getAttribute("content")||void 0}return Vr=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Wh=(e,t)=>{if(typeof document>"u")throw hn(20);const n=document.head,r=e||n,i=document.createElement("style"),l=(c=>{const d=Array.from(c.querySelectorAll(`style[${jr}]`));return d[d.length-1]})(r),s=l!==void 0?l.nextSibling:null;i.setAttribute(jr,Ih),i.setAttribute(Th,Nl);const a=t||Ox();return a&&i.setAttribute("nonce",a),r.insertBefore(i,s),i},Dx=class{constructor(t,n){this.element=Wh(t,n),this.element.appendChild(document.createTextNode("")),this.sheet=(r=>{var i;if(r.sheet)return r.sheet;const l=(i=r.getRootNode().styleSheets)!==null&&i!==void 0?i:document.styleSheets;for(let s=0,a=l.length;s<a;s++){const c=l[s];if(c.ownerNode===r)return c}throw hn(17)})(this.element),this.length=0}insertRule(t,n){try{return this.sheet.insertRule(n,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const n=this.sheet.cssRules[t];return n&&n.cssText?n.cssText:""}},Mx=class{constructor(t,n){this.element=Wh(t,n),this.nodes=this.element.childNodes,this.length=0}insertRule(t,n){if(t<=this.length&&t>=0){const r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let Cu=di;const Fx={isServer:!di,useCSSOMInjection:!cx};class Bi{static registerId(t){return co(t)}constructor(t=br,n={},r){this.options=Object.assign(Object.assign({},Fx),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&di&&Cu&&(Cu=!1,ms(this)),Bh(this,()=>(i=>{const l=i.getTag(),{length:s}=l;let a="";for(let c=0;c<s;c++){const d=px(c);if(d===void 0)continue;const f=i.names.get(d);if(f===void 0||!f.size)continue;const u=l.getGroup(c);if(u.length===0)continue;const h=jr+".g"+c+'[id="'+d+'"]';let v="";for(const w of f)w.length>0&&(v+=w+",");a+=u+h+'{content:"'+v+'"}'+qc}return a})(this))}rehydrate(){!this.server&&di&&ms(this)}reconstructWithOptions(t,n=!0){const r=new Bi(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&di&&t.target!==this.options.target&&Fa(this.options.target)!==Fa(t.target)&&ms(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:r,nonce:i})=>n?new Dx(r,i):new Mx(r,i))(this.options),new Ix(t)));var t}hasNameForId(t,n){var r,i;return(i=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&i!==void 0&&i}registerName(t,n){co(t),t.startsWith(dx)&&this.keyframeIds.add(t);const r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,r){this.registerName(t,n),this.getTag().insertRules(co(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(co(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const qh=new WeakSet,Lx=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function Bx(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||Lx.has(e)||e.startsWith("--")?String(t).trim():t+"px"}const bn=47;function ku(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const Wx=Symbol.for("sc-keyframes");function qx(e){return typeof e=="object"&&e!==null&&Wx in e}function Vh(e){return Tr(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Uh=e=>e==null||e===!1||e==="",Vx=Symbol.for("react.client.reference");function _u(e){return e.$$typeof===Vx}function Hh(e,t){for(const n in e){const r=e[n];e.hasOwnProperty(n)&&!Uh(r)&&(Array.isArray(r)&&qh.has(r)||Tr(r)?t.push(ku(n)+":",r,";"):Ii(r)?(t.push(n+" {"),Hh(r,t),t.push("}")):t.push(ku(n)+": "+Bx(n,r)+";"))}}function dn(e,t,n,r,i=[]){if(Uh(e))return i;if(typeof e=="string")return i.push(e),i;if(typeof e=="function"){if(_u(e))return i;if(Oa(e))return i.push(`.${e.styledComponentId}`),i;if(Vh(e)&&t){const l=e(t);return dn(l,t,n,r,i)}return i.push(e),i}if(Array.isArray(e)){for(let l=0;l<e.length;l++)dn(e[l],t,n,r,i);return i}if(typeof e=="object"){if(_u(e))return i;if(Oa(e))return i.push(`.${e.styledComponentId}`),i;if(qx(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Ii(e))return e.toString!==Object.prototype.toString?(i.push(e.toString()),i):(Hh(e,i),i)}return i.push(e.toString()),i}const Ux=Oh(Nl);class Hx{constructor(t,n,r){this.rules=t,this.componentId=n,this.baseHash=Pn(Ux,n),this.baseStyle=r,Bi.registerId(n)}generateAndInjectStyles(t,n,r){let i=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";{let l="";for(let s=0;s<this.rules.length;s++){const a=this.rules[s];if(typeof a=="string")l+=a;else if(a)if(Vh(a)){const c=a(t);typeof c=="string"?l+=c:c!=null&&c!==!1&&(l+=Da(dn(c,t,n,r)))}else l+=Da(dn(a,t,n,r))}if(l){this.dynamicNameCache||(this.dynamicNameCache=new Map);const s=r.hash?r.hash+l:l;let a=this.dynamicNameCache.get(s);if(!a){if(a=Rh(Pn(Pn(this.baseHash,r.hash),l)>>>0),this.dynamicNameCache.size>=200){const c=this.dynamicNameCache.keys().next().value;c!==void 0&&this.dynamicNameCache.delete(c)}this.dynamicNameCache.set(s,a)}if(!n.hasNameForId(this.componentId,a)){const c=r(l,"."+a,void 0,this.componentId);n.insertRules(this.componentId,a,c)}i=Jr(i,a)}}return i}}const Qx=/&/g;function Qh(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function gs(e){const t=e.length;let n="",r=0,i=0,l=0,s=!1,a=!1;for(let c=0;c<t;c++){const d=e.charCodeAt(c);if(l!==0||s||d!==bn||e.charCodeAt(c+1)!==42)if(s)d===42&&e.charCodeAt(c+1)===bn&&(s=!1,c++);else if(d!==34&&d!==39||Qh(e,c)){if(l===0)if(d===123)i++;else if(d===125){if(i--,i<0){a=!0;let f=c+1;for(;f<t;){const u=e.charCodeAt(f);if(u===59||u===10)break;f++}f<t&&e.charCodeAt(f)===59&&f++,i=0,c=f-1,r=f;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else d===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===0?l=d:l===d&&(l=0);else s=!0,c++}return a||i!==0||l!==0?(r<t&&i===0&&l===0&&(n+=e.substring(r)),n):e}function Gh(e,t){const n=t+" ",r=","+n;for(let i=0;i<e.length;i++){const l=e[i];if(l.type==="rule"){l.value=(n+l.value).replaceAll(",",r);const s=l.props,a=[];for(let c=0;c<s.length;c++)a[c]=n+s[c];l.props=a}Array.isArray(l.children)&&l.type!=="@keyframes"&&Gh(l.children,t)}return e}function Gx({options:e=br,plugins:t=Vc}=br){let n,r,i;const l=(h,v,w)=>w.startsWith(r)&&w.endsWith(r)&&w.replaceAll(r,"").length>0?`.${n}`:h,s=t.slice();s.push(h=>{h.type===$l&&h.value.includes("&")&&(i||(i=new RegExp(`\\${r}\\b`,"g")),h.props[0]=h.props[0].replace(Qx,r).replace(i,l))}),e.prefix&&s.push(ax),s.push(ox);let a=[];const c=lx(s.concat(sx(h=>a.push(h)))),d=(h,v="",w="",x="&")=>{n=x,r=v,i=void 0;const C=function(p){const m=p.indexOf("//")!==-1,S=p.indexOf("}")!==-1;if(!m&&!S)return p;if(!m)return gs(p);const _=p.length;let z="",k=0,b=0,D=0,A=0,M=0,ee=!1;for(;b<_;){const G=p.charCodeAt(b);if(G!==34&&G!==39||Qh(p,b))if(D===0)if(G===bn&&b+1<_&&p.charCodeAt(b+1)===42){for(b+=2;b+1<_&&(p.charCodeAt(b)!==42||p.charCodeAt(b+1)!==bn);)b++;b+=2}else if(G!==40)if(G!==41)if(A>0)b++;else if(G===42&&b+1<_&&p.charCodeAt(b+1)===bn)z+=p.substring(k,b),b+=2,k=b,ee=!0;else if(G===bn&&b+1<_&&p.charCodeAt(b+1)===bn){for(z+=p.substring(k,b);b<_&&p.charCodeAt(b)!==10;)b++;k=b,ee=!0}else G===123?M++:G===125&&M--,b++;else A>0&&A--,b++;else A++,b++;else b++;else D===0?D=G:D===G&&(D=0),b++}return ee?(k<_&&(z+=p.substring(k)),M===0?z:gs(z)):M===0?p:gs(p)}(h);let g=rx(w||v?w+" "+v+" { "+C+" }":C);return e.namespace&&(g=Gh(g,e.namespace)),a=[],cl(g,c),a},f=e;let u=Na;for(let h=0;h<t.length;h++){if(!t[h].name)throw hn(15);u=Pn(u,t[h].name)}return f!=null&&f.namespace&&(u=Pn(u,f.namespace)),f!=null&&f.prefix&&(u=Pn(u,"p")),d.hash=u!==Na?u.toString():"",d}const Kx=new Bi,Yx=Gx(),Kh=ve.createContext({shouldForwardProp:void 0,styleSheet:Kx,stylis:Yx,stylisPlugins:void 0});Kh.Consumer;function Yh(){return ve.useContext(Kh)}const Ti=ve.createContext(void 0);Ti.Consumer;function Xx(e){const t=ve.useContext(Ti),n=ve.useMemo(()=>function(r,i){if(!r)throw hn(14);if(Tr(r))return r(i);if(Array.isArray(r)||typeof r!="object")throw hn(8);return i?Object.assign(Object.assign({},i),r):r}(e.theme,t),[e.theme,t]);return e.children?ve.createElement(Ti.Provider,{value:n},e.children):null}const xs={};function Zx(e,t){const n=typeof e!="string"?"sc":Nh(e);xs[n]=(xs[n]||0)+1;const r=n+"-"+Dh(Nl+n+xs[n]);return t?t+"-"+r:r}function Jx(e,t,n){const r=$x(e),i=e,l=!Ra(e),{attrs:s=Vc,componentId:a=Zx(t.displayName,t.parentComponentId),displayName:c=yx(e)}=t,d=t.displayName&&t.componentId?Nh(t.displayName)+"-"+t.componentId:t.componentId||a,f=r&&i.attrs?i.attrs.concat(s).filter(Boolean):s;let{shouldForwardProp:u}=t;if(r&&i.shouldForwardProp){const x=i.shouldForwardProp;if(t.shouldForwardProp){const C=t.shouldForwardProp;u=(g,p)=>x(g,p)&&C(g,p)}else u=x}const h=new Hx(n,d,r?i.componentStyle:void 0);function v(x,C){return function(g,p,m){const{attrs:S,componentStyle:_,defaultProps:z,foldedComponentIds:k,styledComponentId:b,target:D}=g,A=ve.useContext(Ti),M=Yh(),ee=g.shouldForwardProp||M.shouldForwardProp,G=Ah(p,A,z)||br,[ne,O]=function(F,U,R){const H=Object.assign(Object.assign({},U),{className:void 0,theme:R});let rt=null;const pe=F.length>1;for(let Oe=0;Oe<F.length;Oe++){const ae=F[Oe],vn=Tr(ae)?ae(pe?Object.assign({},H):H):ae;for(const me in vn)me==="className"?H.className=Jr(H.className,vn[me]):me==="style"?H.style=Object.assign(Object.assign({},H.style),vn[me]):vn[me]===void 0?me in H&&(H[me]!==void 0&&(rt||(rt=[])).push(me),H[me]=void 0):H[me]=vn[me]}return"className"in U&&typeof U.className=="string"&&(H.className=Jr(H.className,U.className)),[H,rt]}(S,p,G),he=_.generateAndInjectStyles(ne,M.styleSheet,M.stylis),be=ne.as||D,$=Ra(be),N=function(F,U,R,H,rt,pe){const Oe={};for(const ae in F)ae[0]==="$"||ae==="as"||ae==="theme"&&F.theme===R||(ae==="forwardedAs"?F.forwardedAs!==void 0&&(Oe.as=F.forwardedAs):F[ae]===void 0?ae==="className"||rt||pe!==null&&pe.indexOf(ae)!==-1||H&&!H(ae,U)||(Oe[ae]=void 0):H&&!H(ae,U)||(Oe[ae]=F[ae]));return Oe}(ne,be,G,ee,$,O);let P=Jr(k,b);return he&&(P+=" "+he),ne.className&&(P+=" "+ne.className),N[$&&be.includes("-")?"class":"className"]=P,m&&(N.ref=m),y.createElement(be,N)}(w,x,C)}v.displayName=c;let w=ve.forwardRef(v);return w.attrs=f,w.componentStyle=h,w.displayName=c,w.shouldForwardProp=u,w.foldedComponentIds=r?Jr(i.foldedComponentIds,i.styledComponentId):"",w.styledComponentId=d,w.target=r?i.target:e,Object.defineProperty(w,"defaultProps",{get(){return this._foldedDefaultProps},set(x){this._foldedDefaultProps=r?function(C,...g){for(const p of g)Ma(C,p,!0);return C}({},i.defaultProps,x):x}}),Bh(w,()=>`.${w.styledComponentId}`),l&&Lh(w,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),w}var e2=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function zu(e,t){const n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}const Eu=e=>(qh.add(e),e);function Dt(e,...t){if(Tr(e)||Ii(e))return Eu(dn(zu(Vc,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?dn(n):Eu(dn(zu(n,t)))}function La(e,t,n=br){if(!t)throw hn(1,t);const r=(i,...l)=>e(t,n,Dt(i,...l));return r.attrs=i=>La(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,i).filter(Boolean)})),r.withConfig=i=>La(e,t,Object.assign(Object.assign({},n),i)),r}const Xh=e=>La(Jx,e),j=Xh;e2.forEach(e=>{j[e]=Xh(e)});const Ur=new WeakMap;class t2{constructor(t,n){this.rules=t,this.componentId=n,this.isStatic=function(r){for(let i=0;i<r.length;i+=1)if(Tr(r[i]))return!1;return!0}(t),Bi.registerId(this.componentId)}removeStyles(t,n){var r;(function(i,l,s){const a=Ur.get(i),c=a==null?void 0:a.get(l);a!==void 0&&c!==void 0&&(c.delete(s),c.size===0&&a.delete(l))})(n,this.componentId,t),this.rebuildGroup(n,(r=Ur.get(n))===null||r===void 0?void 0:r.get(this.componentId))}renderStyles(t,n,r,i){const l=this.componentId;if(this.isStatic){if(r.hasNameForId(l,l+t))(function(d,f,u){var h,v;return(v=(h=Ur.get(d))===null||h===void 0?void 0:h.get(f))===null||v===void 0?void 0:v.get(u)})(r,l,t)===void 0&&this.computeRules(t,n,r,i);else{const d=this.computeRules(t,n,r,i);r.insertRules(l,d.name,d.rules)}return}const s=this.buildEntry(t,n,r,i),a=this.entriesFor(r),c=a.get(t);if(a.set(t,s),r.server&&!c)r.insertRules(l,s.name,s.rules);else{if(!r.server&&c){const d=c.rules,f=s.rules;if(d.length===f.length){let u=!0;for(let h=0;h<d.length;h++)if(d[h]!==f[h]){u=!1;break}if(u)return}}this.rebuildGroup(r,a)}}buildEntry(t,n,r,i){const l=Da(dn(this.rules,n,r,i));return{name:this.componentId+t,rules:i(l,"")}}computeRules(t,n,r,i){const l=this.buildEntry(t,n,r,i);return this.entriesFor(r).set(t,l),l}entriesFor(t){let n=Ur.get(t);n===void 0&&(n=new Map,Ur.set(t,n));let r=n.get(this.componentId);return r===void 0&&(r=new Map,n.set(this.componentId,r)),r}rebuildGroup(t,n){if(t.clearRules(this.componentId),n!==void 0)for(const r of n.values())t.insertRules(this.componentId,r.name,r.rules)}}function n2(e,...t){const n=Dt(e,...t),r=`sc-global-${Dh(JSON.stringify(n))}`,i=new t2(n,r),l=a=>{const c=Yh(),d=ve.useContext(Ti);let f;{const u=ve.useRef(null);u.current!==null&&u.current.sheet===c.styleSheet||(u.current={instance:c.styleSheet.allocateGSInstance(r),sheet:c.styleSheet}),f=u.current.instance}return c.styleSheet.server&&s(f,a,c.styleSheet,d,c.stylis),ve.useLayoutEffect(()=>{c.styleSheet.server||s(f,a,c.styleSheet,d,c.stylis)},i.isStatic?[f,c.styleSheet,i]:[f,a,c.styleSheet,d,c.stylis,i]),ve.useLayoutEffect(()=>()=>{c.styleSheet.server||i.removeStyles(f,c.styleSheet)},[f,c.styleSheet,i]),null};function s(a,c,d,f,u){if(i.isStatic)i.renderStyles(a,ux,d,u);else{const h=Object.assign(Object.assign({},c),{theme:Ah(c,f,l.defaultProps)});i.renderStyles(a,h,d,u)}}return ve.memo(l)}let Zh,Ba,Wa,r2={data:""},i2=e=>{let t;return typeof window=="object"&&typeof document=="object"?(t=(e?e.querySelector("#_goober"):window._goober)||(t=document.createElement("style"),t.id="_goober",t),t.firstChild||(t.textContent=" "),t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild):e||r2},o2=/([^\s:;{}]+) ?:?([^;{]+);|([^;{}]*){|}/g,Pu=e=>{let t,n,r=[{}];for(;t=o2.exec(e.replace(/\/\*[^]*?\*\/|  +/g,""));)t[3]?(n=t[3].replace(/\n+/g," ").trim(),r.unshift(r[0][n]=r[0][n]||{})):t[1]?r[0][t[1]]=t[2].replace(/\n+/g," ").trim():r.shift();return r[0]},Yt=(e,t)=>{let n="",r="",i="";for(let l in e){let s=e[l];l[0]=="@"?l[1]=="i"?n=l+" "+s+";":r+=l[1]=="f"?Yt(s,l):l+"{"+Yt(s,l[1]=="k"?"":t)+"}":typeof s=="object"?r+=Yt(s,t?t.replace(/(?:[^,(]|\([^)]*\))+/g,a=>l.replace(/(?:[^,(]|\([^)]*\))+/g,c=>/&/.test(c)?c.replace(/&/g,a):a?a+" "+c:c)):l):s!=null&&(l=l[1]=="-"?l:l.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=Yt.p?Yt.p(l,s):l+":"+s+";")}return n+(t&&i?t+"{"+i+"}":i)+r},Vn={},Jh=e=>{if(typeof e=="object"){let t="";for(let n in e)t+=n+Jh(e[n]);return t}return e},Rl=function(e,...t){let n=this&&!this.Object?this:{},r=e.call?e(n.p):e;return((i,l,s,a,c)=>{let d=Jh(i),f=Vn[d]||(Vn[d]=function(h){let v=0,w=11;for(;v<h.length;)w=101*w+h.charCodeAt(v++)>>>0;return"go"+w}(d)),u=Vn[f]||(Vn[f]=Yt(c?{["@keyframes "+f]:d!=i?i:Pu(i)}:d!=i?i:Pu(i),s?"":"."+f));return((h,v,w,x)=>{x&&v.data.includes(x)?v.data=v.data.replace(x,h):v.data.includes(h)||(v.data=w?h+v.data:v.data+h)})(u,l,a,s&&Vn.g),s&&(Vn.g=u),f})(r.unshift?r.raw?((i,l,s)=>i.reduce((a,c,d)=>{let f=l[d];if(f&&f.call){let u=f(s),h=u&&u.props&&u.props.className||/^go/.test(u)&&u;f=h?"."+h:u&&typeof u=="object"?u.props?"":Yt(u,""):u===!1?"":u}return a+c+(f??"")},""))(r,t,n.p):Object.assign({},...r.map(i=>i&&i.call?i(n.p):i)):r,i2(n.target),n.g,n.o,n.k)};Rl.bind({g:1});let Wt=Rl.bind({k:1}),l2=(e,t,n,r)=>{Yt.p=t,Zh=e,Ba=n,Wa=r},yn=function(e,t){let n=Object.create(this&&!this.Object?this:null);return(...r)=>{function i(l,s){let a=Object.assign({},l),c=a.className||i.className;n.p=Object.assign({theme:Ba&&Ba()},a),n.o=/go\d/.test(c),a.className=Rl.apply(n,r)+(c?" "+c:"");let d=e[0]&&a.as||e;return e[0]&&delete a.as,d[0]&&Wa&&Wa(a),Zh(d,a)}return i}};var s2=e=>typeof e=="function",ul=(e,t)=>s2(e)?e(t):e,a2=(()=>{let e=0;return()=>(++e).toString()})(),e0=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),c2=20,Uc="default",t0=(e,t)=>{let{toastLimit:n}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,n)};case 1:return{...e,toasts:e.toasts.map(s=>s.id===t.toast.id?{...s,...t.toast}:s)};case 2:let{toast:r}=t;return t0(e,{type:e.toasts.find(s=>s.id===r.id)?1:0,toast:r});case 3:let{toastId:i}=t;return{...e,toasts:e.toasts.map(s=>s.id===i||i===void 0?{...s,dismissed:!0,visible:!1}:s)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(s=>s.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let l=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(s=>({...s,pauseDuration:s.pauseDuration+l}))}}},Do=[],n0={toasts:[],pausedAt:void 0,settings:{toastLimit:c2}},kt={},r0=(e,t=Uc)=>{kt[t]=t0(kt[t]||n0,e),Do.forEach(([n,r])=>{n===t&&r(kt[t])})},i0=e=>Object.keys(kt).forEach(t=>r0(e,t)),d2=e=>Object.keys(kt).find(t=>kt[t].toasts.some(n=>n.id===e)),Ol=(e=Uc)=>t=>{r0(t,e)},u2={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},p2=(e={},t=Uc)=>{let[n,r]=y.useState(kt[t]||n0),i=y.useRef(kt[t]);y.useEffect(()=>(i.current!==kt[t]&&r(kt[t]),Do.push([t,r]),()=>{let s=Do.findIndex(([a])=>a===t);s>-1&&Do.splice(s,1)}),[t]);let l=n.toasts.map(s=>{var a,c,d;return{...e,...e[s.type],...s,removeDelay:s.removeDelay||((a=e[s.type])==null?void 0:a.removeDelay)||(e==null?void 0:e.removeDelay),duration:s.duration||((c=e[s.type])==null?void 0:c.duration)||(e==null?void 0:e.duration)||u2[s.type],style:{...e.style,...(d=e[s.type])==null?void 0:d.style,...s.style}}});return{...n,toasts:l}},f2=(e,t="blank",n)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(n==null?void 0:n.id)||a2()}),Wi=e=>(t,n)=>{let r=f2(t,e,n);return Ol(r.toasterId||d2(r.id))({type:2,toast:r}),r.id},_e=(e,t)=>Wi("blank")(e,t);_e.error=Wi("error");_e.success=Wi("success");_e.loading=Wi("loading");_e.custom=Wi("custom");_e.dismiss=(e,t)=>{let n={type:3,toastId:e};t?Ol(t)(n):i0(n)};_e.dismissAll=e=>_e.dismiss(void 0,e);_e.remove=(e,t)=>{let n={type:4,toastId:e};t?Ol(t)(n):i0(n)};_e.removeAll=e=>_e.remove(void 0,e);_e.promise=(e,t,n)=>{let r=_e.loading(t.loading,{...n,...n==null?void 0:n.loading});return typeof e=="function"&&(e=e()),e.then(i=>{let l=t.success?ul(t.success,i):void 0;return l?_e.success(l,{id:r,...n,...n==null?void 0:n.success}):_e.dismiss(r),i}).catch(i=>{let l=t.error?ul(t.error,i):void 0;l?_e.error(l,{id:r,...n,...n==null?void 0:n.error}):_e.dismiss(r)}),e};var h2=1e3,m2=(e,t="default")=>{let{toasts:n,pausedAt:r}=p2(e,t),i=y.useRef(new Map).current,l=y.useCallback((u,h=h2)=>{if(i.has(u))return;let v=setTimeout(()=>{i.delete(u),s({type:4,toastId:u})},h);i.set(u,v)},[]);y.useEffect(()=>{if(r)return;let u=Date.now(),h=n.map(v=>{if(v.duration===1/0)return;let w=(v.duration||0)+v.pauseDuration-(u-v.createdAt);if(w<0){v.visible&&_e.dismiss(v.id);return}return setTimeout(()=>_e.dismiss(v.id,t),w)});return()=>{h.forEach(v=>v&&clearTimeout(v))}},[n,r,t]);let s=y.useCallback(Ol(t),[t]),a=y.useCallback(()=>{s({type:5,time:Date.now()})},[s]),c=y.useCallback((u,h)=>{s({type:1,toast:{id:u,height:h}})},[s]),d=y.useCallback(()=>{r&&s({type:6,time:Date.now()})},[r,s]),f=y.useCallback((u,h)=>{let{reverseOrder:v=!1,gutter:w=8,defaultPosition:x}=h||{},C=n.filter(m=>(m.position||x)===(u.position||x)&&m.height),g=C.findIndex(m=>m.id===u.id),p=C.filter((m,S)=>S<g&&m.visible).length;return C.filter(m=>m.visible).slice(...v?[p+1]:[0,p]).reduce((m,S)=>m+(S.height||0)+w,0)},[n]);return y.useEffect(()=>{n.forEach(u=>{if(u.dismissed)l(u.id,u.removeDelay);else{let h=i.get(u.id);h&&(clearTimeout(h),i.delete(u.id))}})},[n,l]),{toasts:n,handlers:{updateHeight:c,startPause:a,endPause:d,calculateOffset:f}}},g2=Wt` from { transform: scale(0) rotate(45deg); opacity: 0; } to { transform: scale(1) rotate(45deg); opacity: 1; }`,x2=Wt` from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; }`,y2=Wt` from { transform: scale(0) rotate(90deg); opacity: 0; } to { transform: scale(1) rotate(90deg); opacity: 1; }`,v2=yn("div")` width: 20px; opacity: 0; height: 20px; border-radius: 10px; background: ${e=>e.primary||"#ff4b4b"}; position: relative; transform: rotate(45deg); animation: ${g2} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; animation-delay: 100ms; &:after, &:before { content: ''; animation: ${x2} 0.15s ease-out forwards; animation-delay: 150ms; position: absolute; border-radius: 3px; opacity: 0; background: ${e=>e.secondary||"#fff"}; bottom: 9px; left: 4px; height: 2px; width: 12px; } &:before { animation: ${y2} 0.15s ease-out forwards; animation-delay: 180ms; transform: rotate(90deg); } `,w2=Wt` from { transform: rotate(0deg); } to { transform: rotate(360deg); } `,j2=yn("div")` width: 12px; height: 12px; box-sizing: border-box; border: 2px solid; border-radius: 100%; border-color: ${e=>e.secondary||"#e0e0e0"}; border-right-color: ${e=>e.primary||"#616161"}; animation: ${w2} 1s linear infinite; `,b2=Wt` from { transform: scale(0) rotate(45deg); opacity: 0; } to { transform: scale(1) rotate(45deg); opacity: 1; }`,S2=Wt` 0% { height: 0; width: 0; opacity: 0; } 40% { height: 0; width: 6px; opacity: 1; } 100% { opacity: 1; height: 10px; }`,C2=yn("div")` width: 20px; opacity: 0; height: 20px; border-radius: 10px; background: ${e=>e.primary||"#61d345"}; position: relative; transform: rotate(45deg); animation: ${b2} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; animation-delay: 100ms; &:after { content: ''; box-sizing: border-box; animation: ${S2} 0.2s ease-out forwards; opacity: 0; animation-delay: 200ms; position: absolute; border-right: 2px solid; border-bottom: 2px solid; border-color: ${e=>e.secondary||"#fff"}; bottom: 6px; left: 6px; height: 10px; width: 6px; } `,k2=yn("div")` position: absolute; `,_2=yn("div")` position: relative; display: flex; justify-content: center; align-items: center; min-width: 20px; min-height: 20px; `,z2=Wt` from { transform: scale(0.6); opacity: 0.4; } to { transform: scale(1); opacity: 1; }`,E2=yn("div")` position: relative; transform: scale(0.6); opacity: 0.4; min-width: 20px; animation: ${z2} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; `,P2=({toast:e})=>{let{icon:t,type:n,iconTheme:r}=e;return t!==void 0?typeof t=="string"?y.createElement(E2,null,t):t:n==="blank"?null:y.createElement(_2,null,y.createElement(j2,{...r}),n!=="loading"&&y.createElement(k2,null,n==="error"?y.createElement(v2,{...r}):y.createElement(C2,{...r})))},$2=e=>` 0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;} 100% {transform: translate3d(0,0,0) scale(1); opacity:1;} `,I2=e=>` 0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;} 100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;} `,T2="0%{opacity:0;} 100%{opacity:1;}",A2="0%{opacity:1;} 100%{opacity:0;}",N2=yn("div")` :where(&) { display: flex; align-items: center; background: #fff; color: #363636; line-height: 1.3; will-change: transform; box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05); max-width: 350px; pointer-events: auto; padding: 8px 10px; border-radius: 8px; } `,R2=yn("div")` display: flex; justify-content: center; margin: 4px 10px; color: inherit; flex: 1 1 auto; white-space: pre-line; `,O2=(e,t)=>{let n=e.includes("top")?1:-1,[r,i]=e0()?[T2,A2]:[$2(n),I2(n)];return{animation:t?`${Wt(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${Wt(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},D2=y.memo(({toast:e,position:t,style:n,children:r})=>{let i=e.height?O2(e.position||t||"top-center",e.visible):{opacity:0},l=y.createElement(P2,{toast:e}),s=y.createElement(R2,{...e.ariaProps},ul(e.message,e));return y.createElement(N2,{className:e.className,style:{...i,...n,...e.style}},typeof r=="function"?r({icon:l,message:s}):y.createElement(y.Fragment,null,l,s))});l2(y.createElement);var M2=({id:e,className:t,style:n,onHeightUpdate:r,children:i})=>{let l=y.useCallback(s=>{if(s){let a=()=>{let c=s.getBoundingClientRect().height;r(e,c)};a(),new MutationObserver(a).observe(s,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return y.createElement("div",{ref:l,className:t,style:n},i)},F2=(e,t)=>{let n=e.includes("top"),r=n?{top:0}:{bottom:0},i=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:e0()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(n?1:-1)}px)`,...r,...i}},L2=Rl` z-index: 9999; > * { pointer-events: auto; } `,uo=16,B2=({reverseOrder:e,position:t="top-center",toastOptions:n,gutter:r,children:i,toasterId:l,containerStyle:s,containerClassName:a})=>{let{toasts:c,handlers:d}=m2(n,l);return y.createElement("div",{"data-rht-toaster":l||"",style:{position:"fixed",zIndex:9999,top:uo,left:uo,right:uo,bottom:uo,pointerEvents:"none",...s},className:a,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(f=>{let u=f.position||t,h=d.calculateOffset(f,{reverseOrder:e,gutter:r,defaultPosition:t}),v=F2(u,h);return y.createElement(M2,{id:f.id,key:f.id,onHeightUpdate:d.updateHeight,className:f.visible?L2:"",style:v},f.type==="custom"?ul(f.message,f):i?i(f):y.createElement(D2,{toast:f,position:u}))}))},q=_e;const $u=e=>{let t;const n=new Set,r=(d,f)=>{const u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){const h=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(v=>v(t,h))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d))},c=t=e(r,i,a);return a},W2=e=>e?$u(e):$u,q2=e=>e;function V2(e,t=q2){const n=ve.useSyncExternalStore(e.subscribe,ve.useCallback(()=>t(e.getState()),[e,t]),()=>t(e.getInitialState()));return ve.useDebugValue(n),n}const Iu=e=>{const t=W2(e),n=r=>V2(t,r);return Object.assign(n,t),n},U2=e=>e?Iu(e):Iu,o0=Date.now(),J=e=>new Date(o0-e*6e4).toISOString(),ys=e=>new Date(o0+e*6e4).toISOString(),H2=[{id:1,name:"Carlos Eduardo",phone:"(27) 99812-4431",plate:"RTD-4A19",active:!0,deliveriesToday:11,dailyRate:70,kmRate:1.5},{id:2,name:"Mateus Oliveira",phone:"(27) 99744-1028",plate:"QRX-9B22",active:!0,deliveriesToday:8,dailyRate:70,kmRate:1.5},{id:3,name:"Lucas Henrique",phone:"(27) 99901-8854",plate:"PPZ-2C77",active:!0,deliveriesToday:5,dailyRate:65,kmRate:1.4},{id:4,name:"Rafael Santos",phone:"(27) 99655-3320",plate:"OVE-8E10",active:!1,deliveriesToday:0,dailyRate:65,kmRate:1.4}],Q2=[{session_id:9401,basket:{id:19001,basket_id:142,order_status:"pending",start_time:J(4),ifood_id:null},table:{table_type:"delivery",table_number:0},sales_channel:"TAKEAT",attendance_password:"142",with_withdrawal:!1,scheduled_to:null,is_paid:!0,total_delivery_price:89.8,delivery_tax:8,discount:0,buyer_order_count:7,buyer:{name:"Mariana Costa",phone:"(27) 99834-1209",has_observation:!0,observation:"Interfone 302, não precisa tocar campainha.",delivery_address:{street:"Av. Champagnat",number:"1045",complement:"Ap 302",neighborhood:"Praia da Costa",city:"Vila Velha",zip_code:"29100-011"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"Pagamento Online (PIX)",payments:[{id:501,method:"PIX Online",value:89.8,createdAt:J(4)}],items:[{id:1,name:"Combo Smash Duplo Bacon",qty:2,unitPrice:36.9,obs:"Sem cebola em 1 lanche",complements:[{name:"Molho Especial House",qty:2,price:4}]},{id:2,name:"Refrigerante Lata 350ml",qty:2,unitPrice:7}]},{session_id:9402,basket:{id:19002,basket_id:143,order_status:"pending",start_time:J(2),ifood_id:"ifood-8829104"},table:{table_type:"delivery",table_number:0},sales_channel:"IFOOD",attendance_password:"143",with_withdrawal:!1,scheduled_to:null,ifood_delivery_time:ys(34),is_turbo:!0,is_paid:!0,total_delivery_price:64.5,delivery_tax:6.5,discount:0,buyer_order_count:1,buyer:{name:"Gabriel Almeida",phone:"0800 710 4921 (ID: 8821)",delivery_address:{street:"Rua Henrique Moscoso",number:"412",neighborhood:"Centro",city:"Vila Velha",zip_code:"29100-020"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"Pagamento Online iFood",payments:[{id:502,method:"Pagamento Online iFood",value:64.5,createdAt:J(2)}],items:[{id:3,name:"Marmita Executiva Parmegiana",qty:1,unitPrice:44},{id:4,name:"Batata Rústica P",qty:1,unitPrice:14}]},{session_id:9403,basket:{id:19003,basket_id:139,order_status:"accepted",start_time:J(19)},table:{table_type:"delivery",table_number:0},sales_channel:"TAKEAT",attendance_password:"139",with_withdrawal:!0,scheduled_to:null,accepted_at:J(17),is_paid:!1,total_delivery_price:52,delivery_tax:0,discount:0,buyer_order_count:4,buyer:{name:"Fernanda Ribeiro",phone:"(27) 99612-7740",delivery_address:{street:"Retirada no Balcão",number:"-",neighborhood:"Itapoã",city:"Vila Velha",zip_code:"29101-500"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"Cartão de Crédito na Retirada",payments:[],items:[{id:5,name:"Bowl Frango Grelhado Fit",qty:1,unitPrice:38},{id:6,name:"Suco Natural Laranja 500ml",qty:1,unitPrice:14}]},{session_id:9404,basket:{id:19004,basket_id:140,order_status:"accepted",start_time:J(14)},table:{table_type:"delivery",table_number:0},sales_channel:"99FOOD",attendance_password:"140",with_withdrawal:!1,scheduled_to:null,accepted_at:J(12),is_paid:!0,total_delivery_price:112.9,delivery_tax:9.9,discount:5,buyer_order_count:2,buyer:{name:"Thiago Mendonça",phone:"(27) 99923-5510",delivery_address:{street:"Rua Fortaleza",number:"218",complement:"Casa B",neighborhood:"Itaparica",city:"Vila Velha",zip_code:"29102-190"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"Pagamento Online (99 Food)",payments:[{id:503,method:"Pagamento Online (99 Food)",value:112.9,createdAt:J(14)}],items:[{id:7,name:"Kit Produção 4 Marmitas Tradicionais",qty:1,unitPrice:108}]},{session_id:9405,basket:{id:19005,basket_id:136,order_status:"ready",start_time:J(28)},table:{table_type:"delivery",table_number:0},sales_channel:"TAKEAT",attendance_password:"136",with_withdrawal:!1,scheduled_to:null,accepted_at:J(26),ready_at:J(5),is_paid:!1,total_delivery_price:78,delivery_tax:7,discount:0,buyer_order_count:12,buyer:{name:"Juliana Ferreira",phone:"(27) 99781-0092",delivery_address:{street:"Rua São Paulo",number:"890",complement:"Bloco 2, Ap 704",neighborhood:"Praia de Itaparica",city:"Vila Velha",zip_code:"29102-020"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"Dinheiro (Troco p/ R$ 100,00)",user_change:100,payments:[],dispatchProofCount:1,items:[{id:8,name:"Lasanha Bolonhesa Artesanal 600g",qty:1,unitPrice:54},{id:9,name:"Coca-Cola 1L",qty:1,unitPrice:17}]},{session_id:9406,basket:{id:19006,basket_id:134,order_status:"ongoing",start_time:J(39),ifood_id:"ifood-8828950"},table:{table_type:"delivery",table_number:0},sales_channel:"IFOOD",attendance_password:"134",with_withdrawal:!1,scheduled_to:null,accepted_at:J(37),ready_at:J(15),ifood_delivery_time:ys(11),is_paid:!0,total_delivery_price:94,delivery_tax:8,discount:0,buyer_order_count:3,buyer:{name:"Bruno Vasconcelos",phone:"0800 710 4921 (ID: 3412)",delivery_address:{street:"Av. Estudante José Júlio de Souza",number:"1520",neighborhood:"Coqueiral de Itaparica",city:"Vila Velha",zip_code:"29102-010"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},motoboy:{id:1,name:"Carlos Eduardo",phone:"(27) 99812-4431"},intended_payment_method:"Pagamento Online iFood",payments:[{id:504,method:"Pagamento Online iFood",value:94,createdAt:J(39)}],dispatchProofCount:2,items:[{id:10,name:"Combo Família House 190",qty:1,unitPrice:86}]},{session_id:9407,basket:{id:19007,basket_id:129,order_status:"delivered",start_time:J(75)},table:{table_type:"delivery",table_number:0},sales_channel:"TAKEAT",attendance_password:"129",with_withdrawal:!1,scheduled_to:null,accepted_at:J(72),ready_at:J(48),is_paid:!0,nfce_emitted:!0,total_delivery_price:49.9,delivery_tax:6,discount:0,buyer_order_count:9,buyer:{name:"Camila Nogueira",phone:"(27) 99511-6204",delivery_address:{street:"Rua Santa Catarina",number:"78",neighborhood:"Glória",city:"Vila Velha",zip_code:"29122-140"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},motoboy:{id:2,name:"Mateus Oliveira",phone:"(27) 99744-1028"},intended_payment_method:"Cartão Débito (Maquininha)",payments:[{id:505,method:"Débito",value:49.9,createdAt:J(45)}],items:[{id:11,name:"Strogonoff de Carne 450g",qty:1,unitPrice:43.9}]},{session_id:9408,basket:{id:19008,basket_id:144,order_status:"accepted",start_time:J(45),schedule:"Hoje 19:30 - 20:00"},table:{table_type:"delivery",table_number:0},sales_channel:"TAKEAT",attendance_password:"144",with_withdrawal:!1,scheduled_to:ys(360),accepted_at:J(40),is_paid:!0,total_delivery_price:158,delivery_tax:8,discount:10,buyer_order_count:5,buyer:{name:"Patrícia Lemos",phone:"(27) 99988-1122",delivery_address:{street:"Rua Inácio Higino",number:"610",neighborhood:"Praia da Costa",city:"Vila Velha",zip_code:"29101-430"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"PIX Online",payments:[{id:506,method:"PIX Online",value:158,createdAt:J(45)}],items:[{id:12,name:"Kit 6 Refeições Executivas",qty:1,unitPrice:160}]},{session_id:9409,basket:{id:19009,basket_id:121,order_status:"canceled",start_time:J(110),canceled_at:J(102)},table:{table_type:"delivery",table_number:0},sales_channel:"NEEMO",attendance_password:"121",with_withdrawal:!1,scheduled_to:null,is_paid:!1,total_delivery_price:42,delivery_tax:6,discount:0,buyer_order_count:1,buyer:{name:"Eduardo Lima",phone:"(27) 99204-8899",delivery_address:{street:"Av. Carlos Lindenberg",number:"2200",neighborhood:"Cobilândia",city:"Vila Velha",zip_code:"29111-100"}},brand:{id:1,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190"},intended_payment_method:"Dinheiro",payments:[],items:[{id:13,name:"Marmita Frango Grelhado",qty:1,unitPrice:36}]}],G2=[{id:1,code:"HOUSE10",type:"percent",value:10,minOrder:45,used:42,maxUses:100,active:!0},{id:2,code:"FRETEGRATIS",type:"fixed",value:8,minOrder:70,used:19,maxUses:50,active:!0},{id:3,code:"BEMVINDO15",type:"percent",value:15,minOrder:60,used:100,maxUses:100,active:!1}],K2=[{id:1,neighborhood:"Praia da Costa",city:"Vila Velha",fee:7,estimatedMinutes:30,active:!0},{id:2,neighborhood:"Itapoã",city:"Vila Velha",fee:7,estimatedMinutes:30,active:!0},{id:3,neighborhood:"Praia de Itaparica",city:"Vila Velha",fee:8.5,estimatedMinutes:35,active:!0},{id:4,neighborhood:"Centro",city:"Vila Velha",fee:6.5,estimatedMinutes:25,active:!0},{id:5,neighborhood:"Glória",city:"Vila Velha",fee:6,estimatedMinutes:25,active:!0},{id:6,neighborhood:"Coqueiral de Itaparica",city:"Vila Velha",fee:10,estimatedMinutes:40,active:!0}],Y2=[{id:1,name:"Novidades 🔥",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #ff7d24 0%, #c8131b 100%)",imageEmoji:"🔥",products:[{id:101,name:"Marmita Executiva Parmegiana",description:"Filé à parmegiana com arroz branco e purê de batata",price:44,deliveryPrice:46,pdvCode:"EXEC-001",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #fceabb 0%, #f8b500 100%)",imageEmoji:"🍛"},{id:102,name:"Strogonoff de Carne 450g",description:"Acompanha arroz soltinho e batata palha crocante",price:43.9,deliveryPrice:45.9,pdvCode:"EXEC-002",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",imageEmoji:"🍲"},{id:103,name:"Bowl Frango Grelhado Fit",description:"Mix de folhas, arroz integral, frango em cubos e legumes",price:38,deliveryPrice:39.9,pdvCode:"FIT-001",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",imageEmoji:"🥗"}]},{id:2,name:"Burgers Artesanais",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #f6d365 0%, #fda085 100%)",imageEmoji:"🍔",products:[{id:201,name:"Combo Smash Duplo Bacon",description:"2 blends 90g, cheddar duplo, bacon crocante + batata P",price:36.9,deliveryPrice:38.9,pdvCode:"BRG-001",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",imageEmoji:"🍔"},{id:202,name:"Classic House Salad",description:"Blend 160g, queijo prato, alface americana, tomate e molho",price:32,deliveryPrice:34,pdvCode:"BRG-002",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)",imageEmoji:"🥪"}]},{id:3,name:"Kits Produção",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",imageEmoji:"🍱",products:[{id:301,name:"Kit Produção 4 Marmitas Tradicionais",description:"Escolha 4 sabores do dia com desconto especial",price:108,deliveryPrice:108,pdvCode:"KIT-004",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",imageEmoji:"🍱"},{id:302,name:"Combo Família House 190",description:"4 burgers + 2 batatas G + 1 refrigerante 2L",price:86,deliveryPrice:89,pdvCode:"KIT-010",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",imageEmoji:"🍟"}]},{id:4,name:"Bebidas",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",imageEmoji:"🥤",products:[{id:401,name:"Refrigerante Lata 350ml",description:"Coca-Cola, Guaraná Antarctica ou Fanta",price:7,deliveryPrice:7,pdvCode:"BEB-001",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)",imageEmoji:"🥤"},{id:402,name:"Suco Natural Laranja 500ml",description:"Espremido na hora, sem adição de açúcar",price:14,deliveryPrice:14,pdvCode:"BEB-002",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #f6d365 0%, #fda085 100%)",imageEmoji:"🍊"},{id:403,name:"Coca-Cola 1L",description:"Garrafa gelada 1 litro",price:17,deliveryPrice:17,pdvCode:"BEB-003",available:!0,availableInDelivery:!0,imageBg:"linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)",imageEmoji:"🍾"}]}],X2=[...Array.from({length:35},(e,t)=>{const n=t+1;return n===1?{id:n,number:n,kind:"comanda",seats:4,guests:1,status:"busy",clientName:"Mesa 1 - Cliente",total:24.17,openedAt:J(45),items:[{id:103,name:"Bowl Frango Grelhado Fit",qty:1,price:24.17}]}:{id:n,number:n,kind:"comanda",seats:4,status:"available",items:[]}}),...Array.from({length:10},(e,t)=>{const n=t+1;return n===3?{id:100+n,number:n,kind:"mesa",seats:4,guests:3,status:"busy",clientName:"Família Silva",total:148.5,openedAt:J(32),items:[{id:201,name:"Combo Smash Duplo Bacon",qty:3,price:36.9},{id:401,name:"Refrigerante Lata 350ml",qty:3,price:7}]}:{id:100+n,number:n,kind:"mesa",seats:4,status:"available",items:[]}})],Re=U2((e,t)=>({sidebarOpen:localStorage.getItem("@gddashboard:isSidebarOpen")==="true",toggleSidebar:()=>e(n=>{const r=!n.sidebarOpen;return localStorage.setItem("@gddashboard:isSidebarOpen",String(r)),{sidebarOpen:r}}),setSidebarOpen:n=>{localStorage.setItem("@gddashboard:isSidebarOpen",String(n)),e({sidebarOpen:n})},loggedIn:!0,login:()=>e({loggedIn:!0}),logout:()=>e({loggedIn:!1}),user:{id:190,name:"centraldeproducaohouse190",fantasy_name:"Central de Produção House 190",operatorName:"Gerente",operatorRole:"Administrador",opened:!0,is_delivery_active:!0,is_withdrawal_active:!0,time_to_delivery:40,time_to_withdrawal:20,delivery_minimum_price:25,withdrawal_minimum_price:0,auto_accept:!1,ifood_auto_accept:!1,auto_print_delivery:!0,notify_whatsapp:!0,payment_at_withdrawal:!0,is_distance_by_path:!0,cep_required:!1,use_all_kanbans:!0,wpp_connected:!0,printer_connected:!0,has_nfce:!0,has_ifood:!0,has_99food:!0,neemo_token:!0,use_routing:!0},updateUser:n=>e(r=>({user:{...r.user,...n}})),orders:Q2,selectedOrderIds:[],toggleOrderSelect:n=>e(r=>r.selectedOrderIds.includes(n)?{selectedOrderIds:r.selectedOrderIds.filter(i=>i!==n)}:r.selectedOrderIds.length>=10?r:{selectedOrderIds:[...r.selectedOrderIds,n]}),clearSelection:()=>e({selectedOrderIds:[]}),advanceOrderStatus:(n,r,i)=>e(l=>{const s={pending:"accepted",accepted:"ready",ready:"ongoing",ongoing:"delivered",delivered:"delivered",canceled:"canceled"},a=i?l.motoboys.find(c=>c.id===i):void 0;return{orders:l.orders.map(c=>{if(c.basket.id!==n)return c;const d=r||(c.with_withdrawal&&c.basket.order_status==="ready"?"delivered":s[c.basket.order_status]),f=new Date().toISOString();return{...c,accepted_at:d==="accepted"?f:c.accepted_at,ready_at:d==="ready"?f:c.ready_at,motoboy:a?{id:a.id,name:a.name,phone:a.phone}:c.motoboy,basket:{...c.basket,order_status:d}}})}}),cancelOrder:n=>e(r=>({orders:r.orders.map(i=>i.basket.id===n?{...i,basket:{...i.basket,order_status:"canceled",canceled_at:new Date().toISOString()}}:i)})),addPayment:(n,r,i)=>e(l=>({orders:l.orders.map(s=>{if(s.basket.id!==n)return s;const a=[...s.payments,{id:Date.now(),method:r,value:i,createdAt:new Date().toISOString()}],c=a.reduce((d,f)=>d+f.value,0);return{...s,payments:a,is_paid:c>=s.total_delivery_price-.01}})})),createOrder:n=>e(r=>({orders:[n,...r.orders]})),finishDeliveredBatch:()=>{const n=t(),r=n.orders.filter(i=>i.basket.order_status==="delivered"&&i.is_paid).length;return e({orders:n.orders.filter(i=>!(i.basket.order_status==="delivered"&&i.is_paid))}),r},motoboys:H2,addMotoboy:n=>e(r=>({motoboys:[...r.motoboys,{...n,id:Date.now(),deliveriesToday:0}]})),toggleMotoboy:n=>e(r=>({motoboys:r.motoboys.map(i=>i.id===n?{...i,active:!i.active}:i)})),coupons:G2,toggleCoupon:n=>e(r=>({coupons:r.coupons.map(i=>i.id===n?{...i,active:!i.active}:i)})),addCoupon:n=>e(r=>({coupons:[...r.coupons,{...n,id:Date.now(),used:0}]})),areas:K2,toggleArea:n=>e(r=>({areas:r.areas.map(i=>i.id===n?{...i,active:!i.active}:i)})),updateAreaFee:(n,r)=>e(i=>({areas:i.areas.map(l=>l.id===n?{...l,fee:r}:l)})),menu:Y2,toggleProductAvailability:(n,r)=>e(i=>({menu:i.menu.map(l=>l.id!==n?l:{...l,products:l.products.map(s=>s.id===r?{...s,available:!s.available}:s)})})),toggleProductDelivery:(n,r)=>e(i=>({menu:i.menu.map(l=>l.id!==n?l:{...l,products:l.products.map(s=>s.id===r?{...s,availableInDelivery:!(s.availableInDelivery??!0)}:s)})})),addMenuProduct:(n,r)=>e(i=>({menu:i.menu.map(l=>l.id!==n?l:{...l,products:[...l.products,{id:Date.now(),name:r.name,description:r.description,price:r.price,deliveryPrice:r.deliveryPrice??r.price,pdvCode:r.pdvCode||`PRD-${Math.floor(100+Math.random()*900)}`,available:!0,availableInDelivery:!0,imageBg:l.imageBg,imageEmoji:l.imageEmoji}]})})),tables:X2,closedTables:[],updateTableStatus:(n,r)=>e(i=>({tables:i.tables.map(l=>l.id===n?{...l,status:r,clientName:r==="available"?void 0:l.clientName||`${l.kind==="comanda"?"Comanda":"Mesa"} ${l.number}`,total:r==="available"?void 0:l.total||0,openedAt:r==="available"?void 0:l.openedAt||new Date().toISOString()}:l)})),addItemsToTable:(n,r,i)=>e(l=>({tables:l.tables.map(s=>{if(s.id!==n)return s;const a=[...s.items||[]];for(const d of r){const f=a.find(u=>u.id===d.id);f?f.qty+=d.qty:a.push({...d})}const c=a.reduce((d,f)=>d+f.qty*f.price,0);return{...s,status:"busy",guests:s.guests||1,clientName:i||s.clientName||`${s.kind==="comanda"?"Comanda":"Mesa"} ${s.number}`,total:c,openedAt:s.openedAt||new Date().toISOString(),items:a}})})),closeTable:n=>e(r=>{const i=r.tables.find(s=>s.id===n);return{closedTables:[...i&&(i.total||0)>0?[{id:Date.now(),label:`${i.kind==="comanda"?"Comanda":"Mesa"} ${i.number}`,total:i.total||0,closedAt:new Date().toISOString()}]:[],...r.closedTables],tables:r.tables.map(s=>s.id===n?{...s,status:"available",guests:void 0,clientName:void 0,total:void 0,openedAt:void 0,items:[]}:s)}})})),V=(e,t="0 0 24 24",n)=>{const{size:r="1em",style:i,...l}=e;return o.jsx("svg",{viewBox:t,width:r,height:r,fill:"currentColor","aria-hidden":"true",style:{display:"inline-block",flexShrink:0,...i},...l,children:n})},l0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M7 9V3q0-.424.287-.712A.97.97 0 0 1 8 2q.424 0 .713.288Q9 2.575 9 3v6h1V3q0-.424.287-.712A.97.97 0 0 1 11 2q.424 0 .713.288Q12 2.575 12 3v6q0 1.4-.863 2.45A4.12 4.12 0 0 1 9 12.85V21q0 .424-.287.712A.97.97 0 0 1 8 22a.97.97 0 0 1-.713-.288A.97.97 0 0 1 7 21v-8.15a4.12 4.12 0 0 1-2.137-1.4Q4 10.4 4 9V3q0-.424.287-.712A.97.97 0 0 1 5 2q.424 0 .713.288Q6 2.575 6 3v6zm10 5h-2a.97.97 0 0 1-.713-.287A.97.97 0 0 1 14 13V7q0-1.75 1.287-3.375Q16.575 2 17.95 2q.45 0 .75.35t.3.825V21q0 .424-.288.712A.97.97 0 0 1 18 22a.97.97 0 0 1-.712-.288A.97.97 0 0 1 17 21z"})),qi=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12.703 5c.46 0 .881.252 1.097.656l.44.81 1.482-1.234c.181-.15.406-.232.64-.232H17a1 1 0 0 1 1 1v1c0 .553-.447 1-1 1h-1.931l1.722 3.16c.38-.094.787-.16 1.209-.16a4 4 0 1 1-4 4c0-1.278.575-2.366 1.472-3.1l-.481-.894C13.753 11.92 13 13.37 13 15c0 .316.034.678.1 1h-2.2c.066-.322.072-.684.072-1 0-2.762-2.21-5-5-5h-3V9c0-.553.476-1 1-1h3.2c.531 0 1.037.21 1.412.584L9.972 10l3.094-2.553-.513-.947h-1.831a.77.77 0 0 1-.75-.75c0-.414.362-.75.75-.75zM16 15c0 1.103.897 2 2 2s2-.897 2-2a2 2 0 0 0-2.222-1.988l.881 1.632a.749.749 0 1 1-1.318.712l-.882-1.631A2 2 0 0 0 16 15m-6.069.75a4 4 0 1 1 0-1.5H7.853A2 2 0 1 0 6 17c.84 0 1.56-.516 1.853-1.25zM5 15a.999.999 0 1 1 2 0 .999.999 0 1 1-2 0"})),Z2=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M18 13q.424 0 .712-.287A.97.97 0 0 0 19 12a.97.97 0 0 0-.288-.713A.97.97 0 0 0 18 11h-3a.97.97 0 0 0-.713.287A.97.97 0 0 0 14 12q0 .424.287.713.288.287.713.287zm0-3q.424 0 .712-.287A.97.97 0 0 0 19 9a.97.97 0 0 0-.288-.713A.97.97 0 0 0 18 8h-3a.97.97 0 0 0-.713.287A.97.97 0 0 0 14 9q0 .424.287.713.288.287.713.287zm-9 3q-.9 0-1.625.162-.724.163-1.275.513-.525.325-.8.737a1.57 1.57 0 0 0-.275.888q0 .3.225.5t.55.2h6.4q.325 0 .55-.213a.7.7 0 0 0 .225-.537q0-.424-.275-.825t-.8-.75a4 4 0 0 0-1.275-.513A7.5 7.5 0 0 0 9 13m0-1q.825 0 1.412-.588Q11 10.826 11 10t-.588-1.412A1.93 1.93 0 0 0 9 8q-.825 0-1.412.588A1.93 1.93 0 0 0 7 10q0 .825.588 1.412Q8.175 12 9 12m-5 8q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18V6q0-.824.587-1.412A1.93 1.93 0 0 1 4 4h16q.824 0 1.413.588Q22 5.175 22 6v12q0 .824-.587 1.413A1.93 1.93 0 0 1 20 20z"})),J2=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M15 21q-.825 0-1.412-.587A1.93 1.93 0 0 1 13 19v-4q0-.825.588-1.412A1.93 1.93 0 0 1 15 13h4q.824 0 1.413.588Q21 14.175 21 15v4q0 .824-.587 1.413A1.93 1.93 0 0 1 19 21zm0-10q-.825 0-1.412-.588A1.93 1.93 0 0 1 13 9V5q0-.824.588-1.412A1.93 1.93 0 0 1 15 3h4q.824 0 1.413.587Q21 4.176 21 5v4q0 .825-.587 1.412A1.93 1.93 0 0 1 19 11zM5 11q-.824 0-1.412-.588A1.93 1.93 0 0 1 3 9V5q0-.824.587-1.412A1.93 1.93 0 0 1 5 3h4q.825 0 1.412.587Q11 4.176 11 5v4q0 .825-.588 1.412A1.93 1.93 0 0 1 9 11zm0 10q-.824 0-1.412-.587A1.93 1.93 0 0 1 3 19v-4q0-.825.587-1.412A1.93 1.93 0 0 1 5 13h4q.825 0 1.412.588Q11 14.175 11 15v4q0 .824-.588 1.413A1.93 1.93 0 0 1 9 21z"})),ey=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M11.95 18q.525 0 .888-.363.362-.362.362-.887t-.362-.887a1.2 1.2 0 0 0-.888-.363q-.525 0-.887.363a1.2 1.2 0 0 0-.363.887q0 .525.363.887.362.363.887.363m.05 4a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m.1-14.3q.626 0 1.088.4t.462 1q0 .55-.338.975-.337.425-.762.8-.574.5-1.013 1.1-.437.6-.437 1.35 0 .35.263.588.262.237.612.237a.9.9 0 0 0 .638-.25q.262-.25.337-.625.1-.525.45-.937t.75-.788q.575-.55.987-1.2a2.65 2.65 0 0 0 .413-1.45q0-1.275-1.038-2.088Q13.476 6 12.1 6q-.95 0-1.812.4a2.8 2.8 0 0 0-1.313 1.225.9.9 0 0 0-.112.637.74.74 0 0 0 .337.513q.35.2.725.125a1 1 0 0 0 .625-.425q.274-.375.688-.575.412-.2.862-.2"})),ty=e=>V(e,"0 0 24 24",o.jsxs(o.Fragment,{children:[o.jsx("path",{d:"M17.707 7.793a1 1 0 1 0-1.414 1.414L18.086 11H9a1 1 0 1 0 0 2h9.086l-1.793 1.793a1 1 0 0 0 1.414 1.414l2.793-2.793a2 2 0 0 0 0-2.828z"}),o.jsx("path",{d:"M3 5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1a1 1 0 1 1-2 0V5a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1a1 1 0 1 1 2 0v1a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"})]})),Tu=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 12q-1.65 0-2.825-1.175T8 8t1.175-2.825T12 4t2.825 1.175T16 8t-1.175 2.825T12 12m-8 6v-.8q0-.85.438-1.562.437-.713 1.162-1.088a14.8 14.8 0 0 1 3.15-1.163A13.8 13.8 0 0 1 12 13q1.65 0 3.25.387 1.6.388 3.15 1.163.724.375 1.163 1.087Q20 16.35 20 17.2v.8q0 .824-.587 1.413A1.93 1.93 0 0 1 18 20H6q-.824 0-1.412-.587A1.93 1.93 0 0 1 4 18"})),ny=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M4 18a.97.97 0 0 1-.712-.288A.97.97 0 0 1 3 17q0-.424.288-.712A.97.97 0 0 1 4 16h16q.424 0 .712.288.288.287.288.712 0 .424-.288.712A.97.97 0 0 1 20 18zm0-5a.97.97 0 0 1-.712-.287A.97.97 0 0 1 3 12q0-.424.288-.713A.97.97 0 0 1 4 11h16q.424 0 .712.287.288.288.288.713 0 .424-.288.713A.97.97 0 0 1 20 13zm0-5a.97.97 0 0 1-.712-.287A.97.97 0 0 1 3 7q0-.424.288-.713A.97.97 0 0 1 4 6h16q.424 0 .712.287Q21 6.576 21 7q0 .424-.288.713A.97.97 0 0 1 20 8z"})),ry=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M3 18v-2h13v2zm16.6-1-5-5 5-5L21 8.4 17.4 12 21 15.6zM3 13v-2h10v2zm0-5V6h13v2z"})),un=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M9.5 16q-2.725 0-4.612-1.887T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5a6.1 6.1 0 0 1-1.3 3.8l5.6 5.6a.95.95 0 0 1 .275.7.95.95 0 0 1-.275.7.95.95 0 0 1-.7.275.95.95 0 0 1-.7-.275l-5.6-5.6q-.75.6-1.725.95T9.5 16m0-2q1.875 0 3.188-1.312Q14 11.375 14 9.5t-1.312-3.187T9.5 5 6.313 6.313 5 9.5t1.313 3.188T9.5 14"})),iy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 20q-3.35 0-5.675-2.325T4 12t2.325-5.675T12 4q1.725 0 3.3.713A7.6 7.6 0 0 1 18 6.75V5q0-.424.288-.713A.97.97 0 0 1 19 4q.424 0 .712.287Q20 4.576 20 5v5q0 .424-.288.713A.97.97 0 0 1 19 11h-5a.97.97 0 0 1-.713-.287A.97.97 0 0 1 13 10q0-.424.287-.713A.97.97 0 0 1 14 9h3.2a5.84 5.84 0 0 0-2.187-2.2A5.93 5.93 0 0 0 12 6Q9.5 6 7.75 7.75T6 12t1.75 4.25T12 18q1.699 0 3.113-.863a5.95 5.95 0 0 0 2.187-2.312 1.07 1.07 0 0 1 .563-.487q.362-.138.737-.013a.9.9 0 0 1 .575.525q.175.4-.025.75a8.1 8.1 0 0 1-2.925 3.2Q14.325 20 12 20"})),Ai=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M9.094 3.53c-.182.547-.598.977-1.102 1.257a8 8 0 0 0-.232.135c-.495.297-1.076.442-1.641.327l-1.202-.246a2 2 0 0 0-2.133.96l-.62 1.075a2 2 0 0 0 .235 2.327l.815.919c.382.43.547 1.005.538 1.58q-.003.135 0 .271c.009.576-.156 1.15-.538 1.581l-.815.92a2 2 0 0 0-.236 2.326l.621 1.076a2 2 0 0 0 2.133.96l1.202-.247c.565-.115 1.146.03 1.64.327q.116.069.233.135c.504.28.92.71 1.102 1.257l.388 1.163A2 2 0 0 0 11.379 23h1.242a2 2 0 0 0 1.897-1.367l.388-1.163c.182-.547.598-.977 1.102-1.257a8 8 0 0 0 .232-.135c.495-.297 1.076-.442 1.641-.327l1.202.246a2 2 0 0 0 2.133-.96l.62-1.075a2 2 0 0 0-.235-2.327l-.815-.919c-.382-.43-.547-1.005-.538-1.58q.003-.135 0-.272c-.009-.575.156-1.15.538-1.58l.815-.92a2 2 0 0 0 .236-2.326l-.621-1.076a2 2 0 0 0-2.133-.96l-1.202.247c-.565.115-1.146-.03-1.64-.327a8 8 0 0 0-.233-.135c-.504-.28-.92-.71-1.102-1.257l-.388-1.162A2 2 0 0 0 12.621 1h-1.242a2 2 0 0 0-1.897 1.368zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"})),Sr=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 11.5A2.5 2.5 0 0 1 9.5 9 2.5 2.5 0 0 1 12 6.5 2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"})),On=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"})),s0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"m3.986 21.191 5.303-1.06a1 1 0 0 0 .51-.274l6.65-6.65a1 1 0 0 0 0-1.414L12.208 7.55a1 1 0 0 0-1.414 0l-6.65 6.65a1 1 0 0 0-.273.511l-1.061 5.303a1 1 0 0 0 1.177 1.177M20.192 5.222l-1.414-1.414a3 3 0 0 0-4.242 0l-.986.985a1 1 0 0 0 0 1.414l4.243 4.243a1 1 0 0 0 1.414 0l.985-.986a3 3 0 0 0 0-4.242"})),oy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M7 21q-.824 0-1.412-.587A1.93 1.93 0 0 1 5 19V6a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 5q0-.424.287-.713A.97.97 0 0 1 5 4h4q0-.424.287-.712A.97.97 0 0 1 10 3h4q.424 0 .713.288Q15 3.575 15 4h4q.424 0 .712.287Q20 4.576 20 5q0 .424-.288.713A.97.97 0 0 1 19 6v13q0 .824-.587 1.413A1.93 1.93 0 0 1 17 21zm3-4q.424 0 .713-.288A.97.97 0 0 0 11 16V9a.97.97 0 0 0-.287-.713A.97.97 0 0 0 10 8a.97.97 0 0 0-.713.287A.97.97 0 0 0 9 9v7q0 .424.287.712Q9.576 17 10 17m4 0q.424 0 .713-.288A.97.97 0 0 0 15 16V9a.97.97 0 0 0-.287-.713A.97.97 0 0 0 14 8a.97.97 0 0 0-.713.287A.97.97 0 0 0 13 9v7q0 .424.287.712.288.288.713.288"})),ly=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M4 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 2 18v-3.375q0-.275.175-.475a.76.76 0 0 1 .45-.25q.6-.2.987-.725A1.93 1.93 0 0 0 4 12q0-.65-.388-1.175a2 2 0 0 0-.987-.725.76.76 0 0 1-.45-.25A.7.7 0 0 1 2 9.375V6q0-.824.587-1.412A1.93 1.93 0 0 1 4 4h16q.824 0 1.413.588Q22 5.175 22 6v3.375a.7.7 0 0 1-.175.475.76.76 0 0 1-.45.25q-.6.2-.988.725Q20 11.35 20 12t.387 1.175.988.725a.76.76 0 0 1 .45.25.7.7 0 0 1 .175.475V18q0 .824-.587 1.413A1.93 1.93 0 0 1 20 20zm8-3q.424 0 .713-.288A.97.97 0 0 0 13 16a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 15a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 16q0 .424.287.712.288.288.713.288m0-4q.424 0 .713-.287A.97.97 0 0 0 13 12a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 11a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 12q0 .424.287.713.288.287.713.287m0-4q.424 0 .713-.287A.97.97 0 0 0 13 8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 8q0 .424.287.713Q11.576 9 12 9"})),a0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M13 11.6V8a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 7a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 8v3.975q0 .2.075.388.075.187.225.337l3.3 3.3a.95.95 0 0 0 .7.275A.95.95 0 0 0 16 16a.95.95 0 0 0 .275-.7.95.95 0 0 0-.275-.7zM12 22a9.7 9.7 0 0 1-3.9-.788 10.1 10.1 0 0 1-3.175-2.137q-1.35-1.35-2.137-3.175A9.7 9.7 0 0 1 2 12q0-2.075.788-3.9a10.1 10.1 0 0 1 2.137-3.175q1.35-1.35 3.175-2.137A9.7 9.7 0 0 1 12 2q2.075 0 3.9.788a10.1 10.1 0 0 1 3.175 2.137q1.35 1.35 2.137 3.175A9.7 9.7 0 0 1 22 12a9.7 9.7 0 0 1-.788 3.9 10.1 10.1 0 0 1-2.137 3.175q-1.35 1.35-3.175 2.137A9.7 9.7 0 0 1 12 22m0-2q3.325 0 5.663-2.337T20 12t-2.337-5.662T12 4 6.338 6.338 4 12t2.338 5.663T12 20"})),sy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 10.59 3.3 3.3a.996.996 0 1 1-1.41 1.41L11.3 13.7a1 1 0 0 1-.3-.71V8a1 1 0 1 1 2 0z"})),c0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14zM5 8V6h14v2z"})),Vi=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"})),ay=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M3 10V4q0-.424.288-.712A.97.97 0 0 1 4 3h6q.424 0 .713.288Q11 3.575 11 4v6q0 .424-.287.713A.97.97 0 0 1 10 11H4a.97.97 0 0 1-.712-.287A.97.97 0 0 1 3 10m2-1h4V5H5zM3 20v-6q0-.424.288-.713A.97.97 0 0 1 4 13h6q.424 0 .713.287.287.288.287.713v6q0 .424-.287.712A.97.97 0 0 1 10 21H4a.97.97 0 0 1-.712-.288A.97.97 0 0 1 3 20m2-1h4v-4H5zm8-9V4q0-.424.287-.712A.97.97 0 0 1 14 3h6q.424 0 .712.288Q21 3.575 21 4v6q0 .424-.288.713A.97.97 0 0 1 20 11h-6a.97.97 0 0 1-.713-.287A.97.97 0 0 1 13 10m2-1h4V5h-4zm4 12v-2h2v2zm-6-6v-2h2v2zm2 2v-2h2v2zm-2 2v-2h2v2zm2 2v-2h2v2zm2-2v-2h2v2zm0-4v-2h2v2zm2 2v-2h2v2z"})),d0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 20.2A1.01 1.01 0 0 0 3.8 21.454l3.032-.892A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2M9.738 14.263c2.023 2.022 3.954 2.289 4.636 2.314 1.037.038 2.047-.754 2.44-1.673a.7.7 0 0 0-.088-.703c-.548-.7-1.289-1.203-2.013-1.703a.71.71 0 0 0-.973.158l-.6.915a.23.23 0 0 1-.305.076c-.407-.233-1-.629-1.426-1.055s-.798-.992-1.007-1.373a.23.23 0 0 1 .067-.291l.924-.686a.71.71 0 0 0 .12-.94c-.448-.656-.97-1.49-1.727-2.043a.7.7 0 0 0-.684-.075c-.92.394-1.716 1.404-1.678 2.443.025.682.292 2.613 2.314 4.636"})),cy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M21.167 13.63c0-4.574-3.392-8.362-7.798-9.024.187-.269.298-.593.298-.945C13.667 2.743 12.92 2 12 2c-.92 0-1.667.743-1.667 1.661 0 .352.111.676.298.945-4.406.662-7.798 4.45-7.798 9.023a.832.832 0 1 0 0 1.662h2.483c-1.048.834-1.888 1.932-2.368 3.237l-.832 2.259a.83.83 0 0 0 .495 1.066.836.836 0 0 0 1.07-.494l.832-2.258a5.85 5.85 0 0 1 5.475-3.811h3.262c.525 0 .952.426.952.95 0 .468-.351.872-.818.938l-4.3.612a.832.832 0 1 0 .235 1.645l4.3-.612c.498-.07.946-.285 1.311-.592.018-.013 3.165-2.73 3.165-2.73.335-.3.9-.265 1.188.084a.837.837 0 0 1-.066 1.168l-4.426 3.786a.83.83 0 0 0-.09 1.172c.301.348.828.387 1.176.088l4.436-3.794a2.5 2.5 0 0 0 .69-2.714h.164a.832.832 0 1 0 0-1.662m-16.667 0c0-4.123 3.365-7.477 7.5-7.477s7.5 3.354 7.5 7.476z"})),dy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"m5.825 17 1.9 1.9q.3.3.287.7-.012.4-.312.7-.3.276-.7.287a.92.92 0 0 1-.7-.287l-3.6-3.6a.9.9 0 0 1-.213-.325A1.1 1.1 0 0 1 2.425 16q0-.2.062-.375A.9.9 0 0 1 2.7 15.3l3.6-3.6a.93.93 0 0 1 .687-.275q.413 0 .713.275.3.3.3.713 0 .412-.3.712L5.825 15H20q.424 0 .712.287.288.288.288.713 0 .424-.288.712A.97.97 0 0 1 20 17zm12.35-8H4a.97.97 0 0 1-.713-.288A.97.97 0 0 1 3 8q0-.424.287-.713A.97.97 0 0 1 4 7h14.175l-1.9-1.9a.92.92 0 0 1-.287-.7Q16 4 16.3 3.7q.3-.275.7-.288t.7.288l3.6 3.6q.15.15.212.325.063.175.063.375t-.062.375a.9.9 0 0 1-.213.325l-3.6 3.6a.93.93 0 0 1-.687.275q-.413 0-.713-.275-.3-.3-.3-.713 0-.412.3-.712z"})),qa=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M11 18h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1M3 7c0 .55.45 1 1 1h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1m4 6h10c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1"})),u0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M16.175 13H5a.97.97 0 0 1-.713-.287A.97.97 0 0 1 4 12q0-.424.287-.713A.97.97 0 0 1 5 11h11.175l-4.9-4.9a.92.92 0 0 1-.287-.7Q11 5 11.3 4.7q.3-.275.7-.288t.7.288l6.6 6.6q.15.15.212.325.063.175.063.375t-.062.375a.9.9 0 0 1-.213.325l-6.6 6.6a.93.93 0 0 1-.687.275q-.413 0-.713-.275-.3-.3-.3-.713 0-.412.3-.712z"})),Cr=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"})),p0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"})),f0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5M12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5m0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3"})),uy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 20q-.825 0-1.412-.587A1.93 1.93 0 0 1 10 18q0-.824.588-1.413A1.93 1.93 0 0 1 12 16q.825 0 1.412.587Q14 17.176 14 18q0 .824-.588 1.413A1.93 1.93 0 0 1 12 20m0-6q-.825 0-1.412-.588A1.93 1.93 0 0 1 10 12q0-.825.588-1.412A1.93 1.93 0 0 1 12 10q.825 0 1.412.588Q14 11.175 14 12t-.588 1.412A1.93 1.93 0 0 1 12 14m0-6q-.825 0-1.412-.588A1.93 1.93 0 0 1 10 6q0-.824.588-1.412A1.93 1.93 0 0 1 12 4q.825 0 1.412.588Q14 5.175 14 6q0 .824-.588 1.412A1.93 1.93 0 0 1 12 8"})),h0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"})),Hc=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"})),Va=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-2 14.5v-9l6 4.5z"})),py=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M2.725 21a.973.973 0 0 1-.85-.5 1.1 1.1 0 0 1-.138-.488.9.9 0 0 1 .138-.512l9.25-16q.15-.25.387-.375T12 3t.488.125a1 1 0 0 1 .387.375l9.25 16q.15.25.137.512a1.1 1.1 0 0 1-.137.488.97.97 0 0 1-.85.5zm1.725-2h15.1L12 6zM12 18q.424 0 .713-.288A.97.97 0 0 0 13 17a.97.97 0 0 0-.287-.712A.97.97 0 0 0 12 16a.97.97 0 0 0-.713.288A.97.97 0 0 0 11 17q0 .424.287.712.288.288.713.288m0-3q.424 0 .713-.287A.97.97 0 0 0 13 14v-3a.97.97 0 0 0-.287-.713A.97.97 0 0 0 12 10a.97.97 0 0 0-.713.287A.97.97 0 0 0 11 11v3q0 .424.287.713.288.287.713.287"})),m0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M1 12.89h1.674l.93-4.778H1.93zm1.022-5.347h1.682l.276-1.43H2.3zm1.304 6.69H5l1.023-5.16H7.28l.185-.96H6.232l.047-.217c.07-.407.21-.864.837-.864.373 0 .721.024 1.07.192l.186-1.008A3.6 3.6 0 0 0 7.162 6c-1.348 0-2.278.816-2.627 2.112h-.581l-.186.96h.58z"})),g0=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2m-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2m6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2z"})),fy=e=>V(e,"0 0 24 24",o.jsx("path",{d:"M9 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2M3 18v-1c0-2.66 5.33-4 8-4 .36 0 .74.03 1.13.07A5.98 5.98 0 0 0 11 16.5c0 .52.08 1.02.21 1.5zm14.5-6.5c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5S22 18.49 22 16s-2.01-4.5-4.5-4.5m2.31 5.74-1.18 1.18-1.88-1.88V13h1.5v2.92z"})),hy=j.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,my=j.h1`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 24px;
  color: #545454;
  margin: 0;
`,gy=j.div`
  position: relative;
  background: #ededed;
  border-radius: 12px 12px 0 0;
  overflow: hidden;
`,xy=j.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,yy=j.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 12px;
  border: none;
  background: ${({$active:e})=>e?"#ffffff":"transparent"};
  color: ${({$active:e})=>e?"#c8131b":"#545454"};
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  font-weight: ${({$active:e})=>e?600:500};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.15s ease, color 0.15s ease;

  svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }

  &:hover {
    color: #c8131b;
  }
`,vy=[{key:"/motoboys",label:"Motoboys",icon:o.jsx(qi,{size:20}),path:"/delivery/motoboys"},{key:"/addresses",label:"Endereços",icon:o.jsx(Sr,{size:20}),path:"/delivery/addresses"},{key:"/opening-hours",label:"Funcionamento",icon:o.jsx(sy,{size:20}),path:"/delivery/opening-hours"},{key:"/scheduling",label:"Agendamento",icon:o.jsx(c0,{size:20}),path:"/delivery/scheduling"},{key:"/coupons",label:"Cupons",icon:o.jsx(ly,{size:20}),path:"/delivery/coupons"},{key:"/config",label:"Configurações Gerais",icon:o.jsx(Ai,{size:20}),path:"/delivery/config"}],wy=()=>{const e=Pr(),t=$r(),{user:n}=Re();return o.jsxs(hy,{children:[o.jsx(my,{children:"Configurações Delivery"}),o.jsx(gy,{children:o.jsx(xy,{role:"tablist",children:vy.map(r=>{const i=e.pathname.startsWith(r.path);return o.jsxs(yy,{type:"button",role:"tab","aria-selected":i,$active:i,onClick:()=>t(`${r.path}?name=${n.name}`),children:[r.icon,r.label]},r.key)})})})]})},Hr={primary:{default:"#c8131b",dark:"#94090f",darker:"#610206",lightest:"#e5a1a4"},red:{default:"#c8131b",dark:"#94090f",darker:"#610206",lightest:"#e5a1a4"},green:{default:"#2ec9b7",dark:"#1d9688",darker:"#0f635a",lightest:"#bce3de"},yellow:{default:"#ffb32f",dark:"#cc8c1d",darker:"#99670f",lightest:"#ffebc8"},blue:{default:"#01afff",dark:"#018ccc",darker:"#016999",lightest:"#99dfff"},orange:{default:"#FF7D24",dark:"#CC5F14",darker:"#994409",lightest:"#FFD8BD"}},jy={large:"12px",medium:"8px",small:"4px"},by=j.button`
  width: fit-content;
  height: ${({theme:e,$size:t})=>e.components.button.height[t]};
  border: none;
  padding: ${({theme:e,$size:t,$hasIcon:n,$textAndIcon:r})=>{const i=e.components.button.padding[t];return r?i.textAndIcon:n?i.icon:i.text}};
  background-color: ${({$colorKey:e,$customColor:t})=>t||Hr[e].default};
  border-radius: ${({$size:e})=>jy[e]};
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
  font-family: 'Poppins', sans-serif;
  font-size: ${({theme:e,$size:t})=>e.components.button.fontSize[t]};
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.5px;
  text-align: center;
  color: #ffffff;
  white-space: nowrap;

  svg {
    font-size: ${({theme:e,$size:t})=>e.components.button.iconSize[t]};
    fill: #ffffff;
    flex-shrink: 0;
    transition: all 0.3s;
  }

  &:hover {
    background-color: ${({$colorKey:e,$customColor:t})=>t||Hr[e].dark};
  }

  &:disabled {
    background-color: #ededed;
    color: #c6c6c6;
    cursor: default;
    svg {
      fill: #c6c6c6;
    }
  }

  ${({$variant:e,$colorKey:t,$customColor:n})=>{const r=n||Hr[t].default,i=n||Hr[t].dark,l=Hr[t].lightest;return e==="outlined"?Dt`
        background-color: transparent;
        border: 1px solid ${r};
        color: ${r};
        svg {
          fill: ${r};
        }
        &:hover:not(:disabled) {
          background-color: ${t==="red"||t==="primary"?"#fef2f2":"#f6f6f6"};
        }
        &:disabled {
          background-color: #f6f6f6;
          color: #c6c6c6;
          border-color: #c6c6c6;
        }
      `:e==="tonal"?Dt`
        background-color: ${l};
        color: ${i};
        svg {
          fill: ${i};
        }
        &:hover:not(:disabled) {
          filter: brightness(0.96);
        }
      `:e==="text"?Dt`
        background-color: transparent;
        color: ${r};
        svg {
          fill: ${r};
        }
        &:hover:not(:disabled) {
          background-color: rgba(0, 0, 0, 0.05);
        }
      `:null}}
`,L=({variant:e="default",size:t="medium",color:n="primary",customColor:r,icon:i,children:l,type:s="button",...a})=>o.jsxs(by,{type:s,$variant:e,$size:t,$colorKey:n,$customColor:r,$hasIcon:!!i,$textAndIcon:!!i&&!!l,...a,children:[i,l]}),Sy=j.div`
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  font-size: 12px;
  color: #7a7a7a;

  .icon-left,
  .icon-right {
    position: absolute;
    bottom: 50%;
    transform: translateY(50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #545454;
    svg {
      width: 20px;
      height: 20px;
      fill: #545454;
    }
  }

  .icon-left {
    left: 12px;
    pointer-events: none;
  }

  .icon-right {
    right: 12px;
    cursor: pointer;
  }

  input {
    height: 40px;
    width: 100%;
    padding: ${({$hasLeft:e,$hasRight:t})=>`8px ${t?"40px":"16px"} 8px ${e?"40px":"16px"}`};
    border-radius: 8px;
    border: 1px solid #7a7a7a;
    background-color: #ffffff;
    color: #222222;
    font-family: 'Poppins', sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: 0.1px;

    &::placeholder {
      color: #7a7a7a;
    }

    &:hover {
      border-color: #545454;
    }

    &:focus {
      outline: none;
      border-color: #222222;
    }
  }
`,Dn=({iconLeft:e,iconRight:t,onClear:n,value:r,...i})=>{const l=typeof r=="string"&&r.length>0&&!!n;return o.jsxs(Sy,{$hasLeft:!!e,$hasRight:!!t||l,children:[e&&o.jsx("span",{className:"icon-left",children:e}),o.jsx("input",{value:r,...i}),l?o.jsx("span",{className:"icon-right",onClick:n,children:o.jsx(Cr,{size:18})}):t&&o.jsx("span",{className:"icon-right",children:t})]})},Cy=j.div`
  box-sizing: border-box;
  display: flex;
  align-items: flex-end;
  background-color: transparent;
  width: fit-content;
  border-radius: 8px 8px 0 0;
  gap: 3px;
  position: relative;
  flex-wrap: wrap;
`,ky=j.div`
  padding: 5px ${({$horizontalPadding:e})=>e||20}px;
  border-radius: 8px 8px 0 0;
  background-color: ${({$selected:e})=>e?"#ffffff":"#f2f2f2"};
  ${({$selected:e})=>e&&"box-shadow: 1px 0px 5px 1px rgba(0,0,0,0.1);"}
  clip-path: inset(-15px -15px 0px -15px);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid transparent;
  transition: all 0.2s;
  z-index: ${({$selected:e})=>e?3:1};

  font-family: 'Poppins', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  text-align: center;
  color: #2e2c2d;
  white-space: nowrap;

  @media (max-width: 1150px) {
    font-size: 12px;
    padding: 5px 15px;
  }
`,_y=j.div`
  min-width: 25px;
  width: fit-content;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background-color: #a2a2a2;
  font-family: 'Poppins', sans-serif;
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  color: #ffffff;
`,x0=({tabs:e,selected:t,onChangeTab:n,counter:r,horizontalPadding:i})=>o.jsx(Cy,{children:e.map((l,s)=>o.jsxs(ky,{$selected:t===s,$horizontalPadding:i,onClick:()=>n(s),children:[o.jsx("span",{children:l}),r&&r[s]!==null&&r[s]!==void 0&&r[s]>0&&o.jsx(_y,{children:r[s]})]},l))}),zy=j.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
  user-select: none;
  margin: 0;
  opacity: ${({$disabled:e})=>e?.5:1};
`,Ey=j.span`
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 2px solid ${({$checked:e,$accent:t})=>e?t||"#c8131b":t||"#7a7a7a"};
  background-color: ${({$checked:e,$accent:t})=>e?t||"#c8131b":"#ffffff"};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  transition: all 0.15s;
  flex-shrink: 0;
`,Py=j.span`
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #222222;
`,oe=({checked:e,onChange:t,label:n,disabled:r,accentColor:i})=>o.jsxs(zy,{$disabled:r,onClick:l=>{l.preventDefault(),l.stopPropagation(),!r&&t&&t()},children:[o.jsx(Ey,{$checked:e,$accent:i,children:e&&o.jsx(Hc,{size:14})}),n&&o.jsx(Py,{children:n})]}),$y=j.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
`,Iy=j.button`
  background: transparent;
  border: none;
  padding: 0 0 8px 0;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: ${({$active:e})=>e?"#222222":"#545454"};
  border-bottom: 2px solid ${({$active:e})=>e?"#c8131b":"transparent"};
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: #222222;
  }

  &:focus {
    outline: none;
  }
`,Dl=({tabs:e,selected:t,onChangeTab:n})=>o.jsx($y,{role:"tablist",children:e.map((r,i)=>o.jsx(Iy,{type:"button",role:"tab","aria-selected":t===i,$active:t===i,onClick:()=>n(i),children:r},r))}),Ty=j.button`
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 999px;
  border: none;
  padding: 2px;
  background-color: ${({$checked:e,$color:t})=>e?t||"#2EC9B7":"#c6c6c6"};
  cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
  opacity: ${({$disabled:e})=>e?.5:1};
  transition: background-color 0.2s ease;
  flex-shrink: 0;
`,Ay=j.span`
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transform: translateX(${({$checked:e})=>e?"20px":"0px"});
  transition: transform 0.2s ease;
`,Te=({checked:e,onChange:t,color:n,disabled:r})=>o.jsx(Ty,{type:"button",role:"switch","aria-checked":e,$checked:e,$color:n,$disabled:r,onClick:()=>!r&&t(),children:o.jsx(Ay,{$checked:e})}),Ny=j.div`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(34, 34, 34, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;

  @media (max-width: 768px) {
    align-items: flex-end;
  }
`,Ry=j.div`
  display: flex;
  flex-direction: column;
  width: ${({$width:e})=>e||"560px"};
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 0px 1px 0px rgba(0, 0, 0, 0.12);

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
    max-height: 92vh;
    border-radius: 24px 24px 0 0;
  }
`,Mn=({open:e,onClose:t,width:n,children:r})=>(y.useEffect(()=>{if(!e)return;const i=l=>{l.key==="Escape"&&t()};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[e,t]),e?o.jsx(Ny,{onClick:t,children:o.jsx(Ry,{$width:n,onClick:i=>i.stopPropagation(),children:r})}):null),Mo=j.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 999;
  min-width: ${({$width:e})=>e||"200px"};
  background: #ffffff;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 4px 8px 0px #00000024;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,pl=(e,t,n)=>{y.useEffect(()=>{if(!t)return;const r=i=>{e.current&&!e.current.contains(i.target)&&n()};return document.addEventListener("mousedown",r),()=>document.removeEventListener("mousedown",r)},[t,n,e])},Oy=j.header`
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  height: 48px;
  min-height: 48px;
  padding: 4px 8px;
  background-color: #ffffff;
  container-name: operation-header;
  container-type: inline-size;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: 0px 0px 2px 0px #0000001f, 0px 1px 2px 0px #00000024;
    clip-path: inset(0 0 -8px 0);
    pointer-events: none;
  }
`,Au=j.div`
  display: flex;
  align-items: center;
  gap: 8px;
  ${({$side:e})=>e==="left"?"flex: 1 1 auto; min-width: 0;":"flex-shrink: 0;"}
`,vs=j.button`
  position: relative;
  box-sizing: border-box;
  flex-shrink: 0;
  min-width: 52px;
  height: 40px;
  padding: 4px 6px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  border: none;
  border-radius: 8px;
  background-color: #f6f6f6;
  cursor: pointer;
  color: #c8131b;
  font-family: 'Poppins', sans-serif;
  text-align: center;
  font-size: 8px;
  font-weight: 600;
  line-height: 12px;
  white-space: nowrap;
  transition: background-color 0.3s linear;

  &:hover {
    background-color: #ededed;
  }

  > span {
    color: inherit;
  }

  > svg {
    width: 18px;
    height: 18px;
    fill: #c8131b;
  }
`,Dy=j.span`
  position: absolute;
  top: -4px;
  right: -4px;
  z-index: 1;
  box-sizing: border-box;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 2px solid #ffffff;
  border-radius: 9px;
  background-color: #ff7d24;
  color: #ffffff !important;
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
  text-align: center;
`,My=j.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  color: #545454;
  font-family: 'Poppins', sans-serif;
  margin-left: 4px;

  @media (max-width: 720px) {
    display: none;
  }
`,Fy=j.span`
  color: #545454;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: 0.1px;
`,Ly=j.span`
  color: #545454;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.5px;
  font-variant-numeric: tabular-nums;
`,By=j.button`
  display: flex;
  flex-shrink: 0;
  height: 40px;
  padding: 4px 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 8px;
  background-color: #f6f6f6;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;

  &:hover {
    background-color: #ededed;
  }
`,Wy=j.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,po=j.span`
  padding: 0 8px;
  border-radius: 8px;
  background-color: ${({$active:e})=>e?"#e4f4f2":"#f5d9db"};
  color: ${({$active:e})=>e?"#2ec9b7":"#c8131b"};
  font-size: 8px;
  font-weight: 600;
  line-height: 12px;
  white-space: nowrap;
`,qy=j.fieldset`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 2px;
  height: 40px;
  margin: 0;
  padding: 0 4px;
  border: none;
  border-radius: 8px;
  background-color: #f6f6f6;
`,ws=j.button`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  border: none;
  border-radius: 6px;
  background-color: ${({$open:e})=>e?"#ededed":"transparent"};
  cursor: pointer;
  font-family: 'Poppins', sans-serif;

  &:hover {
    background-color: #ededed;
  }
`,js=j.span`
  position: relative;
  display: flex;
  font-size: 18px;
  color: #545454;
`,bs=j.span`
  position: absolute;
  right: -3px;
  bottom: -3px;
  box-sizing: content-box;
  width: 7px;
  height: 7px;
  border: 1.5px solid #f6f6f6;
  border-radius: 50%;
  background-color: ${({$tone:e})=>e==="connected"?"#2ec9b7":"#c8131b"};
`,Vy=j.span`
  color: ${({$tone:e})=>e==="connected"?"#1d9688":"#c8131b"};
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.3px;
  font-variant-numeric: tabular-nums;
`,fo=j.div`
  position: absolute;
  top: 54px;
  right: ${({$right:e})=>e??8}px;
  z-index: 990;
  width: 288px;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 4px 8px 0px #00000024;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Qr=j.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`,Uy=()=>{const e=$r(),{user:t,orders:n,updateUser:r}=Re(),[i,l]=y.useState(()=>new Date),[s,a]=y.useState(!1),[c,d]=y.useState(null),[f,u]=y.useState(null),h=y.useRef(null);pl(h,!!c,()=>d(null)),y.useEffect(()=>{const m=setInterval(()=>l(new Date),15e3);return()=>clearInterval(m)},[]);const v=m=>String(m).padStart(2,"0"),w=`${v(i.getDate())}/${v(i.getMonth()+1)}/${i.getFullYear()} ${v(i.getHours())}:${v(i.getMinutes())}`,x=n.filter(m=>m.table.table_type==="delivery"&&m.basket.order_status==="pending"&&!m.scheduled_to).length,C=async m=>{try{await navigator.clipboard.writeText(m)}catch{}u(m),q.success("Link copiado!"),setTimeout(()=>u(null),2e3)},g=`https://pedido.takeat.app/${t.name}`,p=`https://cardapio.takeat.app/${t.name}`;return o.jsxs(o.Fragment,{children:[o.jsxs(Oy,{ref:h,children:[o.jsxs(Au,{$side:"left",children:[o.jsxs(vs,{type:"button",onClick:()=>e(`/operation?name=${t.name}`),children:[o.jsx(l0,{size:18}),o.jsx("span",{children:"Operação"})]}),o.jsxs(vs,{type:"button",onClick:()=>e(`/delivery/orders?name=${t.name}`),children:[o.jsx(qi,{size:18}),o.jsx("span",{children:"Delivery"}),x>0&&o.jsx(Dy,{children:x})]}),o.jsxs(vs,{type:"button",onClick:()=>a(!0),children:[o.jsx(ay,{size:18}),o.jsx("span",{children:"Links"})]}),o.jsxs(My,{children:[o.jsx(Fy,{title:t.fantasy_name,children:t.fantasy_name}),o.jsxs(Ly,{children:[t.operatorRole," · ",t.operatorName," · ",w]})]})]}),o.jsxs(Au,{$side:"right",children:[o.jsx(By,{type:"button",title:"Delivery e retirada",onClick:()=>d(c==="status"?null:"status"),children:o.jsxs(Wy,{children:[o.jsxs(po,{$active:t.is_delivery_active,children:["Delivery ",t.is_delivery_active?"ON":"OFF"]}),o.jsxs(po,{$active:t.is_withdrawal_active,children:["Retirada ",t.is_withdrawal_active?"ON":"OFF"]})]})}),o.jsxs(qy,{"aria-label":"Conexões da loja",children:[o.jsx(ws,{type:"button",title:"App de impressão",$open:c==="printer",onClick:()=>d(c==="printer"?null:"printer"),children:o.jsxs(js,{children:[o.jsx(Vi,{size:18}),o.jsx(bs,{$tone:t.printer_connected?"connected":"disconnected"})]})}),o.jsxs(ws,{type:"button",title:"WhatsApp",$open:c==="wpp",onClick:()=>d(c==="wpp"?null:"wpp"),children:[o.jsxs(js,{children:[o.jsx(d0,{size:18}),o.jsx(bs,{$tone:t.wpp_connected?"connected":"disconnected"})]}),o.jsx(Vy,{$tone:t.wpp_connected?"connected":"disconnected",children:t.wpp_connected?"1/1":"0/1"})]}),o.jsx(ws,{type:"button",title:"Status da loja no salão",$open:c==="store",onClick:()=>d(c==="store"?null:"store"),children:o.jsxs(js,{children:[o.jsx(cy,{size:18}),o.jsx(bs,{$tone:t.opened?"connected":"disconnected"})]})})]})]}),c==="status"&&o.jsxs(fo,{$right:130,children:[o.jsx("strong",{style:{fontSize:15,color:"#222222"},children:"Recebimento de Pedidos"}),o.jsxs(Qr,{children:[o.jsx("span",{style:{fontSize:14,color:"#545454"},children:"Delivery"}),o.jsx(Te,{checked:t.is_delivery_active,onChange:()=>{r({is_delivery_active:!t.is_delivery_active}),q.success(`Delivery ${t.is_delivery_active?"pausado":"ativado"}`)}})]}),o.jsxs(Qr,{children:[o.jsx("span",{style:{fontSize:14,color:"#545454"},children:"Retirada no balcão"}),o.jsx(Te,{checked:t.is_withdrawal_active,onChange:()=>{r({is_withdrawal_active:!t.is_withdrawal_active}),q.success(`Retirada ${t.is_withdrawal_active?"pausada":"ativada"}`)}})]}),o.jsx(L,{variant:"outlined",size:"medium",style:{width:"100%"},onClick:()=>{d(null),e(`/delivery/opening-hours?name=${t.name}`)},children:"Ajustar horários"})]}),c==="printer"&&o.jsxs(fo,{$right:80,children:[o.jsxs(Qr,{children:[o.jsx("strong",{style:{fontSize:14,color:"#222222"},children:"App de impressão"}),o.jsx(po,{$active:t.printer_connected,children:t.printer_connected?"Conectado":"Desconectado"})]}),o.jsx("span",{style:{fontSize:12,color:"#545454",lineHeight:"18px"},children:"O app está recebendo os pedidos da loja. A chave de acesso fica em Cadastros > Impressoras."}),o.jsx(L,{variant:"outlined",size:"small",onClick:()=>r({printer_connected:!t.printer_connected}),children:t.printer_connected?"Simular queda":"Reconectar"})]}),c==="wpp"&&o.jsxs(fo,{$right:40,children:[o.jsxs(Qr,{children:[o.jsx("strong",{style:{fontSize:14,color:"#222222"},children:"Conexão WhatsApp"}),o.jsx(po,{$active:t.wpp_connected,children:t.wpp_connected?"Conectado 1/1":"Desconectado"})]}),o.jsx("span",{style:{fontSize:12,color:"#545454",lineHeight:"18px"},children:"Instância principal ativa para envio automático de status ao cliente e motoboy."}),o.jsx(L,{variant:"outlined",size:"small",onClick:()=>r({wpp_connected:!t.wpp_connected}),children:t.wpp_connected?"Desconectar teste":"Reconectar"})]}),c==="store"&&o.jsxs(fo,{$right:8,children:[o.jsxs(Qr,{children:[o.jsx("strong",{style:{fontSize:14,color:"#222222"},children:"Loja Aberta"}),o.jsx(Te,{checked:t.opened,onChange:()=>{r({opened:!t.opened}),q.success(`Loja ${t.opened?"fechada":"aberta"}`)}})]}),o.jsx("span",{style:{fontSize:12,color:"#545454",lineHeight:"18px"},children:"Controla o recebimento de pedidos no cardápio digital e salão."})]})]}),o.jsxs(Mn,{open:s,onClose:()=>a(!1),width:"460px",children:[o.jsxs("div",{style:{padding:"20px 20px 8px",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsxs("div",{children:[o.jsx("h2",{style:{margin:0,fontSize:20,fontWeight:600,color:"#222"},children:"Links da loja"}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:13,color:"#545454"},children:"Copie um link para divulgar nas redes sociais ou no WhatsApp."})]}),o.jsx(L,{variant:"text",size:"small",icon:o.jsx(Cr,{size:18}),onClick:()=>a(!1)})]}),o.jsx("div",{style:{padding:20,display:"flex",flexDirection:"column",gap:12},children:[{title:"Delivery",desc:"Clientes pedem para entrega ou retirada",url:g},{title:"Cardápio só para ver",desc:"Clientes veem produtos e preços, sem fazer pedidos",url:p}].map(m=>o.jsxs("div",{style:{border:"1px solid #ededed",borderRadius:12,padding:12,display:"flex",flexDirection:"column",gap:8},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:600,fontSize:14,color:"#222"},children:m.title}),o.jsx("div",{style:{fontSize:12,color:"#545454"},children:m.desc})]}),o.jsxs("div",{style:{background:"#f6f6f6",borderRadius:8,padding:"8px 12px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[o.jsx("span",{style:{fontSize:13,color:"#222",overflow:"hidden",textOverflow:"ellipsis"},children:m.url}),o.jsx(L,{variant:"outlined",size:"medium",icon:f===m.url?o.jsx(Hc,{size:16}):o.jsx(h0,{size:16}),onClick:()=>C(m.url),children:f===m.url?"Copiado":"Copiar"})]})]},m.title))})]})]})},Hy=j.nav`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({$open:e})=>e?"224px":"64px"};
  flex-shrink: 0;
  height: 100dvh;
  padding: 8px 8px 12px;
  align-items: center;
  gap: 8px;
  background-color: #ffffff;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 1px 2px 0px #00000024;
  overflow-y: auto;
  overflow-x: hidden;
  transition: width 0.3s;
  z-index: 999;

  &::-webkit-scrollbar {
    display: none;
  }
`,Qy=j.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding-bottom: 8px;
  border-bottom: 1px solid #f6f6f6;

  svg {
    font-size: 24px;
    fill: #c8131b;
    flex-shrink: 0;
  }

  span.store-name {
    flex-grow: 1;
    display: none;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #222222;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0.1px;
  }

  ${({$open:e})=>e&&Dt`
      flex-direction: row-reverse;
      justify-content: space-between;
      span.store-name {
        display: -webkit-box;
      }
    `}
`,Gy=j.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: none;
  background: transparent;
  border-radius: 8px;
  color: #c8131b;

  &:hover {
    background-color: #f6f6f6;
  }
  &:active {
    background-color: rgba(229, 161, 164, 0.38);
  }
`,Ky=j.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 2px solid transparent;
  background: linear-gradient(135deg, #c8131b 0%, #94090f 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.3s;
  user-select: none;

  &:hover {
    border-color: #c8131b;
  }
`,Yy=j.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  flex-grow: 1;
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
`,Xy=j.div`
  justify-self: flex-end;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #f6f6f6;
  width: 100%;
`,Zy=j.div`
  position: relative;
  width: 100%;
  height: ${({$open:e})=>e?"40px":"48px"};
  padding: ${({$open:e})=>e?"0":"8px"};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  border-radius: 8px;
  cursor: pointer;

  ${({$open:e})=>!e&&Dt`
      svg {
        font-size: 24px;
        fill: #c8131b;
      }
      &:hover {
        background-color: #f6f6f6;
      }
    `}
`,Jy=j.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 100%;
    height: 16px;
    background-color: transparent;
    z-index: 0;
  }
`,Nu=j.button`
  position: relative;
  width: 100%;
  height: ${({$open:e})=>e?"unset":"48px"};
  padding: 8px;
  border: none;
  background: transparent;
  display: flex;
  flex-direction: ${({$open:e})=>e?"row":"column"};
  justify-content: center;
  align-items: center;
  gap: ${({$open:e})=>e?"8px":"2px"};
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;

  svg {
    font-size: 24px;
    fill: #c8131b;
    color: #c8131b;
    flex-shrink: 0;
  }

  svg.chevron {
    font-size: 18px;
    fill: #545454;
    color: #545454;
    transition: transform 0.3s;
    ${({$catOpen:e})=>e&&"transform: rotateX(180deg);"}
  }

  span {
    color: #222222;
    font-family: 'Poppins', sans-serif;
    font-size: ${({$open:e})=>e?"14px":"8px"};
    font-weight: 600;
    line-height: ${({$open:e})=>e?"20px":"12px"};
    text-align: ${({$open:e})=>e?"left":"center"};
    ${({$open:e})=>e&&"flex-grow: 1;"}
    white-space: nowrap;
  }

  &:hover {
    background-color: #f6f6f6;
  }

  &:active {
    background-color: rgba(229, 161, 164, 0.38);
  }

  ${({$selected:e})=>e&&Dt`
      background-color: #c8131b !important;
      span {
        color: #ffffff;
      }
      svg,
      svg.chevron {
        fill: #ffffff;
        color: #ffffff;
      }
    `}
`,Ru=j.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow: hidden;
`,ho=j.button`
  display: flex;
  align-items: center;
  border: none;
  background: ${({$active:e})=>e?"rgba(229, 161, 164, 0.38)":"transparent"};
  margin-left: ${({$indent:e})=>e?"32px":"0"};
  padding: 8px;
  border-radius: 8px;
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0.1px;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f6f6f6;
  }
`,Ou=j.div`
  z-index: 9999;
  position: fixed;
  top: ${({$top:e})=>e}px;
  left: ${({$left:e})=>e}px;
  max-height: ${({$maxHeight:e})=>e}px;
  padding-left: 20px;
  max-width: 300px;

  &::after {
    content: '';
    position: absolute;
    top: ${({$arrowTop:e})=>e}px;
    left: 12px;
    width: 0;
    height: 0;
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-right: 8px solid #ffffff;
    filter: drop-shadow(-2px 0px 1px rgba(0, 0, 0, 0.1));
  }
`,Du=j.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 175px;
  width: fit-content;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0px 0px 2px 0px #0000001f, 0px 2px 4px 0px #00000024;
`,Mu=j.span`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid #ededed;
  color: #c8131b;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
`,Fu=j.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  max-height: 60vh;
`,ev=()=>{const{sidebarOpen:e,toggleSidebar:t,user:n,logout:r}=Re(),i=Pr(),l=$r(),[s,a]=y.useState(null),[c,d]=y.useState(""),[f,u]=y.useState(null),[h,v]=y.useState(!1),w=y.useRef(null),x=b=>{l(`${b}?name=${n.name}`),u(null),v(!1)},C=y.useMemo(()=>[{text:"Operação",path:"/operation",icon:o.jsx(l0,{size:24}),subitems:[{text:"Mesa / Balcão",path:"/operation"},{text:"Reservas",path:"/reservations"},{text:"Caixa",path:"/operation/opening-box"},{text:"Comandas",path:"/operation/bills"},{text:"KDS",path:"/kitchen"}]},{text:"Delivery",path:"/delivery",icon:o.jsx(qi,{size:24}),subitems:[{text:"Pedidos",path:"/delivery/orders"},{text:"Rotas em andamento",path:"/delivery/routes-in-progress"},{text:"Horário de funcionamento",path:"/delivery/opening-hours"},{text:"Endereços",path:"/delivery/addresses"},{text:"Agendamento",path:"/delivery/scheduling"},{text:"Cupons",path:"/delivery/coupons"},{text:"Motoboys",path:"/delivery/motoboys"},{text:"Configurações",path:"/delivery/config"}]},{text:"Cadastros",path:"/register",icon:o.jsx(Z2,{size:24}),subitems:[{text:"Cardápio",path:"/register/menu"},{text:"Estoque",path:"/register/stock"},{text:"Códigos PDV (Integrações)",path:"/register/integracoes"},{text:"Vínculos Fiscais",path:"/register/fiscal"},{text:"Garçons",path:"/register/waiters"},{text:"Usuários",path:"/register/users"},{text:"Impressoras e outros",path:"/register/printers"},{text:"Mesas e Comandas",path:"/register/tables"},{text:"Notas Emitidas",path:"/fiscal/issued"}]},{text:"Ver mais",path:"/search",icon:o.jsx(J2,{size:24}),onClick:()=>x("/search")},{text:"Ajuda",path:"/help",icon:o.jsx(ey,{size:24}),barPosition:"footer",onClick:()=>x("/help")},{text:"Sair",path:"/logout",icon:o.jsx(ty,{size:24}),barPosition:"footer",onClick:r}],[n.name]),g=[{text:"Editar meu negócio",path:"/profile/info"},{text:"Alterar perfil da conta",path:"/profile/user-profile"},{text:"Tarefas",path:"/profile/tasks"}],m=y.useMemo(()=>C.flatMap(b=>b.subitems?b.subitems:b.barPosition?[]:[{text:b.text,path:b.path}]),[C]).filter(b=>b.text.toLowerCase().includes(c.toLowerCase())),S="/"+(i.pathname.split("/")[1]||""),_=C.filter(b=>!b.barPosition),z=C.filter(b=>b.barPosition==="footer"),k=n.fantasy_name.split(" ").filter(b=>b.length>2).slice(0,2).map(b=>b[0].toUpperCase()).join("")||"CP";return o.jsxs(Hy,{$open:e,role:"navigation","aria-label":"Menu principal",children:[o.jsxs(Qy,{$open:e,children:[o.jsx(Gy,{type:"button",onClick:t,"aria-label":e?"Fechar menu":"Abrir menu",children:e?o.jsx(ry,{size:24}):o.jsx(ny,{size:24})}),e&&o.jsx("span",{className:"store-name",children:n.fantasy_name}),o.jsx("div",{style:{height:50,display:"flex",alignItems:"center"},onMouseEnter:b=>{e||u({title:n.fantasy_name,subitems:g,rect:b.currentTarget.getBoundingClientRect()})},onMouseLeave:()=>!e&&u(null),onClick:()=>x("/profile/info"),children:o.jsx(Ky,{title:n.fantasy_name,children:k})})]}),o.jsxs(Yy,{children:[o.jsxs(Zy,{ref:w,$open:e,onMouseEnter:()=>{e||v(!0)},onMouseLeave:()=>{e||v(!1)},children:[e?o.jsx(Dn,{placeholder:"Buscar",iconLeft:o.jsx(un,{size:20}),value:c,onChange:b=>d(b.target.value),onClear:()=>d("")}):o.jsx(un,{size:24}),!e&&h&&w.current&&Pa.createPortal(o.jsx(Ou,{$top:Math.max(w.current.getBoundingClientRect().top-21,8),$left:w.current.getBoundingClientRect().right,$maxHeight:window.innerHeight-w.current.getBoundingClientRect().top-16,$arrowTop:28,onMouseEnter:()=>v(!0),onMouseLeave:()=>v(!1),children:o.jsxs(Du,{children:[o.jsx(Mu,{children:"Buscar"}),o.jsx("div",{style:{width:220},children:o.jsx(Dn,{placeholder:"Buscar",iconLeft:o.jsx(un,{size:18}),value:c,onChange:b=>d(b.target.value),onClear:()=>d("")})}),o.jsx(Fu,{children:c?m.length>0?m.map(b=>o.jsx(ho,{$active:i.pathname===b.path,onClick:()=>{x(b.path),d("")},children:b.text},b.path)):o.jsx("span",{style:{padding:8,fontSize:13,color:"#545454",textAlign:"center"},children:"Nenhum resultado encontrado"}):null})]})}),document.body)]}),e&&c?o.jsx(Ru,{children:m.length>0?m.map(b=>o.jsx(ho,{$active:i.pathname===b.path,onClick:()=>{x(b.path),d("")},children:b.text},b.path)):o.jsx("span",{style:{padding:8,fontSize:13,color:"#545454",textAlign:"center"},children:"Nenhum resultado encontrado"})}):_.map(b=>{var ee;const D=!!((ee=b.subitems)!=null&&ee.length),A=S===b.path,M=e&&s===b.text;return o.jsxs(Jy,{onMouseLeave:()=>{e||u(null)},children:[o.jsxs(Nu,{type:"button",$open:e,$selected:A,$catOpen:M,onMouseEnter:G=>{!e&&D&&u({title:b.text,subitems:b.subitems,rect:G.currentTarget.getBoundingClientRect()})},onClick:()=>{b.onClick?b.onClick():e&&D?a(s===b.text?null:b.text):D&&x(b.subitems[0].path)},children:[b.icon,o.jsx("span",{children:b.text}),e&&D&&o.jsx(p0,{size:18,className:"chevron"})]}),M&&D&&o.jsx(Ru,{children:b.subitems.map(G=>o.jsx(ho,{$indent:!0,$active:i.pathname===G.path,onClick:()=>x(G.path),children:G.text},G.path))})]},b.text)})]}),o.jsx(Xy,{children:z.map(b=>o.jsxs(Nu,{type:"button",$open:e,$selected:S===b.path,$catOpen:!1,onClick:b.onClick,children:[b.icon,o.jsx("span",{children:b.text})]},b.text))}),!e&&f&&Pa.createPortal(o.jsx(Ou,{$top:Math.max(f.rect.top-21,8),$left:f.rect.right,$maxHeight:window.innerHeight-f.rect.top-16,$arrowTop:f.rect.height/2-8+(f.rect.top-Math.max(f.rect.top-21,8)),onMouseEnter:()=>u(f),onMouseLeave:()=>u(null),children:o.jsxs(Du,{children:[o.jsx(Mu,{children:f.title}),o.jsx(Fu,{children:f.subitems.map(b=>o.jsx(ho,{$active:i.pathname===b.path,onClick:()=>x(b.path),children:b.text},b.path))})]})}),document.body)]})},tv=j.div`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  position: relative;
  width: 100vw;
  height: 100dvh;
  max-width: 100vw;
  max-height: 100dvh;
  overflow: hidden;
`,nv=j.div`
  height: 100dvh;
  min-width: 0;
  background-color: #f6f6f6;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`,rv=j.main`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
`,iv=new Set(["/delivery/orders","/delivery/scheduled-calendar","/delivery/routes-in-progress"]),ov=({children:e})=>{const t=Pr(),n=t.pathname.startsWith("/delivery/")&&!iv.has(t.pathname);return o.jsxs(tv,{children:[o.jsx(ev,{}),o.jsxs(nv,{children:[o.jsx(Uy,{}),o.jsxs(rv,{children:[n&&o.jsx("div",{style:{padding:"20px 20px 0"},children:o.jsx(wy,{})}),e]})]})]})},lv=j.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #faf7f8;
`,sv=j.form`
  width: 100%;
  max-width: 488px;
  background: #ffffff;
  border-radius: 12px;
  padding: 32px 24px;
  box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 0px 1px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Lu=j.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  label {
    font-weight: 700;
    font-size: 14px;
    color: #222222;
  }
  input {
    width: 100%;
    max-width: 440px;
    height: 44px;
    padding: 10px 14px;
    border: 1px solid #c6c6c6;
    border-radius: 8px;
    font-size: 14px;
    &:focus {
      outline: none;
      border-color: #c8131b;
    }
  }
`,av=()=>{const{login:e}=Re(),[t,n]=y.useState("centraldeproducaohouse190@restaurante.app"),[r,i]=y.useState("••••••••");return o.jsx(lv,{children:o.jsxs(sv,{onSubmit:l=>{l.preventDefault(),e()},children:[o.jsxs("div",{children:[o.jsx("h1",{style:{margin:0,fontSize:22,fontWeight:700,color:"#222"},children:"Acessar Painel"}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:13,color:"#545454"},children:"Central de Produção House 190"})]}),o.jsxs(Lu,{children:[o.jsx("label",{htmlFor:"login-email",children:"E-mail ou usuário"}),o.jsx("input",{id:"login-email",type:"text",value:t,onChange:l=>n(l.target.value)})]}),o.jsxs(Lu,{children:[o.jsx("label",{htmlFor:"login-pass",children:"Senha"}),o.jsx("input",{id:"login-pass",type:"password",value:r,onChange:l=>i(l.target.value)})]}),o.jsx(L,{type:"submit",size:"large",style:{width:"100%"},children:"Entrar no Sistema"})]})})},Ar=j.div`
  display: flex;
  flex-direction: column;
  padding: 0 20px 32px;
  background: #f6f6f6;
  @media (max-width: 768px) {
    padding: 0 12px 24px;
  }
`,Nr=j.div`
  background: #ffffff;
  border-radius: 0 0 12px 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Bu=j.div`
  width: 100%;
  height: 1px;
  background: #ededed;
`,cv=j.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 12px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Ua=j.div`
  position: relative;
  background: #f6f6f6;
  border: 1px solid #ededed;
  border-radius: ${({$radius:e})=>e??12}px;
  padding: 16px;
  display: flex;
  flex-direction: ${({$direction:e})=>e??"column"};
  gap: ${({$gap:e})=>e??12}px;
`,mo=j.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  > span {
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0.15px;
    color: #545454;
    margin: 0;
  }
  input {
    width: 100%;
    height: 40px;
    padding: 10px 16px;
    border-radius: 8px;
    border: 1px solid #c6c6c6;
    background: #ffffff;
    font-size: 14px;
    color: #222222;
  }
`,dv=j.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,uv=j.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 12px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,Ss=j(Ua)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  gap: 12px;
`,Cs=j.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`,ks=j.div`
  display: flex;
  align-items: center;
  gap: 8px;
  svg {
    flex-shrink: 0;
    color: #545454;
  }
  span {
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 15px;
    line-height: 22px;
    letter-spacing: 0.15px;
    color: #545454;
  }
`,_s=j.p`
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.1px;
  color: #545454;
  margin: 0;
`,pv=j.div`
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 16px;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`,fv=j.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 298px;
  max-width: 100%;
  height: 220px;
  padding: 24px;
  border: 1px dashed #c6c6c6;
  background: #f6f6f6;
  border-radius: 12px;
  cursor: pointer;
  text-align: center;
  span {
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: 15px;
    line-height: 22px;
    color: #7a7a7a;
  }
`,hv=["#F17273","#ED4345","#E81416","#BA1012","#8B0C0D","#A82743","#FFC966","#FFB733","#FFA500","#CC8400","#996300","#2F1612","#FAEB36","#C8BC2B","#968D20","#AFDB72","#94CF43","#79C314","#619C10","#49750C","#91B1F1","#6D97EC","#487DE7","#3A64B9","#2B4B8B","#9386C4","#6F5EB1","#4B369D","#3C2B7E","#2D205E","#A986C4","#8D5EB1","#70369D","#5A2B7E","#43205E","#000000","#1D1B20","#211F26","#2B2930","#36343B"],mv=()=>{const{user:e,updateUser:t}=Re(),[n,r]=y.useState(0),[i,l]=y.useState(String(e.time_to_delivery)),[s,a]=y.useState(String(e.time_to_withdrawal)),[c,d]=y.useState(String(e.delivery_minimum_price)),[f,u]=y.useState(String(e.withdrawal_minimum_price)),[h,v]=y.useState("#E81416"),[w,x]=y.useState(!0),[C,g]=y.useState(!0),p=S=>{S.preventDefault(),t({time_to_delivery:Number(i)||40,time_to_withdrawal:Number(s)||20,delivery_minimum_price:Number(c)||0,withdrawal_minimum_price:Number(f)||0}),q.success("Configurações atualizadas com sucesso")},m=(S,_,z,k,b)=>o.jsxs(Ss,{children:[o.jsxs(Cs,{children:[o.jsxs(ks,{children:[S,o.jsx("span",{children:_})]}),o.jsx(_s,{children:z})]}),o.jsx(Te,{checked:k,onChange:b,color:"#2EC9B7"})]});return o.jsx(Ar,{children:o.jsxs(Nr,{children:[o.jsx(Dl,{tabs:["Configurações Gerais","Personalização"],selected:n,onChangeTab:r}),o.jsx(Bu,{}),n===0?o.jsxs("form",{onSubmit:p,style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsxs(cv,{children:[o.jsxs(Ua,{$radius:12,$direction:"column",$gap:12,children:[o.jsxs(mo,{children:[o.jsx("span",{children:"Tempo estimado para entrega (minutos)"}),o.jsx("input",{type:"number",value:i,onChange:S=>l(S.target.value)})]}),o.jsxs(mo,{children:[o.jsx("span",{children:"Tempo estimado para retirada (minutos)"}),o.jsx("input",{type:"number",value:s,onChange:S=>a(S.target.value)})]})]}),o.jsxs(Ua,{$radius:12,$direction:"column",$gap:12,children:[o.jsxs(mo,{children:[o.jsx("span",{children:"Valor mínimo para delivery (R$)"}),o.jsx("input",{type:"number",step:"0.01",value:c,onChange:S=>d(S.target.value)})]}),o.jsxs(mo,{children:[o.jsx("span",{children:"Valor mínimo para retirada (R$)"}),o.jsx("input",{type:"number",step:"0.01",value:f,onChange:S=>u(S.target.value)})]})]})]}),o.jsxs(dv,{children:[m(o.jsx(d0,{size:22}),"Aviso de aceite via whatsapp","Abre o WhatsApp Web automaticamente quando o pedido for aceito.",e.notify_whatsapp,()=>t({notify_whatsapp:!e.notify_whatsapp})),m(o.jsx(Ai,{size:22}),"Permitir pagamento na retirada","Cliente pode pagar apenas na hora da retirada.",e.payment_at_withdrawal,()=>t({payment_at_withdrawal:!e.payment_at_withdrawal})),m(o.jsx(Sr,{size:22}),"Usar trajeto real para calcular distância","Quando desativado, será usada a distância radial.",e.is_distance_by_path,()=>t({is_distance_by_path:!e.is_distance_by_path}))]}),o.jsxs(uv,{children:[m(o.jsx(Ai,{size:22}),"Aceitar automaticamente pedidos de delivery",'Pedidos não passam pela etapa "Novos Pedidos".',e.auto_accept,()=>t({auto_accept:!e.auto_accept})),m(o.jsx(m0,{size:22}),"Aceitar automaticamente pedidos do iFood",'Pedidos não passam pela etapa "Novos Pedidos".',e.ifood_auto_accept,()=>t({ifood_auto_accept:!e.ifood_auto_accept})),m(o.jsx(Vi,{size:22}),"Impressão automática dos pedidos delivery","Todos os pedidos do delivery serão impressos automaticamente ao serem aceitos.",e.auto_print_delivery,()=>t({auto_print_delivery:!e.auto_print_delivery})),m(o.jsx(u0,{size:22}),"CEP obrigatório em Pedidos Delivery","O cliente não poderá fazer o cadastro e finalizar o pedido sem informar o CEP.",e.cep_required,()=>t({cep_required:!e.cep_required}))]}),o.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:8},children:o.jsx(L,{type:"submit",size:"large",color:"red",children:"Salvar alterações"})})]}):o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsxs(pv,{children:[o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14,flex:1},children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#545454"},children:"Escolha uma cor para personalizar o seu delivery"}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[o.jsx("span",{style:{fontSize:16,fontWeight:600,color:"#666"},children:"Cor primária"}),o.jsx("div",{style:{width:40,height:40,borderRadius:8,background:h}})]}),o.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:hv.map(S=>o.jsx("button",{type:"button",onClick:()=>v(S),"aria-label":`Selecionar cor ${S}`,style:{cursor:"pointer",backgroundColor:S,height:30,width:30,borderRadius:8,border:h===S?"2px solid #000":"1px solid transparent"}},S))})]}),o.jsxs(fv,{children:[o.jsx("span",{style:{fontSize:32},children:"🖼️"}),o.jsx("span",{children:"Escolha uma imagem de capa"}),o.jsx("input",{type:"file",accept:"image/*",style:{display:"none"},onChange:()=>q.success("Imagem de capa atualizada com sucesso")})]})]}),o.jsx(Bu,{}),o.jsxs(Ss,{children:[o.jsxs(Cs,{children:[o.jsx(ks,{children:o.jsx("span",{children:"Mostrar tela de promoções"})}),o.jsx(_s,{children:"Caso ative, o cliente verá a tela de promoções assim que acessar o delivery."})]}),o.jsx(Te,{checked:w,onChange:()=>x(S=>!S),color:"#2EC9B7"})]}),o.jsxs(Ss,{children:[o.jsxs(Cs,{children:[o.jsx(ks,{children:o.jsx("span",{children:"Mostrar imagens das categorias"})}),o.jsx(_s,{children:"Quando ativado, as categorias serão exibidas com imagem no cardápio do delivery."})]}),o.jsx(Te,{checked:C,onChange:()=>g(S=>!S),color:"#2EC9B7"})]}),o.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:8},children:o.jsx(L,{size:"large",color:"red",onClick:()=>q.success("Configurações atualizadas com sucesso"),children:"Salvar alterações"})})]})]})})},gv=j.div`
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  height: 76vh;
  max-height: 680px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    height: auto;
    max-height: 85vh;
  }
`,xv=j.div`
  padding: 16px 20px;
  border-right: 1px solid #ededed;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
`,yv=j.form`
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
`,vv=j.div`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 6px;
  &::-webkit-scrollbar {
    height: 4px;
  }
`,wv=j.button`
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 72px;
  flex-shrink: 0;
  cursor: pointer;

  .ring {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    border: 2px solid ${({$active:e})=>e?"#ff7d24":"#ededed"};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
  }

  span {
    font-size: 11px;
    font-weight: ${({$active:e})=>e?700:500};
    color: #222222;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
  }
`,jv=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(122px, 1fr));
  gap: 10px;
`,bv=j.button`
  border: 1px solid #ededed;
  border-radius: 10px;
  padding: 8px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  text-align: center;

  &:hover {
    border-color: #c8131b;
  }
`,Sv=({open:e,onClose:t})=>{var ne;const{menu:n,user:r,createOrder:i}=Re(),[l,s]=y.useState(""),[a,c]=y.useState(((ne=n[0])==null?void 0:ne.id)||1),[d,f]=y.useState(!1),[u,h]=y.useState(""),[v,w]=y.useState(""),[x,C]=y.useState(!1),[g,p]=y.useState(!0),[m,S]=y.useState(!1),[_,z]=y.useState([]),k=n.find(O=>O.id===a)||n[0],b=((k==null?void 0:k.products)||[]).filter(O=>O.name.toLowerCase().includes(l.toLowerCase())),D=O=>{z(he=>he.find($=>$.id===O.id)?he.map($=>$.id===O.id?{...$,qty:$.qty+1}:$):[...he,{...O,qty:1}])},A=_.reduce((O,he)=>O+he.price*he.qty,0),M=!x&&g?7:0,ee=A+M,G=O=>{if(O.preventDefault(),!u.trim()||_.length===0){q.error("Informe o cliente e adicione ao menos 1 produto.");return}const he=Math.floor(19100+Math.random()*800),be=String(Math.floor(145+Math.random()*100)),$={session_id:he,basket:{id:he,basket_id:Number(be),order_status:r.auto_accept?"accepted":"pending",start_time:new Date().toISOString(),schedule:m?"Hoje 19:30 - 20:00":void 0},table:{table_type:"delivery",table_number:0},sales_channel:"TAKEAT",attendance_password:be,with_withdrawal:x,scheduled_to:m?new Date(Date.now()+36e5).toISOString():null,accepted_at:r.auto_accept?new Date().toISOString():null,is_paid:!1,total_delivery_price:ee,delivery_tax:M,discount:0,buyer_order_count:1,buyer:{name:u,phone:"(27) 99999-0000",delivery_address:{street:x?"Retirada no Balcão":"Av. Champagnat",number:x?"-":"190",neighborhood:"Praia da Costa",city:"Vila Velha",zip_code:"29100-011"}},brand:{id:1,name:r.name,fantasy_name:r.fantasy_name},intended_payment_method:"PIX / Maquininha na entrega",payments:[],items:_.map(N=>({id:N.id,name:N.name,qty:N.qty,unitPrice:N.price}))};i($),q.success("Pedido feito com sucesso"),h(""),z([]),t()};return o.jsx(Mn,{open:e,onClose:t,width:"1080px",children:o.jsxs(gv,{children:[o.jsxs(xv,{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:280},children:o.jsx(Dn,{placeholder:"Buscar produto",iconLeft:o.jsx(un,{size:18,style:{color:"#c8131b"}}),value:l,onChange:O=>s(O.target.value),onClear:()=>s(""),style:{borderColor:"#c8131b"}})}),o.jsx(L,{variant:"text",size:"small",icon:o.jsx(Cr,{size:18}),onClick:t})]}),o.jsxs("div",{style:{width:"fit-content",border:"1px solid #c6c6c6",borderRadius:10,padding:"6px 12px",display:"flex",alignItems:"center",gap:14},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:13,fontWeight:600,color:"#222"},children:r.fantasy_name}),o.jsx("div",{style:{fontSize:11,color:"#7a7a7a"},children:r.name})]}),o.jsx("span",{style:{fontSize:12,color:"#545454"},children:"ver todas ⌄"})]}),o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:13,fontWeight:600,color:"#222",marginBottom:8},children:"Categorias"}),o.jsx(vv,{children:n.map(O=>o.jsxs(wv,{type:"button",$active:a===O.id,onClick:()=>c(O.id),children:[o.jsx("div",{className:"ring",style:{background:O.imageBg},children:O.imageEmoji}),o.jsx("span",{children:O.name})]},O.id))})]}),o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:13,fontWeight:600,color:"#222",marginBottom:8},children:k==null?void 0:k.name}),o.jsx(jv,{children:b.map(O=>o.jsxs(bv,{type:"button",onClick:()=>D(O),children:[o.jsx("div",{style:{width:"100%",aspectRatio:"1 / 1",borderRadius:8,background:O.imageBg||"#f6f6f6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36},children:O.imageEmoji||"🍽️"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222",lineHeight:"15px"},children:O.name}),o.jsxs("span",{style:{fontSize:12,color:"#545454"},children:["R$ ",(O.deliveryPrice??O.price).toFixed(2).replace(".",",")]})]},O.id))})]})]}),o.jsxs(yv,{onSubmit:G,children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsx("h2",{style:{margin:0,fontSize:20,fontWeight:600,color:"#222"},children:"Delivery"}),o.jsx("strong",{style:{fontSize:18,color:"#222"},children:"Carrinho"})]}),o.jsx(oe,{label:"Aplicar desconto",checked:d,onChange:()=>f(O=>!O),accentColor:"#222222"}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,borderBottom:"1px solid #ededed",paddingBottom:10},children:[o.jsx("strong",{style:{fontSize:14,color:"#222"},children:"Carrinho"}),_.length===0?o.jsx("span",{style:{fontSize:13,color:"#545454"},children:"Sem itens no carrinho"}):_.map(O=>o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13},children:[o.jsxs("span",{children:[O.qty,"x ",O.name]}),o.jsxs("strong",{children:["R$ ",(O.qty*O.price).toFixed(2).replace(".",",")]})]},O.id)),o.jsxs("div",{style:{fontSize:13,color:"#222",marginTop:4},children:[o.jsx("strong",{children:"- Subtotal:"})," R$ ",A.toFixed(2)]})]}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[o.jsx("strong",{style:{fontSize:14,color:"#222"},children:"Informações do cliente"}),o.jsx("input",{placeholder:"Buscar por nome ou telefone",value:u,onChange:O=>h(O.target.value),style:Wu}),o.jsx("strong",{style:{fontSize:14,color:"#222",marginTop:4},children:"Data de nascimento"}),o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("input",{placeholder:"dd/mm/aaaa",value:v,onChange:O=>w(O.target.value),style:{...Wu,flex:1}}),o.jsx(L,{type:"button",disabled:!0,style:{background:"#cccccc",color:"#ffffff",minWidth:100},children:"Resgatar R$ 0"})]})]}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,marginTop:4},children:[o.jsx(oe,{label:"Retirada",checked:x,onChange:()=>C(O=>!O),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Cobrar taxa de entrega",checked:g,onChange:()=>p(O=>!O),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Agendado",checked:m,onChange:()=>S(O=>!O),accentColor:"#2ec9b7"})]}),o.jsxs("div",{style:{marginTop:"auto",paddingTop:12,display:"flex",flexDirection:"column",gap:8},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:15,fontWeight:700},children:[o.jsx("span",{children:"Total"}),o.jsxs("span",{children:["R$ ",ee.toFixed(2).replace(".",",")]})]}),o.jsx(L,{type:"submit",size:"large",color:"green",style:{width:"100%"},children:"Confirmar Pedido"})]})]})]})})},Wu={height:40,borderRadius:8,border:"1px solid #c6c6c6",padding:"0 12px",fontSize:13,width:"100%"},Cv=j.div`
  width: 100%;
  display: flex;
  gap: 8px;
  padding: 8px 0;
  flex-direction: column;
  ${({$isTurbo:e})=>e&&Dt`
      background: linear-gradient(90deg, rgba(255, 248, 235, 0.55) 0%, #ffffff 100%);
      border-radius: 6px;
      padding: 8px 6px;
    `}

  &:first-child {
    padding-top: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid #cdcdcd;
  }
`,kv=j.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #f6f6f6;
  gap: 4px;
  padding: 4px 8px 4px 4px;
  border-radius: 5px;
`,_v=j.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`,zv=j.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
`,Ev=j.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
`,Pv=j.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
`,$v=j.div`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #c8131b;
  color: #ffffff;
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,Iv=j.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 15px;
  font-weight: 700;
  line-height: normal;
  white-space: nowrap;
`,zs=j.span`
  min-width: 0;
  overflow: hidden;
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.1px;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Tv=j.div`
  display: flex;
  padding: 2px 8px;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: #7a7a7a;
  span {
    color: #f6f6f6;
    font-family: 'Poppins', sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0.1px;
  }
`,Es=j.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 6px;
  border-radius: 4px;
  background: ${({$bg:e})=>e};
  color: ${({$color:e})=>e};
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
`,Av=j.span`
  color: #545454;
  font-family: 'Poppins', sans-serif;
  font-size: 10px;
  font-weight: 500;
  line-height: normal;
  text-align: left;
`,Nv=j.div`
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  margin-left: 8px;
  color: #222222;
  font-family: 'Poppins', sans-serif;
`,Rv=j.span`
  font-size: 14px;
  font-weight: 600;
  line-height: normal;
  white-space: nowrap;
`,Ov=j.span`
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  white-space: nowrap;
`,Dv=j.div`
  display: flex;
  padding: 2px 6px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 100px;
  white-space: nowrap;
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  background: ${({$type:e})=>{switch(e){case"accepted":return"#fff8eb";case"ready":return"#fff2ea";case"ongoing":return"#e6f7ff";default:return"rgba(200, 19, 27, 0.1)"}}};
`,Mv=j.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`,Fv=j.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: normal;
  text-align: left;
`,Lv=j.span`
  color: #666666;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
`,qu=j.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: normal;
  text-align: left;
`,Vu=j.span`
  color: #222222;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  text-align: left;
`,Bv=j.span`
  color: #545454;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  strong {
    color: #222222;
  }
`,Wv=j.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
`;j.span`
  padding: 2px 8px;
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  background: ${({$paid:e})=>e?"#ebfaf8":"#fae8e9"};
  color: ${({$paid:e})=>e?"#0f635a":"#c8131b"};
`;const qv=j.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  align-self: flex-start;
`,Ps=j.button`
  border: none;
  background: transparent;
  padding: 2px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({$color:e})=>e};
  border-radius: 4px;
  outline: none;

  &:hover {
    background: #f6f6f6;
  }

  &:focus-visible {
    outline: 2px solid #c8131b;
  }
`,Uu=e=>{if(!e)return"0h0m";const t=Math.max(0,Date.now()-new Date(e).getTime()),n=Math.floor(t/36e5),r=Math.floor(t%36e5/6e4);return`${n}h${r}m`},Vv=e=>{const t=new Date(e),n=r=>String(r).padStart(2,"0");return{date:`${n(t.getDate())}/${n(t.getMonth()+1)}/${String(t.getFullYear()).slice(-2)}`,time:`${n(t.getHours())}:${n(t.getMinutes())}`}},Uv=({order:e,selectable:t,selected:n,onToggleSelect:r,onAdvance:i,onViewDetails:l,onCancel:s,onPrint:a})=>{const[c,d]=y.useState(!1),[,f]=y.useState(0),u=y.useRef(null);pl(u,c,()=>d(!1)),y.useEffect(()=>{const z=setInterval(()=>f(k=>k+1),3e4);return()=>clearInterval(z)},[]);const h=e.basket.order_status,{date:v,time:w}=Vv(e.basket.start_time),x=h==="accepted"?e.accepted_at||e.basket.start_time:(h==="ready"||h==="ongoing")&&(e.ready_at||e.accepted_at)||e.basket.start_time,C=Uu(e.basket.start_time),g=Uu(x),p=()=>e.sales_channel==="IFOOD"?o.jsx(m0,{size:20,style:{color:"#c8131b"}}):e.sales_channel==="99FOOD"?o.jsx(Es,{$bg:"#FFEBC8",$color:"#99670F",children:"99"}):e.sales_channel==="NEEMO"?o.jsx(Es,{$bg:"#E6F7FF",$color:"#016999",children:"Neemo"}):e.with_withdrawal?o.jsx(g0,{size:18,style:{color:"#c8131b"}}):o.jsx(qi,{size:18,style:{color:"#c8131b"}}),m=()=>e.with_withdrawal&&e.scheduled_to?o.jsx(zs,{children:"Retirada Agendada"}):e.with_withdrawal?o.jsx(Tv,{children:o.jsx("span",{children:"Retirada"})}):e.scheduled_to?o.jsx(zs,{children:"Delivery Agendado"}):o.jsx(zs,{children:"Delivery"}),S=e.ifood_delivery_time?(()=>{const z=new Date(e.ifood_delivery_time),k=b=>String(b).padStart(2,"0");return`${k(z.getHours())}h${k(z.getMinutes())}`})():null,_=e.brand.fantasy_name.split(" ").filter(z=>z.length>2).slice(0,2).map(z=>z[0].toUpperCase()).join("")||"CP";return o.jsxs(Cv,{$isTurbo:e.is_turbo,children:[o.jsx(kv,{children:o.jsxs(_v,{children:[o.jsxs(zv,{children:[t&&h!=="pending"&&h!=="delivered"&&o.jsx(oe,{checked:!!n,onChange:r}),o.jsxs(Ev,{children:[o.jsxs(Pv,{children:[o.jsx($v,{children:_}),p(),o.jsxs(Iv,{children:["#",e.attendance_password]}),m()]}),e.is_turbo&&o.jsx(Es,{$bg:"#FFF8EB",$color:"#CC5F14",children:"⚡ Turbo iFood"}),o.jsx(Av,{children:e.brand.fantasy_name})]})]}),o.jsxs(Nv,{children:[!e.scheduled_to&&o.jsx(Rv,{children:v}),o.jsx(Ov,{children:w})]})]})}),!e.scheduled_to&&h!=="delivered"&&h!=="canceled"&&o.jsxs(Dv,{$type:h,children:[o.jsx(a0,{size:16}),o.jsx("strong",{children:"Preparo:"}),o.jsx("span",{children:C}),o.jsx("span",{children:"|"}),o.jsx("strong",{children:"Nessa etapa:"}),o.jsx("span",{children:g})]}),o.jsxs(Mv,{children:[o.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:5,minWidth:0},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[o.jsx(Fv,{children:e.buyer.name}),e.buyer.has_observation&&o.jsx("span",{title:e.buyer.observation||"Há uma observação sobre este cliente",style:{display:"inline-flex",color:"#FFA814"},children:o.jsx(py,{size:15})})]}),e.buyer_order_count>0&&o.jsxs(Lv,{children:[e.buyer_order_count,"º pedido deste cliente"]}),e.basket.schedule&&o.jsx(qu,{children:o.jsx("strong",{children:e.basket.schedule})}),o.jsx(qu,{children:e.buyer.phone}),!e.with_withdrawal&&o.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start"},children:[o.jsxs(Vu,{children:["Bairro: ",e.buyer.delivery_address.neighborhood," - ",e.buyer.delivery_address.city]}),o.jsxs(Vu,{children:["CEP: ",e.buyer.delivery_address.zip_code]})]}),e.motoboy&&o.jsxs(Bv,{children:[o.jsx("strong",{children:"Motoboy:"})," ",e.motoboy.name]}),o.jsxs(Wv,{children:[S&&o.jsxs("span",{style:{fontSize:12,color:"#545454",background:"#f6f6f6",padding:"4px 8px",borderRadius:8},children:["Previsão de entrega: ",o.jsx("strong",{style:{color:"#222"},children:S})," · 📷 ",e.dispatchProofCount??0]}),!S&&o.jsxs("span",{style:{fontSize:12,color:"#545454",background:"#f6f6f6",padding:"4px 8px",borderRadius:8},children:["📷 ",e.dispatchProofCount??0]})]})]}),o.jsxs(qv,{ref:u,children:[h!=="delivered"&&h!=="canceled"&&o.jsx(Ps,{type:"button",$color:h==="pending"?"#3BD2C1":"#2ec9b7",title:h==="pending"?"Aceitar e imprimir":"Avançar pedido",onClick:()=>i(e),children:h==="pending"?o.jsx(Vi,{size:18}):o.jsx(u0,{size:20})}),o.jsx(Ps,{type:"button",$color:"#FFA814",title:"Ver detalhes do pedido",onClick:()=>l(e),children:o.jsx(f0,{size:20})}),h!=="canceled"&&o.jsx(Ps,{type:"button",$color:"#545454",title:"Mais ações",onClick:()=>d(z=>!z),children:o.jsx(uy,{size:20})}),c&&o.jsxs(Mo,{$width:"180px",children:[o.jsx("button",{type:"button",onClick:()=>{d(!1),a(e)},style:$s,children:"Imprimir comanda"}),o.jsx("button",{type:"button",onClick:()=>{d(!1),l(e)},style:$s,children:"Ver pagamentos"}),h!=="delivered"&&o.jsx("button",{type:"button",onClick:()=>{d(!1),s(e)},style:{...$s,color:"#c8131b",fontWeight:600},children:"Cancelar pedido"})]})]})]})]})},$s={border:"none",background:"transparent",textAlign:"left",padding:"8px 10px",borderRadius:"6px",fontSize:"13px",color:"#222222",cursor:"pointer",fontFamily:"Poppins, sans-serif"},Hv=j.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 16px 0 8px;
`,go=j.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 72px;
`,xo=j.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({$active:e})=>e?"#2ec9b7":"#ededed"};
  color: ${({$active:e})=>e?"#ffffff":"#7a7a7a"};
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`,Is=j.div`
  flex: 1;
  height: 3px;
  background: ${({$active:e})=>e?"#2ec9b7":"#ededed"};
  margin-bottom: 32px;
`,Ts=j.div`
  border: 1px solid #ededed;
  border-radius: 12px;
  padding: 14px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Qv=j.pre`
  margin: 0;
  padding: 14px;
  background: #fffdf5;
  border: 1px dashed #c6c6c6;
  border-radius: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 1.5;
  color: #222222;
  white-space: pre-wrap;
`,Pt=e=>`R$ ${e.toFixed(2).replace(".",",")}`,yo=e=>{if(!e)return"--";const t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`},Gv=({order:e,onClose:t,onCancel:n})=>{const{addPayment:r,advanceOrderStatus:i}=Re(),[l,s]=y.useState("PIX"),[a,c]=y.useState(""),[d,f]=y.useState(!1);if(!e)return null;const u=e.basket.order_status==="pending"?0:e.basket.order_status==="accepted"||e.basket.order_status==="ready"?1:e.basket.order_status==="ongoing"?2:3,h=e.payments.reduce((x,C)=>x+C.value,0),v=Math.max(0,e.total_delivery_price-h),w=()=>{const x=parseFloat((a||String(v)).replace(",","."));!x||x<=0||(r(e.basket.id,l,x),c(""),q.success("Pagamento inserido com sucesso!"))};return o.jsxs(Mn,{open:!!e,onClose:t,width:"650px",children:[o.jsxs("div",{style:{padding:"20px 24px 12px",borderBottom:"1px solid #ededed",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsxs("div",{style:{fontSize:18,fontWeight:600,color:"#222"},children:[e.with_withdrawal?"Retirada":"Delivery"," — Pedido #",e.basket.basket_id," / Senha"," ",e.attendance_password]}),o.jsxs("div",{style:{fontSize:13,color:"#545454"},children:[e.buyer.name," · ",e.buyer.phone," · ",e.buyer_order_count,"º Pedido deste cliente"]})]}),o.jsx(L,{variant:"text",size:"small",icon:o.jsx(Cr,{size:20}),onClick:t})]}),o.jsxs("div",{style:{padding:"16px 24px 24px",display:"flex",flexDirection:"column",gap:14},children:[e.basket.order_status!=="canceled"&&o.jsxs(Hv,{children:[o.jsxs(go,{children:[o.jsx(xo,{$active:u>=0,children:"1"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222"},children:"Feito"}),o.jsx("span",{style:{fontSize:11,color:"#545454"},children:yo(e.basket.start_time)})]}),o.jsx(Is,{$active:u>=1}),o.jsxs(go,{children:[o.jsx(xo,{$active:u>=1,children:"2"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222"},children:"Confirmado"}),o.jsx("span",{style:{fontSize:11,color:"#545454"},children:yo(e.accepted_at)})]}),o.jsx(Is,{$active:u>=2}),o.jsxs(go,{children:[o.jsx(xo,{$active:u>=2,children:"3"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222"},children:"Despachado"}),o.jsx("span",{style:{fontSize:11,color:"#545454"},children:yo(e.ready_at)})]}),o.jsx(Is,{$active:u>=3}),o.jsxs(go,{children:[o.jsx(xo,{$active:u>=3,children:"4"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222"},children:"Entregue"}),o.jsx("span",{style:{fontSize:11,color:"#545454"},children:yo(e.ifood_delivery_time)})]})]}),o.jsxs(Ts,{children:[o.jsx("strong",{style:{fontSize:14,color:"#222"},children:"Endereço e Entrega"}),e.with_withdrawal?o.jsx("span",{style:{fontSize:13,color:"#545454"},children:"Retirada no balcão da loja"}):o.jsxs("span",{style:{fontSize:13,color:"#222"},children:[e.buyer.delivery_address.street,", ",e.buyer.delivery_address.number,e.buyer.delivery_address.complement?` - ${e.buyer.delivery_address.complement}`:"",o.jsx("br",{}),e.buyer.delivery_address.neighborhood," · ",e.buyer.delivery_address.city," · CEP"," ",e.buyer.delivery_address.zip_code]}),e.buyer.observation&&o.jsxs("div",{style:{fontSize:12,background:"#fff8eb",color:"#99670f",padding:"6px 10px",borderRadius:8},children:["Observação do cliente: ",e.buyer.observation]})]}),o.jsxs(Ts,{children:[o.jsx("strong",{style:{fontSize:14,color:"#222"},children:"Itens do Pedido"}),e.items.map(x=>{var C;return o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",paddingBottom:6,borderBottom:"1px solid #f6f6f6"},children:[o.jsxs("div",{children:[o.jsxs("div",{style:{fontWeight:600,fontSize:13,color:"#222"},children:[x.qty,"x ",x.name]}),(C=x.complements)==null?void 0:C.map((g,p)=>o.jsxs("div",{style:{fontSize:12,color:"#545454",paddingLeft:10},children:["+ ",g.qty,"x ",g.name," (",Pt(g.price),")"]},p)),x.obs&&o.jsxs("div",{style:{fontSize:12,color:"#c8131b",paddingLeft:10},children:["Obs: ",x.obs]})]}),o.jsx("strong",{style:{fontSize:13,color:"#222"},children:Pt(x.qty*x.unitPrice)})]},x.id)}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"#545454"},children:[o.jsx("span",{children:"Taxa de entrega"}),o.jsx("span",{children:Pt(e.delivery_tax)})]}),e.discount>0&&o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"#1d9688"},children:[o.jsx("span",{children:"Desconto"}),o.jsxs("span",{children:["- ",Pt(e.discount)]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:16,fontWeight:700,color:"#222"},children:[o.jsx("span",{children:"Total"}),o.jsx("span",{children:Pt(e.total_delivery_price)})]})]}),o.jsxs(Ts,{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsx("strong",{style:{fontSize:14,color:"#222"},children:"Pagamentos"}),o.jsxs("span",{style:{fontSize:12,color:"#545454"},children:["Forma prevista: ",e.intended_payment_method]})]}),e.payments.map(x=>o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"#222"},children:[o.jsx("span",{children:x.method}),o.jsx("strong",{children:Pt(x.value)})]},x.id)),v>.01&&e.basket.order_status!=="canceled"&&o.jsxs("div",{style:{display:"flex",gap:8,marginTop:4,flexWrap:"wrap"},children:[o.jsxs("select",{value:l,onChange:x=>s(x.target.value),style:{height:36,borderRadius:8,border:"1px solid #7a7a7a",padding:"0 10px",fontSize:13},children:[o.jsx("option",{value:"PIX",children:"PIX"}),o.jsx("option",{value:"Dinheiro",children:"Dinheiro"}),o.jsx("option",{value:"Cartão de Crédito",children:"Cartão de Crédito"}),o.jsx("option",{value:"Cartão de Débito",children:"Cartão de Débito"})]}),o.jsx("input",{type:"text",placeholder:`R$ ${v.toFixed(2).replace(".",",")}`,value:a,onChange:x=>c(x.target.value),style:{height:36,width:120,borderRadius:8,border:"1px solid #7a7a7a",padding:"0 10px",fontSize:13}}),o.jsx(L,{color:"green",size:"medium",onClick:w,children:"Lançar pagamento"})]})]}),d&&o.jsx(Qv,{children:`================================
${e.brand.fantasy_name.toUpperCase()}
PEDIDO #${e.attendance_password} (${e.sales_channel})
--------------------------------
Cliente: ${e.buyer.name}
Tel: ${e.buyer.phone}
${e.with_withdrawal?"RETIRADA NO BALCAO":`${e.buyer.delivery_address.street}, ${e.buyer.delivery_address.number} - ${e.buyer.delivery_address.neighborhood}`}
--------------------------------
${e.items.map(x=>`${x.qty}x ${x.name} .... ${Pt(x.qty*x.unitPrice)}`).join(`
`)}
--------------------------------
Entrega: ${Pt(e.delivery_tax)}
TOTAL: ${Pt(e.total_delivery_price)}
Pagamento: ${e.intended_payment_method}
================================`}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8},children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx(L,{variant:"outlined",color:"primary",icon:o.jsx(Vi,{size:18}),onClick:()=>{f(x=>!x),q.success("Comanda preparada para impressão")},children:d?"Ocultar Cupom":"Imprimir Comanda"}),e.basket.order_status!=="canceled"&&e.basket.order_status!=="delivered"&&o.jsx(L,{variant:"outlined",color:"red",icon:o.jsx(oy,{size:16}),onClick:()=>{t(),n(e)},children:"Cancelar"})]}),e.basket.order_status!=="delivered"&&e.basket.order_status!=="canceled"&&o.jsx(L,{color:"green",onClick:()=>{i(e.basket.id),q.success("Status do pedido atualizado!"),t()},children:"Avançar Etapa"})]})]})]})},Kv=j.div`
  width: 100%;
  height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
`,Yv=j.div`
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
`,Xv=j.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding-bottom: 20px;
  gap: 16px 24px;
`,Zv=j.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 320px;
  min-width: 0;
  max-width: 1000px;
  flex-wrap: wrap;
`,Jv=j.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  margin-left: auto;
`,e4=j.span`
  font-size: 14px;
  font-weight: 400;
  color: #3d3d3d;
  line-height: 20px;
  letter-spacing: 0.014px;
  white-space: nowrap;
  flex-shrink: 0;
`,t4=j.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #7a7a7a;
  border-radius: 12px;
`,n4=j.a`
  font-size: 14px;
  font-weight: 500;
  color: #222222;
  line-height: 20px;
  letter-spacing: 0.1px;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`,r4=j.span`
  font-size: 11px;
  font-weight: 600;
  color: #545454;
  line-height: 16px;
  letter-spacing: 0.5px;
`,i4=j.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
`,As=j.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px 0 8px;
  background: transparent;
  border: 1px solid #c8131b;
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s;

  &:hover {
    background: #fef2f2;
  }

  svg {
    width: 18px;
    height: 18px;
    fill: #c8131b;
    color: #c8131b;
  }

  span {
    font-size: 14px;
    font-weight: 600;
    color: #c8131b;
    line-height: 20px;
    letter-spacing: 0.1px;
    white-space: nowrap;
  }
`,o4=j.div`
  position: absolute;
  right: 0;
  top: 40px;
  border-radius: 8px;
  padding: 20px;
  background-color: #ffffff;
  width: 322px;
  z-index: 200;
  filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.2));
  p {
    font-weight: 500;
    font-size: 15px;
    margin: 0 0 10px;
    color: #222222;
  }
`,l4=j.div`
  display: flex;
  padding: 8px;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  margin-bottom: 12px;
  background: #ffffff;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.14), 0px 0px 2px 0px rgba(0, 0, 0, 0.12);
  flex-wrap: wrap;
`,Un=j.button`
  display: flex;
  min-width: 50px;
  height: 40px;
  padding: 0 12px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  border-radius: 12px;
  font-size: 8px;
  font-weight: 600;
  background: #f6f6f6;
  border: none;
  cursor: pointer;
  &:hover {
    filter: brightness(0.95);
  }
`,s4=j.span`
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: #cc5f14;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
`,vo=j.div`
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
  height: calc(100vh - 176px);
  min-height: 570px;
  background-color: #ffffff;
  border-top: none;
  padding: 20px;
  gap: 10px;
  box-shadow: 1px 0px 5px 1px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  border-top-left-radius: ${({$first:e})=>e?"0px":"12px"};
  transition: border-radius 0.2s;
`,a4=j.div`
  position: relative;
  overflow: hidden;
  min-width: 300px;
  padding: 0;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid ${({$borderColor:e})=>e};
  filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.2));
  flex: 1 1 300px;
`,c4=j.div`
  display: flex;
  flex-direction: column;
  gap: ${({$hasExtra:e})=>e?"10px":"0"};
  background-color: ${({$bg:e})=>e};
  color: #ffffff;
  width: 100%;
  padding: ${({$hasExtra:e})=>e?"10px 8px":"12px 8px"};
  border-radius: 6px 6px 0 0;
  font-family: 'Poppins', sans-serif;
  font-size: 20px;
  font-weight: 900;
  line-height: normal;
`,d4=j.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 26px;
  width: 100%;
`,u4=j.span`
  display: flex;
  background: #ffffff;
  justify-content: center;
  align-items: center;
  height: 25px;
  min-width: 25px;
  padding: 0 5px;
  border-radius: 50%;
  color: ${({$color:e})=>e};
  font-family: 'Poppins', sans-serif;
  font-size: 18px;
  font-weight: 700;
`,Ns=j.button`
  width: 100%;
  height: 32px;
  border-radius: 6px;
  border: none;
  background: #ffffff;
  color: ${({$color:e})=>e};
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);

  &:hover {
    background: #fefefe;
    filter: brightness(0.98);
  }
`,p4=j.div`
  display: flex;
  flex-direction: column;
  padding: 8px;
  background-color: #ffffff;
  color: #222222;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
`,f4=j.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: 16px;
  color: #666666;
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
`,h4=j.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  background: #fff2ea;
  border-top: 1px solid #c6c6c6;
  gap: 8px;
`,Hn=e=>(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),m4=()=>{var Xc;const e=$r(),{user:t,orders:n,motoboys:r,selectedOrderIds:i,toggleOrderSelect:l,clearSelection:s,advanceOrderStatus:a,cancelOrder:c,finishDeliveredBatch:d}=Re(),[f,u]=y.useState(0),[h,v]=y.useState(""),[w,x]=y.useState("oldest"),[C,g]=y.useState(["all"]),[p,m]=y.useState({paid:!0,unpaid:!0}),[S,_]=y.useState(!1),[z,k]=y.useState(!1),[b,D]=y.useState(!1),[A,M]=y.useState(!1),[ee,G]=y.useState(!1),[ne,O]=y.useState(!1),[he,be]=y.useState(null),[$,N]=y.useState(null),[P,F]=y.useState(""),[U,R]=y.useState(null),[H,rt]=y.useState(((Xc=r[0])==null?void 0:Xc.id)||1),pe=y.useRef(null),Oe=y.useRef(null);pl(pe,S,()=>_(!1)),pl(Oe,z,()=>k(!1));const ae=I=>{if(I==="all"){g(["all"]);return}g(Se=>{const Be=Se.filter(B=>B!=="all"),Et=Be.includes(I)?Be.filter(B=>B!==I):[...Be,I];return Et.length===0?["all"]:Et})},vn=I=>I.sales_channel==="IFOOD"?"ifood":I.sales_channel==="99FOOD"?"99food":I.sales_channel==="NEEMO"?"neemo":I.with_withdrawal?"withdrawal":"delivery",me=I=>{const Se=Hn(h.trim());return I.filter(Be=>!C.includes("all")&&!C.includes(vn(Be))?!1:Se?Hn(Be.attendance_password).includes(Se)||Hn(Be.buyer.name).includes(Se)||Hn(Be.buyer.phone).includes(Se)||Hn(Be.buyer.delivery_address.neighborhood).includes(Se)||Hn(Be.buyer.delivery_address.city).includes(Se):!0).sort((Be,Et)=>{if(w==="neighborhood"){const it=Be.buyer.delivery_address.neighborhood.localeCompare(Et.buyer.delivery_address.neighborhood);if(it!==0)return it}const B=new Date(Be.basket.start_time).getTime(),xe=new Date(Et.basket.start_time).getTime();return w==="newest"?xe-B:B-xe})},Ui=y.useMemo(()=>n.filter(I=>!!I.scheduled_to&&I.basket.order_status!=="canceled"),[n]),Rr=y.useMemo(()=>n.filter(I=>!I.scheduled_to&&I.basket.order_status!=="canceled"),[n]),y0=me(Rr.filter(I=>I.basket.order_status==="pending")),v0=me(Rr.filter(I=>I.basket.order_status==="accepted")),w0=me(Rr.filter(I=>I.basket.order_status==="ready")),j0=me(Rr.filter(I=>I.basket.order_status==="ongoing")),Kc=me(Rr.filter(I=>I.basket.order_status==="delivered").filter(I=>p.paid&&I.is_paid||p.unpaid&&!I.is_paid)),b0=me(n.filter(I=>I.basket.order_status==="canceled")),S0=I=>{const Se=I.basket.order_status;if(Se==="pending"){a(I.basket.id,"accepted"),q.success(`Pedido #${I.attendance_password} aceito!`);return}if(Se==="accepted"){a(I.basket.id,"ready"),q.success(`Pedido #${I.attendance_password} marcado como pronto!`);return}if(Se==="ready"){I.with_withdrawal?(a(I.basket.id,"delivered"),q.success(`Retirada #${I.attendance_password} entregue!`)):R(I);return}Se==="ongoing"&&(a(I.basket.id,"delivered"),q.success(`Pedido #${I.attendance_password} entregue!`))},Ml=`https://pedido.takeat.app/${t.name}`,Yc=C.includes("all")?0:C.length,jt=(I,Se,Be,Et,B)=>o.jsxs(a4,{$borderColor:Be,children:[o.jsxs(c4,{$bg:Se,$hasExtra:!!(B!=null&&B.showNewOrder||B!=null&&B.showRoutesBtn||B!=null&&B.showFinishBills),children:[o.jsxs(d4,{children:[o.jsx("div",{style:{lineHeight:1.2,textAlign:"left"},children:I}),o.jsxs("div",{style:{display:"flex",alignItems:"center",position:"relative",gap:6},children:[(B==null?void 0:B.showFinishBills)&&o.jsx("button",{type:"button",title:"Filtrar pagos / não pagos",onClick:()=>D(xe=>!xe),style:{border:"none",borderRadius:6,background:"#1d9688",color:"#fff",height:30,padding:"0 8px",cursor:"pointer",display:"flex",alignItems:"center"},children:o.jsx(qa,{size:18})}),o.jsx(u4,{$color:Se,children:Et.length}),(B==null?void 0:B.showFinishBills)&&b&&o.jsxs(Mo,{$width:"180px",children:[o.jsx(oe,{label:"Pago",checked:p.paid,onChange:()=>m(xe=>({...xe,paid:!xe.paid}))}),o.jsx(oe,{label:"Não Pagos",checked:p.unpaid,onChange:()=>m(xe=>({...xe,unpaid:!xe.unpaid}))})]})]})]}),(B==null?void 0:B.showNewOrder)&&o.jsxs(Ns,{type:"button",$color:Se,onClick:()=>O(!0),children:[o.jsx(On,{size:18}),"Fazer pedido"]}),(B==null?void 0:B.showRoutesBtn)&&o.jsxs(Ns,{type:"button",$color:Se,onClick:()=>e(`/delivery/routes-in-progress?name=${t.name}`),children:[o.jsx(Sr,{size:18}),"Rotas em andamento"]}),(B==null?void 0:B.showFinishBills)&&o.jsx(Ns,{type:"button",$color:Se,onClick:()=>{const xe=d();q.success(xe>0?`${xe} comanda(s) paga(s) finalizada(s)!`:"Nenhuma comanda 100% paga para finalizar.")},children:"Finalizar comandas"})]}),o.jsx(p4,{children:Et.length===0?o.jsxs(f4,{children:[o.jsx("p",{style:{margin:0},children:(B==null?void 0:B.emptyMessage)||"Não há pedido"}),o.jsx("p",{style:{margin:0},children:"no momento"})]}):Et.map(xe=>o.jsx(Uv,{order:xe,selectable:B==null?void 0:B.selectable,selected:i.includes(xe.basket.id),onToggleSelect:()=>l(xe.basket.id),onAdvance:S0,onViewDetails:it=>be(it),onCancel:it=>N(it),onPrint:it=>{be(it),q.success(`Comanda #${it.attendance_password} enviada para impressão`)}},xe.basket.id))}),(B==null?void 0:B.selectable)&&i.length>0&&o.jsxs(h4,{children:[o.jsxs("span",{style:{fontSize:12,fontWeight:600,color:"#994409"},children:[i.length," selecionado(s)"]}),o.jsxs("div",{style:{display:"flex",gap:6},children:[o.jsx(L,{size:"small",variant:"outlined",color:"orange",onClick:s,children:"Limpar"}),o.jsx(L,{size:"small",color:"orange",onClick:()=>{i.forEach(xe=>{var it;return a(xe,"ongoing",(it=r[0])==null?void 0:it.id)}),s(),q.success("Pedidos despachados para rota!")},children:"Despachar rota"})]})]})]});return o.jsxs(Kv,{children:[o.jsxs(Yv,{children:[o.jsxs(Xv,{children:[o.jsxs(Zv,{children:[o.jsx(e4,{children:"Seus links de delivery:"}),o.jsxs(t4,{children:[o.jsx("div",{style:{display:"flex",alignItems:"center",gap:8},children:o.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[o.jsx(n4,{href:Ml,target:"_blank",rel:"noreferrer",children:Ml}),o.jsx(r4,{children:t.fantasy_name})]})}),o.jsx(L,{variant:"outlined",size:"medium",icon:ee?o.jsx(Hc,{size:16}):o.jsx(h0,{size:16}),onClick:async()=>{try{await navigator.clipboard.writeText(Ml)}catch{}G(!0),q.success("Link de delivery copiado!"),setTimeout(()=>G(!1),2e3)},children:ee?"Copiado":"Copiar"})]})]}),o.jsx(Jv,{children:o.jsxs(i4,{children:[o.jsxs("div",{style:{position:"relative"},children:[o.jsxs(As,{type:"button",onClick:()=>M(I=>!I),children:[o.jsx(Va,{size:18}),o.jsx("span",{children:"Plantão tira dúvidas"})]}),A&&o.jsxs(o4,{children:[o.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:4},children:o.jsx(Cr,{size:18,style:{color:"#c8131b",cursor:"pointer"},onClick:()=>M(!1)})}),o.jsx("p",{children:"Atendimento coletivo ao vivo com especialistas para sanar dúvidas do sistema."}),o.jsx("p",{style:{fontSize:13,color:"#545454"},children:"Programação: 9h às 12h e 14h às 18h de segunda à sexta."})]})]}),o.jsxs(As,{type:"button",onClick:()=>q("Tutorial: gerencie pedidos arrastando ou clicando na seta verde."),children:[o.jsx(Va,{size:18}),o.jsx("span",{children:"Tutorial"})]}),o.jsxs(As,{type:"button",onClick:()=>q.success("Comprovante de despacho habilitado nas rotas."),children:[o.jsx(fy,{size:18}),o.jsx("span",{children:"Comprovante de Despacho"})]})]})})]}),o.jsx("div",{style:{width:250,marginBottom:12},children:o.jsx(Dn,{iconLeft:o.jsx(un,{size:20}),placeholder:"Pesquise qualquer coisa...",value:h,onChange:I=>v(I.target.value),onClear:()=>v("")})}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:8},children:[o.jsx(x0,{selected:f,onChangeTab:u,tabs:["Pedidos Novos e Em Andamento","Pedidos Agendados","Pedidos Entregues","Pedidos Cancelados"],counter:[null,Ui.length,null,null]}),f!==3&&o.jsxs(l4,{children:[o.jsxs(Un,{type:"button",onClick:()=>q.success("Pedidos atualizados!"),children:[o.jsx(iy,{size:16,style:{color:"#2ec9b7"}}),o.jsx("span",{style:{color:"#2ec9b7"},children:"Atualizar"})]}),o.jsxs(Un,{type:"button",onClick:()=>e(`/delivery/scheduled-calendar?name=${t.name}`),children:[o.jsx(c0,{size:16,style:{color:"#c8131b"}}),o.jsx("span",{style:{color:"#6c6c6c"},children:"Agenda"})]}),o.jsxs(Un,{type:"button",onClick:()=>e(`/delivery/routes-in-progress?name=${t.name}`),children:[o.jsx(Sr,{size:18,style:{color:"#c8131b"}}),o.jsx("span",{style:{color:"#6c6c6c"},children:"Rotas"})]}),o.jsxs(Un,{type:"button",onClick:()=>e(`/delivery/config?name=${t.name}`),children:[o.jsx(Ai,{size:16,style:{color:"#6c6c6c"}}),o.jsx("span",{style:{color:"#6c6c6c"},children:"Config."})]}),o.jsxs("div",{ref:pe,style:{position:"relative"},children:[o.jsxs(Un,{type:"button",style:{background:"#CC5F14",opacity:.8,color:"#ffffff"},onClick:()=>_(I=>!I),children:[o.jsx(dy,{size:16,style:{color:"#ffffff"}}),o.jsx("span",{style:{color:"#ffffff"},children:"Ordenar"})]}),S&&o.jsxs(Mo,{$width:"240px",children:[o.jsx(oe,{label:"Por Bairro",checked:w==="neighborhood",onChange:()=>{x("neighborhood"),_(!1)}}),o.jsx(oe,{label:"Pedido novo > pedido antigo",checked:w==="newest",onChange:()=>{x(I=>I==="newest"?"oldest":"newest"),_(!1)}})]})]}),o.jsxs("div",{ref:Oe,style:{position:"relative"},children:[o.jsxs(L,{variant:"outlined",size:"medium",style:{borderColor:"#7A7A7A",color:"#7A7A7A",position:"relative"},icon:o.jsx(qa,{size:18}),onClick:()=>k(I=>!I),children:["Filtro",Yc>0&&o.jsx(s4,{children:Yc})]}),z&&o.jsxs(Mo,{$width:"196px",children:[o.jsx(oe,{label:"Todos",checked:C.includes("all"),onChange:()=>ae("all")}),o.jsx(oe,{label:"Delivery",checked:C.includes("all")||C.includes("delivery"),onChange:()=>ae("delivery")}),o.jsx(oe,{label:"iFood",checked:C.includes("all")||C.includes("ifood"),onChange:()=>ae("ifood")}),o.jsx(oe,{label:"99Food",checked:C.includes("all")||C.includes("99food"),onChange:()=>ae("99food")}),o.jsx(oe,{label:"Neemo",checked:C.includes("all")||C.includes("neemo"),onChange:()=>ae("neemo")}),o.jsx(oe,{label:"Retirada",checked:C.includes("all")||C.includes("withdrawal"),onChange:()=>ae("withdrawal")})]})]}),o.jsxs(Un,{type:"button",style:{width:98,padding:"0 6px",lineHeight:"1.15",position:"relative"},onClick:()=>q("Nenhum pedido de ajuda pendente no momento."),children:[o.jsx("span",{style:{color:"#c8131b",fontSize:14,lineHeight:1},children:"●"}),o.jsx("span",{style:{color:"#c8131b",whiteSpace:"nowrap"},children:"Pedidos de ajuda"})]})]})]}),f===0&&o.jsxs(vo,{$first:!0,children:[jt("NOVOS PEDIDOS","#fe1933","#fb4a20",y0,{showNewOrder:!0,emptyMessage:"Não há pedido no momento"}),jt("EM ANDAMENTO","#ffa814","#ffa814",v0),jt("PRONTO","#FF7D24","#FF7D24",w0,{selectable:!0}),jt("EM ROTA","#01AFFF","#01AFFF",j0,{showRoutesBtn:!0}),jt("ENTREGUE","#2EC9B7","#2EC9B7",Kc,{showFinishBills:!0})]}),f===1&&o.jsxs(vo,{$first:!1,children:[jt("NOVOS AGENDADOS","#fe1933","#fb4a20",me(Ui.filter(I=>I.basket.order_status==="pending"))),jt("EM PREPARO AGENDADOS","#ffa814","#ffa814",me(Ui.filter(I=>I.basket.order_status==="accepted"))),jt("PRONTOS AGENDADOS","#FF7D24","#FF7D24",me(Ui.filter(I=>I.basket.order_status==="ready")))]}),f===2&&o.jsx(vo,{$first:!1,children:jt("ENTREGUES","#2EC9B7","#2EC9B7",Kc,{showFinishBills:!0})}),f===3&&o.jsx(vo,{$first:!1,children:jt("PEDIDOS CANCELADOS","#c8131b","#c8131b",b0,{emptyMessage:"Nenhum pedido cancelado"})})]}),o.jsx(Gv,{order:he&&n.find(I=>I.basket.id===he.basket.id)||null,onClose:()=>be(null),onCancel:I=>N(I)}),o.jsx(Sv,{open:ne,onClose:()=>O(!1)}),o.jsx(Mn,{open:!!U,onClose:()=>R(null),width:"460px",children:o.jsxs("div",{style:{padding:20,display:"flex",flexDirection:"column",gap:14},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsx("h3",{style:{margin:0,fontSize:18,fontWeight:700,color:"#4d4d4c"},children:"Adicionar motoboy a essa entrega?"}),o.jsx(Cr,{size:20,style:{color:"#c8131b",cursor:"pointer"},onClick:()=>R(null)})]}),o.jsx("select",{value:H,onChange:I=>rt(Number(I.target.value)),style:{height:40,borderRadius:8,border:"1px solid #7a7a7a",padding:"0 12px",fontSize:14},children:r.filter(I=>I.active).map(I=>o.jsxs("option",{value:I.id,children:[I.name," — ",I.phone]},I.id))}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:10},children:[o.jsx(L,{variant:"outlined",onClick:()=>{U&&(a(U.basket.id,"ongoing",null),q.success("Pedido movido para Em Rota sem motoboy!"),R(null))},children:"Não adicionar motoboy"}),o.jsx(L,{color:"green",onClick:()=>{U&&(a(U.basket.id,"ongoing",H),q.success("Motoboy adicionado à entrega!"),R(null))},children:"Adicionar"})]})]})}),o.jsx(Mn,{open:!!$,onClose:()=>N(null),width:"440px",children:o.jsxs("div",{style:{padding:20,display:"flex",flexDirection:"column",gap:14},children:[o.jsx("h3",{style:{margin:0,fontSize:18,fontWeight:700,color:"#222"},children:"Tem certeza que deseja cancelar este pedido?"}),o.jsx("input",{placeholder:"Justificativa do cancelamento (opcional)",value:P,onChange:I=>F(I.target.value),style:{height:40,borderRadius:8,border:"1px solid #7a7a7a",padding:"0 12px",fontSize:14}}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[o.jsx(L,{variant:"outlined",onClick:()=>N(null),children:"Desistir"}),o.jsx(L,{color:"red",onClick:()=>{$&&(c($.basket.id,P),q.success("Pedido cancelado!"),F(""),N(null))},children:"Confirmar cancelamento"})]})]})})]})},Qc=j.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid #ededed;
  border-radius: 12px;
`,Gc=j.table`
  width: 100%;
  border-collapse: collapse;
  font-family: 'Poppins', sans-serif;

  thead th {
    background: #ededed;
    color: #222222;
    font-size: 14px;
    font-weight: 600;
    height: 40px;
    padding: 8px 14px;
    text-align: left;
  }

  tbody td {
    padding: 12px 14px;
    border-top: 1px solid #ededed;
    font-size: 14px;
    color: #222222;
  }
`,g4=j.div`
  width: 100%;
  min-width: 820px;
  border: 1px solid #c6c6c6;
  border-radius: 8px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 52px repeat(7, 1fr);
`,x4=j.div`
  text-align: center;
  padding: 10px 4px;
  font-size: 12px;
  font-weight: 500;
  color: #222222;
  border-bottom: 1px solid #c6c6c6;
  border-left: 1px solid #c6c6c6;
  background: #ffffff;
`,y4=j.div`
  height: 42px;
  border-bottom: 1px solid #ededed;
  border-left: 1px solid #c6c6c6;
  padding: 3px;
  position: relative;
`,v4=()=>{const{motoboys:e,addMotoboy:t,toggleMotoboy:n}=Re(),[r,i]=y.useState(!1),[l,s]=y.useState(""),[a,c]=y.useState(""),[d,f]=y.useState(""),u=h=>{h.preventDefault(),l.trim()&&(t({name:l,phone:a||"(27) 99999-0000",plate:d,active:!0,dailyRate:70,kmRate:1.5}),s(""),c(""),f(""),i(!1),q.success("Motoboy cadastrado!"))};return o.jsxs(Ar,{children:[o.jsxs(Nr,{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[o.jsxs("div",{children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#222"},children:"Motoboys"}),o.jsx("p",{style:{margin:"2px 0 0",fontSize:14,color:"#545454"},children:"Gerencie sua frota de entregadores e acertos diários"})]}),o.jsx(L,{size:"large",icon:o.jsx(On,{size:18}),onClick:()=>i(!0),children:"Novo Motoboy"})]}),o.jsx(Qc,{children:o.jsxs(Gc,{children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Nome"}),o.jsx("th",{children:"Telefone"}),o.jsx("th",{children:"Placa"}),o.jsx("th",{children:"Entregas Hoje"}),o.jsx("th",{children:"Diária"}),o.jsx("th",{children:"Status"})]})}),o.jsx("tbody",{children:e.map(h=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsx("strong",{children:h.name})}),o.jsx("td",{children:h.phone}),o.jsx("td",{children:h.plate||"-"}),o.jsx("td",{children:h.deliveriesToday}),o.jsxs("td",{children:["R$ ",h.dailyRate.toFixed(2).replace(".",",")]}),o.jsx("td",{children:o.jsx(Te,{checked:h.active,onChange:()=>n(h.id)})})]},h.id))})]})})]}),o.jsx(Mn,{open:r,onClose:()=>i(!1),width:"420px",children:o.jsxs("form",{onSubmit:u,style:{padding:20,display:"flex",flexDirection:"column",gap:12},children:[o.jsx("h3",{style:{margin:0,fontSize:18,fontWeight:600},children:"Cadastrar Motoboy"}),o.jsx("input",{placeholder:"Nome completo *",value:l,onChange:h=>s(h.target.value),style:pr}),o.jsx("input",{placeholder:"Telefone WhatsApp",value:a,onChange:h=>c(h.target.value),style:pr}),o.jsx("input",{placeholder:"Placa (opcional)",value:d,onChange:h=>f(h.target.value),style:pr}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[o.jsx(L,{variant:"outlined",onClick:()=>i(!1),children:"Cancelar"}),o.jsx(L,{type:"submit",color:"green",children:"Salvar"})]})]})})]})},w4=()=>{const{areas:e,toggleArea:t,updateAreaFee:n}=Re(),[r,i]=y.useState(!1);return o.jsx(Ar,{children:o.jsxs(Nr,{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,paddingBottom:12,borderBottom:"1px solid #ededed",flexWrap:"wrap"},children:[o.jsxs("div",{children:[o.jsx("h2",{style:{margin:0,fontSize:16,fontWeight:600,color:"#222"},children:"Configuração de Locais de Entrega"}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:14,color:"#545454"},children:"Cadastre as áreas onde seu estabelecimento realiza entregas. Você pode definir locais por raio, desenhando áreas no mapa ou cadastrando manualmente regiões e bairros."})]}),o.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,padding:8,background:"#f6f6f6",borderRadius:12,fontSize:14,fontWeight:500,color:"#222"},children:[o.jsx(Te,{checked:r,onChange:()=>i(l=>!l)}),"Ativar entrega por raio ou área no mapa"]})]}),o.jsx(Qc,{children:o.jsxs(Gc,{children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Bairro"}),o.jsx("th",{children:"Cidade"}),o.jsx("th",{children:"Tempo Estimado"}),o.jsx("th",{children:"Taxa (R$)"}),o.jsx("th",{children:"Ativo"})]})}),o.jsx("tbody",{children:e.map(l=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsx("strong",{children:l.neighborhood})}),o.jsx("td",{children:l.city}),o.jsxs("td",{children:[l.estimatedMinutes," min"]}),o.jsx("td",{children:o.jsx("input",{type:"number",step:"0.5",value:l.fee,onChange:s=>n(l.id,Number(s.target.value)),style:{width:90,height:34,borderRadius:8,border:"1px solid #c6c6c6",padding:"0 8px"}})}),o.jsx("td",{children:o.jsx(Te,{checked:l.active,onChange:()=>t(l.id)})})]},l.id))})]})})]})})},Hu=()=>{const e=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],t=["09h","11h","13h","15h","17h","19h","21h","23h"];return o.jsx(Ar,{children:o.jsxs(Nr,{children:[o.jsxs("div",{children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#222"},children:"Funcionamento"}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:14,color:"#545454"},children:"Defina os horários de funcionamento do seu delivery"})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[o.jsxs("div",{style:{display:"flex",gap:18},children:[o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:14,fontWeight:600},children:[o.jsx("span",{style:{width:24,height:24,borderRadius:4,background:"#e5a1a4"}}),"Horário Delivery"]}),o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:14,fontWeight:600},children:[o.jsx("span",{style:{width:24,height:24,borderRadius:4,background:"#ffebc8"}}),"Horário Retirada"]})]}),o.jsxs("div",{style:{display:"flex",gap:10},children:[o.jsx(L,{variant:"outlined",size:"large",icon:o.jsx(qa,{size:18}),disabled:!0,children:"Filtrar"}),o.jsx(L,{size:"large",icon:o.jsx(On,{size:18}),onClick:()=>q.success("Turno adicionado!"),children:"Adicionar Horário"})]})]}),o.jsx("div",{style:{width:"100%",overflowX:"auto"},children:o.jsxs(g4,{children:[o.jsx("div",{style:{borderBottom:"1px solid #c6c6c6"}}),e.map(n=>o.jsx(x4,{children:n},n)),t.map((n,r)=>o.jsxs(ve.Fragment,{children:[o.jsx("div",{style:{fontSize:12,fontWeight:600,color:"#545454",padding:"8px 4px",textAlign:"right",borderBottom:"1px solid #ededed"},children:n}),e.map((i,l)=>{const s=r>=1&&r<=6&&l!==1;return o.jsxs(y4,{children:[s&&r===1&&o.jsxs("div",{style:{position:"absolute",top:4,left:4,right:4,height:205,borderRadius:6,background:"#e5a1a4",padding:6,fontSize:11,fontWeight:600,color:"#610206",zIndex:2,display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[o.jsx("span",{children:"Delivery"}),o.jsx("span",{children:"11h - 23h"})]}),s&&r===2&&o.jsx("div",{style:{position:"absolute",top:6,right:6,width:"44%",height:120,borderRadius:6,background:"#ffebc8",padding:6,fontSize:10,fontWeight:600,color:"#99670f",zIndex:3},children:"Retirada 11h-22h"})]},`${n}-${i}`)})]},n))]})})]})})},j4=()=>{const{coupons:e,toggleCoupon:t,addCoupon:n}=Re(),[r,i]=y.useState(0),[l,s]=y.useState(""),[a,c]=y.useState("10"),d=u=>{u.preventDefault(),l.trim()&&(n({code:l.toUpperCase().trim(),type:"percent",value:Number(a)||10,minOrder:40,maxUses:100,active:!0}),s(""),q.success("Cupom criado!"))},f=e.filter(u=>r===0?u.active&&u.used<u.maxUses:r===1?!u.active&&u.used<u.maxUses:u.used>=u.maxUses);return o.jsx(Ar,{children:o.jsxs(Nr,{children:[o.jsxs("div",{children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#222"},children:"Cupons"}),o.jsx("p",{style:{margin:"2px 0 0",fontSize:14,color:"#545454"},children:"Crie e gerencie cupons de desconto."})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,borderBottom:"1px solid #ededed",paddingBottom:8},children:[o.jsx(Dl,{tabs:["Ativos","Inativos","Expirados"],selected:r,onChangeTab:i}),o.jsxs("form",{onSubmit:d,style:{display:"flex",gap:8},children:[o.jsx("input",{placeholder:"CÓDIGO",value:l,onChange:u=>s(u.target.value),style:{...pr,width:140}}),o.jsx("input",{type:"number",placeholder:"% desc.",value:a,onChange:u=>c(u.target.value),style:{...pr,width:90}}),o.jsx(L,{type:"submit",size:"large",icon:o.jsx(On,{size:18}),children:"Criar Cupom"})]})]}),o.jsx(Qc,{children:o.jsxs(Gc,{children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Código"}),o.jsx("th",{children:"Desconto"}),o.jsx("th",{children:"Pedido Mínimo"}),o.jsx("th",{children:"Utilizações"}),o.jsx("th",{children:"Ativo"})]})}),o.jsx("tbody",{children:f.map(u=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsx("strong",{children:u.code})}),o.jsx("td",{children:u.type==="percent"?`${u.value}%`:`R$ ${u.value.toFixed(2).replace(".",",")}`}),o.jsxs("td",{children:["R$ ",u.minOrder.toFixed(2).replace(".",",")]}),o.jsxs("td",{children:[u.used," / ",u.maxUses]}),o.jsx("td",{children:o.jsx(Te,{checked:u.active,onChange:()=>t(u.id)})})]},u.id))})]})})]})})},b4=()=>{const[e,t]=y.useState(!0),[n,r]=y.useState("30");return o.jsx(Ar,{children:o.jsxs(Nr,{children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#222"},children:"Agendamento de Pedidos"}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:14,border:"1px solid #ededed",borderRadius:12},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:600,fontSize:14},children:"Permitir pedidos agendados"}),o.jsx("div",{style:{fontSize:12,color:"#545454"},children:"Clientes escolhem data e janela de horário na finalização"})]}),o.jsx(Te,{checked:e,onChange:()=>t(i=>!i)})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("span",{style:{fontSize:14,fontWeight:500},children:"Intervalo das janelas (minutos):"}),o.jsx("input",{value:n,onChange:i=>r(i.target.value),style:{...pr,width:100}}),o.jsx(L,{color:"green",onClick:()=>q.success("Configuração de agendamento salva!"),children:"Salvar"})]})]})})},S4=()=>{const{orders:e,motoboys:t}=Re(),n=e.filter(r=>r.basket.order_status==="ongoing");return o.jsxs("div",{style:{padding:20,height:"calc(100vh - 48px)",display:"grid",gridTemplateColumns:"360px 1fr",gap:16},children:[o.jsxs("div",{style:{background:"#fff",borderRadius:12,padding:16,border:"1px solid #ededed",display:"flex",flexDirection:"column",gap:12,overflowY:"auto"},children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#222"},children:"Rotas em andamento"}),n.length===0?o.jsx("span",{style:{fontSize:13,color:"#7a7a7a"},children:"Nenhuma rota em trânsito no momento."}):n.map(r=>{var i,l;return o.jsxs("div",{style:{border:"1px solid #ededed",borderRadius:10,padding:12,display:"flex",flexDirection:"column",gap:4},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[o.jsxs("strong",{children:["Pedido #",r.attendance_password]}),o.jsx("span",{style:{fontSize:12,color:"#01afff",fontWeight:600},children:"Em Rota"})]}),o.jsx("span",{style:{fontSize:13,color:"#222"},children:r.buyer.name}),o.jsxs("span",{style:{fontSize:12,color:"#545454"},children:[r.buyer.delivery_address.street,", ",r.buyer.delivery_address.number," — ",r.buyer.delivery_address.neighborhood]}),o.jsxs("span",{style:{fontSize:12,color:"#1d9688",fontWeight:600},children:["Motoboy: ",((i=r.motoboy)==null?void 0:i.name)||((l=t[0])==null?void 0:l.name)]})]},r.basket.id)})]}),o.jsxs("div",{style:{position:"relative",background:"#eaeff2",borderRadius:12,border:"1px solid #ededed",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"},children:[o.jsxs("div",{style:{position:"absolute",top:16,left:16,background:"#ffffff",borderRadius:12,padding:"10px 14px",boxShadow:"0 0 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.14)",display:"flex",alignItems:"center",gap:10},children:[o.jsx(Sr,{size:20,style:{color:"#c8131b"}}),o.jsxs("span",{style:{fontSize:13,fontWeight:600,color:"#222"},children:["Vila Velha / ES — ",n.length," entrega(s) ativa(s)"]})]}),o.jsxs("div",{style:{textAlign:"center",color:"#545454"},children:[o.jsx(Sr,{size:42,style:{color:"#01afff"}}),o.jsx("div",{style:{fontWeight:600,fontSize:15,marginTop:8},children:"Mapa de Roteirização"}),o.jsx("div",{style:{fontSize:13},children:"Integração Leaflet / Google Maps Tiles pronta para coordenadas ao vivo"})]})]})]})},pr={height:40,borderRadius:8,border:"1px solid #7a7a7a",padding:"0 12px",fontSize:14},Qu=j.div`
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,C4=j.div`
  display: grid;
  grid-template-columns: 1fr 164px;
  gap: 16px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`,k4=j.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`,_4=j.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`,$t=j.label`
  display: flex;
  flex-direction: column;
  gap: 4px;
  span.lbl {
    font-size: 13px;
    font-weight: 600;
    color: #545454;
  }
  input,
  select,
  textarea {
    border: 1px solid #c6c6c6;
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 13px;
    color: #222222;
    background: #ffffff;
    &:focus {
      outline: none;
      border-color: #2ec9b7;
    }
  }
  input,
  select {
    height: 38px;
  }
`,z4=j.label`
  border: 1px dashed #c6c6c6;
  border-radius: 8px;
  background: #fafafa;
  height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  color: #7a7a7a;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  padding: 12px;

  &:hover {
    border-color: #2ec9b7;
    background: #f6f6f6;
  }
`,E4=j.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px 12px;
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`,P4=j.div`
  padding: 14px 24px 20px;
  border-top: 1px solid #ededed;
  display: flex;
  justify-content: space-between;
  align-items: center;
`,$4=({open:e,onClose:t,categoryId:n,product:r})=>{const{addMenuProduct:i}=Re(),[l,s]=y.useState(0),[a,c]=y.useState((r==null?void 0:r.name)||""),[d,f]=y.useState(""),[u,h]=y.useState(""),[v,w]=y.useState((r==null?void 0:r.description)||""),[x,C]=y.useState(r?String(r.price):""),[g,p]=y.useState(""),[m,S]=y.useState(r!=null&&r.deliveryPrice?String(r.deliveryPrice):""),[_,z]=y.useState(""),[k,b]=y.useState({soldOff:!1,startingPrice:!1,combo:!1,byWeight:!1,customHours:!1,inPerson:!0,inDelivery:!0,scheduling:!1,serviceTax:!0,singleChoice:!1}),D=M=>b(ee=>({...ee,[M]:!ee[M]})),A=()=>{if(!a.trim()){q.error("Informe o nome do produto");return}i(n,{name:a,description:v,price:parseFloat(x.replace(",","."))||29.9,deliveryPrice:parseFloat(m.replace(",","."))||parseFloat(x.replace(",","."))||29.9}),q.success("Produto salvo no cardápio!"),c(""),w(""),C(""),t()};return o.jsxs(Mn,{open:e,onClose:t,width:"960px",children:[o.jsx("div",{style:{padding:"18px 24px 0",borderBottom:"1px solid #ededed"},children:o.jsx(Dl,{tabs:["Produto","Fiscal","Estoque","Código EAN","Impressão e KDS"],selected:l,onChangeTab:s})}),l===0?o.jsxs(Qu,{children:[o.jsxs(C4,{children:[o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[o.jsxs(k4,{children:[o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Nome"}),o.jsx("input",{placeholder:"Nome do Produto",value:a,onChange:M=>c(M.target.value)})]}),o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Atributo"}),o.jsx("input",{placeholder:"Dose dupla, sugestão...",value:d,onChange:M=>f(M.target.value)})]}),o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Tag (Somente Delivery)"}),o.jsxs("select",{value:u,onChange:M=>h(M.target.value),children:[o.jsx("option",{value:"",children:"Selecione uma tag"}),o.jsx("option",{value:"novidade",children:"Novidade"}),o.jsx("option",{value:"mais_vendido",children:"Mais vendido"}),o.jsx("option",{value:"vegetariano",children:"Vegetariano"})]})]})]}),o.jsxs($t,{children:[o.jsxs("span",{className:"lbl",children:["Descrição ",o.jsxs("span",{style:{color:"#2ec9b7",fontWeight:500},children:[v.length,"/800"]})]}),o.jsx("textarea",{rows:4,maxLength:800,placeholder:"Descrição do Produto",value:v,onChange:M=>w(M.target.value),style:{resize:"vertical"}})]})]}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:6},children:[o.jsxs(z4,{children:[o.jsx("span",{style:{fontSize:28},children:"🖼️"}),o.jsx("span",{children:"Adicionar Foto"}),o.jsx("input",{type:"file",accept:"image/*",style:{display:"none"},onChange:()=>q.success("Foto anexada ao produto!")})]}),o.jsxs("span",{style:{fontSize:10,color:"#7a7a7a",textAlign:"center",lineHeight:"14px"},children:["Tamanho máximo: 3MB",o.jsx("br",{}),"Resolução ideal: 564px x 400px"]})]})]}),o.jsxs(E4,{children:[o.jsx(oe,{label:"Produto Esgotado",checked:k.soldOff,onChange:()=>D("soldOff"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:'Mostrar "a partir de R$ x,xx"',checked:k.startingPrice,onChange:()=>D("startingPrice"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Produto combo",checked:k.combo,onChange:()=>D("combo"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Vendido por peso",checked:k.byWeight,onChange:()=>D("byWeight"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Horário personalizado",checked:k.customHours,onChange:()=>D("customHours"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Disponível no Presencial",checked:k.inPerson,onChange:()=>D("inPerson"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Disponível no Delivery",checked:k.inDelivery,onChange:()=>D("inDelivery"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Agendamento",checked:k.scheduling,onChange:()=>D("scheduling"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Cobrar 10.00% de taxa.",checked:k.serviceTax,onChange:()=>D("serviceTax"),accentColor:"#2ec9b7"}),o.jsx(oe,{label:"Escolha única",checked:k.singleChoice,onChange:()=>D("singleChoice"),accentColor:"#2ec9b7"})]}),o.jsxs(_4,{children:[o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Preço no Presencial"}),o.jsx("input",{placeholder:"R$ 0,00",value:x,onChange:M=>C(M.target.value)})]}),o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Preço Promo. Presenc."}),o.jsx("input",{placeholder:"R$ 0,00",value:g,onChange:M=>p(M.target.value)})]}),o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Preço no Delivery"}),o.jsx("input",{placeholder:"R$ 0,00",value:m,onChange:M=>S(M.target.value)})]}),o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Preço Promo. Delivery"}),o.jsx("input",{placeholder:"R$ 0,00",value:_,onChange:M=>z(M.target.value)})]})]}),o.jsxs($t,{children:[o.jsx("span",{className:"lbl",children:"Associar categorias de complementos ao seu produto"}),o.jsxs("select",{defaultValue:"",children:[o.jsx("option",{value:"",children:"Select..."}),o.jsx("option",{value:"molhos",children:"Molhos Extras"}),o.jsx("option",{value:"adicionais",children:"Adicionais do Burger"}),o.jsx("option",{value:"bebidas",children:"Bebidas Combo"})]})]})]}):o.jsx(Qu,{children:o.jsxs("div",{style:{padding:24,background:"#f6f6f6",borderRadius:12,textAlign:"center",color:"#545454"},children:["Configurações de ",o.jsx("strong",{children:["Produto","Fiscal","Estoque","Código EAN","Impressão e KDS"][l]})," do item."]})}),o.jsxs(P4,{children:[o.jsx(L,{customColor:"#ff2c3a",size:"large",onClick:t,children:"Cancelar"}),o.jsx(L,{color:"green",size:"large",onClick:()=>{l<4?s(l+1):A()},children:l===4?"Salvar":"Próximo"})]})]})},Gu=j.div`
  width: 100%;
  height: calc(100vh - 48px);
  display: grid;
  grid-template-columns: 1fr 356px;
  gap: 12px;
  padding: 12px;
  background: #f6f6f6;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`,Ku=j.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  overflow: hidden;
`,Yu=j.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  overflow: hidden;
`,I4=j.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
  overflow-y: auto;
  flex: 1;
  align-content: start;
  padding-right: 4px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,T4=j.button`
  border-radius: 8px;
  border: 1px solid ${({$busy:e})=>e?"#d89624":"#2ec9b7"};
  background: ${({$busy:e})=>e?"#fff8eb":"#ebfaf8"};
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 92px;
  cursor: pointer;
  text-align: left;
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  }
`,A4=j.div`
  width: 100%;
  background: ${({$busy:e})=>e?"#d89624":"#139a85"};
  color: #ffffff;
  padding: 4px 10px;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
`,N4=j.div`
  flex: 1;
  width: 100%;
  padding: 6px 10px;
  display: flex;
  flex-direction: column;
  justify-content: ${({$busy:e})=>e?"space-between":"center"};
  align-items: ${({$busy:e})=>e?"flex-start":"center"};
`,R4=j.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding: 4px 2px 8px;
  border-bottom: 1px solid #ededed;
  &::-webkit-scrollbar {
    height: 4px;
  }
`,O4=j.button`
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  width: 78px;
  flex-shrink: 0;

  .thumb {
    width: 62px;
    height: 62px;
    border-radius: 50%;
    border: 2px solid ${({$active:e})=>e?"#c8131b":"#ededed"};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
  }

  span {
    font-size: 11px;
    font-weight: ${({$active:e})=>e?700:500};
    color: ${({$active:e})=>e?"#c8131b":"#222222"};
    text-align: center;
    line-height: 14px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`,D4=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
  gap: 12px;
`,M4=j.button`
  border: 1px solid #ededed;
  border-radius: 10px;
  padding: 8px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  text-align: center;

  &:hover {
    border-color: #c8131b;
  }
`,Rs=()=>{var be,$,N;const e=$r(),{tables:t,closedTables:n,orders:r,menu:i,user:l,addItemsToTable:s,closeTable:a}=Re(),[c,d]=y.useState(""),[f,u]=y.useState(!0),[h,v]=y.useState(!0),[w,x]=y.useState(0),[C,g]=y.useState(!0),[p,m]=y.useState(null),[S,_]=y.useState(""),[z,k]=y.useState(!0),[b,D]=y.useState(((be=i[0])==null?void 0:be.id)||1),[A,M]=y.useState([]),[ee,G]=y.useState(""),ne=t.find(P=>P.id===p),O=t.filter(P=>P.kind==="comanda"&&!f||P.kind==="mesa"&&!h?!1:c.trim()?`${P.kind==="comanda"?"comanda":"mesa"} ${P.number}`.includes(c.toLowerCase())||String(P.number).includes(c):!0),he=P=>{if(!P)return"18h53";const F=new Date(P);return`${String(F.getHours()).padStart(2,"0")}h${String(F.getMinutes()).padStart(2,"0")}`};if(ne){const P=i.find(R=>R.id===b)||i[0],F=((P==null?void 0:P.products)||[]).filter(R=>R.name.toLowerCase().includes(S.toLowerCase())),U=A.reduce((R,H)=>R+H.price*H.qty,0);return o.jsxs(Gu,{children:[o.jsxs(Ku,{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flex:1},children:[o.jsx(L,{variant:"outlined",size:"medium",onClick:()=>{m(null),M([])},children:"← Voltar"}),o.jsx("div",{style:{width:260},children:o.jsx(Dn,{placeholder:"Buscar produto",iconLeft:o.jsx(un,{size:18}),value:S,onChange:R=>_(R.target.value),onClear:()=>_("")})})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[o.jsx(Te,{checked:z,onChange:()=>k(R=>!R)}),o.jsx("span",{style:{fontSize:13,fontWeight:500,color:"#222"},children:"Exibir fotos"})]})]}),o.jsx(R4,{children:i.map(R=>o.jsxs(O4,{type:"button",$active:b===R.id,onClick:()=>D(R.id),children:[o.jsx("div",{className:"thumb",style:{background:R.imageBg},children:R.imageEmoji}),o.jsx("span",{children:R.name})]},R.id))}),o.jsxs("div",{style:{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:10},children:[o.jsx("strong",{style:{fontSize:15,color:"#222"},children:P==null?void 0:P.name.toUpperCase()}),o.jsx(D4,{children:F.map(R=>o.jsxs(M4,{type:"button",onClick:()=>M(H=>H.find(pe=>pe.id===R.id)?H.map(pe=>pe.id===R.id?{...pe,qty:pe.qty+1}:pe):[...H,{id:R.id,name:R.name,price:R.price,qty:1}]),children:[z&&o.jsx("div",{style:{width:"100%",aspectRatio:"1 / 1",borderRadius:8,background:R.imageBg||"#f6f6f6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:38},children:R.imageEmoji||"🍽️"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222",lineHeight:"16px"},children:R.name}),o.jsxs("span",{style:{fontSize:12,color:"#545454"},children:["R$ ",R.price.toFixed(2).replace(".",",")]})]},R.id))})]}),o.jsx("button",{type:"button",disabled:A.length===0,onClick:()=>{s(ne.id,A,ee||void 0),M([]),q.success("Pedido lançado na comanda!")},style:{width:"100%",height:44,borderRadius:8,border:"none",background:A.length>0?"#2ec9b7":"#ededed",color:A.length>0?"#ffffff":"#9a9a9a",fontWeight:600,fontSize:14,cursor:A.length>0?"pointer":"default"},children:A.length>0?`Fazer pedido · R$ ${U.toFixed(2).replace(".",",")}`:"Fazer pedido"})]}),o.jsxs(Yu,{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,borderBottom:"1px solid #ededed",paddingBottom:10},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[o.jsxs("strong",{style:{fontSize:16,color:"#222"},children:[ne.kind==="comanda"?"Comanda":"Mesa"," ",ne.number]}),o.jsx(s0,{size:15,style:{color:"#222",cursor:"pointer"}})]}),o.jsxs("div",{style:{display:"flex",gap:6},children:[o.jsx(L,{variant:"outlined",size:"small",style:{borderColor:"#c6c6c6",color:"#545454"},children:"Transferir"}),o.jsx(L,{variant:"outlined",size:"small",icon:o.jsx(Vi,{size:14}),style:{borderColor:"#c6c6c6",color:"#545454"},onClick:()=>q.success("Comanda enviada para impressão"),children:"Imprimir"})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsx("span",{style:{fontSize:13,fontWeight:600,color:"#222"},children:"Pedir para"}),o.jsxs("span",{style:{fontSize:12,color:"#7a7a7a"},children:[ne.guests||0," clientes"]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:13,fontWeight:600},children:[o.jsx(Tu,{size:18})," Mesa"]}),o.jsx(L,{variant:"outlined",size:"small",icon:o.jsx(On,{size:14}),children:"Adicionar cliente"})]}),o.jsx("input",{placeholder:"Nº da mesa ou local",value:ee,onChange:R=>G(R.target.value),style:{height:38,borderRadius:8,border:"1px solid #7a7a7a",padding:"0 10px",fontSize:13}}),o.jsxs("div",{style:{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:10},children:[o.jsxs("div",{children:[o.jsx("strong",{style:{fontSize:13,color:"#222"},children:"Carrinho"}),A.length===0?o.jsx("div",{style:{fontSize:12,color:"#7a7a7a",marginTop:4},children:"Sem itens no carrinho"}):A.map(R=>o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginTop:4},children:[o.jsxs("span",{children:[R.qty,"x ",R.name]}),o.jsxs("strong",{children:["R$ ",(R.qty*R.price).toFixed(2).replace(".",",")]})]},R.id))]}),o.jsxs("div",{style:{borderTop:"1px solid #ededed",paddingTop:8},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsx("strong",{style:{fontSize:13,color:"#222"},children:"Histórico de pedidos"}),o.jsx("button",{type:"button",style:{border:"1px solid #ededed",borderRadius:6,background:"#f6f6f6",padding:"3px 8px",fontSize:11,color:"#7a7a7a"},children:"Cancelar itens"})]}),!ne.items||ne.items.length===0?o.jsx("div",{style:{fontSize:12,color:"#7a7a7a",marginTop:4},children:"Mesa sem pedidos"}):ne.items.map(R=>o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginTop:6},children:[o.jsxs("span",{children:[R.qty,"x ",R.name]}),o.jsxs("strong",{children:["R$ ",(R.qty*R.price).toFixed(2).replace(".",",")]})]},R.id))]}),o.jsxs("div",{style:{borderTop:"1px solid #ededed",paddingTop:8},children:[o.jsx("strong",{style:{fontSize:13,color:"#222"},children:"Contas individuais fechadas"}),o.jsx("div",{style:{fontSize:12,color:"#7a7a7a",marginTop:4},children:"Nenhuma conta fechada"})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,paddingTop:10,borderTop:"1px solid #ededed"},children:[o.jsx(L,{variant:"outlined",disabled:!(($=ne.items)!=null&&$.length),style:{width:"100%",padding:"0 8px",fontSize:12},onClick:()=>{a(ne.id),m(null),q.success("Conta fechada com sucesso!")},children:"Fechar conta"}),o.jsx(L,{color:"green",disabled:!((N=ne.items)!=null&&N.length),style:{width:"100%",padding:"0 8px",fontSize:12},onClick:()=>q.success("Pagamento registrado na comanda!"),children:"Adicionar pagamento"})]})]})]})}return o.jsxs(Gu,{children:[o.jsxs(Ku,{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[o.jsx("div",{style:{width:230},children:o.jsx(Dn,{placeholder:"Buscar mesa | F1",iconLeft:o.jsx(un,{size:18}),value:c,onChange:P=>d(P.target.value),onClear:()=>d("")})}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[o.jsx(L,{variant:"tonal",style:{background:"#f6f6f6",color:"#7a7a7a",border:"1px solid #ededed"},onClick:()=>q("Selecione 2 comandas ocupadas para unir"),children:"Unir comandas"}),o.jsx(L,{variant:"outlined",icon:o.jsx(qi,{size:16}),onClick:()=>e(`/delivery/orders?name=${l.name}`),children:"Pedir como delivery"}),o.jsx(L,{color:"red",icon:o.jsx(g0,{size:16}),onClick:()=>q.success("Modo Balcão selecionado"),children:"Modo Balcão"})]})]}),o.jsx(I4,{children:O.map(P=>{const F=P.status!=="available";return o.jsxs(T4,{type:"button",$busy:F,onClick:()=>m(P.id),children:[o.jsxs(A4,{$busy:F,children:[o.jsxs("span",{children:[P.kind==="comanda"?"Comanda":"Mesa"," ",P.number]}),F&&o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:3,fontSize:11},children:[o.jsx(Tu,{size:13})," ",P.guests||1]})]}),o.jsx(N4,{$busy:F,children:F?o.jsxs(o.Fragment,{children:[o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#222"},children:"Em andamento"}),o.jsx("span",{title:l.fantasy_name,style:{fontSize:11,color:"#d89624",maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:l.fantasy_name}),o.jsxs("div",{style:{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:4},children:[o.jsxs("strong",{style:{fontSize:12,color:"#222"},children:["R$ ",(P.total||0).toFixed(2).replace(".",",")]}),o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:3,background:"#d89624",color:"#fff",fontSize:10,fontWeight:600,padding:"1px 6px",borderRadius:999},children:[o.jsx(a0,{size:10})," ",he(P.openedAt)]})]})]}):o.jsx("span",{style:{fontSize:13,fontWeight:600,color:"#139a85"},children:"Livre"})})]},P.id)})}),o.jsxs("div",{style:{borderTop:"1px solid #ededed",paddingTop:10,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"},children:[o.jsx(Ai,{size:18,style:{color:"#545454"}}),o.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:13,fontWeight:500,color:"#222"},children:[o.jsx(Te,{checked:f,onChange:()=>u(P=>!P)}),"Exibir comandas"]}),o.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:13,fontWeight:500,color:"#222"},children:[o.jsx(Te,{checked:h,onChange:()=>v(P=>!P)}),"Exibir mesas"]})]}),o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx(L,{variant:"outlined",size:"medium",icon:o.jsx(Va,{size:16}),children:"Plantões"}),o.jsx(L,{variant:"outlined",size:"medium",onClick:()=>{var P,F,U;document.fullscreenElement?(U=document.exitFullscreen)==null||U.call(document):(F=(P=document.documentElement).requestFullscreen)==null||F.call(P)},children:"Tela cheia"})]})]})]}),o.jsxs(Yu,{children:[o.jsx("div",{style:{borderBottom:"1px solid #ededed",paddingBottom:4},children:o.jsx(Dl,{tabs:["Fechadas","Pedidos","Caixa"],selected:w,onChangeTab:x})}),w===0&&o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:10,overflowY:"auto"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsxs("div",{children:[o.jsxs("div",{style:{fontSize:13,fontWeight:600,color:"#222"},children:["0,00 ",o.jsx("span",{style:{color:"#ffb32f"},children:"☆☆☆☆☆"})," | 0 Avaliações"]}),o.jsx("div",{style:{fontSize:11,color:"#7a7a7a"},children:"Últimas 12 horas"})]}),o.jsx(f0,{size:18,style:{color:"#d89624"}})]}),n.length===0?o.jsx("span",{style:{fontSize:13,color:"#545454",textAlign:"center",marginTop:12},children:"Nenhuma comanda fechada nas últimas 12 horas"}):n.map(P=>o.jsxs("div",{style:{padding:10,borderRadius:8,border:"1px solid #ededed",display:"flex",justifyContent:"space-between"},children:[o.jsx("strong",{style:{fontSize:13},children:P.label}),o.jsxs("strong",{style:{fontSize:13,color:"#139a85"},children:["R$ ",P.total.toFixed(2).replace(".",",")]})]},P.id))]}),w===1&&o.jsx("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:8,overflowY:"auto"},children:r.slice(0,6).map(P=>o.jsxs("div",{style:{padding:10,borderRadius:8,border:"1px solid #ededed"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13},children:[o.jsxs("strong",{children:["#",P.attendance_password]}),o.jsxs("strong",{children:["R$ ",P.total_delivery_price.toFixed(2).replace(".",",")]})]}),o.jsx("div",{style:{fontSize:12,color:"#545454"},children:P.buyer.name})]},P.basket.id))}),w===2&&o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:8},children:[o.jsxs("div",{style:{padding:12,borderRadius:8,background:"#ebfaf8",color:"#0f635a",fontSize:13,fontWeight:600},children:["Caixa Aberto — Operador ",l.operatorName]}),o.jsxs("div",{style:{fontSize:13,color:"#545454"},children:["Total Delivery hoje: ",o.jsx("strong",{children:"R$ 588,10"})]})]}),o.jsxs("div",{style:{borderTop:"1px solid #ededed",paddingTop:10,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[o.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:8,fontSize:13,fontWeight:500,color:"#222"},children:[o.jsx(Te,{checked:C,onChange:()=>g(P=>!P)}),"Abas de vendas"]}),o.jsx("button",{type:"button",onClick:()=>e(`/fiscal/issued?name=${l.name}`),style:{border:"none",background:"transparent",color:"#c8131b",fontWeight:600,fontSize:13,cursor:"pointer"},children:"Notas Emitidas"})]})]})]})},F4=()=>{var w;const{menu:e,toggleProductAvailability:t,toggleProductDelivery:n}=Re(),[r,i]=y.useState(0),[l,s]=y.useState(""),[a,c]=y.useState(e.map(x=>x.id)),[d,f]=y.useState(!1),[u,h]=y.useState(((w=e[0])==null?void 0:w.id)||1),v=x=>c(C=>C.includes(x)?C.filter(g=>g!==x):[...C,x]);return o.jsxs("div",{style:{padding:20,display:"flex",flexDirection:"column",gap:12},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[o.jsx("div",{style:{width:260},children:o.jsx(Dn,{placeholder:"Pesquisar produtos ou categorias...",iconLeft:o.jsx(un,{size:18}),value:l,onChange:x=>s(x.target.value),onClear:()=>s("")})}),o.jsx("div",{style:{display:"flex",gap:8},children:o.jsx(L,{size:"large",icon:o.jsx(On,{size:18}),onClick:()=>{var x;h(((x=e[0])==null?void 0:x.id)||1),f(!0)},children:"Adicionar Produto"})})]}),o.jsx(x0,{tabs:["Produtos","Complementos"],selected:r,onChangeTab:i}),o.jsx("div",{style:{background:"#fff",borderRadius:"0 12px 12px 12px",padding:20,boxShadow:"0 1px 2px rgba(0,0,0,0.12)",display:"flex",flexDirection:"column",gap:16},children:r===0?e.map(x=>{const C=a.includes(x.id),g=x.products.filter(p=>p.name.toLowerCase().includes(l.toLowerCase())||p.pdvCode.toLowerCase().includes(l.toLowerCase()));return o.jsxs("div",{style:{border:"1px solid #ededed",borderRadius:12,overflow:"hidden"},children:[o.jsxs("div",{style:{padding:"14px 18px",background:"#fafafa",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,borderBottom:C?"1px solid #ededed":"none"},children:[o.jsx("strong",{style:{fontSize:16,color:"#222"},children:x.name}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[o.jsx(L,{variant:"outlined",size:"small",icon:o.jsx(On,{size:14}),onClick:()=>{h(x.id),f(!0)},children:"Produto"}),o.jsx("button",{type:"button",onClick:()=>v(x.id),style:{border:"none",background:"transparent",cursor:"pointer",display:"flex",transform:C?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.2s"},children:o.jsx(p0,{size:20})})]})]}),C&&o.jsx("div",{style:{display:"flex",flexDirection:"column"},children:g.map(p=>o.jsxs("div",{style:{padding:"12px 18px",borderBottom:"1px solid #f6f6f6",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:48,height:48,borderRadius:8,background:p.imageBg||"#f6f6f6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0},children:p.imageEmoji||"🍽️"}),o.jsxs("div",{children:[o.jsx("div",{style:{fontWeight:600,fontSize:14,color:"#222"},children:p.name}),o.jsx("div",{style:{fontSize:12,color:"#545454"},children:p.description}),o.jsxs("div",{style:{fontSize:11,color:"#7a7a7a"},children:["PDV: ",p.pdvCode]})]})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[o.jsxs("strong",{style:{fontSize:14,color:"#222"},children:["R$ ",p.price.toFixed(2).replace(".",",")]}),o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12},children:["PDV ",o.jsx(Te,{checked:p.available,onChange:()=>t(x.id,p.id)})]}),o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12},children:["Delivery"," ",o.jsx(Te,{checked:p.availableInDelivery??!0,onChange:()=>n(x.id,p.id)})]}),o.jsx("button",{type:"button",onClick:()=>{h(x.id),f(!0)},style:{border:"none",background:"transparent",color:"#545454",cursor:"pointer"},children:o.jsx(s0,{size:18})})]})]},p.id))})]},x.id)}):o.jsx("div",{style:{padding:24,textAlign:"center",color:"#545454"},children:"Grupos de complementos (Molhos, Adicionais, Bebidas Combo) configurados."})}),o.jsx($4,{open:d,onClose:()=>f(!1),categoryId:u})]})},$e=({title:e="Todos os Módulos",subtitle:t="Selecione uma área do sistema para gerenciar"})=>{const{tables:n}=Re();return o.jsx("div",{style:{padding:20,display:"flex",flexDirection:"column",gap:12},children:o.jsxs("div",{style:{background:"#f6f6f6",border:"1px solid #ededed",borderRadius:12,padding:12,display:"flex",flexDirection:"column",gap:12},children:[o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{style:{background:"#fff",border:"1px solid #ededed",borderRadius:12,padding:16,textAlign:"center"},children:[o.jsx("strong",{style:{fontSize:24,fontWeight:600,color:"#222"},children:n.length}),o.jsx("div",{style:{fontSize:13,color:"#545454"},children:"Mesas e Comandas cadastradas"})]}),o.jsxs("div",{style:{background:"#fff",border:"1px solid #ededed",borderRadius:12,padding:16,textAlign:"center"},children:[o.jsx("strong",{style:{fontSize:24,fontWeight:600,color:"#2ec9b7"},children:"Online"}),o.jsx("div",{style:{fontSize:13,color:"#545454"},children:"Status operacional"})]})]}),o.jsxs("div",{style:{background:"#fff",border:"1px solid #ededed",borderRadius:12,padding:20},children:[o.jsx("h2",{style:{margin:0,fontSize:18,fontWeight:600,color:"#222"},children:e}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:14,color:"#545454"},children:t})]})]})})},L4=()=>{const{loggedIn:e}=Re();return e?o.jsx(ov,{children:o.jsxs(Lg,{children:[o.jsx(K,{path:"/",element:o.jsx(fu,{to:"/delivery/orders?name=centraldeproducaohouse190",replace:!0})}),o.jsx(K,{path:"/delivery/orders",element:o.jsx(m4,{})}),o.jsx(K,{path:"/delivery/config",element:o.jsx(mv,{})}),o.jsx(K,{path:"/delivery/motoboys",element:o.jsx(v4,{})}),o.jsx(K,{path:"/delivery/addresses",element:o.jsx(w4,{})}),o.jsx(K,{path:"/delivery/opening-hours",element:o.jsx(Hu,{})}),o.jsx(K,{path:"/delivery/scheduling",element:o.jsx(b4,{})}),o.jsx(K,{path:"/delivery/scheduled-calendar",element:o.jsx(Hu,{})}),o.jsx(K,{path:"/delivery/coupons",element:o.jsx(j4,{})}),o.jsx(K,{path:"/delivery/routes-in-progress",element:o.jsx(S4,{})}),o.jsx(K,{path:"/operation",element:o.jsx(Rs,{})}),o.jsx(K,{path:"/op/tables",element:o.jsx(Rs,{})}),o.jsx(K,{path:"/op/tables/:id",element:o.jsx(Rs,{})}),o.jsx(K,{path:"/operation/opening-box",element:o.jsx($e,{title:"Caixa",subtitle:"Abertura, sangrias, reforços e fechamento de caixa"})}),o.jsx(K,{path:"/operation/bills",element:o.jsx($e,{title:"Comandas",subtitle:"Histórico e gerenciamento de comandas e pagamentos"})}),o.jsx(K,{path:"/kitchen",element:o.jsx($e,{title:"KDS — Cozinha",subtitle:"Painel de preparo em tempo real por praça"})}),o.jsx(K,{path:"/reservations",element:o.jsx($e,{title:"Reservas",subtitle:"Gestão de reservas de mesas e horários"})}),o.jsx(K,{path:"/register/menu",element:o.jsx(F4,{})}),o.jsx(K,{path:"/register/tables",element:o.jsx($e,{title:"Mesas e Comandas",subtitle:"Organização do salão, número de assentos e QR Codes"})}),o.jsx(K,{path:"/register/stock",element:o.jsx($e,{title:"Estoque e Insumos",subtitle:"Insumos, fichas técnicas, perdas, sobras e compras"})}),o.jsx(K,{path:"/register/integracoes",element:o.jsx($e,{title:"Códigos PDV (Integrações)",subtitle:"Mapeamento de códigos externos iFood / 99Food"})}),o.jsx(K,{path:"/register/fiscal",element:o.jsx($e,{title:"Vínculos Fiscais",subtitle:"NCM, CFOP, CSOSN e grupos fiscais"})}),o.jsx(K,{path:"/register/waiters",element:o.jsx($e,{title:"Garçons",subtitle:"Cadastro e comissões da equipe de atendimento"})}),o.jsx(K,{path:"/register/users",element:o.jsx($e,{title:"Usuários",subtitle:"Perfis de acesso e permissões por módulo"})}),o.jsx(K,{path:"/register/printers",element:o.jsx($e,{title:"Impressoras e outros",subtitle:"Configuração de filas de impressão térmica por setor"})}),o.jsx(K,{path:"/fiscal/issued",element:o.jsx($e,{title:"Notas Emitidas (NFC-e / NF-e)",subtitle:"Consulta, download XML e reimpressão de DANFE"})}),o.jsx(K,{path:"/profile/info",element:o.jsx($e,{title:"Editar meu negócio",subtitle:"Dados da loja, endereço, logo e horários"})}),o.jsx(K,{path:"/profile/user-profile",element:o.jsx($e,{title:"Alterar perfil da conta",subtitle:"Preferências e credenciais do operador"})}),o.jsx(K,{path:"/profile/tasks",element:o.jsx($e,{title:"Tarefas",subtitle:"Checklist de implantação e configurações recomendadas"})}),o.jsx(K,{path:"/search",element:o.jsx($e,{title:"Ver mais",subtitle:"Todos os módulos disponíveis no painel"})}),o.jsx(K,{path:"/help",element:o.jsx($e,{title:"Central de Ajuda",subtitle:"Tutoriais, base de conhecimento e atendimento"})}),o.jsx(K,{path:"*",element:o.jsx(fu,{to:"/delivery/orders?name=centraldeproducaohouse190",replace:!0})})]})}):o.jsx(av,{})},B4=n2`
  :root {
    --Takeat-Colors-Primary-Red: #c8131b;
    --Takeat-Colors-Red-Variations-00: #fae8e9;
    --Takeat-Colors-Red-Variations-01: #e5a1a4;
    --Takeat-Colors-Green-Variations-00: #ebfaf8;
    --Takeat-Colors-Green-Variations-01: #bce3de;
    --Takeat-Colors-Green-Variations-05: #0f635a;
    --Takeat-Colors-Yellow-Variations-00: #fff8eb;
    --Takeat-Colors-Yellow-Variations-01: #ffebc8;
    --Takeat-Colors-Neutrals-White: #ffffff;
    --Takeat-Colors-Neutrals-White-02: #f6f6f6;
    --Takeat-Colors-Neutrals-Grey-05: #f6f6f6;
    --Takeat-Colors-Neutrals-Grey-04: #ededed;
    --Takeat-Colors-Neutrals-Grey-03: #c6c6c6;
    --Takeat-Colors-Neutrals-Grey-02: #7a7a7a;
    --Takeat-Colors-Neutrals-Grey-01: #545454;
    --Takeat-Colors-Neutrals-Black-01: #222222;
    --Takeat-Colors-Neutrals-Black: #000000;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    font-family: "Poppins", sans-serif;
    font-size: 14px;
    color: #222222;
    background-color: #f6f6f6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button, input, textarea, select {
    font-family: "Poppins", sans-serif;
  }

  a {
    color: inherit;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: #c6c6c6;
    border-radius: 999px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #9a9a9a;
  }
`,W4={colors:{primary:{lightest:"#e5a1a4",lighter:"#db6e72",light:"#d13f45",default:"#c8131b",dark:"#94090f",darker:"#610206"},red:{lightest:"#e5a1a4",lighter:"#db6e72",light:"#d13f45",default:"#c8131b",dark:"#94090f",darker:"#610206"},yellow:{lightest:"#ffebc8",lighter:"#ffd894",light:"#ffc561",default:"#ffb32f",dark:"#cc8c1d",darker:"#99670f"},green:{lightest:"#bce3de",lighter:"#89d9cf",light:"#59cfc1",default:"#2ec9b7",dark:"#1d9688",darker:"#0f635a"},blue:{lightest:"#99dfff",lighter:"#66cfff",light:"#33bfff",default:"#01afff",dark:"#018ccc",darker:"#016999"},orange:{lightest:"#FFD8BD",lighter:"#FFB98A",light:"#FF9B57",default:"#FF7D24",dark:"#CC5F14",darker:"#994409"},second_green:{lightest:"#A5C7AF",lighter:"#77BD8B",light:"#4DB26A",default:"#27A84C",dark:"#167532",darker:"#0A421A"},neutral:{white:"#ffffff",lightest:"#f6f6f6",lighter:"#ededed",light:"#c6c6c6",default:"#7a7a7a",dark:"#545454",darker:"#222222",black:"#000000"},secondary:"#ff403d",tertiary:"#90C2E7",confirm:"#7fd1b9",info:"#eac435",white:"#fff",gray:"#97928F",lightGray:"#ddd",background:"#F0F0EF",text:"#333"},shadows:{lighter:"0px 0px 2px 0px #0000001F, 0px 1px 2px 0px #00000024",light:"0px 0px 2px 0px #0000001F, 0px 2px 4px 0px #00000024",default:"0px 0px 2px 0px #0000001F, 0px 4px 8px 0px #00000024",dark:"0px 0px 2px 0px #0000001F, 0px 8px 16px 0px #00000024",darker:"0px 0px 8px 0px #00000033, 0px 10px 25px 0px #00000024"},typography:{family:{default:'"Poppins", sans-serif'},weights:{regular:400,medium:500,semibold:600,bold:700}},spacing:{xxs:"4px",xs:"8px",s:"16px",m:"24px",l:"32px",xl:"40px",xxl:"48px"},radius:{s:"4px",m:"8px",l:"12px",xl:"16px",xxl:"24px"},components:{button:{fontSize:{medium:"14px",small:"12px",large:"14px"},height:{large:"40px",medium:"32px",small:"24px"},padding:{large:{text:"0 24px",icon:"0 8px",textAndIcon:"0 24px 0 16px"},medium:{text:"0 16px",icon:"0 8px",textAndIcon:"0 12px 0 8px"},small:{text:"0 8px",icon:"0 4px",textAndIcon:"0 6px 0 4px"}},iconSize:{large:"24px",medium:"20px",small:"16px"}},input:{height:"40px",borderRadius:"8px",padding:"8px 16px",fontSize:"14px",labelFontSize:"16px"}}};Os.createRoot(document.getElementById("root")).render(o.jsx(ve.StrictMode,{children:o.jsxs(Xx,{theme:W4,children:[o.jsx(B4,{}),o.jsxs(qg,{basename:"/house190-dashboard/",children:[o.jsx(L4,{}),o.jsx(B2,{toastOptions:{duration:3e3,style:{padding:"12px 10px",boxShadow:"0 1px 10px rgb(0 0 0 / 30%)"},success:{style:{border:"2px solid #61d345"}},error:{style:{border:"2px solid #ff4b4b"}}}})]})]})}));
