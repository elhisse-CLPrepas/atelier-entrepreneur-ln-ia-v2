(function(){const U=document.createElement("link").relList;if(U&&U.supports&&U.supports("modulepreload"))return;for(const R of document.querySelectorAll('link[rel="modulepreload"]'))d(R);new MutationObserver(R=>{for(const _ of R)if(_.type==="childList")for(const X of _.addedNodes)X.tagName==="LINK"&&X.rel==="modulepreload"&&d(X)}).observe(document,{childList:!0,subtree:!0});function M(R){const _={};return R.integrity&&(_.integrity=R.integrity),R.referrerPolicy&&(_.referrerPolicy=R.referrerPolicy),R.crossOrigin==="use-credentials"?_.credentials="include":R.crossOrigin==="anonymous"?_.credentials="omit":_.credentials="same-origin",_}function d(R){if(R.ep)return;R.ep=!0;const _=M(R);fetch(R.href,_)}})();var us={exports:{}},En={};var vd;function uh(){if(vd)return En;vd=1;var x=Symbol.for("react.transitional.element"),U=Symbol.for("react.fragment");function M(d,R,_){var X=null;if(_!==void 0&&(X=""+_),R.key!==void 0&&(X=""+R.key),"key"in R){_={};for(var $ in R)$!=="key"&&(_[$]=R[$])}else _=R;return R=_.ref,{$$typeof:x,type:d,key:X,ref:R!==void 0?R:null,props:_}}return En.Fragment=U,En.jsx=M,En.jsxs=M,En}var gd;function ch(){return gd||(gd=1,us.exports=uh()),us.exports}var y=ch(),cs={exports:{}},V={};var bd;function sh(){if(bd)return V;bd=1;var x=Symbol.for("react.transitional.element"),U=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),_=Symbol.for("react.consumer"),X=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),H=Symbol.for("react.activity"),me=Symbol.iterator;function We(r){return r===null||typeof r!="object"?null:(r=me&&r[me]||r["@@iterator"],typeof r=="function"?r:null)}var Ye={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qe=Object.assign,Rt={};function $e(r,A,C){this.props=r,this.context=A,this.refs=Rt,this.updater=C||Ye}$e.prototype.isReactComponent={},$e.prototype.setState=function(r,A){if(typeof r!="object"&&typeof r!="function"&&r!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,r,A,"setState")},$e.prototype.forceUpdate=function(r){this.updater.enqueueForceUpdate(this,r,"forceUpdate")};function $t(){}$t.prototype=$e.prototype;function _e(r,A,C){this.props=r,this.context=A,this.refs=Rt,this.updater=C||Ye}var ct=_e.prototype=new $t;ct.constructor=_e,qe(ct,$e.prototype),ct.isPureReactComponent=!0;var xt=Array.isArray;function Ge(){}var F={H:null,A:null,T:null,S:null},Ve=Object.prototype.hasOwnProperty;function At(r,A,C){var D=C.ref;return{$$typeof:x,type:r,key:A,ref:D!==void 0?D:null,props:C}}function Zl(r,A){return At(r.type,A,r.props)}function Mt(r){return typeof r=="object"&&r!==null&&r.$$typeof===x}function Le(r){var A={"=":"=0",":":"=2"};return"$"+r.replace(/[=:]/g,function(C){return A[C]})}var xl=/\/+/g;function Dt(r,A){return typeof r=="object"&&r!==null&&r.key!=null?Le(""+r.key):A.toString(36)}function bt(r){switch(r.status){case"fulfilled":return r.value;case"rejected":throw r.reason;default:switch(typeof r.status=="string"?r.then(Ge,Ge):(r.status="pending",r.then(function(A){r.status==="pending"&&(r.status="fulfilled",r.value=A)},function(A){r.status==="pending"&&(r.status="rejected",r.reason=A)})),r.status){case"fulfilled":return r.value;case"rejected":throw r.reason}}throw r}function S(r,A,C,D,L){var w=typeof r;(w==="undefined"||w==="boolean")&&(r=null);var le=!1;if(r===null)le=!0;else switch(w){case"bigint":case"string":case"number":le=!0;break;case"object":switch(r.$$typeof){case x:case U:le=!0;break;case G:return le=r._init,S(le(r._payload),A,C,D,L)}}if(le)return L=L(r),le=D===""?"."+Dt(r,0):D,xt(L)?(C="",le!=null&&(C=le.replace(xl,"$&/")+"/"),S(L,A,C,"",function(Ca){return Ca})):L!=null&&(Mt(L)&&(L=Zl(L,C+(L.key==null||r&&r.key===L.key?"":(""+L.key).replace(xl,"$&/")+"/")+le)),A.push(L)),1;le=0;var He=D===""?".":D+":";if(xt(r))for(var ve=0;ve<r.length;ve++)D=r[ve],w=He+Dt(D,ve),le+=S(D,A,C,w,L);else if(ve=We(r),typeof ve=="function")for(r=ve.call(r),ve=0;!(D=r.next()).done;)D=D.value,w=He+Dt(D,ve++),le+=S(D,A,C,w,L);else if(w==="object"){if(typeof r.then=="function")return S(bt(r),A,C,D,L);throw A=String(r),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.")}return le}function z(r,A,C){if(r==null)return r;var D=[],L=0;return S(r,D,"","",function(w){return A.call(C,w,L++)}),D}function Y(r){if(r._status===-1){var A=r._result;A=A(),A.then(function(C){(r._status===0||r._status===-1)&&(r._status=1,r._result=C)},function(C){(r._status===0||r._status===-1)&&(r._status=2,r._result=C)}),r._status===-1&&(r._status=0,r._result=A)}if(r._status===1)return r._result.default;throw r._result}var ie=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var A=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(A))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)},oe={map:z,forEach:function(r,A,C){z(r,function(){A.apply(this,arguments)},C)},count:function(r){var A=0;return z(r,function(){A++}),A},toArray:function(r){return z(r,function(A){return A})||[]},only:function(r){if(!Mt(r))throw Error("React.Children.only expected to receive a single React element child.");return r}};return V.Activity=H,V.Children=oe,V.Component=$e,V.Fragment=M,V.Profiler=R,V.PureComponent=_e,V.StrictMode=d,V.Suspense=O,V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,V.__COMPILER_RUNTIME={__proto__:null,c:function(r){return F.H.useMemoCache(r)}},V.cache=function(r){return function(){return r.apply(null,arguments)}},V.cacheSignal=function(){return null},V.cloneElement=function(r,A,C){if(r==null)throw Error("The argument must be a React element, but you passed "+r+".");var D=qe({},r.props),L=r.key;if(A!=null)for(w in A.key!==void 0&&(L=""+A.key),A)!Ve.call(A,w)||w==="key"||w==="__self"||w==="__source"||w==="ref"&&A.ref===void 0||(D[w]=A[w]);var w=arguments.length-2;if(w===1)D.children=C;else if(1<w){for(var le=Array(w),He=0;He<w;He++)le[He]=arguments[He+2];D.children=le}return At(r.type,L,D)},V.createContext=function(r){return r={$$typeof:X,_currentValue:r,_currentValue2:r,_threadCount:0,Provider:null,Consumer:null},r.Provider=r,r.Consumer={$$typeof:_,_context:r},r},V.createElement=function(r,A,C){var D,L={},w=null;if(A!=null)for(D in A.key!==void 0&&(w=""+A.key),A)Ve.call(A,D)&&D!=="key"&&D!=="__self"&&D!=="__source"&&(L[D]=A[D]);var le=arguments.length-2;if(le===1)L.children=C;else if(1<le){for(var He=Array(le),ve=0;ve<le;ve++)He[ve]=arguments[ve+2];L.children=He}if(r&&r.defaultProps)for(D in le=r.defaultProps,le)L[D]===void 0&&(L[D]=le[D]);return At(r,w,L)},V.createRef=function(){return{current:null}},V.forwardRef=function(r){return{$$typeof:$,render:r}},V.isValidElement=Mt,V.lazy=function(r){return{$$typeof:G,_payload:{_status:-1,_result:r},_init:Y}},V.memo=function(r,A){return{$$typeof:b,type:r,compare:A===void 0?null:A}},V.startTransition=function(r){var A=F.T,C={};F.T=C;try{var D=r(),L=F.S;L!==null&&L(C,D),typeof D=="object"&&D!==null&&typeof D.then=="function"&&D.then(Ge,ie)}catch(w){ie(w)}finally{A!==null&&C.types!==null&&(A.types=C.types),F.T=A}},V.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},V.use=function(r){return F.H.use(r)},V.useActionState=function(r,A,C){return F.H.useActionState(r,A,C)},V.useCallback=function(r,A){return F.H.useCallback(r,A)},V.useContext=function(r){return F.H.useContext(r)},V.useDebugValue=function(){},V.useDeferredValue=function(r,A){return F.H.useDeferredValue(r,A)},V.useEffect=function(r,A){return F.H.useEffect(r,A)},V.useEffectEvent=function(r){return F.H.useEffectEvent(r)},V.useId=function(){return F.H.useId()},V.useImperativeHandle=function(r,A,C){return F.H.useImperativeHandle(r,A,C)},V.useInsertionEffect=function(r,A){return F.H.useInsertionEffect(r,A)},V.useLayoutEffect=function(r,A){return F.H.useLayoutEffect(r,A)},V.useMemo=function(r,A){return F.H.useMemo(r,A)},V.useOptimistic=function(r,A){return F.H.useOptimistic(r,A)},V.useReducer=function(r,A,C){return F.H.useReducer(r,A,C)},V.useRef=function(r){return F.H.useRef(r)},V.useState=function(r){return F.H.useState(r)},V.useSyncExternalStore=function(r,A,C){return F.H.useSyncExternalStore(r,A,C)},V.useTransition=function(){return F.H.useTransition()},V.version="19.2.3",V}var Sd;function ds(){return Sd||(Sd=1,cs.exports=sh()),cs.exports}var gt=ds(),ss={exports:{}},xn={},os={exports:{}},rs={};var Td;function oh(){return Td||(Td=1,(function(x){function U(S,z){var Y=S.length;S.push(z);e:for(;0<Y;){var ie=Y-1>>>1,oe=S[ie];if(0<R(oe,z))S[ie]=z,S[Y]=oe,Y=ie;else break e}}function M(S){return S.length===0?null:S[0]}function d(S){if(S.length===0)return null;var z=S[0],Y=S.pop();if(Y!==z){S[0]=Y;e:for(var ie=0,oe=S.length,r=oe>>>1;ie<r;){var A=2*(ie+1)-1,C=S[A],D=A+1,L=S[D];if(0>R(C,Y))D<oe&&0>R(L,C)?(S[ie]=L,S[D]=Y,ie=D):(S[ie]=C,S[A]=Y,ie=A);else if(D<oe&&0>R(L,Y))S[ie]=L,S[D]=Y,ie=D;else break e}}return z}function R(S,z){var Y=S.sortIndex-z.sortIndex;return Y!==0?Y:S.id-z.id}if(x.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var _=performance;x.unstable_now=function(){return _.now()}}else{var X=Date,$=X.now();x.unstable_now=function(){return X.now()-$}}var O=[],b=[],G=1,H=null,me=3,We=!1,Ye=!1,qe=!1,Rt=!1,$e=typeof setTimeout=="function"?setTimeout:null,$t=typeof clearTimeout=="function"?clearTimeout:null,_e=typeof setImmediate<"u"?setImmediate:null;function ct(S){for(var z=M(b);z!==null;){if(z.callback===null)d(b);else if(z.startTime<=S)d(b),z.sortIndex=z.expirationTime,U(O,z);else break;z=M(b)}}function xt(S){if(qe=!1,ct(S),!Ye)if(M(O)!==null)Ye=!0,Ge||(Ge=!0,Le());else{var z=M(b);z!==null&&bt(xt,z.startTime-S)}}var Ge=!1,F=-1,Ve=5,At=-1;function Zl(){return Rt?!0:!(x.unstable_now()-At<Ve)}function Mt(){if(Rt=!1,Ge){var S=x.unstable_now();At=S;var z=!0;try{e:{Ye=!1,qe&&(qe=!1,$t(F),F=-1),We=!0;var Y=me;try{t:{for(ct(S),H=M(O);H!==null&&!(H.expirationTime>S&&Zl());){var ie=H.callback;if(typeof ie=="function"){H.callback=null,me=H.priorityLevel;var oe=ie(H.expirationTime<=S);if(S=x.unstable_now(),typeof oe=="function"){H.callback=oe,ct(S),z=!0;break t}H===M(O)&&d(O),ct(S)}else d(O);H=M(O)}if(H!==null)z=!0;else{var r=M(b);r!==null&&bt(xt,r.startTime-S),z=!1}}break e}finally{H=null,me=Y,We=!1}z=void 0}}finally{z?Le():Ge=!1}}}var Le;if(typeof _e=="function")Le=function(){_e(Mt)};else if(typeof MessageChannel<"u"){var xl=new MessageChannel,Dt=xl.port2;xl.port1.onmessage=Mt,Le=function(){Dt.postMessage(null)}}else Le=function(){$e(Mt,0)};function bt(S,z){F=$e(function(){S(x.unstable_now())},z)}x.unstable_IdlePriority=5,x.unstable_ImmediatePriority=1,x.unstable_LowPriority=4,x.unstable_NormalPriority=3,x.unstable_Profiling=null,x.unstable_UserBlockingPriority=2,x.unstable_cancelCallback=function(S){S.callback=null},x.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ve=0<S?Math.floor(1e3/S):5},x.unstable_getCurrentPriorityLevel=function(){return me},x.unstable_next=function(S){switch(me){case 1:case 2:case 3:var z=3;break;default:z=me}var Y=me;me=z;try{return S()}finally{me=Y}},x.unstable_requestPaint=function(){Rt=!0},x.unstable_runWithPriority=function(S,z){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var Y=me;me=S;try{return z()}finally{me=Y}},x.unstable_scheduleCallback=function(S,z,Y){var ie=x.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ie+Y:ie):Y=ie,S){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=Y+oe,S={id:G++,callback:z,priorityLevel:S,startTime:Y,expirationTime:oe,sortIndex:-1},Y>ie?(S.sortIndex=Y,U(b,S),M(O)===null&&S===M(b)&&(qe?($t(F),F=-1):qe=!0,bt(xt,Y-ie))):(S.sortIndex=oe,U(O,S),Ye||We||(Ye=!0,Ge||(Ge=!0,Le()))),S},x.unstable_shouldYield=Zl,x.unstable_wrapCallback=function(S){var z=me;return function(){var Y=me;me=z;try{return S.apply(this,arguments)}finally{me=Y}}}})(rs)),rs}var Ed;function rh(){return Ed||(Ed=1,os.exports=oh()),os.exports}var fs={exports:{}},Ue={};var xd;function fh(){if(xd)return Ue;xd=1;var x=ds();function U(O){var b="https://react.dev/errors/"+O;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var G=2;G<arguments.length;G++)b+="&args[]="+encodeURIComponent(arguments[G])}return"Minified React error #"+O+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function M(){}var d={d:{f:M,r:function(){throw Error(U(522))},D:M,C:M,L:M,m:M,X:M,S:M,M},p:0,findDOMNode:null},R=Symbol.for("react.portal");function _(O,b,G){var H=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:R,key:H==null?null:""+H,children:O,containerInfo:b,implementation:G}}var X=x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $(O,b){if(O==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return Ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Ue.createPortal=function(O,b){var G=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(U(299));return _(O,b,null,G)},Ue.flushSync=function(O){var b=X.T,G=d.p;try{if(X.T=null,d.p=2,O)return O()}finally{X.T=b,d.p=G,d.d.f()}},Ue.preconnect=function(O,b){typeof O=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,d.d.C(O,b))},Ue.prefetchDNS=function(O){typeof O=="string"&&d.d.D(O)},Ue.preinit=function(O,b){if(typeof O=="string"&&b&&typeof b.as=="string"){var G=b.as,H=$(G,b.crossOrigin),me=typeof b.integrity=="string"?b.integrity:void 0,We=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;G==="style"?d.d.S(O,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:H,integrity:me,fetchPriority:We}):G==="script"&&d.d.X(O,{crossOrigin:H,integrity:me,fetchPriority:We,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},Ue.preinitModule=function(O,b){if(typeof O=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var G=$(b.as,b.crossOrigin);d.d.M(O,{crossOrigin:G,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0})}}else b==null&&d.d.M(O)},Ue.preload=function(O,b){if(typeof O=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var G=b.as,H=$(G,b.crossOrigin);d.d.L(O,G,{crossOrigin:H,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},Ue.preloadModule=function(O,b){if(typeof O=="string")if(b){var G=$(b.as,b.crossOrigin);d.d.m(O,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:G,integrity:typeof b.integrity=="string"?b.integrity:void 0})}else d.d.m(O)},Ue.requestFormReset=function(O){d.d.r(O)},Ue.unstable_batchedUpdates=function(O,b){return O(b)},Ue.useFormState=function(O,b,G){return X.H.useFormState(O,b,G)},Ue.useFormStatus=function(){return X.H.useHostTransitionStatus()},Ue.version="19.2.3",Ue}var Ad;function dh(){if(Ad)return fs.exports;Ad=1;function x(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x)}catch(U){console.error(U)}}return x(),fs.exports=fh(),fs.exports}var Md;function mh(){if(Md)return xn;Md=1;var x=rh(),U=ds(),M=dh();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function R(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function X(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function O(e){if(_(e)!==e)throw Error(d(188))}function b(e){var t=e.alternate;if(!t){if(t=_(e),t===null)throw Error(d(188));return t!==e?null:e}for(var l=e,a=t;;){var n=l.return;if(n===null)break;var i=n.alternate;if(i===null){if(a=n.return,a!==null){l=a;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===l)return O(n),e;if(i===a)return O(n),t;i=i.sibling}throw Error(d(188))}if(l.return!==a.return)l=n,a=i;else{for(var u=!1,c=n.child;c;){if(c===l){u=!0,l=n,a=i;break}if(c===a){u=!0,a=n,l=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===l){u=!0,l=i,a=n;break}if(c===a){u=!0,a=i,l=n;break}c=c.sibling}if(!u)throw Error(d(189))}}if(l.alternate!==a)throw Error(d(190))}if(l.tag!==3)throw Error(d(188));return l.stateNode.current===l?e:t}function G(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=G(e),t!==null)return t;e=e.sibling}return null}var H=Object.assign,me=Symbol.for("react.element"),We=Symbol.for("react.transitional.element"),Ye=Symbol.for("react.portal"),qe=Symbol.for("react.fragment"),Rt=Symbol.for("react.strict_mode"),$e=Symbol.for("react.profiler"),$t=Symbol.for("react.consumer"),_e=Symbol.for("react.context"),ct=Symbol.for("react.forward_ref"),xt=Symbol.for("react.suspense"),Ge=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),Ve=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),Zl=Symbol.for("react.memo_cache_sentinel"),Mt=Symbol.iterator;function Le(e){return e===null||typeof e!="object"?null:(e=Mt&&e[Mt]||e["@@iterator"],typeof e=="function"?e:null)}var xl=Symbol.for("react.client.reference");function Dt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===xl?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qe:return"Fragment";case $e:return"Profiler";case Rt:return"StrictMode";case xt:return"Suspense";case Ge:return"SuspenseList";case At:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Ye:return"Portal";case _e:return e.displayName||"Context";case $t:return(e._context.displayName||"Context")+".Consumer";case ct:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case F:return t=e.displayName||null,t!==null?t:Dt(e.type)||"Memo";case Ve:t=e._payload,e=e._init;try{return Dt(e(t))}catch{}}return null}var bt=Array.isArray,S=U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=M.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},ie=[],oe=-1;function r(e){return{current:e}}function A(e){0>oe||(e.current=ie[oe],ie[oe]=null,oe--)}function C(e,t){oe++,ie[oe]=e.current,e.current=t}var D=r(null),L=r(null),w=r(null),le=r(null);function He(e,t){switch(C(w,t),C(L,e),C(D,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vf(t),e=Lf(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}A(D),C(D,e)}function ve(){A(D),A(L),A(w)}function Ca(e){e.memoizedState!==null&&C(le,e);var t=D.current,l=Lf(t,e.type);t!==l&&(C(L,e),C(D,l))}function An(e){L.current===e&&(A(D),A(L)),le.current===e&&(A(le),gn._currentValue=Y)}var Qi,ps;function Al(e){if(Qi===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);Qi=t&&t[1]||"",ps=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qi+e+ps}var Zi=!1;function Xi(e,t){if(!e||Zi)return"";Zi=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(v){var h=v}Reflect.construct(e,[],E)}else{try{E.call()}catch(v){h=v}e.call(E.prototype)}}else{try{throw Error()}catch(v){h=v}(E=e())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(v){if(v&&h&&typeof v.stack=="string")return[v.stack,h.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var s=u.split(`
`),p=c.split(`
`);for(n=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;n<p.length&&!p[n].includes("DetermineComponentFrameRoot");)n++;if(a===s.length||n===p.length)for(a=s.length-1,n=p.length-1;1<=a&&0<=n&&s[a]!==p[n];)n--;for(;1<=a&&0<=n;a--,n--)if(s[a]!==p[n]){if(a!==1||n!==1)do if(a--,n--,0>n||s[a]!==p[n]){var g=`
`+s[a].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=a&&0<=n);break}}}finally{Zi=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?Al(l):""}function Bd(e,t){switch(e.tag){case 26:case 27:case 5:return Al(e.type);case 16:return Al("Lazy");case 13:return e.child!==t&&t!==null?Al("Suspense Fallback"):Al("Suspense");case 19:return Al("SuspenseList");case 0:case 15:return Xi(e.type,!1);case 11:return Xi(e.type.render,!1);case 1:return Xi(e.type,!0);case 31:return Al("Activity");default:return""}}function hs(e){try{var t="",l=null;do t+=Bd(e,l),l=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var wi=Object.prototype.hasOwnProperty,Ki=x.unstable_scheduleCallback,Ji=x.unstable_cancelCallback,Yd=x.unstable_shouldYield,Gd=x.unstable_requestPaint,Fe=x.unstable_now,Vd=x.unstable_getCurrentPriorityLevel,ys=x.unstable_ImmediatePriority,vs=x.unstable_UserBlockingPriority,Mn=x.unstable_NormalPriority,Ld=x.unstable_LowPriority,gs=x.unstable_IdlePriority,Qd=x.log,Zd=x.unstable_setDisableYieldValue,ja=null,Ie=null;function Ft(e){if(typeof Qd=="function"&&Zd(e),Ie&&typeof Ie.setStrictMode=="function")try{Ie.setStrictMode(ja,e)}catch{}}var Pe=Math.clz32?Math.clz32:Kd,Xd=Math.log,wd=Math.LN2;function Kd(e){return e>>>=0,e===0?32:31-(Xd(e)/wd|0)|0}var On=256,zn=262144,Cn=4194304;function Ml(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function jn(e,t,l){var a=e.pendingLanes;if(a===0)return 0;var n=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?n=Ml(a):(u&=c,u!==0?n=Ml(u):l||(l=c&~e,l!==0&&(n=Ml(l))))):(c=a&~i,c!==0?n=Ml(c):u!==0?n=Ml(u):l||(l=a&~e,l!==0&&(n=Ml(l)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:n}function Ra(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Jd(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bs(){var e=Cn;return Cn<<=1,(Cn&62914560)===0&&(Cn=4194304),e}function ki(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function Da(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function kd(e,t,l,a,n,i){var u=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var c=e.entanglements,s=e.expirationTimes,p=e.hiddenUpdates;for(l=u&~l;0<l;){var g=31-Pe(l),E=1<<g;c[g]=0,s[g]=-1;var h=p[g];if(h!==null)for(p[g]=null,g=0;g<h.length;g++){var v=h[g];v!==null&&(v.lane&=-536870913)}l&=~E}a!==0&&Ss(e,a,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Ss(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Pe(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|l&261930}function Ts(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var a=31-Pe(l),n=1<<a;n&t|e[a]&t&&(e[a]|=t),l&=~n}}function Es(e,t){var l=t&-t;return l=(l&42)!==0?1:Wi(l),(l&(e.suspendedLanes|t))!==0?0:l}function Wi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $i(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function xs(){var e=z.p;return e!==0?e:(e=window.event,e===void 0?32:rd(e.type))}function As(e,t){var l=z.p;try{return z.p=e,t()}finally{z.p=l}}var It=Math.random().toString(36).slice(2),Ce="__reactFiber$"+It,Qe="__reactProps$"+It,Xl="__reactContainer$"+It,Fi="__reactEvents$"+It,Wd="__reactListeners$"+It,$d="__reactHandles$"+It,Ms="__reactResources$"+It,Na="__reactMarker$"+It;function Ii(e){delete e[Ce],delete e[Qe],delete e[Fi],delete e[Wd],delete e[$d]}function wl(e){var t=e[Ce];if(t)return t;for(var l=e.parentNode;l;){if(t=l[Xl]||l[Ce]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=kf(e);e!==null;){if(l=e[Ce])return l;e=kf(e)}return t}e=l,l=e.parentNode}return null}function Kl(e){if(e=e[Ce]||e[Xl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _a(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function Jl(e){var t=e[Ms];return t||(t=e[Ms]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Oe(e){e[Na]=!0}var Os=new Set,zs={};function Ol(e,t){kl(e,t),kl(e+"Capture",t)}function kl(e,t){for(zs[e]=t,e=0;e<t.length;e++)Os.add(t[e])}var Fd=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cs={},js={};function Id(e){return wi.call(js,e)?!0:wi.call(Cs,e)?!1:Fd.test(e)?js[e]=!0:(Cs[e]=!0,!1)}function Rn(e,t,l){if(Id(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+l)}}function Dn(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+l)}}function Nt(e,t,l,a){if(a===null)e.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,""+a)}}function st(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Rs(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Pd(e,t,l){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(u){l=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(u){l=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Pi(e){if(!e._valueTracker){var t=Rs(e)?"checked":"value";e._valueTracker=Pd(e,t,""+e[t])}}function Ds(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),a="";return e&&(a=Rs(e)?e.checked?"true":"false":e.value),e=a,e!==l?(t.setValue(e),!0):!1}function Nn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var em=/[\n"\\]/g;function ot(e){return e.replace(em,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function eu(e,t,l,a,n,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+st(t)):e.value!==""+st(t)&&(e.value=""+st(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?tu(e,u,st(t)):l!=null?tu(e,u,st(l)):a!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+st(c):e.removeAttribute("name")}function Ns(e,t,l,a,n,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Pi(e);return}l=l!=null?""+st(l):"",t=t!=null?""+st(t):l,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Pi(e)}function tu(e,t,l){t==="number"&&Nn(e.ownerDocument)===e||e.defaultValue===""+l||(e.defaultValue=""+l)}function Wl(e,t,l,a){if(e=e.options,t){t={};for(var n=0;n<l.length;n++)t["$"+l[n]]=!0;for(l=0;l<e.length;l++)n=t.hasOwnProperty("$"+e[l].value),e[l].selected!==n&&(e[l].selected=n),n&&a&&(e[l].defaultSelected=!0)}else{for(l=""+st(l),t=null,n=0;n<e.length;n++){if(e[n].value===l){e[n].selected=!0,a&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function _s(e,t,l){if(t!=null&&(t=""+st(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+st(l):""}function Us(e,t,l,a){if(t==null){if(a!=null){if(l!=null)throw Error(d(92));if(bt(a)){if(1<a.length)throw Error(d(93));a=a[0]}l=a}l==null&&(l=""),t=l}l=st(t),e.defaultValue=l,a=e.textContent,a===l&&a!==""&&a!==null&&(e.value=a),Pi(e)}function $l(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var tm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function qs(e,t,l){var a=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,l):typeof l!="number"||l===0||tm.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function Hs(e,t,l){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var n in t)a=t[n],t.hasOwnProperty(n)&&l[n]!==a&&qs(e,n,a)}else for(var i in t)t.hasOwnProperty(i)&&qs(e,i,t[i])}function lu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),am=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _n(e){return am.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function _t(){}var au=null;function nu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fl=null,Il=null;function Bs(e){var t=Kl(e);if(t&&(e=t.stateNode)){var l=e[Qe]||null;e:switch(e=t.stateNode,t.type){case"input":if(eu(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+ot(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var a=l[t];if(a!==e&&a.form===e.form){var n=a[Qe]||null;if(!n)throw Error(d(90));eu(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<l.length;t++)a=l[t],a.form===e.form&&Ds(a)}break e;case"textarea":_s(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&Wl(e,!!l.multiple,t,!1)}}}var iu=!1;function Ys(e,t,l){if(iu)return e(t,l);iu=!0;try{var a=e(t);return a}finally{if(iu=!1,(Fl!==null||Il!==null)&&(Si(),Fl&&(t=Fl,e=Il,Il=Fl=null,Bs(t),e)))for(t=0;t<e.length;t++)Bs(e[t])}}function Ua(e,t){var l=e.stateNode;if(l===null)return null;var a=l[Qe]||null;if(a===null)return null;l=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(d(231,t,typeof l));return l}var Ut=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uu=!1;if(Ut)try{var qa={};Object.defineProperty(qa,"passive",{get:function(){uu=!0}}),window.addEventListener("test",qa,qa),window.removeEventListener("test",qa,qa)}catch{uu=!1}var Pt=null,cu=null,Un=null;function Gs(){if(Un)return Un;var e,t=cu,l=t.length,a,n="value"in Pt?Pt.value:Pt.textContent,i=n.length;for(e=0;e<l&&t[e]===n[e];e++);var u=l-e;for(a=1;a<=u&&t[l-a]===n[i-a];a++);return Un=n.slice(e,1<a?1-a:void 0)}function qn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hn(){return!0}function Vs(){return!1}function Ze(e){function t(l,a,n,i,u){this._reactName=l,this._targetInst=n,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(l=e[c],this[c]=l?l(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Hn:Vs,this.isPropagationStopped=Vs,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Hn)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Hn)},persist:function(){},isPersistent:Hn}),t}var zl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bn=Ze(zl),Ha=H({},zl,{view:0,detail:0}),nm=Ze(Ha),su,ou,Ba,Yn=H({},Ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ba&&(Ba&&e.type==="mousemove"?(su=e.screenX-Ba.screenX,ou=e.screenY-Ba.screenY):ou=su=0,Ba=e),su)},movementY:function(e){return"movementY"in e?e.movementY:ou}}),Ls=Ze(Yn),im=H({},Yn,{dataTransfer:0}),um=Ze(im),cm=H({},Ha,{relatedTarget:0}),ru=Ze(cm),sm=H({},zl,{animationName:0,elapsedTime:0,pseudoElement:0}),om=Ze(sm),rm=H({},zl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fm=Ze(rm),dm=H({},zl,{data:0}),Qs=Ze(dm),mm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ym(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hm[e])?!!t[e]:!1}function fu(){return ym}var vm=H({},Ha,{key:function(e){if(e.key){var t=mm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fu,charCode:function(e){return e.type==="keypress"?qn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gm=Ze(vm),bm=H({},Yn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zs=Ze(bm),Sm=H({},Ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fu}),Tm=Ze(Sm),Em=H({},zl,{propertyName:0,elapsedTime:0,pseudoElement:0}),xm=Ze(Em),Am=H({},Yn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mm=Ze(Am),Om=H({},zl,{newState:0,oldState:0}),zm=Ze(Om),Cm=[9,13,27,32],du=Ut&&"CompositionEvent"in window,Ya=null;Ut&&"documentMode"in document&&(Ya=document.documentMode);var jm=Ut&&"TextEvent"in window&&!Ya,Xs=Ut&&(!du||Ya&&8<Ya&&11>=Ya),ws=" ",Ks=!1;function Js(e,t){switch(e){case"keyup":return Cm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ks(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pl=!1;function Rm(e,t){switch(e){case"compositionend":return ks(t);case"keypress":return t.which!==32?null:(Ks=!0,ws);case"textInput":return e=t.data,e===ws&&Ks?null:e;default:return null}}function Dm(e,t){if(Pl)return e==="compositionend"||!du&&Js(e,t)?(e=Gs(),Un=cu=Pt=null,Pl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Xs&&t.locale!=="ko"?null:t.data;default:return null}}var Nm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ws(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Nm[e.type]:t==="textarea"}function $s(e,t,l,a){Fl?Il?Il.push(a):Il=[a]:Fl=a,t=zi(t,"onChange"),0<t.length&&(l=new Bn("onChange","change",null,l,a),e.push({event:l,listeners:t}))}var Ga=null,Va=null;function _m(e){Uf(e,0)}function Gn(e){var t=_a(e);if(Ds(t))return e}function Fs(e,t){if(e==="change")return t}var Is=!1;if(Ut){var mu;if(Ut){var pu="oninput"in document;if(!pu){var Ps=document.createElement("div");Ps.setAttribute("oninput","return;"),pu=typeof Ps.oninput=="function"}mu=pu}else mu=!1;Is=mu&&(!document.documentMode||9<document.documentMode)}function eo(){Ga&&(Ga.detachEvent("onpropertychange",to),Va=Ga=null)}function to(e){if(e.propertyName==="value"&&Gn(Va)){var t=[];$s(t,Va,e,nu(e)),Ys(_m,t)}}function Um(e,t,l){e==="focusin"?(eo(),Ga=t,Va=l,Ga.attachEvent("onpropertychange",to)):e==="focusout"&&eo()}function qm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gn(Va)}function Hm(e,t){if(e==="click")return Gn(t)}function Bm(e,t){if(e==="input"||e==="change")return Gn(t)}function Ym(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var et=typeof Object.is=="function"?Object.is:Ym;function La(e,t){if(et(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),a=Object.keys(t);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var n=l[a];if(!wi.call(t,n)||!et(e[n],t[n]))return!1}return!0}function lo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ao(e,t){var l=lo(e);e=0;for(var a;l;){if(l.nodeType===3){if(a=e+l.textContent.length,e<=t&&a>=t)return{node:l,offset:t-e};e=a}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=lo(l)}}function no(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?no(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function io(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Nn(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=Nn(e.document)}return t}function hu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Gm=Ut&&"documentMode"in document&&11>=document.documentMode,ea=null,yu=null,Qa=null,vu=!1;function uo(e,t,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;vu||ea==null||ea!==Nn(a)||(a=ea,"selectionStart"in a&&hu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Qa&&La(Qa,a)||(Qa=a,a=zi(yu,"onSelect"),0<a.length&&(t=new Bn("onSelect","select",null,t,l),e.push({event:t,listeners:a}),t.target=ea)))}function Cl(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var ta={animationend:Cl("Animation","AnimationEnd"),animationiteration:Cl("Animation","AnimationIteration"),animationstart:Cl("Animation","AnimationStart"),transitionrun:Cl("Transition","TransitionRun"),transitionstart:Cl("Transition","TransitionStart"),transitioncancel:Cl("Transition","TransitionCancel"),transitionend:Cl("Transition","TransitionEnd")},gu={},co={};Ut&&(co=document.createElement("div").style,"AnimationEvent"in window||(delete ta.animationend.animation,delete ta.animationiteration.animation,delete ta.animationstart.animation),"TransitionEvent"in window||delete ta.transitionend.transition);function jl(e){if(gu[e])return gu[e];if(!ta[e])return e;var t=ta[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in co)return gu[e]=t[l];return e}var so=jl("animationend"),oo=jl("animationiteration"),ro=jl("animationstart"),Vm=jl("transitionrun"),Lm=jl("transitionstart"),Qm=jl("transitioncancel"),fo=jl("transitionend"),mo=new Map,bu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");bu.push("scrollEnd");function St(e,t){mo.set(e,t),Ol(t,[e])}var Vn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},rt=[],la=0,Su=0;function Ln(){for(var e=la,t=Su=la=0;t<e;){var l=rt[t];rt[t++]=null;var a=rt[t];rt[t++]=null;var n=rt[t];rt[t++]=null;var i=rt[t];if(rt[t++]=null,a!==null&&n!==null){var u=a.pending;u===null?n.next=n:(n.next=u.next,u.next=n),a.pending=n}i!==0&&po(l,n,i)}}function Qn(e,t,l,a){rt[la++]=e,rt[la++]=t,rt[la++]=l,rt[la++]=a,Su|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Tu(e,t,l,a){return Qn(e,t,l,a),Zn(e)}function Rl(e,t){return Qn(e,null,null,t),Zn(e)}function po(e,t,l){e.lanes|=l;var a=e.alternate;a!==null&&(a.lanes|=l);for(var n=!1,i=e.return;i!==null;)i.childLanes|=l,a=i.alternate,a!==null&&(a.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-Pe(l),e=i.hiddenUpdates,a=e[n],a===null?e[n]=[t]:a.push(t),t.lane=l|536870912),i):null}function Zn(e){if(50<fn)throw fn=0,Rc=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var aa={};function Zm(e,t,l,a){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(e,t,l,a){return new Zm(e,t,l,a)}function Eu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function qt(e,t){var l=e.alternate;return l===null?(l=tt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&65011712,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function ho(e,t){e.flags&=65011714;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Xn(e,t,l,a,n,i){var u=0;if(a=e,typeof e=="function")Eu(e)&&(u=1);else if(typeof e=="string")u=kp(e,l,D.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case At:return e=tt(31,l,t,n),e.elementType=At,e.lanes=i,e;case qe:return Dl(l.children,n,i,t);case Rt:u=8,n|=24;break;case $e:return e=tt(12,l,t,n|2),e.elementType=$e,e.lanes=i,e;case xt:return e=tt(13,l,t,n),e.elementType=xt,e.lanes=i,e;case Ge:return e=tt(19,l,t,n),e.elementType=Ge,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _e:u=10;break e;case $t:u=9;break e;case ct:u=11;break e;case F:u=14;break e;case Ve:u=16,a=null;break e}u=29,l=Error(d(130,e===null?"null":typeof e,"")),a=null}return t=tt(u,l,t,n),t.elementType=e,t.type=a,t.lanes=i,t}function Dl(e,t,l,a){return e=tt(7,e,a,t),e.lanes=l,e}function xu(e,t,l){return e=tt(6,e,null,t),e.lanes=l,e}function yo(e){var t=tt(18,null,null,0);return t.stateNode=e,t}function Au(e,t,l){return t=tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var vo=new WeakMap;function ft(e,t){if(typeof e=="object"&&e!==null){var l=vo.get(e);return l!==void 0?l:(t={value:e,source:t,stack:hs(t)},vo.set(e,t),t)}return{value:e,source:t,stack:hs(t)}}var na=[],ia=0,wn=null,Za=0,dt=[],mt=0,el=null,Ot=1,zt="";function Ht(e,t){na[ia++]=Za,na[ia++]=wn,wn=e,Za=t}function go(e,t,l){dt[mt++]=Ot,dt[mt++]=zt,dt[mt++]=el,el=e;var a=Ot;e=zt;var n=32-Pe(a)-1;a&=~(1<<n),l+=1;var i=32-Pe(t)+n;if(30<i){var u=n-n%5;i=(a&(1<<u)-1).toString(32),a>>=u,n-=u,Ot=1<<32-Pe(t)+n|l<<n|a,zt=i+e}else Ot=1<<i|l<<n|a,zt=e}function Mu(e){e.return!==null&&(Ht(e,1),go(e,1,0))}function Ou(e){for(;e===wn;)wn=na[--ia],na[ia]=null,Za=na[--ia],na[ia]=null;for(;e===el;)el=dt[--mt],dt[mt]=null,zt=dt[--mt],dt[mt]=null,Ot=dt[--mt],dt[mt]=null}function bo(e,t){dt[mt++]=Ot,dt[mt++]=zt,dt[mt++]=el,Ot=t.id,zt=t.overflow,el=e}var je=null,fe=null,I=!1,tl=null,pt=!1,zu=Error(d(519));function ll(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xa(ft(t,e)),zu}function So(e){var t=e.stateNode,l=e.type,a=e.memoizedProps;switch(t[Ce]=e,t[Qe]=a,l){case"dialog":J("cancel",t),J("close",t);break;case"iframe":case"object":case"embed":J("load",t);break;case"video":case"audio":for(l=0;l<mn.length;l++)J(mn[l],t);break;case"source":J("error",t);break;case"img":case"image":case"link":J("error",t),J("load",t);break;case"details":J("toggle",t);break;case"input":J("invalid",t),Ns(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":J("invalid",t);break;case"textarea":J("invalid",t),Us(t,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||a.suppressHydrationWarning===!0||Yf(t.textContent,l)?(a.popover!=null&&(J("beforetoggle",t),J("toggle",t)),a.onScroll!=null&&J("scroll",t),a.onScrollEnd!=null&&J("scrollend",t),a.onClick!=null&&(t.onclick=_t),t=!0):t=!1,t||ll(e,!0)}function To(e){for(je=e.return;je;)switch(je.tag){case 5:case 31:case 13:pt=!1;return;case 27:case 3:pt=!0;return;default:je=je.return}}function ua(e){if(e!==je)return!1;if(!I)return To(e),I=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||wc(e.type,e.memoizedProps)),l=!l),l&&fe&&ll(e),To(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));fe=Jf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));fe=Jf(e)}else t===27?(t=fe,yl(e.type)?(e=$c,$c=null,fe=e):fe=t):fe=je?yt(e.stateNode.nextSibling):null;return!0}function Nl(){fe=je=null,I=!1}function Cu(){var e=tl;return e!==null&&(Je===null?Je=e:Je.push.apply(Je,e),tl=null),e}function Xa(e){tl===null?tl=[e]:tl.push(e)}var ju=r(null),_l=null,Bt=null;function al(e,t,l){C(ju,t._currentValue),t._currentValue=l}function Yt(e){e._currentValue=ju.current,A(ju)}function Ru(e,t,l){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===l)break;e=e.return}}function Du(e,t,l,a){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=n;for(var s=0;s<t.length;s++)if(c.context===t[s]){i.lanes|=l,c=i.alternate,c!==null&&(c.lanes|=l),Ru(i.return,l,e),a||(u=null);break e}i=c.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(d(341));u.lanes|=l,i=u.alternate,i!==null&&(i.lanes|=l),Ru(u,l,e),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===e){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function ca(e,t,l,a){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(d(387));if(u=u.memoizedProps,u!==null){var c=n.type;et(n.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(n===le.current){if(u=n.alternate,u===null)throw Error(d(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(gn):e=[gn])}n=n.return}e!==null&&Du(t,e,l,a),t.flags|=262144}function Kn(e){for(e=e.firstContext;e!==null;){if(!et(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ul(e){_l=e,Bt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Re(e){return Eo(_l,e)}function Jn(e,t){return _l===null&&Ul(e),Eo(e,t)}function Eo(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},Bt===null){if(e===null)throw Error(d(308));Bt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Bt=Bt.next=t;return l}var Xm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},wm=x.unstable_scheduleCallback,Km=x.unstable_NormalPriority,Se={$$typeof:_e,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nu(){return{controller:new Xm,data:new Map,refCount:0}}function wa(e){e.refCount--,e.refCount===0&&wm(Km,function(){e.controller.abort()})}var Ka=null,_u=0,sa=0,oa=null;function Jm(e,t){if(Ka===null){var l=Ka=[];_u=0,sa=Hc(),oa={status:"pending",value:void 0,then:function(a){l.push(a)}}}return _u++,t.then(xo,xo),t}function xo(){if(--_u===0&&Ka!==null){oa!==null&&(oa.status="fulfilled");var e=Ka;Ka=null,sa=0,oa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function km(e,t){var l=[],a={status:"pending",value:null,reason:null,then:function(n){l.push(n)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<l.length;n++)(0,l[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),a}var Ao=S.S;S.S=function(e,t){sf=Fe(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Jm(e,t),Ao!==null&&Ao(e,t)};var ql=r(null);function Uu(){var e=ql.current;return e!==null?e:re.pooledCache}function kn(e,t){t===null?C(ql,ql.current):C(ql,t.pool)}function Mo(){var e=Uu();return e===null?null:{parent:Se._currentValue,pool:e}}var ra=Error(d(460)),qu=Error(d(474)),Wn=Error(d(542)),$n={then:function(){}};function Oo(e){return e=e.status,e==="fulfilled"||e==="rejected"}function zo(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then(_t,_t),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,jo(e),e;default:if(typeof t.status=="string")t.then(_t,_t);else{if(e=re,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,jo(e),e}throw Bl=t,ra}}function Hl(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Bl=l,ra):l}}var Bl=null;function Co(){if(Bl===null)throw Error(d(459));var e=Bl;return Bl=null,e}function jo(e){if(e===ra||e===Wn)throw Error(d(483))}var fa=null,Ja=0;function Fn(e){var t=Ja;return Ja+=1,fa===null&&(fa=[]),zo(fa,e,t)}function ka(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function In(e,t){throw t.$$typeof===me?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Ro(e){function t(f,o){if(e){var m=f.deletions;m===null?(f.deletions=[o],f.flags|=16):m.push(o)}}function l(f,o){if(!e)return null;for(;o!==null;)t(f,o),o=o.sibling;return null}function a(f){for(var o=new Map;f!==null;)f.key!==null?o.set(f.key,f):o.set(f.index,f),f=f.sibling;return o}function n(f,o){return f=qt(f,o),f.index=0,f.sibling=null,f}function i(f,o,m){return f.index=m,e?(m=f.alternate,m!==null?(m=m.index,m<o?(f.flags|=67108866,o):m):(f.flags|=67108866,o)):(f.flags|=1048576,o)}function u(f){return e&&f.alternate===null&&(f.flags|=67108866),f}function c(f,o,m,T){return o===null||o.tag!==6?(o=xu(m,f.mode,T),o.return=f,o):(o=n(o,m),o.return=f,o)}function s(f,o,m,T){var q=m.type;return q===qe?g(f,o,m.props.children,T,m.key):o!==null&&(o.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Ve&&Hl(q)===o.type)?(o=n(o,m.props),ka(o,m),o.return=f,o):(o=Xn(m.type,m.key,m.props,null,f.mode,T),ka(o,m),o.return=f,o)}function p(f,o,m,T){return o===null||o.tag!==4||o.stateNode.containerInfo!==m.containerInfo||o.stateNode.implementation!==m.implementation?(o=Au(m,f.mode,T),o.return=f,o):(o=n(o,m.children||[]),o.return=f,o)}function g(f,o,m,T,q){return o===null||o.tag!==7?(o=Dl(m,f.mode,T,q),o.return=f,o):(o=n(o,m),o.return=f,o)}function E(f,o,m){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=xu(""+o,f.mode,m),o.return=f,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case We:return m=Xn(o.type,o.key,o.props,null,f.mode,m),ka(m,o),m.return=f,m;case Ye:return o=Au(o,f.mode,m),o.return=f,o;case Ve:return o=Hl(o),E(f,o,m)}if(bt(o)||Le(o))return o=Dl(o,f.mode,m,null),o.return=f,o;if(typeof o.then=="function")return E(f,Fn(o),m);if(o.$$typeof===_e)return E(f,Jn(f,o),m);In(f,o)}return null}function h(f,o,m,T){var q=o!==null?o.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return q!==null?null:c(f,o,""+m,T);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case We:return m.key===q?s(f,o,m,T):null;case Ye:return m.key===q?p(f,o,m,T):null;case Ve:return m=Hl(m),h(f,o,m,T)}if(bt(m)||Le(m))return q!==null?null:g(f,o,m,T,null);if(typeof m.then=="function")return h(f,o,Fn(m),T);if(m.$$typeof===_e)return h(f,o,Jn(f,m),T);In(f,m)}return null}function v(f,o,m,T,q){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return f=f.get(m)||null,c(o,f,""+T,q);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case We:return f=f.get(T.key===null?m:T.key)||null,s(o,f,T,q);case Ye:return f=f.get(T.key===null?m:T.key)||null,p(o,f,T,q);case Ve:return T=Hl(T),v(f,o,m,T,q)}if(bt(T)||Le(T))return f=f.get(m)||null,g(o,f,T,q,null);if(typeof T.then=="function")return v(f,o,m,Fn(T),q);if(T.$$typeof===_e)return v(f,o,m,Jn(o,T),q);In(o,T)}return null}function j(f,o,m,T){for(var q=null,P=null,N=o,Z=o=0,W=null;N!==null&&Z<m.length;Z++){N.index>Z?(W=N,N=null):W=N.sibling;var ee=h(f,N,m[Z],T);if(ee===null){N===null&&(N=W);break}e&&N&&ee.alternate===null&&t(f,N),o=i(ee,o,Z),P===null?q=ee:P.sibling=ee,P=ee,N=W}if(Z===m.length)return l(f,N),I&&Ht(f,Z),q;if(N===null){for(;Z<m.length;Z++)N=E(f,m[Z],T),N!==null&&(o=i(N,o,Z),P===null?q=N:P.sibling=N,P=N);return I&&Ht(f,Z),q}for(N=a(N);Z<m.length;Z++)W=v(N,f,Z,m[Z],T),W!==null&&(e&&W.alternate!==null&&N.delete(W.key===null?Z:W.key),o=i(W,o,Z),P===null?q=W:P.sibling=W,P=W);return e&&N.forEach(function(Tl){return t(f,Tl)}),I&&Ht(f,Z),q}function B(f,o,m,T){if(m==null)throw Error(d(151));for(var q=null,P=null,N=o,Z=o=0,W=null,ee=m.next();N!==null&&!ee.done;Z++,ee=m.next()){N.index>Z?(W=N,N=null):W=N.sibling;var Tl=h(f,N,ee.value,T);if(Tl===null){N===null&&(N=W);break}e&&N&&Tl.alternate===null&&t(f,N),o=i(Tl,o,Z),P===null?q=Tl:P.sibling=Tl,P=Tl,N=W}if(ee.done)return l(f,N),I&&Ht(f,Z),q;if(N===null){for(;!ee.done;Z++,ee=m.next())ee=E(f,ee.value,T),ee!==null&&(o=i(ee,o,Z),P===null?q=ee:P.sibling=ee,P=ee);return I&&Ht(f,Z),q}for(N=a(N);!ee.done;Z++,ee=m.next())ee=v(N,f,Z,ee.value,T),ee!==null&&(e&&ee.alternate!==null&&N.delete(ee.key===null?Z:ee.key),o=i(ee,o,Z),P===null?q=ee:P.sibling=ee,P=ee);return e&&N.forEach(function(ih){return t(f,ih)}),I&&Ht(f,Z),q}function se(f,o,m,T){if(typeof m=="object"&&m!==null&&m.type===qe&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case We:e:{for(var q=m.key;o!==null;){if(o.key===q){if(q=m.type,q===qe){if(o.tag===7){l(f,o.sibling),T=n(o,m.props.children),T.return=f,f=T;break e}}else if(o.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Ve&&Hl(q)===o.type){l(f,o.sibling),T=n(o,m.props),ka(T,m),T.return=f,f=T;break e}l(f,o);break}else t(f,o);o=o.sibling}m.type===qe?(T=Dl(m.props.children,f.mode,T,m.key),T.return=f,f=T):(T=Xn(m.type,m.key,m.props,null,f.mode,T),ka(T,m),T.return=f,f=T)}return u(f);case Ye:e:{for(q=m.key;o!==null;){if(o.key===q)if(o.tag===4&&o.stateNode.containerInfo===m.containerInfo&&o.stateNode.implementation===m.implementation){l(f,o.sibling),T=n(o,m.children||[]),T.return=f,f=T;break e}else{l(f,o);break}else t(f,o);o=o.sibling}T=Au(m,f.mode,T),T.return=f,f=T}return u(f);case Ve:return m=Hl(m),se(f,o,m,T)}if(bt(m))return j(f,o,m,T);if(Le(m)){if(q=Le(m),typeof q!="function")throw Error(d(150));return m=q.call(m),B(f,o,m,T)}if(typeof m.then=="function")return se(f,o,Fn(m),T);if(m.$$typeof===_e)return se(f,o,Jn(f,m),T);In(f,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,o!==null&&o.tag===6?(l(f,o.sibling),T=n(o,m),T.return=f,f=T):(l(f,o),T=xu(m,f.mode,T),T.return=f,f=T),u(f)):l(f,o)}return function(f,o,m,T){try{Ja=0;var q=se(f,o,m,T);return fa=null,q}catch(N){if(N===ra||N===Wn)throw N;var P=tt(29,N,null,f.mode);return P.lanes=T,P.return=f,P}}}var Yl=Ro(!0),Do=Ro(!1),nl=!1;function Hu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function il(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ul(e,t,l){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(te&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=Zn(e),po(e,null,l),t}return Qn(e,a,t,l),Zn(e)}function Wa(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,Ts(e,l)}}function Yu(e,t){var l=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var n=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var u={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,l=l.next}while(l!==null);i===null?n=i=t:i=i.next=t}else n=i=t;l={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var Gu=!1;function $a(){if(Gu){var e=oa;if(e!==null)throw e}}function Fa(e,t,l,a){Gu=!1;var n=e.updateQueue;nl=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var s=c,p=s.next;s.next=null,u===null?i=p:u.next=p,u=s;var g=e.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==u&&(c===null?g.firstBaseUpdate=p:c.next=p,g.lastBaseUpdate=s))}if(i!==null){var E=n.baseState;u=0,g=p=s=null,c=i;do{var h=c.lane&-536870913,v=h!==c.lane;if(v?(k&h)===h:(a&h)===h){h!==0&&h===sa&&(Gu=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var j=e,B=c;h=t;var se=l;switch(B.tag){case 1:if(j=B.payload,typeof j=="function"){E=j.call(se,E,h);break e}E=j;break e;case 3:j.flags=j.flags&-65537|128;case 0:if(j=B.payload,h=typeof j=="function"?j.call(se,E,h):j,h==null)break e;E=H({},E,h);break e;case 2:nl=!0}}h=c.callback,h!==null&&(e.flags|=64,v&&(e.flags|=8192),v=n.callbacks,v===null?n.callbacks=[h]:v.push(h))}else v={lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(p=g=v,s=E):g=g.next=v,u|=h;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;v=c,c=v.next,v.next=null,n.lastBaseUpdate=v,n.shared.pending=null}}while(!0);g===null&&(s=E),n.baseState=s,n.firstBaseUpdate=p,n.lastBaseUpdate=g,i===null&&(n.shared.lanes=0),fl|=u,e.lanes=u,e.memoizedState=E}}function No(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function _o(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)No(l[e],t)}var da=r(null),Pn=r(0);function Uo(e,t){e=Jt,C(Pn,e),C(da,t),Jt=e|t.baseLanes}function Vu(){C(Pn,Jt),C(da,da.current)}function Lu(){Jt=Pn.current,A(da),A(Pn)}var lt=r(null),ht=null;function cl(e){var t=e.alternate;C(ge,ge.current&1),C(lt,e),ht===null&&(t===null||da.current!==null||t.memoizedState!==null)&&(ht=e)}function Qu(e){C(ge,ge.current),C(lt,e),ht===null&&(ht=e)}function qo(e){e.tag===22?(C(ge,ge.current),C(lt,e),ht===null&&(ht=e)):sl()}function sl(){C(ge,ge.current),C(lt,lt.current)}function at(e){A(lt),ht===e&&(ht=null),A(ge)}var ge=r(0);function ei(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||kc(l)||Wc(l)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Gt=0,Q=null,ue=null,Te=null,ti=!1,ma=!1,Gl=!1,li=0,Ia=0,pa=null,Wm=0;function he(){throw Error(d(321))}function Zu(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!et(e[l],t[l]))return!1;return!0}function Xu(e,t,l,a,n,i){return Gt=i,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,S.H=e===null||e.memoizedState===null?gr:ic,Gl=!1,i=l(a,n),Gl=!1,ma&&(i=Bo(t,l,a,n)),Ho(e),i}function Ho(e){S.H=tn;var t=ue!==null&&ue.next!==null;if(Gt=0,Te=ue=Q=null,ti=!1,Ia=0,pa=null,t)throw Error(d(300));e===null||Ee||(e=e.dependencies,e!==null&&Kn(e)&&(Ee=!0))}function Bo(e,t,l,a){Q=e;var n=0;do{if(ma&&(pa=null),Ia=0,ma=!1,25<=n)throw Error(d(301));if(n+=1,Te=ue=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}S.H=br,i=t(l,a)}while(ma);return i}function $m(){var e=S.H,t=e.useState()[0];return t=typeof t.then=="function"?Pa(t):t,e=e.useState()[0],(ue!==null?ue.memoizedState:null)!==e&&(Q.flags|=1024),t}function wu(){var e=li!==0;return li=0,e}function Ku(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function Ju(e){if(ti){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ti=!1}Gt=0,Te=ue=Q=null,ma=!1,Ia=li=0,pa=null}function Be(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Te===null?Q.memoizedState=Te=e:Te=Te.next=e,Te}function be(){if(ue===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=ue.next;var t=Te===null?Q.memoizedState:Te.next;if(t!==null)Te=t,ue=e;else{if(e===null)throw Q.alternate===null?Error(d(467)):Error(d(310));ue=e,e={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},Te===null?Q.memoizedState=Te=e:Te=Te.next=e}return Te}function ai(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pa(e){var t=Ia;return Ia+=1,pa===null&&(pa=[]),e=zo(pa,e,t),t=Q,(Te===null?t.memoizedState:Te.next)===null&&(t=t.alternate,S.H=t===null||t.memoizedState===null?gr:ic),e}function ni(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Pa(e);if(e.$$typeof===_e)return Re(e)}throw Error(d(438,String(e)))}function ku(e){var t=null,l=Q.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var a=Q.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=ai(),Q.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),a=0;a<e;a++)l[a]=Zl;return t.index++,l}function Vt(e,t){return typeof t=="function"?t(e):t}function ii(e){var t=be();return Wu(t,ue,e)}function Wu(e,t,l){var a=e.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=l;var n=e.baseQueue,i=a.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}t.baseQueue=n=i,a.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var c=u=null,s=null,p=t,g=!1;do{var E=p.lane&-536870913;if(E!==p.lane?(k&E)===E:(Gt&E)===E){var h=p.revertLane;if(h===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),E===sa&&(g=!0);else if((Gt&h)===h){p=p.next,h===sa&&(g=!0);continue}else E={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(c=s=E,u=i):s=s.next=E,Q.lanes|=h,fl|=h;E=p.action,Gl&&l(i,E),i=p.hasEagerState?p.eagerState:l(i,E)}else h={lane:E,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(c=s=h,u=i):s=s.next=h,Q.lanes|=E,fl|=E;p=p.next}while(p!==null&&p!==t);if(s===null?u=i:s.next=c,!et(i,e.memoizedState)&&(Ee=!0,g&&(l=oa,l!==null)))throw l;e.memoizedState=i,e.baseState=u,e.baseQueue=s,a.lastRenderedState=i}return n===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function $u(e){var t=be(),l=t.queue;if(l===null)throw Error(d(311));l.lastRenderedReducer=e;var a=l.dispatch,n=l.pending,i=t.memoizedState;if(n!==null){l.pending=null;var u=n=n.next;do i=e(i,u.action),u=u.next;while(u!==n);et(i,t.memoizedState)||(Ee=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,a]}function Yo(e,t,l){var a=Q,n=be(),i=I;if(i){if(l===void 0)throw Error(d(407));l=l()}else l=t();var u=!et((ue||n).memoizedState,l);if(u&&(n.memoizedState=l,Ee=!0),n=n.queue,Pu(Lo.bind(null,a,n,e),[e]),n.getSnapshot!==t||u||Te!==null&&Te.memoizedState.tag&1){if(a.flags|=2048,ha(9,{destroy:void 0},Vo.bind(null,a,n,l,t),null),re===null)throw Error(d(349));i||(Gt&127)!==0||Go(a,t,l)}return l}function Go(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=Q.updateQueue,t===null?(t=ai(),Q.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function Vo(e,t,l,a){t.value=l,t.getSnapshot=a,Qo(t)&&Zo(e)}function Lo(e,t,l){return l(function(){Qo(t)&&Zo(e)})}function Qo(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!et(e,l)}catch{return!0}}function Zo(e){var t=Rl(e,2);t!==null&&ke(t,e,2)}function Fu(e){var t=Be();if(typeof e=="function"){var l=e;if(e=l(),Gl){Ft(!0);try{l()}finally{Ft(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:e},t}function Xo(e,t,l,a){return e.baseState=l,Wu(e,ue,typeof a=="function"?a:Vt)}function Fm(e,t,l,a,n){if(si(e))throw Error(d(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};S.T!==null?l(!0):i.isTransition=!1,a(i),l=t.pending,l===null?(i.next=t.pending=i,wo(t,i)):(i.next=l.next,t.pending=l.next=i)}}function wo(e,t){var l=t.action,a=t.payload,n=e.state;if(t.isTransition){var i=S.T,u={};S.T=u;try{var c=l(n,a),s=S.S;s!==null&&s(u,c),Ko(e,t,c)}catch(p){Iu(e,t,p)}finally{i!==null&&u.types!==null&&(i.types=u.types),S.T=i}}else try{i=l(n,a),Ko(e,t,i)}catch(p){Iu(e,t,p)}}function Ko(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){Jo(e,t,a)},function(a){return Iu(e,t,a)}):Jo(e,t,l)}function Jo(e,t,l){t.status="fulfilled",t.value=l,ko(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,wo(e,l)))}function Iu(e,t,l){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=l,ko(t),t=t.next;while(t!==a)}e.action=null}function ko(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Wo(e,t){return t}function $o(e,t){if(I){var l=re.formState;if(l!==null){e:{var a=Q;if(I){if(fe){t:{for(var n=fe,i=pt;n.nodeType!==8;){if(!i){n=null;break t}if(n=yt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){fe=yt(n.nextSibling),a=n.data==="F!";break e}}ll(a)}a=!1}a&&(t=l[0])}}return l=Be(),l.memoizedState=l.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wo,lastRenderedState:t},l.queue=a,l=hr.bind(null,Q,a),a.dispatch=l,a=Fu(!1),i=nc.bind(null,Q,!1,a.queue),a=Be(),n={state:t,dispatch:null,action:e,pending:null},a.queue=n,l=Fm.bind(null,Q,n,i,l),n.dispatch=l,a.memoizedState=e,[t,l,!1]}function Fo(e){var t=be();return Io(t,ue,e)}function Io(e,t,l){if(t=Wu(e,t,Wo)[0],e=ii(Vt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Pa(t)}catch(u){throw u===ra?Wn:u}else a=t;t=be();var n=t.queue,i=n.dispatch;return l!==t.memoizedState&&(Q.flags|=2048,ha(9,{destroy:void 0},Im.bind(null,n,l),null)),[a,i,e]}function Im(e,t){e.action=t}function Po(e){var t=be(),l=ue;if(l!==null)return Io(t,l,e);be(),t=t.memoizedState,l=be();var a=l.queue.dispatch;return l.memoizedState=e,[t,a,!1]}function ha(e,t,l,a){return e={tag:e,create:l,deps:a,inst:t,next:null},t=Q.updateQueue,t===null&&(t=ai(),Q.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(a=l.next,l.next=e,e.next=a,t.lastEffect=e),e}function er(){return be().memoizedState}function ui(e,t,l,a){var n=Be();Q.flags|=e,n.memoizedState=ha(1|t,{destroy:void 0},l,a===void 0?null:a)}function ci(e,t,l,a){var n=be();a=a===void 0?null:a;var i=n.memoizedState.inst;ue!==null&&a!==null&&Zu(a,ue.memoizedState.deps)?n.memoizedState=ha(t,i,l,a):(Q.flags|=e,n.memoizedState=ha(1|t,i,l,a))}function tr(e,t){ui(8390656,8,e,t)}function Pu(e,t){ci(2048,8,e,t)}function Pm(e){Q.flags|=4;var t=Q.updateQueue;if(t===null)t=ai(),Q.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function lr(e){var t=be().memoizedState;return Pm({ref:t,nextImpl:e}),function(){if((te&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function ar(e,t){return ci(4,2,e,t)}function nr(e,t){return ci(4,4,e,t)}function ir(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ur(e,t,l){l=l!=null?l.concat([e]):null,ci(4,4,ir.bind(null,t,e),l)}function ec(){}function cr(e,t){var l=be();t=t===void 0?null:t;var a=l.memoizedState;return t!==null&&Zu(t,a[1])?a[0]:(l.memoizedState=[e,t],e)}function sr(e,t){var l=be();t=t===void 0?null:t;var a=l.memoizedState;if(t!==null&&Zu(t,a[1]))return a[0];if(a=e(),Gl){Ft(!0);try{e()}finally{Ft(!1)}}return l.memoizedState=[a,t],a}function tc(e,t,l){return l===void 0||(Gt&1073741824)!==0&&(k&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=rf(),Q.lanes|=e,fl|=e,l)}function or(e,t,l,a){return et(l,t)?l:da.current!==null?(e=tc(e,l,a),et(e,t)||(Ee=!0),e):(Gt&42)===0||(Gt&1073741824)!==0&&(k&261930)===0?(Ee=!0,e.memoizedState=l):(e=rf(),Q.lanes|=e,fl|=e,t)}function rr(e,t,l,a,n){var i=z.p;z.p=i!==0&&8>i?i:8;var u=S.T,c={};S.T=c,nc(e,!1,t,l);try{var s=n(),p=S.S;if(p!==null&&p(c,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=km(s,a);en(e,t,g,ut(e))}else en(e,t,a,ut(e))}catch(E){en(e,t,{then:function(){},status:"rejected",reason:E},ut())}finally{z.p=i,u!==null&&c.types!==null&&(u.types=c.types),S.T=u}}function ep(){}function lc(e,t,l,a){if(e.tag!==5)throw Error(d(476));var n=fr(e).queue;rr(e,n,t,Y,l===null?ep:function(){return dr(e),l(a)})}function fr(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:Y},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function dr(e){var t=fr(e);t.next===null&&(t=e.alternate.memoizedState),en(e,t.next.queue,{},ut())}function ac(){return Re(gn)}function mr(){return be().memoizedState}function pr(){return be().memoizedState}function tp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=ut();e=il(l);var a=ul(t,e,l);a!==null&&(ke(a,t,l),Wa(a,t,l)),t={cache:Nu()},e.payload=t;return}t=t.return}}function lp(e,t,l){var a=ut();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},si(e)?yr(t,l):(l=Tu(e,t,l,a),l!==null&&(ke(l,e,a),vr(l,t,a)))}function hr(e,t,l){var a=ut();en(e,t,l,a)}function en(e,t,l,a){var n={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(si(e))yr(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,l);if(n.hasEagerState=!0,n.eagerState=c,et(c,u))return Qn(e,t,n,0),re===null&&Ln(),!1}catch{}if(l=Tu(e,t,n,a),l!==null)return ke(l,e,a),vr(l,t,a),!0}return!1}function nc(e,t,l,a){if(a={lane:2,revertLane:Hc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},si(e)){if(t)throw Error(d(479))}else t=Tu(e,l,a,2),t!==null&&ke(t,e,2)}function si(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function yr(e,t){ma=ti=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function vr(e,t,l){if((l&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,Ts(e,l)}}var tn={readContext:Re,use:ni,useCallback:he,useContext:he,useEffect:he,useImperativeHandle:he,useLayoutEffect:he,useInsertionEffect:he,useMemo:he,useReducer:he,useRef:he,useState:he,useDebugValue:he,useDeferredValue:he,useTransition:he,useSyncExternalStore:he,useId:he,useHostTransitionStatus:he,useFormState:he,useActionState:he,useOptimistic:he,useMemoCache:he,useCacheRefresh:he};tn.useEffectEvent=he;var gr={readContext:Re,use:ni,useCallback:function(e,t){return Be().memoizedState=[e,t===void 0?null:t],e},useContext:Re,useEffect:tr,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,ui(4194308,4,ir.bind(null,t,e),l)},useLayoutEffect:function(e,t){return ui(4194308,4,e,t)},useInsertionEffect:function(e,t){ui(4,2,e,t)},useMemo:function(e,t){var l=Be();t=t===void 0?null:t;var a=e();if(Gl){Ft(!0);try{e()}finally{Ft(!1)}}return l.memoizedState=[a,t],a},useReducer:function(e,t,l){var a=Be();if(l!==void 0){var n=l(t);if(Gl){Ft(!0);try{l(t)}finally{Ft(!1)}}}else n=t;return a.memoizedState=a.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},a.queue=e,e=e.dispatch=lp.bind(null,Q,e),[a.memoizedState,e]},useRef:function(e){var t=Be();return e={current:e},t.memoizedState=e},useState:function(e){e=Fu(e);var t=e.queue,l=hr.bind(null,Q,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:ec,useDeferredValue:function(e,t){var l=Be();return tc(l,e,t)},useTransition:function(){var e=Fu(!1);return e=rr.bind(null,Q,e.queue,!0,!1),Be().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var a=Q,n=Be();if(I){if(l===void 0)throw Error(d(407));l=l()}else{if(l=t(),re===null)throw Error(d(349));(k&127)!==0||Go(a,t,l)}n.memoizedState=l;var i={value:l,getSnapshot:t};return n.queue=i,tr(Lo.bind(null,a,i,e),[e]),a.flags|=2048,ha(9,{destroy:void 0},Vo.bind(null,a,i,l,t),null),l},useId:function(){var e=Be(),t=re.identifierPrefix;if(I){var l=zt,a=Ot;l=(a&~(1<<32-Pe(a)-1)).toString(32)+l,t="_"+t+"R_"+l,l=li++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=Wm++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:$o,useActionState:$o,useOptimistic:function(e){var t=Be();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=nc.bind(null,Q,!0,l),l.dispatch=t,[e,t]},useMemoCache:ku,useCacheRefresh:function(){return Be().memoizedState=tp.bind(null,Q)},useEffectEvent:function(e){var t=Be(),l={impl:e};return t.memoizedState=l,function(){if((te&2)!==0)throw Error(d(440));return l.impl.apply(void 0,arguments)}}},ic={readContext:Re,use:ni,useCallback:cr,useContext:Re,useEffect:Pu,useImperativeHandle:ur,useInsertionEffect:ar,useLayoutEffect:nr,useMemo:sr,useReducer:ii,useRef:er,useState:function(){return ii(Vt)},useDebugValue:ec,useDeferredValue:function(e,t){var l=be();return or(l,ue.memoizedState,e,t)},useTransition:function(){var e=ii(Vt)[0],t=be().memoizedState;return[typeof e=="boolean"?e:Pa(e),t]},useSyncExternalStore:Yo,useId:mr,useHostTransitionStatus:ac,useFormState:Fo,useActionState:Fo,useOptimistic:function(e,t){var l=be();return Xo(l,ue,e,t)},useMemoCache:ku,useCacheRefresh:pr};ic.useEffectEvent=lr;var br={readContext:Re,use:ni,useCallback:cr,useContext:Re,useEffect:Pu,useImperativeHandle:ur,useInsertionEffect:ar,useLayoutEffect:nr,useMemo:sr,useReducer:$u,useRef:er,useState:function(){return $u(Vt)},useDebugValue:ec,useDeferredValue:function(e,t){var l=be();return ue===null?tc(l,e,t):or(l,ue.memoizedState,e,t)},useTransition:function(){var e=$u(Vt)[0],t=be().memoizedState;return[typeof e=="boolean"?e:Pa(e),t]},useSyncExternalStore:Yo,useId:mr,useHostTransitionStatus:ac,useFormState:Po,useActionState:Po,useOptimistic:function(e,t){var l=be();return ue!==null?Xo(l,ue,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:ku,useCacheRefresh:pr};br.useEffectEvent=lr;function uc(e,t,l,a){t=e.memoizedState,l=l(a,t),l=l==null?t:H({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var cc={enqueueSetState:function(e,t,l){e=e._reactInternals;var a=ut(),n=il(a);n.payload=t,l!=null&&(n.callback=l),t=ul(e,n,a),t!==null&&(ke(t,e,a),Wa(t,e,a))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var a=ut(),n=il(a);n.tag=1,n.payload=t,l!=null&&(n.callback=l),t=ul(e,n,a),t!==null&&(ke(t,e,a),Wa(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=ut(),a=il(l);a.tag=2,t!=null&&(a.callback=t),t=ul(e,a,l),t!==null&&(ke(t,e,l),Wa(t,e,l))}};function Sr(e,t,l,a,n,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):t.prototype&&t.prototype.isPureReactComponent?!La(l,a)||!La(n,i):!0}function Tr(e,t,l,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,a),t.state!==e&&cc.enqueueReplaceState(t,t.state,null)}function Vl(e,t){var l=t;if("ref"in t){l={};for(var a in t)a!=="ref"&&(l[a]=t[a])}if(e=e.defaultProps){l===t&&(l=H({},l));for(var n in e)l[n]===void 0&&(l[n]=e[n])}return l}function Er(e){Vn(e)}function xr(e){console.error(e)}function Ar(e){Vn(e)}function oi(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Mr(e,t,l){try{var a=e.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function sc(e,t,l){return l=il(l),l.tag=3,l.payload={element:null},l.callback=function(){oi(e,t)},l}function Or(e){return e=il(e),e.tag=3,e}function zr(e,t,l,a){var n=l.type.getDerivedStateFromError;if(typeof n=="function"){var i=a.value;e.payload=function(){return n(i)},e.callback=function(){Mr(t,l,a)}}var u=l.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Mr(t,l,a),typeof n!="function"&&(dl===null?dl=new Set([this]):dl.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function ap(e,t,l,a,n){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=l.alternate,t!==null&&ca(t,l,n,!0),l=lt.current,l!==null){switch(l.tag){case 31:case 13:return ht===null?Ti():l.alternate===null&&ye===0&&(ye=3),l.flags&=-257,l.flags|=65536,l.lanes=n,a===$n?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([a]):t.add(a),_c(e,a,n)),!1;case 22:return l.flags|=65536,a===$n?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([a]):l.add(a)),_c(e,a,n)),!1}throw Error(d(435,l.tag))}return _c(e,a,n),Ti(),!1}if(I)return t=lt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==zu&&(e=Error(d(422),{cause:a}),Xa(ft(e,l)))):(a!==zu&&(t=Error(d(423),{cause:a}),Xa(ft(t,l))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,a=ft(a,l),n=sc(e.stateNode,a,n),Yu(e,n),ye!==4&&(ye=2)),!1;var i=Error(d(520),{cause:a});if(i=ft(i,l),rn===null?rn=[i]:rn.push(i),ye!==4&&(ye=2),t===null)return!0;a=ft(a,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=n&-n,l.lanes|=e,e=sc(l.stateNode,a,e),Yu(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(dl===null||!dl.has(i))))return l.flags|=65536,n&=-n,l.lanes|=n,n=Or(n),zr(n,e,l,a),Yu(l,n),!1}l=l.return}while(l!==null);return!1}var oc=Error(d(461)),Ee=!1;function De(e,t,l,a){t.child=e===null?Do(t,null,l,a):Yl(t,e.child,l,a)}function Cr(e,t,l,a,n){l=l.render;var i=t.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return Ul(t),a=Xu(e,t,l,u,i,n),c=wu(),e!==null&&!Ee?(Ku(e,t,n),Lt(e,t,n)):(I&&c&&Mu(t),t.flags|=1,De(e,t,a,n),t.child)}function jr(e,t,l,a,n){if(e===null){var i=l.type;return typeof i=="function"&&!Eu(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,Rr(e,t,i,a,n)):(e=Xn(l.type,null,a,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!vc(e,n)){var u=i.memoizedProps;if(l=l.compare,l=l!==null?l:La,l(u,a)&&e.ref===t.ref)return Lt(e,t,n)}return t.flags|=1,e=qt(i,a),e.ref=t.ref,e.return=t,t.child=e}function Rr(e,t,l,a,n){if(e!==null){var i=e.memoizedProps;if(La(i,a)&&e.ref===t.ref)if(Ee=!1,t.pendingProps=a=i,vc(e,n))(e.flags&131072)!==0&&(Ee=!0);else return t.lanes=e.lanes,Lt(e,t,n)}return rc(e,t,l,a,n)}function Dr(e,t,l,a){var n=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(a=t.child=e.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~i}else a=0,t.child=null;return Nr(e,t,i,l,a)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&kn(t,i!==null?i.cachePool:null),i!==null?Uo(t,i):Vu(),qo(t);else return a=t.lanes=536870912,Nr(e,t,i!==null?i.baseLanes|l:l,l,a)}else i!==null?(kn(t,i.cachePool),Uo(t,i),sl(),t.memoizedState=null):(e!==null&&kn(t,null),Vu(),sl());return De(e,t,n,l),t.child}function ln(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Nr(e,t,l,a,n){var i=Uu();return i=i===null?null:{parent:Se._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&kn(t,null),Vu(),qo(t),e!==null&&ca(e,t,a,!0),t.childLanes=n,null}function ri(e,t){return t=di({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function _r(e,t,l){return Yl(t,e.child,null,l),e=ri(t,t.pendingProps),e.flags|=2,at(t),t.memoizedState=null,e}function np(e,t,l){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(I){if(a.mode==="hidden")return e=ri(t,a),t.lanes=536870912,ln(null,e);if(Qu(t),(e=fe)?(e=Kf(e,pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:el!==null?{id:Ot,overflow:zt}:null,retryLane:536870912,hydrationErrors:null},l=yo(e),l.return=t,t.child=l,je=t,fe=null)):e=null,e===null)throw ll(t);return t.lanes=536870912,null}return ri(t,a)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Qu(t),n)if(t.flags&256)t.flags&=-257,t=_r(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(Ee||ca(e,t,l,!1),n=(l&e.childLanes)!==0,Ee||n){if(a=re,a!==null&&(u=Es(a,l),u!==0&&u!==i.retryLane))throw i.retryLane=u,Rl(e,u),ke(a,e,u),oc;Ti(),t=_r(e,t,l)}else e=i.treeContext,fe=yt(u.nextSibling),je=t,I=!0,tl=null,pt=!1,e!==null&&bo(t,e),t=ri(t,a),t.flags|=4096;return t}return e=qt(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function fi(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(d(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function rc(e,t,l,a,n){return Ul(t),l=Xu(e,t,l,a,void 0,n),a=wu(),e!==null&&!Ee?(Ku(e,t,n),Lt(e,t,n)):(I&&a&&Mu(t),t.flags|=1,De(e,t,l,n),t.child)}function Ur(e,t,l,a,n,i){return Ul(t),t.updateQueue=null,l=Bo(t,a,l,n),Ho(e),a=wu(),e!==null&&!Ee?(Ku(e,t,i),Lt(e,t,i)):(I&&a&&Mu(t),t.flags|=1,De(e,t,l,i),t.child)}function qr(e,t,l,a,n){if(Ul(t),t.stateNode===null){var i=aa,u=l.contextType;typeof u=="object"&&u!==null&&(i=Re(u)),i=new l(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=cc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},Hu(t),u=l.contextType,i.context=typeof u=="object"&&u!==null?Re(u):aa,i.state=t.memoizedState,u=l.getDerivedStateFromProps,typeof u=="function"&&(uc(t,l,u,a),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&cc.enqueueReplaceState(i,i.state,null),Fa(t,a,i,n),$a(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,s=Vl(l,c);i.props=s;var p=i.context,g=l.contextType;u=aa,typeof g=="object"&&g!==null&&(u=Re(g));var E=l.getDerivedStateFromProps;g=typeof E=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||p!==u)&&Tr(t,i,a,u),nl=!1;var h=t.memoizedState;i.state=h,Fa(t,a,i,n),$a(),p=t.memoizedState,c||h!==p||nl?(typeof E=="function"&&(uc(t,l,E,a),p=t.memoizedState),(s=nl||Sr(t,l,s,a,h,p,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=p),i.props=a,i.state=p,i.context=u,a=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,Bu(e,t),u=t.memoizedProps,g=Vl(l,u),i.props=g,E=t.pendingProps,h=i.context,p=l.contextType,s=aa,typeof p=="object"&&p!==null&&(s=Re(p)),c=l.getDerivedStateFromProps,(p=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==E||h!==s)&&Tr(t,i,a,s),nl=!1,h=t.memoizedState,i.state=h,Fa(t,a,i,n),$a();var v=t.memoizedState;u!==E||h!==v||nl||e!==null&&e.dependencies!==null&&Kn(e.dependencies)?(typeof c=="function"&&(uc(t,l,c,a),v=t.memoizedState),(g=nl||Sr(t,l,g,a,h,v,s)||e!==null&&e.dependencies!==null&&Kn(e.dependencies))?(p||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,v,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,v,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=v),i.props=a,i.state=v,i.context=s,a=g):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,fi(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Yl(t,e.child,null,n),t.child=Yl(t,null,l,n)):De(e,t,l,n),t.memoizedState=i.state,e=t.child):e=Lt(e,t,n),e}function Hr(e,t,l,a){return Nl(),t.flags|=256,De(e,t,l,a),t.child}var fc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dc(e){return{baseLanes:e,cachePool:Mo()}}function mc(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=it),e}function Br(e,t,l){var a=t.pendingProps,n=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(ge.current&2)!==0),u&&(n=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(I){if(n?cl(t):sl(),(e=fe)?(e=Kf(e,pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:el!==null?{id:Ot,overflow:zt}:null,retryLane:536870912,hydrationErrors:null},l=yo(e),l.return=t,t.child=l,je=t,fe=null)):e=null,e===null)throw ll(t);return Wc(e)?t.lanes=32:t.lanes=536870912,null}var c=a.children;return a=a.fallback,n?(sl(),n=t.mode,c=di({mode:"hidden",children:c},n),a=Dl(a,n,l,null),c.return=t,a.return=t,c.sibling=a,t.child=c,a=t.child,a.memoizedState=dc(l),a.childLanes=mc(e,u,l),t.memoizedState=fc,ln(null,a)):(cl(t),pc(t,c))}var s=e.memoizedState;if(s!==null&&(c=s.dehydrated,c!==null)){if(i)t.flags&256?(cl(t),t.flags&=-257,t=hc(e,t,l)):t.memoizedState!==null?(sl(),t.child=e.child,t.flags|=128,t=null):(sl(),c=a.fallback,n=t.mode,a=di({mode:"visible",children:a.children},n),c=Dl(c,n,l,null),c.flags|=2,a.return=t,c.return=t,a.sibling=c,t.child=a,Yl(t,e.child,null,l),a=t.child,a.memoizedState=dc(l),a.childLanes=mc(e,u,l),t.memoizedState=fc,t=ln(null,a));else if(cl(t),Wc(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var p=u.dgst;u=p,a=Error(d(419)),a.stack="",a.digest=u,Xa({value:a,source:null,stack:null}),t=hc(e,t,l)}else if(Ee||ca(e,t,l,!1),u=(l&e.childLanes)!==0,Ee||u){if(u=re,u!==null&&(a=Es(u,l),a!==0&&a!==s.retryLane))throw s.retryLane=a,Rl(e,a),ke(u,e,a),oc;kc(c)||Ti(),t=hc(e,t,l)}else kc(c)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,fe=yt(c.nextSibling),je=t,I=!0,tl=null,pt=!1,e!==null&&bo(t,e),t=pc(t,a.children),t.flags|=4096);return t}return n?(sl(),c=a.fallback,n=t.mode,s=e.child,p=s.sibling,a=qt(s,{mode:"hidden",children:a.children}),a.subtreeFlags=s.subtreeFlags&65011712,p!==null?c=qt(p,c):(c=Dl(c,n,l,null),c.flags|=2),c.return=t,a.return=t,a.sibling=c,t.child=a,ln(null,a),a=t.child,c=e.child.memoizedState,c===null?c=dc(l):(n=c.cachePool,n!==null?(s=Se._currentValue,n=n.parent!==s?{parent:s,pool:s}:n):n=Mo(),c={baseLanes:c.baseLanes|l,cachePool:n}),a.memoizedState=c,a.childLanes=mc(e,u,l),t.memoizedState=fc,ln(e.child,a)):(cl(t),l=e.child,e=l.sibling,l=qt(l,{mode:"visible",children:a.children}),l.return=t,l.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=l,t.memoizedState=null,l)}function pc(e,t){return t=di({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function di(e,t){return e=tt(22,e,null,t),e.lanes=0,e}function hc(e,t,l){return Yl(t,e.child,null,l),e=pc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Yr(e,t,l){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Ru(e.return,t,l)}function yc(e,t,l,a,n,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:n,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=l,u.tailMode=n,u.treeForkCount=i)}function Gr(e,t,l){var a=t.pendingProps,n=a.revealOrder,i=a.tail;a=a.children;var u=ge.current,c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,C(ge,u),De(e,t,a,l),a=I?Za:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yr(e,l,t);else if(e.tag===19)Yr(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(l=t.child,n=null;l!==null;)e=l.alternate,e!==null&&ei(e)===null&&(n=l),l=l.sibling;l=n,l===null?(n=t.child,t.child=null):(n=l.sibling,l.sibling=null),yc(t,!1,n,l,i,a);break;case"backwards":case"unstable_legacy-backwards":for(l=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&ei(e)===null){t.child=n;break}e=n.sibling,n.sibling=l,l=n,n=e}yc(t,!0,l,null,i,a);break;case"together":yc(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function Lt(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),fl|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(ca(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,l=qt(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=qt(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function vc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Kn(e)))}function ip(e,t,l){switch(t.tag){case 3:He(t,t.stateNode.containerInfo),al(t,Se,e.memoizedState.cache),Nl();break;case 27:case 5:Ca(t);break;case 4:He(t,t.stateNode.containerInfo);break;case 10:al(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Qu(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(cl(t),t.flags|=128,null):(l&t.child.childLanes)!==0?Br(e,t,l):(cl(t),e=Lt(e,t,l),e!==null?e.sibling:null);cl(t);break;case 19:var n=(e.flags&128)!==0;if(a=(l&t.childLanes)!==0,a||(ca(e,t,l,!1),a=(l&t.childLanes)!==0),n){if(a)return Gr(e,t,l);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),C(ge,ge.current),a)break;return null;case 22:return t.lanes=0,Dr(e,t,l,t.pendingProps);case 24:al(t,Se,e.memoizedState.cache)}return Lt(e,t,l)}function Vr(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ee=!0;else{if(!vc(e,l)&&(t.flags&128)===0)return Ee=!1,ip(e,t,l);Ee=(e.flags&131072)!==0}else Ee=!1,I&&(t.flags&1048576)!==0&&go(t,Za,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Hl(t.elementType),t.type=e,typeof e=="function")Eu(e)?(a=Vl(e,a),t.tag=1,t=qr(null,t,e,a,l)):(t.tag=0,t=rc(null,t,e,a,l));else{if(e!=null){var n=e.$$typeof;if(n===ct){t.tag=11,t=Cr(null,t,e,a,l);break e}else if(n===F){t.tag=14,t=jr(null,t,e,a,l);break e}}throw t=Dt(e)||e,Error(d(306,t,""))}}return t;case 0:return rc(e,t,t.type,t.pendingProps,l);case 1:return a=t.type,n=Vl(a,t.pendingProps),qr(e,t,a,n,l);case 3:e:{if(He(t,t.stateNode.containerInfo),e===null)throw Error(d(387));a=t.pendingProps;var i=t.memoizedState;n=i.element,Bu(e,t),Fa(t,a,null,l);var u=t.memoizedState;if(a=u.cache,al(t,Se,a),a!==i.cache&&Du(t,[Se],l,!0),$a(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Hr(e,t,a,l);break e}else if(a!==n){n=ft(Error(d(424)),t),Xa(n),t=Hr(e,t,a,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(fe=yt(e.firstChild),je=t,I=!0,tl=null,pt=!0,l=Do(t,null,a,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(Nl(),a===n){t=Lt(e,t,l);break e}De(e,t,a,l)}t=t.child}return t;case 26:return fi(e,t),e===null?(l=If(t.type,null,t.pendingProps,null))?t.memoizedState=l:I||(l=t.type,e=t.pendingProps,a=Ci(w.current).createElement(l),a[Ce]=t,a[Qe]=e,Ne(a,l,e),Oe(a),t.stateNode=a):t.memoizedState=If(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ca(t),e===null&&I&&(a=t.stateNode=Wf(t.type,t.pendingProps,w.current),je=t,pt=!0,n=fe,yl(t.type)?($c=n,fe=yt(a.firstChild)):fe=n),De(e,t,t.pendingProps.children,l),fi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((n=a=fe)&&(a=qp(a,t.type,t.pendingProps,pt),a!==null?(t.stateNode=a,je=t,fe=yt(a.firstChild),pt=!1,n=!0):n=!1),n||ll(t)),Ca(t),n=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,wc(n,i)?a=null:u!==null&&wc(n,u)&&(t.flags|=32),t.memoizedState!==null&&(n=Xu(e,t,$m,null,null,l),gn._currentValue=n),fi(e,t),De(e,t,a,l),t.child;case 6:return e===null&&I&&((e=l=fe)&&(l=Hp(l,t.pendingProps,pt),l!==null?(t.stateNode=l,je=t,fe=null,e=!0):e=!1),e||ll(t)),null;case 13:return Br(e,t,l);case 4:return He(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Yl(t,null,a,l):De(e,t,a,l),t.child;case 11:return Cr(e,t,t.type,t.pendingProps,l);case 7:return De(e,t,t.pendingProps,l),t.child;case 8:return De(e,t,t.pendingProps.children,l),t.child;case 12:return De(e,t,t.pendingProps.children,l),t.child;case 10:return a=t.pendingProps,al(t,t.type,a.value),De(e,t,a.children,l),t.child;case 9:return n=t.type._context,a=t.pendingProps.children,Ul(t),n=Re(n),a=a(n),t.flags|=1,De(e,t,a,l),t.child;case 14:return jr(e,t,t.type,t.pendingProps,l);case 15:return Rr(e,t,t.type,t.pendingProps,l);case 19:return Gr(e,t,l);case 31:return np(e,t,l);case 22:return Dr(e,t,l,t.pendingProps);case 24:return Ul(t),a=Re(Se),e===null?(n=Uu(),n===null&&(n=re,i=Nu(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=l),n=i),t.memoizedState={parent:a,cache:n},Hu(t),al(t,Se,n)):((e.lanes&l)!==0&&(Bu(e,t),Fa(t,null,null,l),$a()),n=e.memoizedState,i=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),al(t,Se,a)):(a=i.cache,al(t,Se,a),a!==n.cache&&Du(t,[Se],l,!0))),De(e,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Qt(e){e.flags|=4}function gc(e,t,l,a,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(pf())e.flags|=8192;else throw Bl=$n,qu}else e.flags&=-16777217}function Lr(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ad(t))if(pf())e.flags|=8192;else throw Bl=$n,qu}function mi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?bs():536870912,e.lanes|=t,ba|=t)}function an(e,t){if(!I)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function de(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,a=0;if(t)for(var n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=a,e.childLanes=l,t}function up(e,t,l){var a=t.pendingProps;switch(Ou(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return de(t),null;case 1:return de(t),null;case 3:return l=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Yt(Se),ve(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(ua(t)?Qt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Cu())),de(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(Qt(t),i!==null?(de(t),Lr(t,i)):(de(t),gc(t,n,null,a,l))):i?i!==e.memoizedState?(Qt(t),de(t),Lr(t,i)):(de(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Qt(t),de(t),gc(t,n,e,a,l)),null;case 27:if(An(t),l=w.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Qt(t);else{if(!a){if(t.stateNode===null)throw Error(d(166));return de(t),null}e=D.current,ua(t)?So(t):(e=Wf(n,a,l),t.stateNode=e,Qt(t))}return de(t),null;case 5:if(An(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Qt(t);else{if(!a){if(t.stateNode===null)throw Error(d(166));return de(t),null}if(i=D.current,ua(t))So(t);else{var u=Ci(w.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(n,{is:a.is}):u.createElement(n)}}i[Ce]=t,i[Qe]=a;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(Ne(i,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Qt(t)}}return de(t),gc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Qt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(d(166));if(e=w.current,ua(t)){if(e=t.stateNode,l=t.memoizedProps,a=null,n=je,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}e[Ce]=t,e=!!(e.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||Yf(e.nodeValue,l)),e||ll(t,!0)}else e=Ci(e).createTextNode(a),e[Ce]=t,t.stateNode=e}return de(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(a=ua(t),l!==null){if(e===null){if(!a)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Ce]=t}else Nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;de(t),e=!1}else l=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(at(t),t):(at(t),null);if((t.flags&128)!==0)throw Error(d(558))}return de(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=ua(t),a!==null&&a.dehydrated!==null){if(e===null){if(!n)throw Error(d(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(d(317));n[Ce]=t}else Nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;de(t),n=!1}else n=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(at(t),t):(at(t),null)}return at(t),(t.flags&128)!==0?(t.lanes=l,t):(l=a!==null,e=e!==null&&e.memoizedState!==null,l&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),mi(t,t.updateQueue),de(t),null);case 4:return ve(),e===null&&Vc(t.stateNode.containerInfo),de(t),null;case 10:return Yt(t.type),de(t),null;case 19:if(A(ge),a=t.memoizedState,a===null)return de(t),null;if(n=(t.flags&128)!==0,i=a.rendering,i===null)if(n)an(a,!1);else{if(ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=ei(e),i!==null){for(t.flags|=128,an(a,!1),e=i.updateQueue,t.updateQueue=e,mi(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)ho(l,e),l=l.sibling;return C(ge,ge.current&1|2),I&&Ht(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Fe()>gi&&(t.flags|=128,n=!0,an(a,!1),t.lanes=4194304)}else{if(!n)if(e=ei(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,mi(t,e),an(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!I)return de(t),null}else 2*Fe()-a.renderingStartTime>gi&&l!==536870912&&(t.flags|=128,n=!0,an(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Fe(),e.sibling=null,l=ge.current,C(ge,n?l&1|2:l&1),I&&Ht(t,a.treeForkCount),e):(de(t),null);case 22:case 23:return at(t),Lu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(l&536870912)!==0&&(t.flags&128)===0&&(de(t),t.subtreeFlags&6&&(t.flags|=8192)):de(t),l=t.updateQueue,l!==null&&mi(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==l&&(t.flags|=2048),e!==null&&A(ql),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Yt(Se),de(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function cp(e,t){switch(Ou(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yt(Se),ve(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return An(t),null;case 31:if(t.memoizedState!==null){if(at(t),t.alternate===null)throw Error(d(340));Nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(at(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return A(ge),null;case 4:return ve(),null;case 10:return Yt(t.type),null;case 22:case 23:return at(t),Lu(),e!==null&&A(ql),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yt(Se),null;case 25:return null;default:return null}}function Qr(e,t){switch(Ou(t),t.tag){case 3:Yt(Se),ve();break;case 26:case 27:case 5:An(t);break;case 4:ve();break;case 31:t.memoizedState!==null&&at(t);break;case 13:at(t);break;case 19:A(ge);break;case 10:Yt(t.type);break;case 22:case 23:at(t),Lu(),e!==null&&A(ql);break;case 24:Yt(Se)}}function nn(e,t){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var n=a.next;l=n;do{if((l.tag&e)===e){a=void 0;var i=l.create,u=l.inst;a=i(),u.destroy=a}l=l.next}while(l!==n)}}catch(c){ne(t,t.return,c)}}function ol(e,t,l){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,n=t;var s=l,p=c;try{p()}catch(g){ne(n,s,g)}}}a=a.next}while(a!==i)}}catch(g){ne(t,t.return,g)}}function Zr(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{_o(t,l)}catch(a){ne(e,e.return,a)}}}function Xr(e,t,l){l.props=Vl(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(a){ne(e,t,a)}}function un(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof l=="function"?e.refCleanup=l(a):l.current=a}}catch(n){ne(e,t,n)}}function Ct(e,t){var l=e.ref,a=e.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(n){ne(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(n){ne(e,t,n)}else l.current=null}function wr(e){var t=e.type,l=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break e;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(n){ne(e,e.return,n)}}function bc(e,t,l){try{var a=e.stateNode;jp(a,e.type,l,t),a[Qe]=t}catch(n){ne(e,e.return,n)}}function Kr(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&yl(e.type)||e.tag===4}function Sc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Kr(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&yl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Tc(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(e,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(e),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=_t));else if(a!==4&&(a===27&&yl(e.type)&&(l=e.stateNode,t=null),e=e.child,e!==null))for(Tc(e,t,l),e=e.sibling;e!==null;)Tc(e,t,l),e=e.sibling}function pi(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(a!==4&&(a===27&&yl(e.type)&&(l=e.stateNode),e=e.child,e!==null))for(pi(e,t,l),e=e.sibling;e!==null;)pi(e,t,l),e=e.sibling}function Jr(e){var t=e.stateNode,l=e.memoizedProps;try{for(var a=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ne(t,a,l),t[Ce]=e,t[Qe]=l}catch(i){ne(e,e.return,i)}}var Zt=!1,xe=!1,Ec=!1,kr=typeof WeakSet=="function"?WeakSet:Set,ze=null;function sp(e,t){if(e=e.containerInfo,Zc=qi,e=io(e),hu(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var n=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var u=0,c=-1,s=-1,p=0,g=0,E=e,h=null;t:for(;;){for(var v;E!==l||n!==0&&E.nodeType!==3||(c=u+n),E!==i||a!==0&&E.nodeType!==3||(s=u+a),E.nodeType===3&&(u+=E.nodeValue.length),(v=E.firstChild)!==null;)h=E,E=v;for(;;){if(E===e)break t;if(h===l&&++p===n&&(c=u),h===i&&++g===a&&(s=u),(v=E.nextSibling)!==null)break;E=h,h=E.parentNode}E=v}l=c===-1||s===-1?null:{start:c,end:s}}else l=null}l=l||{start:0,end:0}}else l=null;for(Xc={focusedElem:e,selectionRange:l},qi=!1,ze=t;ze!==null;)if(t=ze,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ze=e;else for(;ze!==null;){switch(t=ze,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(l=0;l<e.length;l++)n=e[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,l=t,n=i.memoizedProps,i=i.memoizedState,a=l.stateNode;try{var j=Vl(l.type,n);e=a.getSnapshotBeforeUpdate(j,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(B){ne(l,l.return,B)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,l=e.nodeType,l===9)Jc(e);else if(l===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Jc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,ze=e;break}ze=t.return}}function Wr(e,t,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:wt(e,l),a&4&&nn(5,l);break;case 1:if(wt(e,l),a&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(u){ne(l,l.return,u)}else{var n=Vl(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){ne(l,l.return,u)}}a&64&&Zr(l),a&512&&un(l,l.return);break;case 3:if(wt(e,l),a&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{_o(e,t)}catch(u){ne(l,l.return,u)}}break;case 27:t===null&&a&4&&Jr(l);case 26:case 5:wt(e,l),t===null&&a&4&&wr(l),a&512&&un(l,l.return);break;case 12:wt(e,l);break;case 31:wt(e,l),a&4&&Ir(e,l);break;case 13:wt(e,l),a&4&&Pr(e,l),a&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=vp.bind(null,l),Bp(e,l))));break;case 22:if(a=l.memoizedState!==null||Zt,!a){t=t!==null&&t.memoizedState!==null||xe,n=Zt;var i=xe;Zt=a,(xe=t)&&!i?Kt(e,l,(l.subtreeFlags&8772)!==0):wt(e,l),Zt=n,xe=i}break;case 30:break;default:wt(e,l)}}function $r(e){var t=e.alternate;t!==null&&(e.alternate=null,$r(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ii(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pe=null,Xe=!1;function Xt(e,t,l){for(l=l.child;l!==null;)Fr(e,t,l),l=l.sibling}function Fr(e,t,l){if(Ie&&typeof Ie.onCommitFiberUnmount=="function")try{Ie.onCommitFiberUnmount(ja,l)}catch{}switch(l.tag){case 26:xe||Ct(l,t),Xt(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:xe||Ct(l,t);var a=pe,n=Xe;yl(l.type)&&(pe=l.stateNode,Xe=!1),Xt(e,t,l),hn(l.stateNode),pe=a,Xe=n;break;case 5:xe||Ct(l,t);case 6:if(a=pe,n=Xe,pe=null,Xt(e,t,l),pe=a,Xe=n,pe!==null)if(Xe)try{(pe.nodeType===9?pe.body:pe.nodeName==="HTML"?pe.ownerDocument.body:pe).removeChild(l.stateNode)}catch(i){ne(l,t,i)}else try{pe.removeChild(l.stateNode)}catch(i){ne(l,t,i)}break;case 18:pe!==null&&(Xe?(e=pe,Xf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),za(e)):Xf(pe,l.stateNode));break;case 4:a=pe,n=Xe,pe=l.stateNode.containerInfo,Xe=!0,Xt(e,t,l),pe=a,Xe=n;break;case 0:case 11:case 14:case 15:ol(2,l,t),xe||ol(4,l,t),Xt(e,t,l);break;case 1:xe||(Ct(l,t),a=l.stateNode,typeof a.componentWillUnmount=="function"&&Xr(l,t,a)),Xt(e,t,l);break;case 21:Xt(e,t,l);break;case 22:xe=(a=xe)||l.memoizedState!==null,Xt(e,t,l),xe=a;break;default:Xt(e,t,l)}}function Ir(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{za(e)}catch(l){ne(t,t.return,l)}}}function Pr(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{za(e)}catch(l){ne(t,t.return,l)}}function op(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new kr),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new kr),t;default:throw Error(d(435,e.tag))}}function hi(e,t){var l=op(e);t.forEach(function(a){if(!l.has(a)){l.add(a);var n=gp.bind(null,e,a);a.then(n,n)}})}function we(e,t){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var n=l[a],i=e,u=t,c=u;e:for(;c!==null;){switch(c.tag){case 27:if(yl(c.type)){pe=c.stateNode,Xe=!1;break e}break;case 5:pe=c.stateNode,Xe=!1;break e;case 3:case 4:pe=c.stateNode.containerInfo,Xe=!0;break e}c=c.return}if(pe===null)throw Error(d(160));Fr(i,u,n),pe=null,Xe=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ef(t,e),t=t.sibling}var Tt=null;function ef(e,t){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:we(t,e),Ke(e),a&4&&(ol(3,e,e.return),nn(3,e),ol(5,e,e.return));break;case 1:we(t,e),Ke(e),a&512&&(xe||l===null||Ct(l,l.return)),a&64&&Zt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?a:l.concat(a))));break;case 26:var n=Tt;if(we(t,e),Ke(e),a&512&&(xe||l===null||Ct(l,l.return)),a&4){var i=l!==null?l.memoizedState:null;if(a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null){e:{a=e.type,l=e.memoizedProps,n=n.ownerDocument||n;t:switch(a){case"title":i=n.getElementsByTagName("title")[0],(!i||i[Na]||i[Ce]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(a),n.head.insertBefore(i,n.querySelector("head > title"))),Ne(i,a,l),i[Ce]=e,Oe(i),a=i;break e;case"link":var u=td("link","href",n).get(a+(l.href||""));if(u){for(var c=0;c<u.length;c++)if(i=u[c],i.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&i.getAttribute("rel")===(l.rel==null?null:l.rel)&&i.getAttribute("title")===(l.title==null?null:l.title)&&i.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){u.splice(c,1);break t}}i=n.createElement(a),Ne(i,a,l),n.head.appendChild(i);break;case"meta":if(u=td("meta","content",n).get(a+(l.content||""))){for(c=0;c<u.length;c++)if(i=u[c],i.getAttribute("content")===(l.content==null?null:""+l.content)&&i.getAttribute("name")===(l.name==null?null:l.name)&&i.getAttribute("property")===(l.property==null?null:l.property)&&i.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute("charset")===(l.charSet==null?null:l.charSet)){u.splice(c,1);break t}}i=n.createElement(a),Ne(i,a,l),n.head.appendChild(i);break;default:throw Error(d(468,a))}i[Ce]=e,Oe(i),a=i}e.stateNode=a}else ld(n,e.type,e.stateNode);else e.stateNode=ed(n,a,e.memoizedProps);else i!==a?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,a===null?ld(n,e.type,e.stateNode):ed(n,a,e.memoizedProps)):a===null&&e.stateNode!==null&&bc(e,e.memoizedProps,l.memoizedProps)}break;case 27:we(t,e),Ke(e),a&512&&(xe||l===null||Ct(l,l.return)),l!==null&&a&4&&bc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(we(t,e),Ke(e),a&512&&(xe||l===null||Ct(l,l.return)),e.flags&32){n=e.stateNode;try{$l(n,"")}catch(j){ne(e,e.return,j)}}a&4&&e.stateNode!=null&&(n=e.memoizedProps,bc(e,n,l!==null?l.memoizedProps:n)),a&1024&&(Ec=!0);break;case 6:if(we(t,e),Ke(e),a&4){if(e.stateNode===null)throw Error(d(162));a=e.memoizedProps,l=e.stateNode;try{l.nodeValue=a}catch(j){ne(e,e.return,j)}}break;case 3:if(Di=null,n=Tt,Tt=ji(t.containerInfo),we(t,e),Tt=n,Ke(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{za(t.containerInfo)}catch(j){ne(e,e.return,j)}Ec&&(Ec=!1,tf(e));break;case 4:a=Tt,Tt=ji(e.stateNode.containerInfo),we(t,e),Ke(e),Tt=a;break;case 12:we(t,e),Ke(e);break;case 31:we(t,e),Ke(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,hi(e,a)));break;case 13:we(t,e),Ke(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(vi=Fe()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,hi(e,a)));break;case 22:n=e.memoizedState!==null;var s=l!==null&&l.memoizedState!==null,p=Zt,g=xe;if(Zt=p||n,xe=g||s,we(t,e),xe=g,Zt=p,Ke(e),a&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(l===null||s||Zt||xe||Ll(e)),l=null,t=e;;){if(t.tag===5||t.tag===26){if(l===null){s=l=t;try{if(i=s.stateNode,n)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{c=s.stateNode;var E=s.memoizedProps.style,h=E!=null&&E.hasOwnProperty("display")?E.display:null;c.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(j){ne(s,s.return,j)}}}else if(t.tag===6){if(l===null){s=t;try{s.stateNode.nodeValue=n?"":s.memoizedProps}catch(j){ne(s,s.return,j)}}}else if(t.tag===18){if(l===null){s=t;try{var v=s.stateNode;n?wf(v,!0):wf(s.stateNode,!1)}catch(j){ne(s,s.return,j)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(l=a.retryQueue,l!==null&&(a.retryQueue=null,hi(e,l))));break;case 19:we(t,e),Ke(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,hi(e,a)));break;case 30:break;case 21:break;default:we(t,e),Ke(e)}}function Ke(e){var t=e.flags;if(t&2){try{for(var l,a=e.return;a!==null;){if(Kr(a)){l=a;break}a=a.return}if(l==null)throw Error(d(160));switch(l.tag){case 27:var n=l.stateNode,i=Sc(e);pi(e,i,n);break;case 5:var u=l.stateNode;l.flags&32&&($l(u,""),l.flags&=-33);var c=Sc(e);pi(e,c,u);break;case 3:case 4:var s=l.stateNode.containerInfo,p=Sc(e);Tc(e,p,s);break;default:throw Error(d(161))}}catch(g){ne(e,e.return,g)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;tf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function wt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Wr(e,t.alternate,t),t=t.sibling}function Ll(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ol(4,t,t.return),Ll(t);break;case 1:Ct(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&Xr(t,t.return,l),Ll(t);break;case 27:hn(t.stateNode);case 26:case 5:Ct(t,t.return),Ll(t);break;case 22:t.memoizedState===null&&Ll(t);break;case 30:Ll(t);break;default:Ll(t)}e=e.sibling}}function Kt(e,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,n=e,i=t,u=i.flags;switch(i.tag){case 0:case 11:case 15:Kt(n,i,l),nn(4,i);break;case 1:if(Kt(n,i,l),a=i,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(p){ne(a,a.return,p)}if(a=i,n=a.updateQueue,n!==null){var c=a.stateNode;try{var s=n.shared.hiddenCallbacks;if(s!==null)for(n.shared.hiddenCallbacks=null,n=0;n<s.length;n++)No(s[n],c)}catch(p){ne(a,a.return,p)}}l&&u&64&&Zr(i),un(i,i.return);break;case 27:Jr(i);case 26:case 5:Kt(n,i,l),l&&a===null&&u&4&&wr(i),un(i,i.return);break;case 12:Kt(n,i,l);break;case 31:Kt(n,i,l),l&&u&4&&Ir(n,i);break;case 13:Kt(n,i,l),l&&u&4&&Pr(n,i);break;case 22:i.memoizedState===null&&Kt(n,i,l),un(i,i.return);break;case 30:break;default:Kt(n,i,l)}t=t.sibling}}function xc(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&wa(l))}function Ac(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wa(e))}function Et(e,t,l,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lf(e,t,l,a),t=t.sibling}function lf(e,t,l,a){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Et(e,t,l,a),n&2048&&nn(9,t);break;case 1:Et(e,t,l,a);break;case 3:Et(e,t,l,a),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wa(e)));break;case 12:if(n&2048){Et(e,t,l,a),e=t.stateNode;try{var i=t.memoizedProps,u=i.id,c=i.onPostCommit;typeof c=="function"&&c(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){ne(t,t.return,s)}}else Et(e,t,l,a);break;case 31:Et(e,t,l,a);break;case 13:Et(e,t,l,a);break;case 23:break;case 22:i=t.stateNode,u=t.alternate,t.memoizedState!==null?i._visibility&2?Et(e,t,l,a):cn(e,t):i._visibility&2?Et(e,t,l,a):(i._visibility|=2,ya(e,t,l,a,(t.subtreeFlags&10256)!==0||!1)),n&2048&&xc(u,t);break;case 24:Et(e,t,l,a),n&2048&&Ac(t.alternate,t);break;default:Et(e,t,l,a)}}function ya(e,t,l,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=l,s=a,p=u.flags;switch(u.tag){case 0:case 11:case 15:ya(i,u,c,s,n),nn(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?ya(i,u,c,s,n):cn(i,u):(g._visibility|=2,ya(i,u,c,s,n)),n&&p&2048&&xc(u.alternate,u);break;case 24:ya(i,u,c,s,n),n&&p&2048&&Ac(u.alternate,u);break;default:ya(i,u,c,s,n)}t=t.sibling}}function cn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,a=t,n=a.flags;switch(a.tag){case 22:cn(l,a),n&2048&&xc(a.alternate,a);break;case 24:cn(l,a),n&2048&&Ac(a.alternate,a);break;default:cn(l,a)}t=t.sibling}}var sn=8192;function va(e,t,l){if(e.subtreeFlags&sn)for(e=e.child;e!==null;)af(e,t,l),e=e.sibling}function af(e,t,l){switch(e.tag){case 26:va(e,t,l),e.flags&sn&&e.memoizedState!==null&&Wp(l,Tt,e.memoizedState,e.memoizedProps);break;case 5:va(e,t,l);break;case 3:case 4:var a=Tt;Tt=ji(e.stateNode.containerInfo),va(e,t,l),Tt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=sn,sn=16777216,va(e,t,l),sn=a):va(e,t,l));break;default:va(e,t,l)}}function nf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function on(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];ze=a,cf(a,e)}nf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)uf(e),e=e.sibling}function uf(e){switch(e.tag){case 0:case 11:case 15:on(e),e.flags&2048&&ol(9,e,e.return);break;case 3:on(e);break;case 12:on(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,yi(e)):on(e);break;default:on(e)}}function yi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];ze=a,cf(a,e)}nf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ol(8,t,t.return),yi(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,yi(t));break;default:yi(t)}e=e.sibling}}function cf(e,t){for(;ze!==null;){var l=ze;switch(l.tag){case 0:case 11:case 15:ol(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:wa(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,ze=a;else e:for(l=e;ze!==null;){a=ze;var n=a.sibling,i=a.return;if($r(a),a===l){ze=null;break e}if(n!==null){n.return=i,ze=n;break e}ze=i}}}var rp={getCacheForType:function(e){var t=Re(Se),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return Re(Se).controller.signal}},fp=typeof WeakMap=="function"?WeakMap:Map,te=0,re=null,K=null,k=0,ae=0,nt=null,rl=!1,ga=!1,Mc=!1,Jt=0,ye=0,fl=0,Ql=0,Oc=0,it=0,ba=0,rn=null,Je=null,zc=!1,vi=0,sf=0,gi=1/0,bi=null,dl=null,Me=0,ml=null,Sa=null,kt=0,Cc=0,jc=null,of=null,fn=0,Rc=null;function ut(){return(te&2)!==0&&k!==0?k&-k:S.T!==null?Hc():xs()}function rf(){if(it===0)if((k&536870912)===0||I){var e=zn;zn<<=1,(zn&3932160)===0&&(zn=262144),it=e}else it=536870912;return e=lt.current,e!==null&&(e.flags|=32),it}function ke(e,t,l){(e===re&&(ae===2||ae===9)||e.cancelPendingCommit!==null)&&(Ta(e,0),pl(e,k,it,!1)),Da(e,l),((te&2)===0||e!==re)&&(e===re&&((te&2)===0&&(Ql|=l),ye===4&&pl(e,k,it,!1)),jt(e))}function ff(e,t,l){if((te&6)!==0)throw Error(d(327));var a=!l&&(t&127)===0&&(t&e.expiredLanes)===0||Ra(e,t),n=a?pp(e,t):Nc(e,t,!0),i=a;do{if(n===0){ga&&!a&&pl(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!dp(l)){n=Nc(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;n=rn;var s=c.current.memoizedState.isDehydrated;if(s&&(Ta(c,u).flags|=256),u=Nc(c,u,!1),u!==2){if(Mc&&!s){c.errorRecoveryDisabledLanes|=i,Ql|=i,n=4;break e}i=Je,Je=n,i!==null&&(Je===null?Je=i:Je.push.apply(Je,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){Ta(e,0),pl(e,t,0,!0);break}e:{switch(a=e,i=n,i){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:pl(a,t,it,!rl);break e;case 2:Je=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(n=vi+300-Fe(),10<n)){if(pl(a,t,it,!rl),jn(a,0,!0)!==0)break e;kt=t,a.timeoutHandle=Qf(df.bind(null,a,l,Je,bi,zc,t,it,Ql,ba,rl,i,"Throttled",-0,0),n);break e}df(a,l,Je,bi,zc,t,it,Ql,ba,rl,i,null,-0,0)}}break}while(!0);jt(e)}function df(e,t,l,a,n,i,u,c,s,p,g,E,h,v){if(e.timeoutHandle=-1,E=t.subtreeFlags,E&8192||(E&16785408)===16785408){E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_t},af(t,i,E);var j=(i&62914560)===i?vi-Fe():(i&4194048)===i?sf-Fe():0;if(j=$p(E,j),j!==null){kt=i,e.cancelPendingCommit=j(Sf.bind(null,e,t,i,l,a,n,u,c,s,g,E,null,h,v)),pl(e,i,u,!p);return}}Sf(e,t,i,l,a,n,u,c,s)}function dp(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var n=l[a],i=n.getSnapshot;n=n.value;try{if(!et(i(),n))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pl(e,t,l,a){t&=~Oc,t&=~Ql,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var n=t;0<n;){var i=31-Pe(n),u=1<<i;a[i]=-1,n&=~u}l!==0&&Ss(e,l,t)}function Si(){return(te&6)===0?(dn(0),!1):!0}function Dc(){if(K!==null){if(ae===0)var e=K.return;else e=K,Bt=_l=null,Ju(e),fa=null,Ja=0,e=K;for(;e!==null;)Qr(e.alternate,e),e=e.return;K=null}}function Ta(e,t){var l=e.timeoutHandle;l!==-1&&(e.timeoutHandle=-1,Np(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),kt=0,Dc(),re=e,K=l=qt(e.current,null),k=t,ae=0,nt=null,rl=!1,ga=Ra(e,t),Mc=!1,ba=it=Oc=Ql=fl=ye=0,Je=rn=null,zc=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-Pe(a),i=1<<n;t|=e[n],a&=~i}return Jt=t,Ln(),l}function mf(e,t){Q=null,S.H=tn,t===ra||t===Wn?(t=Co(),ae=3):t===qu?(t=Co(),ae=4):ae=t===oc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,nt=t,K===null&&(ye=1,oi(e,ft(t,e.current)))}function pf(){var e=lt.current;return e===null?!0:(k&4194048)===k?ht===null:(k&62914560)===k||(k&536870912)!==0?e===ht:!1}function hf(){var e=S.H;return S.H=tn,e===null?tn:e}function yf(){var e=S.A;return S.A=rp,e}function Ti(){ye=4,rl||(k&4194048)!==k&&lt.current!==null||(ga=!0),(fl&134217727)===0&&(Ql&134217727)===0||re===null||pl(re,k,it,!1)}function Nc(e,t,l){var a=te;te|=2;var n=hf(),i=yf();(re!==e||k!==t)&&(bi=null,Ta(e,t)),t=!1;var u=ye;e:do try{if(ae!==0&&K!==null){var c=K,s=nt;switch(ae){case 8:Dc(),u=6;break e;case 3:case 2:case 9:case 6:lt.current===null&&(t=!0);var p=ae;if(ae=0,nt=null,Ea(e,c,s,p),l&&ga){u=0;break e}break;default:p=ae,ae=0,nt=null,Ea(e,c,s,p)}}mp(),u=ye;break}catch(g){mf(e,g)}while(!0);return t&&e.shellSuspendCounter++,Bt=_l=null,te=a,S.H=n,S.A=i,K===null&&(re=null,k=0,Ln()),u}function mp(){for(;K!==null;)vf(K)}function pp(e,t){var l=te;te|=2;var a=hf(),n=yf();re!==e||k!==t?(bi=null,gi=Fe()+500,Ta(e,t)):ga=Ra(e,t);e:do try{if(ae!==0&&K!==null){t=K;var i=nt;t:switch(ae){case 1:ae=0,nt=null,Ea(e,t,i,1);break;case 2:case 9:if(Oo(i)){ae=0,nt=null,gf(t);break}t=function(){ae!==2&&ae!==9||re!==e||(ae=7),jt(e)},i.then(t,t);break e;case 3:ae=7;break e;case 4:ae=5;break e;case 7:Oo(i)?(ae=0,nt=null,gf(t)):(ae=0,nt=null,Ea(e,t,i,7));break;case 5:var u=null;switch(K.tag){case 26:u=K.memoizedState;case 5:case 27:var c=K;if(u?ad(u):c.stateNode.complete){ae=0,nt=null;var s=c.sibling;if(s!==null)K=s;else{var p=c.return;p!==null?(K=p,Ei(p)):K=null}break t}}ae=0,nt=null,Ea(e,t,i,5);break;case 6:ae=0,nt=null,Ea(e,t,i,6);break;case 8:Dc(),ye=6;break e;default:throw Error(d(462))}}hp();break}catch(g){mf(e,g)}while(!0);return Bt=_l=null,S.H=a,S.A=n,te=l,K!==null?0:(re=null,k=0,Ln(),ye)}function hp(){for(;K!==null&&!Yd();)vf(K)}function vf(e){var t=Vr(e.alternate,e,Jt);e.memoizedProps=e.pendingProps,t===null?Ei(e):K=t}function gf(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=Ur(l,t,t.pendingProps,t.type,void 0,k);break;case 11:t=Ur(l,t,t.pendingProps,t.type.render,t.ref,k);break;case 5:Ju(t);default:Qr(l,t),t=K=ho(t,Jt),t=Vr(l,t,Jt)}e.memoizedProps=e.pendingProps,t===null?Ei(e):K=t}function Ea(e,t,l,a){Bt=_l=null,Ju(t),fa=null,Ja=0;var n=t.return;try{if(ap(e,n,t,l,k)){ye=1,oi(e,ft(l,e.current)),K=null;return}}catch(i){if(n!==null)throw K=n,i;ye=1,oi(e,ft(l,e.current)),K=null;return}t.flags&32768?(I||a===1?e=!0:ga||(k&536870912)!==0?e=!1:(rl=e=!0,(a===2||a===9||a===3||a===6)&&(a=lt.current,a!==null&&a.tag===13&&(a.flags|=16384))),bf(t,e)):Ei(t)}function Ei(e){var t=e;do{if((t.flags&32768)!==0){bf(t,rl);return}e=t.return;var l=up(t.alternate,t,Jt);if(l!==null){K=l;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);ye===0&&(ye=5)}function bf(e,t){do{var l=cp(e.alternate,e);if(l!==null){l.flags&=32767,K=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=l}while(e!==null);ye=6,K=null}function Sf(e,t,l,a,n,i,u,c,s){e.cancelPendingCommit=null;do xi();while(Me!==0);if((te&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(i=t.lanes|t.childLanes,i|=Su,kd(e,l,i,u,c,s),e===re&&(K=re=null,k=0),Sa=t,ml=e,kt=l,Cc=i,jc=n,of=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,bp(Mn,function(){return Mf(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=S.T,S.T=null,n=z.p,z.p=2,u=te,te|=4;try{sp(e,t,l)}finally{te=u,z.p=n,S.T=a}}Me=1,Tf(),Ef(),xf()}}function Tf(){if(Me===1){Me=0;var e=ml,t=Sa,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=S.T,S.T=null;var a=z.p;z.p=2;var n=te;te|=4;try{ef(t,e);var i=Xc,u=io(e.containerInfo),c=i.focusedElem,s=i.selectionRange;if(u!==c&&c&&c.ownerDocument&&no(c.ownerDocument.documentElement,c)){if(s!==null&&hu(c)){var p=s.start,g=s.end;if(g===void 0&&(g=p),"selectionStart"in c)c.selectionStart=p,c.selectionEnd=Math.min(g,c.value.length);else{var E=c.ownerDocument||document,h=E&&E.defaultView||window;if(h.getSelection){var v=h.getSelection(),j=c.textContent.length,B=Math.min(s.start,j),se=s.end===void 0?B:Math.min(s.end,j);!v.extend&&B>se&&(u=se,se=B,B=u);var f=ao(c,B),o=ao(c,se);if(f&&o&&(v.rangeCount!==1||v.anchorNode!==f.node||v.anchorOffset!==f.offset||v.focusNode!==o.node||v.focusOffset!==o.offset)){var m=E.createRange();m.setStart(f.node,f.offset),v.removeAllRanges(),B>se?(v.addRange(m),v.extend(o.node,o.offset)):(m.setEnd(o.node,o.offset),v.addRange(m))}}}}for(E=[],v=c;v=v.parentNode;)v.nodeType===1&&E.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<E.length;c++){var T=E[c];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}qi=!!Zc,Xc=Zc=null}finally{te=n,z.p=a,S.T=l}}e.current=t,Me=2}}function Ef(){if(Me===2){Me=0;var e=ml,t=Sa,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=S.T,S.T=null;var a=z.p;z.p=2;var n=te;te|=4;try{Wr(e,t.alternate,t)}finally{te=n,z.p=a,S.T=l}}Me=3}}function xf(){if(Me===4||Me===3){Me=0,Gd();var e=ml,t=Sa,l=kt,a=of;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Me=5:(Me=0,Sa=ml=null,Af(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(dl=null),$i(l),t=t.stateNode,Ie&&typeof Ie.onCommitFiberRoot=="function")try{Ie.onCommitFiberRoot(ja,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=S.T,n=z.p,z.p=2,S.T=null;try{for(var i=e.onRecoverableError,u=0;u<a.length;u++){var c=a[u];i(c.value,{componentStack:c.stack})}}finally{S.T=t,z.p=n}}(kt&3)!==0&&xi(),jt(e),n=e.pendingLanes,(l&261930)!==0&&(n&42)!==0?e===Rc?fn++:(fn=0,Rc=e):fn=0,dn(0)}}function Af(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,wa(t)))}function xi(){return Tf(),Ef(),xf(),Mf()}function Mf(){if(Me!==5)return!1;var e=ml,t=Cc;Cc=0;var l=$i(kt),a=S.T,n=z.p;try{z.p=32>l?32:l,S.T=null,l=jc,jc=null;var i=ml,u=kt;if(Me=0,Sa=ml=null,kt=0,(te&6)!==0)throw Error(d(331));var c=te;if(te|=4,uf(i.current),lf(i,i.current,u,l),te=c,dn(0,!1),Ie&&typeof Ie.onPostCommitFiberRoot=="function")try{Ie.onPostCommitFiberRoot(ja,i)}catch{}return!0}finally{z.p=n,S.T=a,Af(e,t)}}function Of(e,t,l){t=ft(l,t),t=sc(e.stateNode,t,2),e=ul(e,t,2),e!==null&&(Da(e,2),jt(e))}function ne(e,t,l){if(e.tag===3)Of(e,e,l);else for(;t!==null;){if(t.tag===3){Of(t,e,l);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(dl===null||!dl.has(a))){e=ft(l,e),l=Or(2),a=ul(t,l,2),a!==null&&(zr(l,a,t,e),Da(a,2),jt(a));break}}t=t.return}}function _c(e,t,l){var a=e.pingCache;if(a===null){a=e.pingCache=new fp;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(l)||(Mc=!0,n.add(l),e=yp.bind(null,e,t,l),t.then(e,e))}function yp(e,t,l){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,re===e&&(k&l)===l&&(ye===4||ye===3&&(k&62914560)===k&&300>Fe()-vi?(te&2)===0&&Ta(e,0):Oc|=l,ba===k&&(ba=0)),jt(e)}function zf(e,t){t===0&&(t=bs()),e=Rl(e,t),e!==null&&(Da(e,t),jt(e))}function vp(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),zf(e,l)}function gp(e,t){var l=0;switch(e.tag){case 31:case 13:var a=e.stateNode,n=e.memoizedState;n!==null&&(l=n.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(d(314))}a!==null&&a.delete(t),zf(e,l)}function bp(e,t){return Ki(e,t)}var Ai=null,xa=null,Uc=!1,Mi=!1,qc=!1,hl=0;function jt(e){e!==xa&&e.next===null&&(xa===null?Ai=xa=e:xa=xa.next=e),Mi=!0,Uc||(Uc=!0,Tp())}function dn(e,t){if(!qc&&Mi){qc=!0;do for(var l=!1,a=Ai;a!==null;){if(e!==0){var n=a.pendingLanes;if(n===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Pe(42|e)+1)-1,i&=n&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,Df(a,i))}else i=k,i=jn(a,a===re?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Ra(a,i)||(l=!0,Df(a,i));a=a.next}while(l);qc=!1}}function Sp(){Cf()}function Cf(){Mi=Uc=!1;var e=0;hl!==0&&Dp()&&(e=hl);for(var t=Fe(),l=null,a=Ai;a!==null;){var n=a.next,i=jf(a,t);i===0?(a.next=null,l===null?Ai=n:l.next=n,n===null&&(xa=l)):(l=a,(e!==0||(i&3)!==0)&&(Mi=!0)),a=n}Me!==0&&Me!==5||dn(e),hl!==0&&(hl=0)}function jf(e,t){for(var l=e.suspendedLanes,a=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Pe(i),c=1<<u,s=n[u];s===-1?((c&l)===0||(c&a)!==0)&&(n[u]=Jd(c,t)):s<=t&&(e.expiredLanes|=c),i&=~c}if(t=re,l=k,l=jn(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,l===0||e===t&&(ae===2||ae===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Ji(a),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||Ra(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(a!==null&&Ji(a),$i(l)){case 2:case 8:l=vs;break;case 32:l=Mn;break;case 268435456:l=gs;break;default:l=Mn}return a=Rf.bind(null,e),l=Ki(l,a),e.callbackPriority=t,e.callbackNode=l,t}return a!==null&&a!==null&&Ji(a),e.callbackPriority=2,e.callbackNode=null,2}function Rf(e,t){if(Me!==0&&Me!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(xi()&&e.callbackNode!==l)return null;var a=k;return a=jn(e,e===re?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(ff(e,a,t),jf(e,Fe()),e.callbackNode!=null&&e.callbackNode===l?Rf.bind(null,e):null)}function Df(e,t){if(xi())return null;ff(e,t,!0)}function Tp(){_p(function(){(te&6)!==0?Ki(ys,Sp):Cf()})}function Hc(){if(hl===0){var e=sa;e===0&&(e=On,On<<=1,(On&261888)===0&&(On=256)),hl=e}return hl}function Nf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:_n(""+e)}function _f(e,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,e.id&&l.setAttribute("form",e.id),t.parentNode.insertBefore(l,t),e=new FormData(e),l.parentNode.removeChild(l),e}function Ep(e,t,l,a,n){if(t==="submit"&&l&&l.stateNode===n){var i=Nf((n[Qe]||null).action),u=a.submitter;u&&(t=(t=u[Qe]||null)?Nf(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Bn("action","action",null,a,n);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(hl!==0){var s=u?_f(n,u):new FormData(n);lc(l,{pending:!0,data:s,method:n.method,action:i},null,s)}}else typeof i=="function"&&(c.preventDefault(),s=u?_f(n,u):new FormData(n),lc(l,{pending:!0,data:s,method:n.method,action:i},i,s))},currentTarget:n}]})}}for(var Bc=0;Bc<bu.length;Bc++){var Yc=bu[Bc],xp=Yc.toLowerCase(),Ap=Yc[0].toUpperCase()+Yc.slice(1);St(xp,"on"+Ap)}St(so,"onAnimationEnd"),St(oo,"onAnimationIteration"),St(ro,"onAnimationStart"),St("dblclick","onDoubleClick"),St("focusin","onFocus"),St("focusout","onBlur"),St(Vm,"onTransitionRun"),St(Lm,"onTransitionStart"),St(Qm,"onTransitionCancel"),St(fo,"onTransitionEnd"),kl("onMouseEnter",["mouseout","mouseover"]),kl("onMouseLeave",["mouseout","mouseover"]),kl("onPointerEnter",["pointerout","pointerover"]),kl("onPointerLeave",["pointerout","pointerover"]),Ol("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ol("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ol("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ol("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ol("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ol("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Mp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mn));function Uf(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var a=e[l],n=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var u=a.length-1;0<=u;u--){var c=a[u],s=c.instance,p=c.currentTarget;if(c=c.listener,s!==i&&n.isPropagationStopped())break e;i=c,n.currentTarget=p;try{i(n)}catch(g){Vn(g)}n.currentTarget=null,i=s}else for(u=0;u<a.length;u++){if(c=a[u],s=c.instance,p=c.currentTarget,c=c.listener,s!==i&&n.isPropagationStopped())break e;i=c,n.currentTarget=p;try{i(n)}catch(g){Vn(g)}n.currentTarget=null,i=s}}}}function J(e,t){var l=t[Fi];l===void 0&&(l=t[Fi]=new Set);var a=e+"__bubble";l.has(a)||(qf(t,e,2,!1),l.add(a))}function Gc(e,t,l){var a=0;t&&(a|=4),qf(l,e,a,t)}var Oi="_reactListening"+Math.random().toString(36).slice(2);function Vc(e){if(!e[Oi]){e[Oi]=!0,Os.forEach(function(l){l!=="selectionchange"&&(Mp.has(l)||Gc(l,!1,e),Gc(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Oi]||(t[Oi]=!0,Gc("selectionchange",!1,t))}}function qf(e,t,l,a){switch(rd(t)){case 2:var n=Pp;break;case 8:n=eh;break;default:n=ts}l=n.bind(null,t,l,e),n=void 0,!uu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?e.addEventListener(t,l,{capture:!0,passive:n}):e.addEventListener(t,l,!0):n!==void 0?e.addEventListener(t,l,{passive:n}):e.addEventListener(t,l,!1)}function Lc(e,t,l,a,n){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=a.return;u!==null;){var s=u.tag;if((s===3||s===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=wl(c),u===null)return;if(s=u.tag,s===5||s===6||s===26||s===27){a=i=u;continue e}c=c.parentNode}}a=a.return}Ys(function(){var p=i,g=nu(l),E=[];e:{var h=mo.get(e);if(h!==void 0){var v=Bn,j=e;switch(e){case"keypress":if(qn(l)===0)break e;case"keydown":case"keyup":v=gm;break;case"focusin":j="focus",v=ru;break;case"focusout":j="blur",v=ru;break;case"beforeblur":case"afterblur":v=ru;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Ls;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=um;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Tm;break;case so:case oo:case ro:v=om;break;case fo:v=xm;break;case"scroll":case"scrollend":v=nm;break;case"wheel":v=Mm;break;case"copy":case"cut":case"paste":v=fm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Zs;break;case"toggle":case"beforetoggle":v=zm}var B=(t&4)!==0,se=!B&&(e==="scroll"||e==="scrollend"),f=B?h!==null?h+"Capture":null:h;B=[];for(var o=p,m;o!==null;){var T=o;if(m=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||m===null||f===null||(T=Ua(o,f),T!=null&&B.push(pn(o,T,m))),se)break;o=o.return}0<B.length&&(h=new v(h,j,null,l,g),E.push({event:h,listeners:B}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",h&&l!==au&&(j=l.relatedTarget||l.fromElement)&&(wl(j)||j[Xl]))break e;if((v||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,v?(j=l.relatedTarget||l.toElement,v=p,j=j?wl(j):null,j!==null&&(se=_(j),B=j.tag,j!==se||B!==5&&B!==27&&B!==6)&&(j=null)):(v=null,j=p),v!==j)){if(B=Ls,T="onMouseLeave",f="onMouseEnter",o="mouse",(e==="pointerout"||e==="pointerover")&&(B=Zs,T="onPointerLeave",f="onPointerEnter",o="pointer"),se=v==null?h:_a(v),m=j==null?h:_a(j),h=new B(T,o+"leave",v,l,g),h.target=se,h.relatedTarget=m,T=null,wl(g)===p&&(B=new B(f,o+"enter",j,l,g),B.target=m,B.relatedTarget=se,T=B),se=T,v&&j)t:{for(B=Op,f=v,o=j,m=0,T=f;T;T=B(T))m++;T=0;for(var q=o;q;q=B(q))T++;for(;0<m-T;)f=B(f),m--;for(;0<T-m;)o=B(o),T--;for(;m--;){if(f===o||o!==null&&f===o.alternate){B=f;break t}f=B(f),o=B(o)}B=null}else B=null;v!==null&&Hf(E,h,v,B,!1),j!==null&&se!==null&&Hf(E,se,j,B,!0)}}e:{if(h=p?_a(p):window,v=h.nodeName&&h.nodeName.toLowerCase(),v==="select"||v==="input"&&h.type==="file")var P=Fs;else if(Ws(h))if(Is)P=Bm;else{P=qm;var N=Um}else v=h.nodeName,!v||v.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?p&&lu(p.elementType)&&(P=Fs):P=Hm;if(P&&(P=P(e,p))){$s(E,P,l,g);break e}N&&N(e,h,p),e==="focusout"&&p&&h.type==="number"&&p.memoizedProps.value!=null&&tu(h,"number",h.value)}switch(N=p?_a(p):window,e){case"focusin":(Ws(N)||N.contentEditable==="true")&&(ea=N,yu=p,Qa=null);break;case"focusout":Qa=yu=ea=null;break;case"mousedown":vu=!0;break;case"contextmenu":case"mouseup":case"dragend":vu=!1,uo(E,l,g);break;case"selectionchange":if(Gm)break;case"keydown":case"keyup":uo(E,l,g)}var Z;if(du)e:{switch(e){case"compositionstart":var W="onCompositionStart";break e;case"compositionend":W="onCompositionEnd";break e;case"compositionupdate":W="onCompositionUpdate";break e}W=void 0}else Pl?Js(e,l)&&(W="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(W="onCompositionStart");W&&(Xs&&l.locale!=="ko"&&(Pl||W!=="onCompositionStart"?W==="onCompositionEnd"&&Pl&&(Z=Gs()):(Pt=g,cu="value"in Pt?Pt.value:Pt.textContent,Pl=!0)),N=zi(p,W),0<N.length&&(W=new Qs(W,e,null,l,g),E.push({event:W,listeners:N}),Z?W.data=Z:(Z=ks(l),Z!==null&&(W.data=Z)))),(Z=jm?Rm(e,l):Dm(e,l))&&(W=zi(p,"onBeforeInput"),0<W.length&&(N=new Qs("onBeforeInput","beforeinput",null,l,g),E.push({event:N,listeners:W}),N.data=Z)),Ep(E,e,p,l,g)}Uf(E,t)})}function pn(e,t,l){return{instance:e,listener:t,currentTarget:l}}function zi(e,t){for(var l=t+"Capture",a=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Ua(e,l),n!=null&&a.unshift(pn(e,n,i)),n=Ua(e,t),n!=null&&a.push(pn(e,n,i))),e.tag===3)return a;e=e.return}return[]}function Op(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Hf(e,t,l,a,n){for(var i=t._reactName,u=[];l!==null&&l!==a;){var c=l,s=c.alternate,p=c.stateNode;if(c=c.tag,s!==null&&s===a)break;c!==5&&c!==26&&c!==27||p===null||(s=p,n?(p=Ua(l,i),p!=null&&u.unshift(pn(l,p,s))):n||(p=Ua(l,i),p!=null&&u.push(pn(l,p,s)))),l=l.return}u.length!==0&&e.push({event:t,listeners:u})}var zp=/\r\n?/g,Cp=/\u0000|\uFFFD/g;function Bf(e){return(typeof e=="string"?e:""+e).replace(zp,`
`).replace(Cp,"")}function Yf(e,t){return t=Bf(t),Bf(e)===t}function ce(e,t,l,a,n,i){switch(l){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||$l(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&$l(e,""+a);break;case"className":Dn(e,"class",a);break;case"tabIndex":Dn(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Dn(e,l,a);break;case"style":Hs(e,a,i);break;case"data":if(t!=="object"){Dn(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=_n(""+a),e.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&ce(e,t,"name",n.name,n,null),ce(e,t,"formEncType",n.formEncType,n,null),ce(e,t,"formMethod",n.formMethod,n,null),ce(e,t,"formTarget",n.formTarget,n,null)):(ce(e,t,"encType",n.encType,n,null),ce(e,t,"method",n.method,n,null),ce(e,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=_n(""+a),e.setAttribute(l,a);break;case"onClick":a!=null&&(e.onclick=_t);break;case"onScroll":a!=null&&J("scroll",e);break;case"onScrollEnd":a!=null&&J("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(d(60));e.innerHTML=l}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}l=_n(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""+a):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":a===!0?e.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(l,a):e.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(l):e.setAttribute(l,a);break;case"popover":J("beforetoggle",e),J("toggle",e),Rn(e,"popover",a);break;case"xlinkActuate":Nt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Nt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Nt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Nt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Nt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Nt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Nt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Nt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Nt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Rn(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=lm.get(l)||l,Rn(e,l,a))}}function Qc(e,t,l,a,n,i){switch(l){case"style":Hs(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(d(60));e.innerHTML=l}}break;case"children":typeof a=="string"?$l(e,a):(typeof a=="number"||typeof a=="bigint")&&$l(e,""+a);break;case"onScroll":a!=null&&J("scroll",e);break;case"onScrollEnd":a!=null&&J("scrollend",e);break;case"onClick":a!=null&&(e.onclick=_t);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!zs.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(n=l.endsWith("Capture"),t=l.slice(2,n?l.length-7:void 0),i=e[Qe]||null,i=i!=null?i[l]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof a=="function")){typeof i!="function"&&i!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(t,a,n);break e}l in e?e[l]=a:a===!0?e.setAttribute(l,""):Rn(e,l,a)}}}function Ne(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":J("error",e),J("load",e);var a=!1,n=!1,i;for(i in l)if(l.hasOwnProperty(i)){var u=l[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:ce(e,t,i,u,l,null)}}n&&ce(e,t,"srcSet",l.srcSet,l,null),a&&ce(e,t,"src",l.src,l,null);return;case"input":J("invalid",e);var c=i=u=n=null,s=null,p=null;for(a in l)if(l.hasOwnProperty(a)){var g=l[a];if(g!=null)switch(a){case"name":n=g;break;case"type":u=g;break;case"checked":s=g;break;case"defaultChecked":p=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(d(137,t));break;default:ce(e,t,a,g,l,null)}}Ns(e,i,c,s,p,u,n,!1);return;case"select":J("invalid",e),a=u=i=null;for(n in l)if(l.hasOwnProperty(n)&&(c=l[n],c!=null))switch(n){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:ce(e,t,n,c,l,null)}t=i,l=u,e.multiple=!!a,t!=null?Wl(e,!!a,t,!1):l!=null&&Wl(e,!!a,l,!0);return;case"textarea":J("invalid",e),i=n=a=null;for(u in l)if(l.hasOwnProperty(u)&&(c=l[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":n=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(d(91));break;default:ce(e,t,u,c,l,null)}Us(e,a,n,i);return;case"option":for(s in l)if(l.hasOwnProperty(s)&&(a=l[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:ce(e,t,s,a,l,null)}return;case"dialog":J("beforetoggle",e),J("toggle",e),J("cancel",e),J("close",e);break;case"iframe":case"object":J("load",e);break;case"video":case"audio":for(a=0;a<mn.length;a++)J(mn[a],e);break;case"image":J("error",e),J("load",e);break;case"details":J("toggle",e);break;case"embed":case"source":case"link":J("error",e),J("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in l)if(l.hasOwnProperty(p)&&(a=l[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:ce(e,t,p,a,l,null)}return;default:if(lu(t)){for(g in l)l.hasOwnProperty(g)&&(a=l[g],a!==void 0&&Qc(e,t,g,a,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(a=l[c],a!=null&&ce(e,t,c,a,l,null))}function jp(e,t,l,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,u=null,c=null,s=null,p=null,g=null;for(v in l){var E=l[v];if(l.hasOwnProperty(v)&&E!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":s=E;default:a.hasOwnProperty(v)||ce(e,t,v,null,a,E)}}for(var h in a){var v=a[h];if(E=l[h],a.hasOwnProperty(h)&&(v!=null||E!=null))switch(h){case"type":i=v;break;case"name":n=v;break;case"checked":p=v;break;case"defaultChecked":g=v;break;case"value":u=v;break;case"defaultValue":c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(d(137,t));break;default:v!==E&&ce(e,t,h,v,a,E)}}eu(e,u,c,s,p,g,i,n);return;case"select":v=u=c=h=null;for(i in l)if(s=l[i],l.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":v=s;default:a.hasOwnProperty(i)||ce(e,t,i,null,a,s)}for(n in a)if(i=a[n],s=l[n],a.hasOwnProperty(n)&&(i!=null||s!=null))switch(n){case"value":h=i;break;case"defaultValue":c=i;break;case"multiple":u=i;default:i!==s&&ce(e,t,n,i,a,s)}t=c,l=u,a=v,h!=null?Wl(e,!!l,h,!1):!!a!=!!l&&(t!=null?Wl(e,!!l,t,!0):Wl(e,!!l,l?[]:"",!1));return;case"textarea":v=h=null;for(c in l)if(n=l[c],l.hasOwnProperty(c)&&n!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ce(e,t,c,null,a,n)}for(u in a)if(n=a[u],i=l[u],a.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case"value":h=n;break;case"defaultValue":v=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(d(91));break;default:n!==i&&ce(e,t,u,n,a,i)}_s(e,h,v);return;case"option":for(var j in l)if(h=l[j],l.hasOwnProperty(j)&&h!=null&&!a.hasOwnProperty(j))switch(j){case"selected":e.selected=!1;break;default:ce(e,t,j,null,a,h)}for(s in a)if(h=a[s],v=l[s],a.hasOwnProperty(s)&&h!==v&&(h!=null||v!=null))switch(s){case"selected":e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:ce(e,t,s,h,a,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var B in l)h=l[B],l.hasOwnProperty(B)&&h!=null&&!a.hasOwnProperty(B)&&ce(e,t,B,null,a,h);for(p in a)if(h=a[p],v=l[p],a.hasOwnProperty(p)&&h!==v&&(h!=null||v!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(d(137,t));break;default:ce(e,t,p,h,a,v)}return;default:if(lu(t)){for(var se in l)h=l[se],l.hasOwnProperty(se)&&h!==void 0&&!a.hasOwnProperty(se)&&Qc(e,t,se,void 0,a,h);for(g in a)h=a[g],v=l[g],!a.hasOwnProperty(g)||h===v||h===void 0&&v===void 0||Qc(e,t,g,h,a,v);return}}for(var f in l)h=l[f],l.hasOwnProperty(f)&&h!=null&&!a.hasOwnProperty(f)&&ce(e,t,f,null,a,h);for(E in a)h=a[E],v=l[E],!a.hasOwnProperty(E)||h===v||h==null&&v==null||ce(e,t,E,h,a,v)}function Gf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Rp(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var n=l[a],i=n.transferSize,u=n.initiatorType,c=n.duration;if(i&&c&&Gf(u)){for(u=0,c=n.responseEnd,a+=1;a<l.length;a++){var s=l[a],p=s.startTime;if(p>c)break;var g=s.transferSize,E=s.initiatorType;g&&Gf(E)&&(s=s.responseEnd,u+=g*(s<c?1:(c-p)/(s-p)))}if(--a,t+=8*(i+u)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zc=null,Xc=null;function Ci(e){return e.nodeType===9?e:e.ownerDocument}function Vf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lf(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function wc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Kc=null;function Dp(){var e=window.event;return e&&e.type==="popstate"?e===Kc?!1:(Kc=e,!0):(Kc=null,!1)}var Qf=typeof setTimeout=="function"?setTimeout:void 0,Np=typeof clearTimeout=="function"?clearTimeout:void 0,Zf=typeof Promise=="function"?Promise:void 0,_p=typeof queueMicrotask=="function"?queueMicrotask:typeof Zf<"u"?function(e){return Zf.resolve(null).then(e).catch(Up)}:Qf;function Up(e){setTimeout(function(){throw e})}function yl(e){return e==="head"}function Xf(e,t){var l=t,a=0;do{var n=l.nextSibling;if(e.removeChild(l),n&&n.nodeType===8)if(l=n.data,l==="/$"||l==="/&"){if(a===0){e.removeChild(n),za(t);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")hn(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,hn(l);for(var i=l.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[Na]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=u}}else l==="body"&&hn(e.ownerDocument.body);l=n}while(l);za(t)}function wf(e,t){var l=e;e=0;do{var a=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=a}while(l)}function Jc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Jc(l),Ii(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function qp(e,t,l,a){for(;e.nodeType===1;){var n=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Na])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=yt(e.nextSibling),e===null)break}return null}function Hp(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=yt(e.nextSibling),e===null))return null;return e}function Kf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=yt(e.nextSibling),e===null))return null;return e}function kc(e){return e.data==="$?"||e.data==="$~"}function Wc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Bp(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var a=function(){t(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function yt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var $c=null;function Jf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return yt(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function kf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function Wf(e,t,l){switch(t=Ci(l),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function hn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ii(e)}var vt=new Map,$f=new Set;function ji(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Wt=z.d;z.d={f:Yp,r:Gp,D:Vp,C:Lp,L:Qp,m:Zp,X:wp,S:Xp,M:Kp};function Yp(){var e=Wt.f(),t=Si();return e||t}function Gp(e){var t=Kl(e);t!==null&&t.tag===5&&t.type==="form"?dr(t):Wt.r(e)}var Aa=typeof document>"u"?null:document;function Ff(e,t,l){var a=Aa;if(a&&typeof t=="string"&&t){var n=ot(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof l=="string"&&(n+='[crossorigin="'+l+'"]'),$f.has(n)||($f.add(n),e={rel:e,crossOrigin:l,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),Ne(t,"link",e),Oe(t),a.head.appendChild(t)))}}function Vp(e){Wt.D(e),Ff("dns-prefetch",e,null)}function Lp(e,t){Wt.C(e,t),Ff("preconnect",e,t)}function Qp(e,t,l){Wt.L(e,t,l);var a=Aa;if(a&&e&&t){var n='link[rel="preload"][as="'+ot(t)+'"]';t==="image"&&l&&l.imageSrcSet?(n+='[imagesrcset="'+ot(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(n+='[imagesizes="'+ot(l.imageSizes)+'"]')):n+='[href="'+ot(e)+'"]';var i=n;switch(t){case"style":i=Ma(e);break;case"script":i=Oa(e)}vt.has(i)||(e=H({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),vt.set(i,e),a.querySelector(n)!==null||t==="style"&&a.querySelector(yn(i))||t==="script"&&a.querySelector(vn(i))||(t=a.createElement("link"),Ne(t,"link",e),Oe(t),a.head.appendChild(t)))}}function Zp(e,t){Wt.m(e,t);var l=Aa;if(l&&e){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+ot(a)+'"][href="'+ot(e)+'"]',i=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Oa(e)}if(!vt.has(i)&&(e=H({rel:"modulepreload",href:e},t),vt.set(i,e),l.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(vn(i)))return}a=l.createElement("link"),Ne(a,"link",e),Oe(a),l.head.appendChild(a)}}}function Xp(e,t,l){Wt.S(e,t,l);var a=Aa;if(a&&e){var n=Jl(a).hoistableStyles,i=Ma(e);t=t||"default";var u=n.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(yn(i)))c.loading=5;else{e=H({rel:"stylesheet",href:e,"data-precedence":t},l),(l=vt.get(i))&&Fc(e,l);var s=u=a.createElement("link");Oe(s),Ne(s,"link",e),s._p=new Promise(function(p,g){s.onload=p,s.onerror=g}),s.addEventListener("load",function(){c.loading|=1}),s.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Ri(u,t,a)}u={type:"stylesheet",instance:u,count:1,state:c},n.set(i,u)}}}function wp(e,t){Wt.X(e,t);var l=Aa;if(l&&e){var a=Jl(l).hoistableScripts,n=Oa(e),i=a.get(n);i||(i=l.querySelector(vn(n)),i||(e=H({src:e,async:!0},t),(t=vt.get(n))&&Ic(e,t),i=l.createElement("script"),Oe(i),Ne(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function Kp(e,t){Wt.M(e,t);var l=Aa;if(l&&e){var a=Jl(l).hoistableScripts,n=Oa(e),i=a.get(n);i||(i=l.querySelector(vn(n)),i||(e=H({src:e,async:!0,type:"module"},t),(t=vt.get(n))&&Ic(e,t),i=l.createElement("script"),Oe(i),Ne(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function If(e,t,l,a){var n=(n=w.current)?ji(n):null;if(!n)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=Ma(l.href),l=Jl(n).hoistableStyles,a=l.get(t),a||(a={type:"style",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=Ma(l.href);var i=Jl(n).hoistableStyles,u=i.get(e);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=n.querySelector(yn(e)))&&!i._p&&(u.instance=i,u.state.loading=5),vt.has(e)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},vt.set(e,l),i||Jp(n,e,l,u.state))),t&&a===null)throw Error(d(528,""));return u}if(t&&a!==null)throw Error(d(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Oa(l),l=Jl(n).hoistableScripts,a=l.get(t),a||(a={type:"script",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Ma(e){return'href="'+ot(e)+'"'}function yn(e){return'link[rel="stylesheet"]['+e+"]"}function Pf(e){return H({},e,{"data-precedence":e.precedence,precedence:null})}function Jp(e,t,l,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),Ne(t,"link",l),Oe(t),e.head.appendChild(t))}function Oa(e){return'[src="'+ot(e)+'"]'}function vn(e){return"script[async]"+e}function ed(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+ot(l.href)+'"]');if(a)return t.instance=a,Oe(a),a;var n=H({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Oe(a),Ne(a,"style",n),Ri(a,l.precedence,e),t.instance=a;case"stylesheet":n=Ma(l.href);var i=e.querySelector(yn(n));if(i)return t.state.loading|=4,t.instance=i,Oe(i),i;a=Pf(l),(n=vt.get(n))&&Fc(a,n),i=(e.ownerDocument||e).createElement("link"),Oe(i);var u=i;return u._p=new Promise(function(c,s){u.onload=c,u.onerror=s}),Ne(i,"link",a),t.state.loading|=4,Ri(i,l.precedence,e),t.instance=i;case"script":return i=Oa(l.src),(n=e.querySelector(vn(i)))?(t.instance=n,Oe(n),n):(a=l,(n=vt.get(i))&&(a=H({},l),Ic(a,n)),e=e.ownerDocument||e,n=e.createElement("script"),Oe(n),Ne(n,"link",a),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ri(a,l.precedence,e));return t.instance}function Ri(e,t,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,i=n,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===t)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function Fc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ic(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Di=null;function td(e,t,l){if(Di===null){var a=new Map,n=Di=new Map;n.set(l,a)}else n=Di,a=n.get(l),a||(a=new Map,n.set(l,a));if(a.has(e))return a;for(a.set(e,null),l=l.getElementsByTagName(e),n=0;n<l.length;n++){var i=l[n];if(!(i[Na]||i[Ce]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function ld(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function kp(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ad(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Wp(e,t,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=Ma(a.href),i=t.querySelector(yn(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ni.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,Oe(i);return}i=t.ownerDocument||t,a=Pf(a),(n=vt.get(n))&&Fc(a,n),i=i.createElement("link"),Oe(i);var u=i;u._p=new Promise(function(c,s){u.onload=c,u.onerror=s}),Ne(i,"link",a),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=Ni.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Pc=0;function $p(e,t){return e.stylesheets&&e.count===0&&Ui(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var a=setTimeout(function(){if(e.stylesheets&&Ui(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Pc===0&&(Pc=62500*Rp());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ui(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Pc?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Ni(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ui(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var _i=null;function Ui(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,_i=new Map,t.forEach(Fp,e),_i=null,Ni.call(e))}function Fp(e,t){if(!(t.state.loading&4)){var l=_i.get(e);if(l)var a=l.get(null);else{l=new Map,_i.set(e,l);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(l.set(u.dataset.precedence,u),a=u)}a&&l.set(null,a)}n=t.instance,u=n.getAttribute("data-precedence"),i=l.get(u)||a,i===a&&l.set(null,n),l.set(u,n),this.count++,a=Ni.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var gn={$$typeof:_e,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function Ip(e,t,l,a,n,i,u,c,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ki(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ki(0),this.hiddenUpdates=ki(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function nd(e,t,l,a,n,i,u,c,s,p,g,E){return e=new Ip(e,t,l,u,s,p,g,E,c),t=1,i===!0&&(t|=24),i=tt(3,null,null,t),e.current=i,i.stateNode=e,t=Nu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:l,cache:t},Hu(i),e}function id(e){return e?(e=aa,e):aa}function ud(e,t,l,a,n,i){n=id(n),a.context===null?a.context=n:a.pendingContext=n,a=il(t),a.payload={element:l},i=i===void 0?null:i,i!==null&&(a.callback=i),l=ul(e,a,t),l!==null&&(ke(l,e,t),Wa(l,e,t))}function cd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function es(e,t){cd(e,t),(e=e.alternate)&&cd(e,t)}function sd(e){if(e.tag===13||e.tag===31){var t=Rl(e,67108864);t!==null&&ke(t,e,67108864),es(e,67108864)}}function od(e){if(e.tag===13||e.tag===31){var t=ut();t=Wi(t);var l=Rl(e,t);l!==null&&ke(l,e,t),es(e,t)}}var qi=!0;function Pp(e,t,l,a){var n=S.T;S.T=null;var i=z.p;try{z.p=2,ts(e,t,l,a)}finally{z.p=i,S.T=n}}function eh(e,t,l,a){var n=S.T;S.T=null;var i=z.p;try{z.p=8,ts(e,t,l,a)}finally{z.p=i,S.T=n}}function ts(e,t,l,a){if(qi){var n=ls(a);if(n===null)Lc(e,t,a,Hi,l),fd(e,a);else if(lh(n,e,t,l,a))a.stopPropagation();else if(fd(e,a),t&4&&-1<th.indexOf(e)){for(;n!==null;){var i=Kl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Ml(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var s=1<<31-Pe(u);c.entanglements[1]|=s,u&=~s}jt(i),(te&6)===0&&(gi=Fe()+500,dn(0))}}break;case 31:case 13:c=Rl(i,2),c!==null&&ke(c,i,2),Si(),es(i,2)}if(i=ls(a),i===null&&Lc(e,t,a,Hi,l),i===n)break;n=i}n!==null&&a.stopPropagation()}else Lc(e,t,a,null,l)}}function ls(e){return e=nu(e),as(e)}var Hi=null;function as(e){if(Hi=null,e=wl(e),e!==null){var t=_(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=X(t),e!==null)return e;e=null}else if(l===31){if(e=$(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hi=e,null}function rd(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vd()){case ys:return 2;case vs:return 8;case Mn:case Ld:return 32;case gs:return 268435456;default:return 32}default:return 32}}var ns=!1,vl=null,gl=null,bl=null,bn=new Map,Sn=new Map,Sl=[],th="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fd(e,t){switch(e){case"focusin":case"focusout":vl=null;break;case"dragenter":case"dragleave":gl=null;break;case"mouseover":case"mouseout":bl=null;break;case"pointerover":case"pointerout":bn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sn.delete(t.pointerId)}}function Tn(e,t,l,a,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:a,nativeEvent:i,targetContainers:[n]},t!==null&&(t=Kl(t),t!==null&&sd(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function lh(e,t,l,a,n){switch(t){case"focusin":return vl=Tn(vl,e,t,l,a,n),!0;case"dragenter":return gl=Tn(gl,e,t,l,a,n),!0;case"mouseover":return bl=Tn(bl,e,t,l,a,n),!0;case"pointerover":var i=n.pointerId;return bn.set(i,Tn(bn.get(i)||null,e,t,l,a,n)),!0;case"gotpointercapture":return i=n.pointerId,Sn.set(i,Tn(Sn.get(i)||null,e,t,l,a,n)),!0}return!1}function dd(e){var t=wl(e.target);if(t!==null){var l=_(t);if(l!==null){if(t=l.tag,t===13){if(t=X(l),t!==null){e.blockedOn=t,As(e.priority,function(){od(l)});return}}else if(t===31){if(t=$(l),t!==null){e.blockedOn=t,As(e.priority,function(){od(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=ls(e.nativeEvent);if(l===null){l=e.nativeEvent;var a=new l.constructor(l.type,l);au=a,l.target.dispatchEvent(a),au=null}else return t=Kl(l),t!==null&&sd(t),e.blockedOn=l,!1;t.shift()}return!0}function md(e,t,l){Bi(e)&&l.delete(t)}function ah(){ns=!1,vl!==null&&Bi(vl)&&(vl=null),gl!==null&&Bi(gl)&&(gl=null),bl!==null&&Bi(bl)&&(bl=null),bn.forEach(md),Sn.forEach(md)}function Yi(e,t){e.blockedOn===t&&(e.blockedOn=null,ns||(ns=!0,x.unstable_scheduleCallback(x.unstable_NormalPriority,ah)))}var Gi=null;function pd(e){Gi!==e&&(Gi=e,x.unstable_scheduleCallback(x.unstable_NormalPriority,function(){Gi===e&&(Gi=null);for(var t=0;t<e.length;t+=3){var l=e[t],a=e[t+1],n=e[t+2];if(typeof a!="function"){if(as(a||l)===null)continue;break}var i=Kl(l);i!==null&&(e.splice(t,3),t-=3,lc(i,{pending:!0,data:n,method:l.method,action:a},a,n))}}))}function za(e){function t(s){return Yi(s,e)}vl!==null&&Yi(vl,e),gl!==null&&Yi(gl,e),bl!==null&&Yi(bl,e),bn.forEach(t),Sn.forEach(t);for(var l=0;l<Sl.length;l++){var a=Sl[l];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Sl.length&&(l=Sl[0],l.blockedOn===null);)dd(l),l.blockedOn===null&&Sl.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var n=l[a],i=l[a+1],u=n[Qe]||null;if(typeof i=="function")u||pd(l);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[Qe]||null)c=u.formAction;else if(as(n)!==null)continue}else c=u.action;typeof c=="function"?l[a+1]=c:(l.splice(a,3),a-=3),pd(l)}}}function hd(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function is(e){this._internalRoot=e}Vi.prototype.render=is.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var l=t.current,a=ut();ud(l,a,e,t,null,null)},Vi.prototype.unmount=is.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ud(e.current,2,null,e,null,null),Si(),t[Xl]=null}};function Vi(e){this._internalRoot=e}Vi.prototype.unstable_scheduleHydration=function(e){if(e){var t=xs();e={blockedOn:null,target:e,priority:t};for(var l=0;l<Sl.length&&t!==0&&t<Sl[l].priority;l++);Sl.splice(l,0,e),l===0&&dd(e)}};var yd=U.version;if(yd!=="19.2.3")throw Error(d(527,yd,"19.2.3"));z.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=b(t),e=e!==null?G(e):null,e=e===null?null:e.stateNode,e};var nh={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:S,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Li=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Li.isDisabled&&Li.supportsFiber)try{ja=Li.inject(nh),Ie=Li}catch{}}return xn.createRoot=function(e,t){if(!R(e))throw Error(d(299));var l=!1,a="",n=Er,i=xr,u=Ar;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=nd(e,1,!1,null,null,l,a,null,n,i,u,hd),e[Xl]=t.current,Vc(e),new is(t)},xn.hydrateRoot=function(e,t,l){if(!R(e))throw Error(d(299));var a=!1,n="",i=Er,u=xr,c=Ar,s=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(s=l.formState)),t=nd(e,1,!0,t,l??null,a,n,s,i,u,c,hd),t.context=id(null),l=t.current,a=ut(),a=Wi(a),n=il(a),n.callback=null,ul(l,n,a),l=a,t.current.lanes=l,Da(t,l),jt(t),e[Xl]=t.current,Vc(e),new Vi(t)},xn.version="19.2.3",xn}var Od;function ph(){if(Od)return ss.exports;Od=1;function x(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x)}catch(U){console.error(U)}}return x(),ss.exports=mh(),ss.exports}var hh=ph();const yh=x=>x.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),vh=x=>x.replace(/^([A-Z])|[\s-_]+(\w)/g,(U,M,d)=>d?d.toUpperCase():M.toLowerCase()),zd=x=>{const U=vh(x);return U.charAt(0).toUpperCase()+U.slice(1)},jd=(...x)=>x.filter((U,M,d)=>!!U&&U.trim()!==""&&d.indexOf(U)===M).join(" ").trim(),gh=x=>{for(const U in x)if(U.startsWith("aria-")||U==="role"||U==="title")return!0};var bh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Sh=gt.forwardRef(({color:x="currentColor",size:U=24,strokeWidth:M=2,absoluteStrokeWidth:d,className:R="",children:_,iconNode:X,...$},O)=>gt.createElement("svg",{ref:O,...bh,width:U,height:U,stroke:x,strokeWidth:d?Number(M)*24/Number(U):M,className:jd("lucide",R),...!_&&!gh($)&&{"aria-hidden":"true"},...$},[...X.map(([b,G])=>gt.createElement(b,G)),...Array.isArray(_)?_:[_]]));const Ae=(x,U)=>{const M=gt.forwardRef(({className:d,...R},_)=>gt.createElement(Sh,{ref:_,iconNode:U,className:jd(`lucide-${yh(zd(x))}`,`lucide-${x}`,d),...R}));return M.displayName=zd(x),M};const Th=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Eh=Ae("book-open",Th);const xh=[["path",{d:"M12 18V5",key:"adv99a"}],["path",{d:"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4",key:"1e3is1"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5",key:"1gqd8o"}],["path",{d:"M17.997 5.125a4 4 0 0 1 2.526 5.77",key:"iwvgf7"}],["path",{d:"M18 18a4 4 0 0 0 2-7.464",key:"efp6ie"}],["path",{d:"M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",key:"1gq6am"}],["path",{d:"M6 18a4 4 0 0 1-2-7.464",key:"k1g0md"}],["path",{d:"M6.003 5.125a4 4 0 0 0-2.526 5.77",key:"q97ue3"}]],Cd=Ae("brain",xh);const Ah=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Mh=Ae("check",Ah);const Oh=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Rd=Ae("chevron-down",Oh);const zh=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Ch=Ae("chevron-left",zh);const jh=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Dd=Ae("clock",jh);const Rh=[["path",{d:"M11 10.27 7 3.34",key:"16pf9h"}],["path",{d:"m11 13.73-4 6.93",key:"794ttg"}],["path",{d:"M12 22v-2",key:"1osdcq"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M14 12h8",key:"4f43i9"}],["path",{d:"m17 20.66-1-1.73",key:"eq3orb"}],["path",{d:"m17 3.34-1 1.73",key:"2wel8s"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"m20.66 17-1.73-1",key:"sg0v6f"}],["path",{d:"m20.66 7-1.73 1",key:"1ow05n"}],["path",{d:"m3.34 17 1.73-1",key:"nuk764"}],["path",{d:"m3.34 7 1.73 1",key:"1ulond"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["circle",{cx:"12",cy:"12",r:"8",key:"46899m"}]],Dh=Ae("cog",Rh);const Nh=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],_h=Ae("copy",Nh);const Uh=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],qh=Ae("file-text",Uh);const Hh=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],Bh=Ae("graduation-cap",Hh);const Yh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Nd=Ae("lightbulb",Yh);const Gh=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],Vh=Ae("moon",Gh);const Lh=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],Qh=Ae("palette",Lh);const Zh=[["path",{d:"M2 3h20",key:"91anmk"}],["path",{d:"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3",key:"2k9sn8"}],["path",{d:"m7 21 5-5 5 5",key:"bip4we"}]],Xh=Ae("presentation",Zh);const wh=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],Kh=Ae("rocket",wh);const Jh=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],_d=Ae("sparkles",Jh);const kh=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Wh=Ae("star",kh);const $h=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Fh=Ae("sun",$h);const Ih=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],ms=Ae("target",Ih);const Ph=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],e0=Ae("users",Ph),t0=[{day:1,title:"Fondations de l'Entrepreneuriat à l'Ère de l'IA",description:"Découvrez les opportunités de l'entrepreneuriat digital au Maroc, démystifiez l'IA générative et formalisez votre idée de projet avec une proposition de valeur claire.",icon:"Rocket",color:"gold",modules:[{number:1,title:"L'Entrepreneur Digital et son Nouvel Allié, l'IA",duration:"3h",objectives:["Comprendre les opportunités de l'entrepreneuriat digital au Maroc","Démystifier l'IA générative et son potentiel pour les petites entreprises","S'inspirer des cas de succès locaux"],prompts:[{title:"Analyser le marché digital de votre secteur",description:"Utilisez ce prompt pour comprendre les opportunités de votre marché au Maroc.",prompt:`Agis comme un consultant en stratégie pour le marché marocain. Mon projet est dans le secteur de [VOTRE SECTEUR]. 

Fournis-moi une analyse concise incluant :
1. Les chiffres clés de l'e-commerce dans ce secteur au Maroc
2. Les attentes des consommateurs marocains
3. Les plateformes de vente en ligne les plus populaires pour ce type de produit/service
4. Les opportunités et défis spécifiques à ce marché`},{title:"Comprendre l'IA générative simplement",description:"Ce prompt vous aide à comprendre l'IA avec des analogies simples.",prompt:`Explique-moi ce qu'est l'IA générative comme si j'étais un artisan qui n'a jamais utilisé de technologie complexe. 

Mon domaine d'activité est : [VOTRE DOMAINE]

Utilise une analogie simple liée à mon secteur. Montre-moi 3 exemples concrets de comment l'IA peut m'aider à :
1. Trouver un nom ou développer mon identité de marque
2. Créer du contenu marketing (descriptions, posts, etc.)
3. Améliorer mon service client ou mes opérations`},{title:"S'inspirer des succès locaux",description:"Découvrez des entreprises marocaines qui ont réussi en ligne.",prompt:`Identifie 3 entreprises marocaines (ou qui opèrent avec succès au Maroc) dans le secteur de [VOTRE SECTEUR] qui ont une forte présence en ligne.

Pour chacune, décris :
1. Leur histoire et parcours
2. Ce qui les rend uniques sur le marché
3. Comment elles communiquent avec leurs clients en ligne
4. Les leçons que je peux en tirer pour mon propre projet`}],deliverable:"Une phrase simple décrivant votre projet ou idée, incluant ce que vous proposez et à qui."},{number:2,title:"Découverte et Formalisation des Projets",duration:"3h",objectives:["Clarifier et structurer votre idée de projet","Utiliser l'IA comme assistant pour le brainstorming","Définir une première proposition de valeur"],prompts:[{title:"Brainstorming complet avec l'IA",description:"Explorez toutes les facettes de votre projet.",prompt:`Agis comme un expert en branding et marketing. Mon projet est [DÉCRIVEZ VOTRE PROJET EN 2-3 PHRASES].

Aide-moi à brainstormer sur les points suivants :
1. **Noms de marque :** Propose 5 noms créatifs et mémorables
2. **Slogans :** Génère 3 slogans qui capturent l'essence de mon projet
3. **Angles Marketing :** Suggère 3 angles marketing distincts
4. **Valeurs de marque :** Identifie 3 valeurs fondamentales`},{title:"Définir votre Proposition de Valeur",description:"Créez une proposition de valeur claire et percutante.",prompt:`Sur la base de mon projet [DÉCRIVEZ VOTRE PROJET], aide-moi à formuler une proposition de valeur claire :

- **Quoi ?** (Le produit/service que je vends)
- **Pour qui ?** (Ma clientèle cible idéale)
- **Pourquoi ?** (Le bénéfice unique)
- **Comment ?** (Ce qui me différencie)

Combine ces éléments en une phrase percutante.`},{title:"Créer un concept de projet complet",description:"Générez un document structuré présentant votre concept.",prompt:`Aide-moi à créer un document de concept pour mon projet : [DÉCRIVEZ VOTRE PROJET]

Le document doit inclure :
1. **Nom du Projet** et explication
2. **Concept** : Description en 3-4 phrases
3. **Proposition de Valeur** : Une phrase percutante
4. **Produits/Services Phares** : Liste de 3 offres principales
5. **Message Clé** : Le slogan principal`}],deliverable:"Un document d'une page décrivant votre concept de projet et votre proposition de valeur."}]},{day:2,title:"De l'Idée au Marché",description:"Réalisez une étude de marché simplifiée avec l'IA, identifiez votre clientèle cible et validez votre idée avec une stratégie de positionnement unique.",icon:"Target",color:"emerald",modules:[{number:3,title:"Étude de Marché Simplifiée avec l'IA",duration:"3h",objectives:["Comprendre l'importance de l'étude de marché","Utiliser des outils IA pour analyser les tendances","Identifier sa clientèle cible (persona)"],prompts:[{title:"Rechercher les tendances de votre marché",description:"Identifiez les tendances actuelles de votre secteur.",prompt:`Agis comme un analyste de marché spécialisé dans [VOTRE SECTEUR] au Maroc.

Fournis-moi une analyse des tendances incluant :
1. Les 5 tendances majeures qui façonnent ce marché
2. Les comportements d'achat émergents
3. Les innovations technologiques qui impactent le secteur
4. Les opportunités de niche encore peu exploitées
5. Les prévisions pour les 2-3 prochaines années`},{title:"Analyser vos concurrents (SWOT)",description:"Identifiez et analysez vos principaux concurrents.",prompt:`Je lance un projet dans [VOTRE SECTEUR]. Aide-moi à analyser la concurrence.

1. Identifie 3 concurrents directs potentiels au Maroc
2. Pour chaque concurrent, réalise une analyse SWOT :
   - **Forces** : Ce qu'ils font bien
   - **Faiblesses** : Leurs points faibles
   - **Opportunités** : Ce que je pourrais faire mieux
   - **Menaces** : Les risques qu'ils représentent

3. Conclus avec 3 recommandations stratégiques`},{title:"Créer votre persona client",description:"Définissez le portrait-robot de votre client idéal.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Aide-moi à créer un persona détaillé :

1. **Identité** : Prénom, âge, situation, profession
2. **Démographie** : Revenu, éducation, style de vie
3. **Psychographie** : Valeurs, centres d'intérêt
4. **Comportement d'achat** : Où et comment achète-t-il ?
5. **Points de douleur** : Quels problèmes cherche-t-il à résoudre ?
6. **Objections potentielles** : Pourquoi pourrait-il hésiter ?
7. **Message qui résonne** : Quel message l'attirerait ?`}],deliverable:"Une fiche persona et une liste de 3 concurrents avec analyse SWOT."},{number:4,title:"Validation de l'Idée et Stratégie de Positionnement",duration:"3h",objectives:["Confronter son idée à la réalité du marché","Définir un positionnement unique","Affiner sa proposition de valeur"],prompts:[{title:"Créer un sondage de validation",description:"Préparez les questions pour tester l'intérêt du marché.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Je veux créer un sondage de validation.

Génère un questionnaire de 10 questions pour :
1. Valider que le problème existe vraiment
2. Comprendre les solutions actuelles
3. Évaluer l'intérêt pour ma solution
4. Déterminer le prix acceptable
5. Identifier les fonctionnalités prioritaires

Pour chaque question, indique le type et pourquoi elle est importante.`},{title:"Analyse SWOT de votre projet",description:"Évaluez les forces, faiblesses, opportunités et menaces.",prompt:`Réalise une analyse SWOT complète pour mon projet : [DÉCRIVEZ VOTRE PROJET]

Contexte :
- Mon expérience : [VOTRE BACKGROUND]
- Mes ressources : [BUDGET, TEMPS, ÉQUIPE]
- Mon marché cible : [VOTRE CIBLE]

Pour chaque catégorie, identifie au moins 4 éléments avec explication.

Conclus avec des recommandations pour capitaliser sur les forces et atténuer les faiblesses.`},{title:"Définir votre positionnement unique",description:"Créez un énoncé de positionnement différenciant.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Mes concurrents sont [LISTEZ 2-3 CONCURRENTS].

Aide-moi à définir un positionnement unique :

1. Identifie 3 axes de différenciation possibles
2. Choisis le positionnement le plus pertinent
3. Formule un énoncé : "Pour [cible], [nom] est le [catégorie] qui [bénéfice] parce que [raison]"
4. Suggère comment communiquer ce positionnement`}],deliverable:"Une analyse SWOT et une proposition de valeur finale avec énoncé de positionnement."}]},{day:3,title:"Création de la Marque et Présence en Ligne",description:"Créez votre identité de marque, développez votre stratégie de contenu et lancez votre premier site web ou landing page.",icon:"Palette",color:"purple",modules:[{number:5,title:"Identité de Marque et Marketing de Contenu",duration:"3h",objectives:["Créer une identité visuelle cohérente","Définir les messages clés de sa marque","Générer des idées de contenu"],prompts:[{title:"Créer votre identité visuelle",description:"Définissez les éléments visuels de votre marque.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Ma cible est [VOTRE PERSONA].

Aide-moi à définir mon identité visuelle :

1. **Palette de couleurs** : 3-4 couleurs avec codes hex et signification
2. **Typographie** : 2 polices recommandées (titres et texte)
3. **Style visuel** : Moderne, traditionnel, minimaliste, etc.
4. **Éléments graphiques** : Motifs, icônes récurrents
5. **Mood board** : 5 images représentant l'univers de ma marque`},{title:"Définir vos messages clés",description:"Créez les messages fondamentaux de votre communication.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. 

Aide-moi à définir mes messages clés :

1. **Tagline** : Une phrase courte (max 7 mots)
2. **Pitch elevator** : Présentation de 30 secondes
3. **Histoire de marque** : Un paragraphe de storytelling
4. **3 messages clés** : Ce que les clients doivent retenir
5. **Ton de voix** : Comment ma marque s'exprime
6. **Mots à utiliser** : 10 mots qui définissent ma marque
7. **Mots à éviter** : 5 mots à ne jamais utiliser`},{title:"Planifier votre contenu",description:"Créez un calendrier de contenu pour vos réseaux.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Je veux être présent sur [VOS RÉSEAUX].

Crée-moi un calendrier de contenu pour 2 semaines :

1. **Stratégie globale** : Objectifs et thèmes
2. **Mix de contenu** : Répartition (éducatif, promo, divertissant)
3. **14 idées de posts** avec :
   - Type de contenu
   - Sujet/thème
   - Accroche
   - Appel à l'action
   - Hashtags (5-10)
4. **Meilleurs moments** pour publier
5. **KPIs** à suivre`}],deliverable:"Un logo, une charte graphique simple, des messages clés et un mini-calendrier de contenu."},{number:6,title:"Création d'un Mini-Site E-commerce/Site Vitrine",duration:"3h",objectives:["Comprendre les bases d'un site web","Créer une landing page efficace","Mettre en ligne son premier produit/service"],prompts:[{title:"Structurer votre landing page",description:"Définissez la structure optimale de votre page.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Je veux créer une landing page efficace.

Aide-moi à structurer ma page avec :

1. **Hero Section** : Titre, sous-titre, CTA
2. **Section Problème** : Comment présenter le problème
3. **Section Solution** : Ma solution comme LA réponse
4. **Section Bénéfices** : 3-5 bénéfices clés
5. **Section Preuve sociale** : Témoignages/preuves
6. **Section FAQ** : 5 questions fréquentes
7. **Section CTA final** : Dernier appel à l'action

Pour chaque section, donne le texte exact.`},{title:"Rédiger des descriptions de produits",description:"Créez des descriptions qui convertissent.",prompt:`Mon produit/service est [DÉCRIVEZ VOTRE OFFRE]. Prix : [PRIX]. Cible : [PERSONA].

Rédige une description complète :

1. **Titre** : Accrocheur et descriptif
2. **Description courte** : 2-3 phrases
3. **Description longue** : 
   - Accroche émotionnelle
   - Caractéristiques (5-7 points)
   - Bénéfices (5-7 points)
   - Infos pratiques
4. **Arguments de vente** : 3 raisons d'acheter
5. **Objections traitées** : Réponses aux hésitations`},{title:"Optimiser pour les conversions",description:"Améliorez votre site pour maximiser les ventes.",prompt:`Je lance un site pour [DÉCRIVEZ VOTRE PROJET]. 

Donne-moi une checklist pour optimiser les conversions :

1. **Éléments de confiance** à inclure
2. **Optimisation mobile** : Points clés
3. **Vitesse de chargement** : Bonnes pratiques
4. **Parcours utilisateur** : Étapes jusqu'à l'achat
5. **Formulaires** : Comment les optimiser
6. **Boutons CTA** : Couleurs, textes, placements
7. **Images** : Types et qualité requise
8. **Paiement** : Options adaptées au Maroc
9. **Livraison** : Comment présenter les options
10. **Suivi** : Outils d'analytics à installer`}],deliverable:"Le lien vers une première version du mini-site avec au moins un produit/service."}]},{day:4,title:"Marketing Digital Pratique et Modèle Économique",description:"Apprenez à attirer et engager votre audience sur les réseaux sociaux tout en mettant en place des automatisations simples, puis construisez un modèle économique solide avec un business plan structuré.",icon:"Cog",color:"blue",modules:[{number:7,title:"Marketing Digital Pratique - Attirer et Engager votre Audience",duration:"3h",objectives:["Comprendre les principaux canaux de marketing digital (Instagram, Facebook, TikTok, WhatsApp)","Créer un post engageant (visuel + texte) en utilisant l'IA","Planifier une semaine de contenu pour ses réseaux sociaux"],prompts:[{title:"Choisir vos canaux de marketing digital",description:"Identifiez les réseaux sociaux les plus pertinents pour votre activité au Maroc.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Ma clientèle cible est [DÉCRIVEZ VOTRE CIBLE].

Analyse les canaux de marketing digital suivants pour mon projet : Instagram, Facebook, TikTok, WhatsApp Business.

1. Pour chaque canal, indique :
   - Le type de contenu le plus adapté (stories, vidéos courtes, carrousels, statuts, etc.)
   - Les avantages pour mon activité au Maroc
   - Les limites ou points de vigilance

2. Propose-moi 2 à 3 canaux prioritaires à utiliser dès maintenant et explique pourquoi.

3. Donne-moi des recommandations concrètes pour optimiser ma présence sur ces canaux (fréquence de publication, ton, formats).`},{title:"Créer un post engageant (visuel + texte) avec l'IA",description:"Créez un post complet pour les réseaux sociaux en utilisant Canva AI et ChatGPT.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Le réseau social visé est [INSTAGRAM / FACEBOOK / TIKTOK].

Aide-moi à créer un post complet (visuel + texte) :

1. **Concept du visuel** :
   - Idée de visuel adaptée à ma cible
   - Éléments à mettre en avant (produit, bénéfice, témoignage, avant/après, etc.)
   - Indications à donner à Canva AI (style, couleurs, ambiance)

2. **Texte du post** :
   - Une accroche forte pour capter l'attention
   - Un texte principal clair (3 à 5 phrases)
   - Un appel à l'action adapté (commenter, partager, écrire sur WhatsApp, acheter, etc.)

3. **Hashtags et légende finale** :
   - 8 à 12 hashtags pertinents pour le marché marocain
   - La légende complète prête à être copiée/collée sous le visuel.`},{title:"Planifier une semaine de contenu et utiliser WhatsApp Business",description:"Organisez vos publications sur une semaine et intégrez WhatsApp Business comme canal de vente directe.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Mes réseaux principaux sont [LISTEZ 2 À 3 RÉSEAUX].

Aide-moi à planifier mon contenu pour une semaine :

1. **Calendrier éditorial simple (7 jours)** :
   - Pour chaque jour : plateforme, type de contenu, thème du post, objectif (visibilité, engagement, vente, confiance).

2. **Détail de 3 publications clés** pour la semaine :
   - Idée du visuel
   - Accroche proposée
   - Appel à l'action

3. **Utilisation de WhatsApp Business** :
   - Comment connecter mes posts à WhatsApp (boutons, liens, messages pré-écrits)
   - Idées de messages automatiques (accueil, réponses rapides, catalogue)
   - 3 bonnes pratiques pour utiliser WhatsApp Business comme outil de vente directe.`}],deliverable:"Un post complet prêt à être publié et un calendrier de contenu pour une semaine."},{number:8,title:"Modèle Économique et Plan d'Affaires",duration:"3h",objectives:["Construire son modèle économique","Structurer un plan d'affaires simple","Préparer les éléments financiers clés"],prompts:[{title:"Remplir le Business Model Canvas",description:"Structurez votre modèle économique sur une page.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. 

Aide-moi à remplir les 9 blocs du Business Model Canvas :

1. **Segments de clients** : Qui sont mes clients ?
2. **Proposition de valeur** : Quelle valeur j'apporte ?
3. **Canaux** : Comment j'atteins mes clients ?
4. **Relations clients** : Quel type de relation ?
5. **Sources de revenus** : Comment je gagne de l'argent ?
6. **Ressources clés** : De quoi ai-je besoin ?
7. **Activités clés** : Que dois-je faire au quotidien ?
8. **Partenaires clés** : Avec qui collaborer ?
9. **Structure de coûts** : Quels sont mes coûts ?

Pour chaque bloc, donne 3-5 éléments concrets.`},{title:"Élaborer vos projections financières",description:"Créez des prévisions financières réalistes.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. 
Prix : [VOS PRIX]
Coûts estimés : [VOS COÛTS]
Budget de démarrage : [VOTRE BUDGET]

Aide-moi à créer des projections sur 12 mois :

1. **Hypothèses de vente** : Pessimiste, réaliste, optimiste
2. **Coûts fixes mensuels** : Liste détaillée
3. **Coûts variables** : Par unité vendue
4. **Point mort** : Combien vendre pour être rentable ?
5. **Tableau de trésorerie** : Mois par mois
6. **Investissements nécessaires** : Liste priorisée
7. **KPIs financiers** à suivre`},{title:"Rédiger votre executive summary",description:"Créez un résumé exécutif percutant.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET].

Rédige un executive summary de 1 page :

1. **Accroche** : Une phrase qui capte l'attention
2. **Le problème** : Quel problème je résous
3. **La solution** : Mon produit/service
4. **Le marché** : Taille et opportunité
5. **Le modèle économique** : Comment je gagne de l'argent
6. **La concurrence** : Mon avantage compétitif
7. **L'équipe** : Pourquoi je suis la bonne personne
8. **Les objectifs** : Où je veux être dans 1 an, 3 ans
9. **Les besoins** : Ce dont j'ai besoin pour réussir`}],deliverable:"Un Business Model Canvas complété et une ébauche de business plan de 2-3 pages."}]},{day:5,title:"Finalisation et Pitch",description:"Préparez un pitch deck convaincant, entraînez-vous à présenter votre projet et définissez votre plan d'action pour les 30 prochains jours.",icon:"Presentation",color:"orange",modules:[{number:9,title:"Préparation du Pitch Deck",duration:"3h",objectives:["Comprendre la structure d'un pitch deck","Créer les diapositives clés","S'entraîner à présenter clairement"],prompts:[{title:"Structurer votre pitch deck",description:"Créez les 10 slides essentielles.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET].

Aide-moi à créer un pitch deck de 10 slides :

1. **Titre** : Nom, tagline, logo
2. **Problème** : Le problème que je résous
3. **Solution** : Ma solution unique
4. **Produit** : Démonstration/visuel
5. **Marché** : Taille et opportunité
6. **Modèle économique** : Comment je gagne de l'argent
7. **Traction** : Preuves de validation
8. **Concurrence** : Mon positionnement
9. **Équipe** : Pourquoi nous
10. **Ask** : Ce que je demande

Pour chaque slide : titre, bullet points, visuel suggéré.`},{title:"Rédiger votre script de pitch",description:"Préparez ce que vous allez dire (3 minutes).",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Mon pitch doit durer 3 minutes.

Rédige un script incluant :

1. **Accroche** (15 sec) : Histoire ou statistique
2. **Problème** (30 sec) : Pourquoi c'est un vrai problème
3. **Solution** (45 sec) : Comment je le résous
4. **Démonstration** (30 sec) : Comment ça marche
5. **Marché** (20 sec) : L'opportunité business
6. **Modèle** (20 sec) : Comment je gagne de l'argent
7. **Appel à l'action** (20 sec) : Ce que je demande

Inclus les transitions et moments de pause.`},{title:"Préparer les questions difficiles",description:"Anticipez les questions du jury/investisseurs.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET].
Points faibles : [VOS FAIBLESSES]

Prépare les réponses aux questions difficiles :

1. **Questions marché** :
   - "Pourquoi maintenant ?"
   - "Le marché n'est-il pas trop petit ?"

2. **Questions concurrence** :
   - "Qu'est-ce qui empêche de vous copier ?"
   - "Pourquoi vous choisir ?"

3. **Questions financières** :
   - "Comment justifiez-vous ce prix ?"
   - "Quand serez-vous rentable ?"

4. **Questions équipe** :
   - "Quelle est votre expérience ?"

5. **Questions pièges** :
   - "Quel est votre plus grand risque ?"

Pour chaque question, une réponse de 30 secondes max.`}],deliverable:"Un pitch deck de 5-7 diapositives prêt à présenter."},{number:10,title:"Pitch Final et Prochaines Étapes",duration:"3h",objectives:["Présenter son projet devant un public","Recevoir un feedback constructif","Définir un plan d'action pour la suite"],prompts:[{title:"Créer votre plan d'action 30 jours",description:"Définissez les actions pour le mois suivant.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET].
État actuel : [OÙ J'EN SUIS]
Objectif à 30 jours : [CE QUE JE VEUX ACCOMPLIR]

Crée un plan d'action pour 30 jours :

**Semaine 1 : Fondations**
- 3 actions prioritaires avec temps estimé

**Semaine 2 : Lancement**
- 3 actions prioritaires avec métriques

**Semaine 3 : Acquisition**
- 3 actions prioritaires avec budget

**Semaine 4 : Optimisation**
- 3 actions prioritaires avec KPIs

**Jalons clés** : 3 objectifs mesurables
**Plan B** : Si les résultats ne sont pas au rendez-vous`},{title:"Identifier vos ressources et soutiens",description:"Trouvez les aides disponibles au Maroc.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET]. Je suis basé à [VOTRE VILLE] au Maroc.

Identifie les ressources disponibles :

1. **Programmes d'accompagnement** :
   - Incubateurs au Maroc
   - Accélérateurs
   - Programmes gouvernementaux

2. **Financements** :
   - Subventions
   - Concours et prix
   - Options de financement

3. **Formations continues** :
   - Cours en ligne gratuits
   - Certifications utiles

4. **Réseaux** :
   - Associations d'entrepreneurs
   - Groupes Facebook/LinkedIn
   - Meetups

5. **Mentors potentiels** :
   - Où les trouver
   - Comment les approcher`},{title:"Définir vos KPIs de succès",description:"Établissez les indicateurs de progression.",prompt:`Mon projet est [DÉCRIVEZ VOTRE PROJET].
Objectif à 6 mois : [VOTRE OBJECTIF]

Définis mes KPIs :

1. **KPIs de validation** (mois 1-3) :
   - Métriques pour valider l'intérêt
   - Objectifs chiffrés réalistes

2. **KPIs de croissance** (mois 3-6) :
   - Métriques de traction
   - Objectifs chiffrés

3. **KPIs financiers** :
   - Revenus, coûts, rentabilité

4. **KPIs clients** :
   - Acquisition, rétention, satisfaction

5. **Tableau de bord** :
   - 5 métriques à suivre chaque semaine
   - Format de reporting suggéré`}],deliverable:"Pitch final présenté et un plan d'action personnel pour les 30 prochains jours."}]}],l0=[{day:1,title:"أسس ريادة الأعمال الرقمية في عصر الذكاء الاصطناعي",description:"اكتشف فرص ريادة الأعمال الرقمية في المغرب، وافهم الذكاء الاصطناعي التوليدي، وصغ فكرة مشروعك مع عرض قيمة واضح.",icon:"Rocket",color:"gold",modules:[{number:1,title:"أسس ريادة الأعمال الرقمية في عصر الذكاء الاصطناعي",duration:"3 ساعات",objectives:["فهم دور ريادة الأعمال الرقمية في السياق الحالي","التعرف على كيفية استخدام الذكاء الاصطناعي في المشاريع الريادية","اكتساب فكرة عن تقنيات الـ Prompt Engineering"],prompts:[{title:"فهم دور ريادة الأعمال الرقمية في السياق الحالي",description:"استخدم هذا البرومبت لفهم أهمية ريادة الأعمال الرقمية في الوقت الحالي.",prompt:`تصرّف كخبير في ريادة الأعمال الرقمية. ساعدني في فهم:

1. **دور ريادة الأعمال الرقمية في السياق الحالي**:
   - لماذا تعتبر ريادة الأعمال الرقمية مهمة الآن؟
   - ما هي الفرص المتاحة في السوق الرقمي؟
   - كيف تغيرت بيئة الأعمال مع التكنولوجيا؟

2. **التحديات والفرص**:
   - ما هي التحديات الرئيسية التي يواجهها رواد الأعمال الرقميون؟
   - ما هي الفرص المتاحة في السوق المغربي؟
   - كيف يمكن للذكاء الاصطناعي أن يساعد في التغلب على هذه التحديات؟

3. **أمثلة عملية**:
   - قدم 3 أمثلة على مشاريع رقمية ناجحة في المغرب
   - اشرح كيف استفادت من التكنولوجيا والذكاء الاصطناعي`},{title:"استخدام الذكاء الاصطناعي في المشاريع الريادية",description:"تعلم كيفية استخدام الذكاء الاصطناعي في مشروعك الريادي.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في فهم كيفية استخدام الذكاء الاصطناعي:

1. **مجالات الاستخدام**:
   - كيف يمكن للذكاء الاصطناعي أن يساعد في تطوير المنتج؟
   - كيف يمكن استخدامه في التسويق والمبيعات؟
   - كيف يمكن تحسين العمليات باستخدام الذكاء الاصطناعي؟

2. **أدوات عملية**:
   - ما هي أدوات الذكاء الاصطناعي المناسبة لمشروعي؟
   - كيف أبدأ في استخدامها؟
   - ما هي التكلفة والوقت المطلوب؟

3. **خطة تطبيق**:
   - اقترح خطة عملية لدمج الذكاء الاصطناعي في مشروعي
   - حدد الأولويات والخطوات الأولى`},{title:"تعلم تقنيات Prompt Engineering",description:"اكتشف كيفية كتابة برومبتات فعالة للذكاء الاصطناعي.",prompt:`ساعدني في تعلم تقنيات Prompt Engineering:

1. **أساسيات كتابة البرومبتات**:
   - ما هي عناصر البرومبت الفعال؟
   - كيف أكون واضحًا ومحددًا في طلبي؟
   - ما هي الأخطاء الشائعة التي يجب تجنبها؟

2. **تقنيات متقدمة**:
   - كيف أستخدم السياق في البرومبتات؟
   - كيف أطلب من الذكاء الاصطناعي أن يتصرف كخبير؟
   - كيف أحصل على إجابات أكثر دقة؟

3. **أمثلة عملية**:
   - قدم 3 أمثلة على برومبتات فعالة لمشروعي [وَصْفُ مَشْرُوعِكَ]
   - اشرح لماذا تعتبر هذه البرومبتات فعالة
   - قدم نصائح لتحسين البرومبتات`}],deliverable:"جملة بسيطة تصف مشروعك أو فكرتك، تتضمن ما تقدمه ولمن."},{number:2,title:"من الفكرة إلى مفهوم المشروع",duration:"3 ساعات",objectives:["التعرف على طرق توليد الأفكار الريادية","فهم كيفية تنظيم فكرة مشروع","التعرف على كيفية صياغة فكرة قيمة مبدئية"],prompts:[{title:"عصف ذهني باستخدام الذكاء الاصطناعي",description:"استخدم الذكاء الاصطناعي لتوليد أفكار ريادية مبتكرة.",prompt:`تصرّف كخبير في ريادة الأعمال والابتكار. ساعدني في جلسة عصف ذهني لمشروعي:

**فكرتي الأولية**: [وَصْفُ فِكْرَتِكَ فِي 2-3 جُمَل]

1. **توليد أفكار متعددة**:
   - اقترح 5 أفكار مشاريع مرتبطة بفكرتي
   - لكل فكرة: اشرح المفهوم، الجمهور المستهدف، الفائدة الأساسية

2. **تطوير الأفكار**:
   - اختر أفضل 3 أفكار
   - لكل فكرة: حدد نقاط القوة، التحديات المحتملة، الفرص

3. **تقييم الجدوى**:
   - قيّم كل فكرة من حيث: سهولة التنفيذ، حجم السوق، القدرة على المنافسة
   - اقترح الفكرة الأكثر جدوى مع التبرير`},{title:"صياغة عرض القيمة للمشروع",description:"أنشئ عرض قيمة واضحًا ومؤثرًا لمشروعك.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في صياغة عرض قيمة قوي:

1. **تحليل المكونات الأساسية**:
   - **ماذا؟** (المنتج/الخدمة التي أقدمها)
   - **لمن؟** (العميل المثالي بالتفصيل)
   - **لماذا؟** (الفائدة الفريدة التي يقدمها)
   - **كيف؟** (ما يميزني عن المنافسين)

2. **صياغة عرض القيمة**:
   - ادمج هذه العناصر في جملة واحدة قوية ومؤثرة
   - تأكد من أن العرض واضح ومباشر

3. **اختبار العرض**:
   - اقترح 3 صيغ مختلفة لعرض القيمة
   - حدد الأفضل مع التبرير
   - قدم نصائح لتحسين العرض`},{title:"بناء مفهوم متكامل للمشروع",description:"أنشئ وثيقة شاملة تعرض مفهوم مشروعك بشكل متكامل.",prompt:`ساعدني في بناء مفهوم متكامل لمشروعي: [وَصْفُ مَشْرُوعِكَ]

أنشئ وثيقة شاملة تتضمن:

1. **الهوية الأساسية**:
   - اسم المشروع مع شرح المعنى والسبب
   - الشعار المقترح (وصف نصي)
   - القيم الأساسية للمشروع (3-5 قيم)

2. **المفهوم والرؤية**:
   - وصف المفهوم في 3-4 جمل واضحة
   - الرؤية طويلة المدى (أين أريد أن أكون خلال 3-5 سنوات)
   - الرسالة الأساسية (ما الذي أريد إيصاله)

3. **العرض والمنتجات**:
   - عرض القيمة الرئيسي
   - قائمة بـ 3-5 منتجات/خدمات رئيسية مع وصف مختصر لكل منها
   - الفئة المستهدفة لكل منتج/خدمة

4. **التميز والمنافسة**:
   - ما الذي يميز مشروعي عن المنافسين؟
   - كيف أتواصل مع جمهوري؟
   - ما هي الرسالة الرئيسية التي أريد إيصالها؟`}],deliverable:"وثيقة من صفحة واحدة تصف مفهوم مشروعك وعرض القيمة."}]},{day:2,title:"من الفكرة إلى السوق",description:"أنجز دراسة سوق مبسطة بالذكاء الاصطناعي، وحدد عميلك المثالي، وحقق عرض قيمة فريدًا لمشروعك.",icon:"Target",color:"emerald",modules:[{number:3,title:"تحليل السوق والعميل المستهدف",duration:"3 ساعات",objectives:["فهم أهمية تحليل السوق","التعرف على كيفية تحليل المنافسين باستخدام الذكاء الاصطناعي","التعرف على كيفية تحديد العميل المستهدف"],prompts:[{title:"البحث عن توجهات السوق",description:"اكتشف الاتجاهات الحالية والمستقبلية في سوقك.",prompt:`تصرّف كمحلل سوق متخصص في [قِطَاعُكَ] في المغرب. مشروعي هو [وَصْفُ مَشْرُوعِكَ].

ساعدني في البحث عن توجهات السوق:

1. **الاتجاهات الحالية**:
   - حدد أهم 5 اتجاهات تشكل هذا السوق حالياً
   - اشرح كيف تؤثر هذه الاتجاهات على القطاع
   - قدم أمثلة عملية من السوق المغربي

2. **سلوكيات الشراء الناشئة**:
   - ما هي سلوكيات الشراء الجديدة التي تظهر؟
   - كيف تغيرت توقعات المستهلكين؟
   - ما هي العوامل المؤثرة على قرارات الشراء؟

3. **التوقعات المستقبلية**:
   - ما هي التوقعات للسنوات 2-3 القادمة؟
   - ما هي الفرص المتخصصة غير المستغلة؟
   - كيف يمكن لمشروعي أن يستفيد من هذه الاتجاهات؟

4. **التوصيات**:
   - قدم 3 توصيات عملية لمشروعي بناءً على هذه الاتجاهات`},{title:"تحليل المنافسين (SWOT)",description:"حلل منافسيك باستخدام تحليل SWOT.",prompt:`أنا أطلق مشروعًا في [قِطَاعُكَ]. مشروعي هو [وَصْفُ مَشْرُوعِكَ].

ساعدني في تحليل المنافسة:

1. **تحديد المنافسين**:
   - حدد 3-5 منافسين مباشرين محتملين في المغرب
   - اشرح لماذا تعتبرهم منافسين مباشرين
   - قدم معلومات أساسية عن كل منافس

2. **تحليل SWOT لكل منافس**:
   - **نقاط القوة**: ما الذي يجيدونه؟ ما هي مزايهم التنافسية؟
   - **نقاط الضعف**: ما هي نقاط قصورهم؟ أين يفشلون؟
   - **الفرص**: ما هي الفرص المتاحة لهم؟ كيف يمكنهم النمو؟
   - **التهديدات**: ما هي التهديدات التي يواجهونها؟

3. **التحليل المقارن**:
   - قارن بين منافسيك من حيث: السعر، الجودة، الخدمة، الحضور الرقمي
   - حدد نقاط القوة والضعف النسبية لكل منافس

4. **التوصيات الإستراتيجية**:
   - بناءً على التحليل، قدم 3 توصيات إستراتيجية لمشروعي
   - كيف يمكنني التميز عن المنافسين؟`},{title:"إنشاء شخصية العميل المستهدف (Persona)",description:"حدد شخصية عميلك المثالي بالتفصيل.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في إنشاء شخصية عميل مستهدف (Persona) مفصلة:

1. **الهوية الأساسية**:
   - الاسم (اختر اسماً ممثلاً)
   - العمر، الجنس، الحالة الاجتماعية
   - المهنة، المستوى التعليمي
   - الموقع الجغرافي (المدينة/المنطقة)

2. **البيانات الديموغرافية**:
   - الدخل الشهري/السنوي
   - نمط الحياة (حضري/ريفي، نشط/هادئ، إلخ)
   - الوضع الاجتماعي والاقتصادي

3. **السمات النفسية**:
   - القيم الأساسية (ما الذي يهمه؟)
   - الاهتمامات والهوايات
   - الأهداف والطموحات
   - المخاوف والقلق

4. **سلوك الشراء**:
   - أين يشتري عادة؟ (متاجر تقليدية، إنترنت، تطبيقات)
   - كيف يبحث عن المنتجات/الخدمات؟
   - ما الذي يؤثر على قرار الشراء؟
   - كم مرة يشتري؟ (عادات الشراء)

5. **نقاط الألم والحاجات**:
   - ما هي المشكلات التي يواجهها؟
   - ما هي الحاجات غير الملباة؟
   - ما الذي يبحث عنه في المنتج/الخدمة؟

6. **الاعتراضات المحتملة**:
   - لماذا قد يتردد في الشراء؟
   - ما هي المخاوف التي قد تكون لديه؟
   - كيف يمكن معالجة هذه الاعتراضات؟

7. **الرسالة المؤثرة**:
   - ما هي الرسالة التي تجذبه؟
   - كيف يجب أن أتواصل معه؟
   - ما هي القنوات المناسبة للوصول إليه؟`}],deliverable:"بطاقة شخصية العميل وقائمة بـ 3 منافسين مع تحليل SWOT."},{number:4,title:"التموقع والتحقق من الفكرة",duration:"3 ساعات",objectives:["فهم مفهوم التموقع في السوق","التعرف على كيفية تحليل المشروع باستخدام SWOT","التعرف على طرق التحقق من الفكرة"],prompts:[{title:"إنشاء استبيان للتحقق من الفكرة",description:"صمم استبياناً فعالاً للتحقق من صحة فكرتك في السوق.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. أريد إنشاء استبيان للتحقق من الفكرة.

ساعدني في إنشاء استبيان شامل:

1. **أسئلة التحقق من المشكلة** (3-4 أسئلة):
   - هل المشكلة التي أحلها حقيقية؟
   - ما مدى خطورة هذه المشكلة؟
   - كيف يتعامل الناس حالياً مع هذه المشكلة؟
   - ما هي التكلفة الحالية لهذه المشكلة؟

2. **أسئلة الحل الحالي** (2-3 أسئلة):
   - ما هي الحلول المتاحة حالياً؟
   - ما هي نقاط القوة والضعف في هذه الحلول؟
   - ما الذي ينقص في الحلول الحالية؟

3. **أسئلة الاهتمام بالحل** (2-3 أسئلة):
   - هل سيكونون مهتمين بحلّي؟
   - ما هي المزايا الأكثر أهمية بالنسبة لهم؟
   - ما هي المزايا التي لا يهتمون بها؟

4. **أسئلة السعر** (1-2 سؤال):
   - ما هو السعر المقبول؟
   - ما هو السعر الذي يعتبرونه مكلفاً جداً؟

5. **أسئلة المزايا والأولويات** (1-2 سؤال):
   - ما هي المزايا ذات الأولوية؟
   - ما هي المزايا التي يمكن الاستغناء عنها؟

لكل سؤال:
- حدد نوع السؤال (مغلق/مفتوح/مقياس)
- اشرح سبب أهمية هذا السؤال
- قدم أمثلة على الخيارات إذا كان سؤالاً مغلقاً`},{title:"تحليل SWOT للمشروع",description:"حلل مشروعك باستخدام تحليل SWOT الشامل.",prompt:`أجرِ تحليل SWOT كامل ومفصل لمشروعي: [وَصْفُ مَشْرُوعِكَ]

**السياق**:
- خبرتي وخلفيتي: [خلفيتك]
- مواردي المتاحة: الميزانية [الميزانية]، الوقت [الوقت المتاح]، الفريق [الفريق]
- السوق المستهدف: [وصف السوق المستهدف]

1. **نقاط القوة (Strengths)**:
   - حدد 4-5 نقاط قوة على الأقل
   - لكل نقطة: اشرحها بالتفصيل واشرح كيف يمكن استغلالها
   - أمثلة: المهارات، الموارد، المزايا التنافسية، الخبرة

2. **نقاط الضعف (Weaknesses)**:
   - حدد 4-5 نقاط ضعف على الأقل
   - لكل نقطة: اشرحها واقترح كيفية معالجتها أو تقليل تأثيرها
   - أمثلة: نقص الموارد، قلة الخبرة، التحديات التقنية

3. **الفرص (Opportunities)**:
   - حدد 4-5 فرص على الأقل
   - لكل فرصة: اشرحها واقترح كيفية استغلالها
   - أمثلة: اتجاهات السوق، تقنيات جديدة، تغييرات في السوق

4. **التهديدات (Threats)**:
   - حدد 4-5 تهديدات على الأقل
   - لكل تهديد: اشرحه واقترح كيفية التعامل معه أو تقليل تأثيره
   - أمثلة: منافسة قوية، تغييرات في السوق، تحديات اقتصادية

5. **التوصيات الإستراتيجية**:
   - بناءً على التحليل، قدم توصيات لاستغلال نقاط القوة والفرص
   - اقترح خطط لمعالجة نقاط الضعف والتهديدات
   - حدد الأولويات الإستراتيجية`},{title:"تحديد التموقع الفريد للمشروع",description:"حدد موقعك الفريد في السوق وتميز عن المنافسين.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. منافسيّ هم [اذكر 2-3 منافسين رئيسيين].

ساعدني في تحديد التموقع الفريد:

1. **تحليل المنافسة**:
   - ما هي نقاط القوة والضعف لكل منافس؟
   - ما هي الفجوات في السوق؟
   - أين يمكنني التميز؟

2. **محاور التمايز المحتملة**:
   - حدد 3-5 محاور تمايز محتملة
   - لكل محور: اشرحه وقيّم مدى قوته
   - أمثلة: السعر، الجودة، الخدمة، الابتكار، الخبرة

3. **اختيار التموقع الأنسب**:
   - بناءً على التحليل، اختر التموقع الأنسب
   - اشرح لماذا هذا التموقع هو الأفضل
   - كيف يمكنني الحفاظ على هذا التموقع؟

4. **صياغة بيان التموقع**:
   - صغ بيان تموقع واضح ومؤثر باستخدام الصيغة:
     "لـ [الفئة المستهدفة]، [اسم المشروع] هو [الفئة/النوع] الذي [الفائدة/القيمة] لأنه [السبب/التميز]"
   - تأكد من أن البيان واضح ومميز ومقنع

5. **استراتيجية التواصل**:
   - كيف يجب أن أتواصل عن هذا التموقع؟
   - ما هي الرسائل الرئيسية التي يجب إيصالها؟
   - ما هي القنوات المناسبة للتواصل؟
   - قدم أمثلة على كيفية تطبيق التموقع في التسويق والاتصال`}],deliverable:"تحليل SWOT وعرض قيمة نهائي مع بيان تموقع."}]},{day:3,title:"إنشاء العلامة والحضور الرقمي",description:"أنشئ هوية علامتك، وطور استراتيجية المحتوى، وأطلق موقعك أو صفحتك الأولى.",icon:"Palette",color:"purple",modules:[{number:5,title:"بناء الهوية التجارية والتواجد الرقمي",duration:"3 ساعات",objectives:["التعرف على أساسيات بناء العلامة التجارية","فهم كيفية صياغة الرسائل الأساسية للعلامة التجارية","التعرف على كيفية إنشاء محتوى متناسق"],prompts:[{title:"إنشاء اسم وهوية بصرية بسيطة",description:"صمم اسم وهوية بصرية بسيطة وفعالة لعلامتك التجارية.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. جمهوري المستهدف هو [وَصْفُ جُمْهُورِكَ].

ساعدني في إنشاء اسم وهوية بصرية:

1. **الاسم**:
   - اقترح 5-7 أسماء محتملة للعلامة
   - لكل اسم: اشرح المعنى، لماذا يناسب المشروع، سهولة النطق والتذكر
   - اختر أفضل اسم مع التبرير

2. **الهوية البصرية البسيطة**:
   - **لوحة الألوان**: اقترح 3-4 ألوان رئيسية مع:
     * الأكواد (Hex codes)
     * المعنى النفسي لكل لون
     * كيفية استخدام كل لون
   - **الخطوط**: اقترح خطين (للعناوين والنص) مع:
     * اسم الخط
     * لماذا يناسب العلامة
     * أمثلة على الاستخدام
   - **الأسلوب البصري**: حدد الأسلوب (حديث، تقليدي، بسيط، فاخر، إلخ) مع التبرير
   - **العناصر الرسومية**: اقترح أنماط أو أيقونات متكررة (إن وجدت)

3. **لوح المزاج (Mood Board)**:
   - اقترح 5-7 صور/أمثلة تمثل عالم العلامة
   - اشرح لماذا كل صورة مناسبة
   - ما هي المشاعر التي يجب أن تثيرها العلامة؟

4. **التطبيق العملي**:
   - كيف يمكن تطبيق هذه الهوية على: الشعار، الموقع، بطاقات العمل، التغليف؟`},{title:"تحديد الرسائل الأساسية للعلامة التجارية",description:"حدد الرسائل الأساسية التي يجب أن تنقلها علامتك التجارية.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في تحديد الرسائل الأساسية للعلامة التجارية:

1. **الرسائل الأساسية** (3-5 رسائل):
   - ما هي الرسائل الرئيسية التي يجب أن يتذكرها العملاء؟
   - لكل رسالة: اشرحها، لماذا مهمة، كيف يمكن إيصالها
   - تأكد من أن الرسائل واضحة ومتسقة

2. **التواصل الأساسي**:
   - **الشعار (Tagline)**: عبارة قصيرة (5-7 كلمات) تلخص العلامة
   - **العرض السريع (Elevator Pitch)**: تقديم من 30 ثانية يشرح المشروع
   - **قصة العلامة**: فقرة سردية (3-4 جمل) تحكي قصة العلامة

3. **نبرة الصوت**:
   - كيف يجب أن تتحدث العلامة؟ (ودية، احترافية، مرح، جادة، إلخ)
   - ما هي الكلمات التي يجب استخدامها؟ (10 كلمات تعبر عن العلامة)
   - ما هي الكلمات التي يجب تجنبها؟ (5 كلمات لا تُستخدم)

4. **دليل التواصل**:
   - كيف يجب تطبيق هذه الرسائل في: الموقع، وسائل التواصل، الإعلانات؟
   - قدم أمثلة على كيفية استخدام كل رسالة`},{title:"توليد أفكار محتوى باستخدام الذكاء الاصطناعي",description:"استخدم الذكاء الاصطناعي لتوليد أفكار محتوى متنوعة لعلامتك.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. أريد إنشاء محتوى لـ [قنوات التواصل: إنستغرام، فيسبوك، تيك توك، إلخ].

ساعدني في توليد أفكار محتوى:

1. **إستراتيجية المحتوى**:
   - ما هي أهداف المحتوى؟ (زيادة الوعي، جذب العملاء، بناء الثقة، إلخ)
   - ما هي المواضيع الرئيسية التي يجب تغطيتها؟
   - ما هو مزيج المحتوى المناسب؟ (تعليمي 40%، ترويجي 30%، ترفيهي 20%، إلهامي 10%)

2. **أفكار المحتوى** (15-20 فكرة):
   - لكل فكرة محتوى:
     * نوع المحتوى (صورة، فيديو، كاروسيل، قصة، إلخ)
     * الموضوع/الفكرة الرئيسية
     * الجملة الافتتاحية المقترحة
     * الدعوة للإجراء (CTA)
     * الوسوم المناسبة (5-10)
     * القناة المناسبة

3. **تقويم المحتوى**:
   - أنشئ تقويم محتوى لمدة أسبوعين
   - حدد أفضل الأوقات للنشر لكل قناة
   - اقترح توزيع المحتوى على الأيام

4. **المؤشرات والمتابعة**:
   - ما هي المؤشرات التي يجب متابعتها؟ (الإعجابات، التعليقات، المشاركات، الزيارات)
   - كيف يمكن تحسين المحتوى بناءً على الأداء؟`}],deliverable:"شعار، دليل بصري بسيط، رسائل أساسية، وتقويم محتوى صغير."},{number:6,title:"إنشاء MVP رقمي (Mini-site / Landing Page)",duration:"3 ساعات",objectives:["فهم مفهوم الـ MVP الرقمي","التعرف على كيفية هيكلة Landing Page","التعرف على كيفية كتابة محتوى يعزز التفاعل"],prompts:[{title:"تحديد محتوى MVP الرقمي",description:"حدد المحتوى الأساسي الذي يجب أن يتضمنه MVP الرقمي لمشروعك.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. أريد إنشاء MVP رقمي (Minimum Viable Product).

ساعدني في تحديد محتوى MVP:

1. **الأهداف الأساسية**:
   - ما هو الهدف الرئيسي من MVP؟ (التحقق من الفكرة، جمع العملاء، اختبار السوق)
   - ما هي النتائج المتوقعة؟

2. **المحتوى الأساسي المطلوب**:
   - **الصفحة الرئيسية**: ما الذي يجب أن تحتويه؟
   - **صفحة المنتج/الخدمة**: ما هي المعلومات الأساسية؟
   - **صفحة من نحن**: ما الذي يجب أن يتضمنه؟
   - **صفحة الاتصال**: ما هي المعلومات المطلوبة؟
   - **صفحات إضافية**: هل هناك صفحات أخرى ضرورية؟

3. **المحتوى النصي**:
   - العناوين الرئيسية والفرعية
   - الوصف الأساسي للمشروع
   - عرض القيمة
   - الدعوات للإجراء (CTAs)

4. **المحتوى البصري**:
   - ما هي الصور المطلوبة؟
   - هل هناك فيديو ضروري؟
   - ما هي الأيقونات أو الرسوم المطلوبة؟

5. **الميزات الأساسية**:
   - ما هي الميزات الأساسية التي يجب أن تتضمنها؟
   - ما الذي يمكن تأجيله للمرحلة التالية؟`},{title:"هيكلة Landing Page خطوة بخطوة",description:"صمم هيكل Landing Page فعال خطوة بخطوة.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. أريد إنشاء Landing Page فعالة.

ساعدني في هيكلة Landing Page خطوة بخطوة:

1. **قسم البطل (Hero Section)**:
   - العنوان الرئيسي (Headline): جذاب وواضح
   - العنوان الفرعي (Subheadline): يشرح الفائدة
   - زر الإجراء الرئيسي (Primary CTA): نص واضح
   - صورة أو فيديو: ما الذي يجب أن يعرضه؟

2. **قسم المشكلة**:
   - كيف أعرض المشكلة التي أحلها؟
   - ما هي النقاط الرئيسية التي يجب تسليط الضوء عليها؟
   - نص مقترح لهذا القسم

3. **قسم الحل**:
   - كيف أعرض حلي كأفضل إجابة؟
   - ما هي المزايا الرئيسية التي يجب إبرازها؟
   - نص مقترح

4. **قسم الفوائد**:
   - حدد 3-5 فوائد رئيسية
   - لكل فائدة: عنوان، وصف قصير، أيقونة/صورة مقترحة

5. **قسم الدليل الاجتماعي**:
   - شهادات العملاء (إن وجدت)
   - إحصائيات أو أرقام
   - شعارات الشركاء (إن وجدت)

6. **قسم الأسئلة الشائعة (FAQ)**:
   - حدد 5-7 أسئلة متكررة محتملة
   - قدم إجابات واضحة لكل سؤال

7. **قسم الدعوة النهائية (Final CTA)**:
   - دعوة أخيرة قوية
   - نص مقترح للزر

8. **التذييل (Footer)**:
   - معلومات الاتصال
   - روابط مهمة
   - روابط وسائل التواصل الاجتماعي`},{title:"كتابة العناوين والوصف وCTA",description:"اكتب عناوين جذابة ووصف مقنع ودعوات فعالة للإجراء.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. منتجي/خدمتي: [وَصْفُ العَرْض]. السعر: [السعر]. الجمهور المستهدف: [وَصْفُ الجُمْهُور].

ساعدني في كتابة:

1. **العناوين**:
   - **العنوان الرئيسي (H1)**: جذاب، واضح، يلخص الفائدة الرئيسية (5-8 كلمات)
   - **العناوين الفرعية (H2, H3)**: لكل قسم من Landing Page
   - قدم 3-5 خيارات لكل عنوان واختر الأفضل

2. **الوصف**:
   - **الوصف القصير** (2-3 جمل): يلخص المشروع والفائدة
   - **الوصف الطويل** (4-6 فقرات):
     * فقرة افتتاحية عاطفية تجذب الانتباه
     * فقرة تشرح المشكلة
     * فقرة تشرح الحل والفوائد
     * فقرة تشرح المزايا الرئيسية (5-7 نقاط)
     * فقرة معلومات عملية (السعر، التوصيل، إلخ)
     * فقرة ختامية تحفز على الإجراء

3. **الدعوات للإجراء (CTAs)**:
   - **CTA الرئيسي**: نص واضح ومباشر (مثال: "اطلب الآن"، "ابدأ مجاناً")
   - **CTA ثانوي**: نص بديل (مثال: "تعرف على المزيد")
   - **CTA في نهاية الصفحة**: دعوة نهائية قوية
   - لكل CTA: حدد اللون والموقع المناسب

4. **حجج البيع**:
   - 3-5 أسباب قوية للشراء/الاستخدام
   - لكل سبب: عنوان قصير ووصف

5. **معالجة الاعتراضات**:
   - ما هي الاعتراضات المحتملة؟
   - كيف يمكن معالجتها في النص؟
   - قدم ردود واضحة ومقنعة`}],deliverable:"رابط النسخة الأولى من الموقع المصغر مع منتج/خدمة واحدة على الأقل."}]},{day:4,title:"التسويق الرقمي العملي والنموذج الاقتصادي",description:"تعلم جذب جمهورك والتفاعل معه على وسائل التواصل مع أتمتة بسيطة، ثم ابنِ نموذجًا اقتصاديًا قويًا مع خطة عمل مالية.",icon:"Cog",color:"blue",modules:[{number:7,title:"التسويق الرقمي التطبيقي",duration:"3 ساعات",objectives:["التعرف على القنوات الرقمية المناسبة","فهم كيفية إنشاء محتوى تسويقي","التعرف على كيفية تنظيم خطة محتوى"],prompts:[{title:"اختيار القنوات الرقمية",description:"حدد القنوات الرقمية الأنسب لمشروعك في المغرب.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. جمهوري المستهدف هو [وَصْفُ جُمْهُورِكَ].

ساعدني في اختيار القنوات الرقمية المناسبة:

1. **تحليل القنوات المتاحة**:
   - حلل القنوات التالية: إنستغرام، فيسبوك، تيك توك، لينكدإن، تويتر، يوتيوب، واتساب للأعمال
   - لكل قناة:
     * نوع المحتوى الأنسب (قصص، فيديو، صور، نصوص، إلخ)
     * المزايا لنشاطي في المغرب
     * القيود أو نقاط الانتباه
     * الجمهور المستهدف على هذه القناة

2. **اختيار القنوات الأولوية**:
   - اقترح 2-3 قنوات أولوية للاستخدام الآن
   - اشرح لماذا هذه القنوات مناسبة لمشروعي
   - ما هي القنوات التي يمكن إضافتها لاحقاً؟

3. **توصيات عملية**:
   - وتيرة النشر المناسبة لكل قناة
   - النبرة والطريقة المناسبة للتواصل
   - الصيغ والأحجام المناسبة للمحتوى
   - أفضل الأوقات للنشر على كل قناة`},{title:"إنشاء منشور تسويقي باستخدام الذكاء الاصطناعي",description:"استخدم الذكاء الاصطناعي لإنشاء منشور تسويقي كامل (صورة + نص).",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. القناة المستهدفة: [إنستغرام / فيسبوك / تيك توك / إلخ].

ساعدني في إنشاء منشور تسويقي كامل:

1. **فكرة المحتوى البصري**:
   - ما هي فكرة الصورة/الفيديو المناسبة؟
   - ما هي العناصر التي يجب إبرازها؟ (المنتج، الفائدة، شهادة، قبل/بعد، إلخ)
   - **تعليمات لـ Canva AI أو أدوات التصميم**:
     * الأسلوب المطلوب (احترافي، مرح، بسيط، إلخ)
     * الألوان (متوافقة مع هوية العلامة)
     * الأجواء والمشاعر المطلوبة
     * النصوص التي يجب أن تظهر على الصورة

2. **نص المنشور**:
   - **الجملة الافتتاحية**: جذابة وقوية (سؤال، إحصائية، بيان صادم)
   - **النص الرئيسي**: 3-5 جمل واضحة ومقنعة
     * اشرح الفائدة
     * قدم معلومات قيمة
     * أضف عنصراً عاطفياً
   - **الدعوة للإجراء (CTA)**: واضحة ومباشرة
     * (مثال: "اطلب الآن"، "احجز موعدك"، "اشترك مجاناً"، "تواصل معنا")

3. **الوسوم والتفاصيل النهائية**:
   - 8-12 وسم مناسب للسوق المغربي
   - موقع الوسوم (في النص أو في التعليق الأول)
   - النص الكامل الجاهز للنسخ واللصق

4. **تحسين الأداء**:
   - نصائح لتحسين التفاعل
   - متى يجب النشر؟
   - كيف يمكن متابعة الأداء؟`},{title:"إعداد خطة محتوى لأسبوع",description:"نظم محتواك على القنوات الرقمية لمدة أسبوع كامل.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. قنواتي الرئيسية: [اذكر 2-3 قنوات].

ساعدني في إعداد خطة محتوى لأسبوع:

1. **إستراتيجية المحتوى**:
   - ما هي أهداف المحتوى لهذا الأسبوع؟ (زيادة الوعي، جذب العملاء، بناء الثقة، إلخ)
   - ما هو مزيج المحتوى؟ (تعليمي، ترويجي، ترفيهي، إلهامي)
   - ما هي المواضيع الرئيسية التي يجب تغطيتها؟

2. **تقويم المحتوى (7 أيام)**:
   - لكل يوم:
     * القناة/القنوات
     * نوع المحتوى (صورة، فيديو، قصة، إلخ)
     * الموضوع/الفكرة الرئيسية
     * الهدف (ظهور، تفاعل، بيع، بناء ثقة)
     * الوقت المقترح للنشر

3. **تفصيل 3-5 منشورات أساسية**:
   - لكل منشور:
     * فكرة المحتوى البصري
     * الجملة الافتتاحية المقترحة
     * النص الرئيسي (مختصر)
     * الدعوة للإجراء
     * الوسوم المقترحة

4. **استخدام واتساب للأعمال** (إن كان مناسباً):
   - كيف يمكن ربط المنشورات بواتساب؟ (أزرار، روابط مباشرة)
   - رسائل تلقائية مقترحة:
     * رسالة ترحيب
     * ردود سريعة للأسئلة الشائعة
     * كتالوج المنتجات/الخدمات
   - 3-5 ممارسات جيدة لاستخدام واتساب كقناة بيع مباشرة

5. **المتابعة والتحسين**:
   - ما هي المؤشرات التي يجب متابعتها؟
   - كيف يمكن تحسين المحتوى بناءً على الأداء؟`}],deliverable:"منشور كامل جاهز للنشر وتقويم محتوى لأسبوع."},{number:8,title:"النموذج الاقتصادي وخطة الأعمال",duration:"3 ساعات",objectives:["بناء نموذج اقتصادي","هيكلة خطة أعمال بسيطة","تحضير العناصر المالية الأساسية"],prompts:[{title:"ملء Business Model Canvas",description:"املأ نموذج Business Model Canvas لمشروعك.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في ملء Business Model Canvas:

**الكتل التسع لنموذج العمل:**

1. **شرائح العملاء (Customer Segments)**:
   - من هم عملائي الرئيسيون؟
   - هل هناك شرائح ثانوية؟
   - لكل شريحة: اشرح الخصائص والحاجات

2. **عرض القيمة (Value Propositions)**:
   - ما هي القيمة التي أقدمها لكل شريحة؟
   - ما هي المشاكل التي أحلها؟
   - ما هي الحاجات التي ألبيها؟
   - ما الذي يجعل عرضي فريداً؟

3. **القنوات (Channels)**:
   - كيف أصل إلى عملائي؟
   - ما هي قنوات التوزيع؟
   - كيف أتواصل معهم؟
   - كيف أقدم خدمة ما بعد البيع؟

4. **علاقات العملاء (Customer Relationships)**:
   - ما نوع العلاقة التي أريد بناءها؟
   - (شخصية، ذاتية، مجتمعية، استحواذ، احتفاظ)
   - كيف أحافظ على العلاقة؟

5. **مصادر الإيرادات (Revenue Streams)**:
   - كيف أكسب المال؟
   - ما هي مصادر الإيرادات المختلفة؟
   - ما هو نموذج التسعير؟ (بيع مباشر، اشتراك، إعلانات، إلخ)
   - كم يمكن أن أكسب من كل مصدر؟

6. **الموارد الرئيسية (Key Resources)**:
   - ما هي الموارد الأساسية التي أحتاجها؟
   - (مادية، بشرية، فكرية، مالية)
   - ما هي الموارد الأكثر أهمية؟

7. **الأنشطة الرئيسية (Key Activities)**:
   - ما هي الأنشطة الأساسية التي يجب أن أقوم بها؟
   - (الإنتاج، الحل، المنصة)
   - ما هي الأنشطة الأكثر أهمية للنجاح؟

8. **الشركاء الرئيسيون (Key Partners)**:
   - من هم شركائي الأساسيون؟
   - (الموردون، الشركاء الاستراتيجيون، التحالفات)
   - ما هي العلاقات المهمة؟

9. **هيكل التكاليف (Cost Structure)**:
   - ما هي التكاليف الرئيسية؟
   - (ثابتة، متغيرة)
   - ما هي التكاليف الأكثر أهمية؟
   - كيف يمكنني تقليل التكاليف؟

**لكل كتلة، قدم 3-5 عناصر عملية ومفصلة.**`},{title:"تحديد مصادر الدخل والتكاليف",description:"حدد مصادر الدخل والتكاليف لمشروعك بشكل واضح.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في تحديد:

**مصادر الدخل:**

1. **مصادر الإيرادات الرئيسية**:
   - ما هي مصادر الدخل المختلفة؟
   - لكل مصدر:
     * الوصف
     * كيف يعمل؟
     * كم يمكن أن يدر؟
     * ما هي نسبة المساهمة في الإيرادات الإجمالية؟

2. **نموذج التسعير**:
   - ما هو نموذج التسعير؟ (بيع مباشر، اشتراك شهري/سنوي، عمولة، إعلانات، إلخ)
   - ما هي الأسعار المقترحة؟
   - كيف قمت بتحديد هذه الأسعار؟

3. **التوقعات المالية**:
   - ما هي التوقعات للإيرادات في السنة الأولى؟
   - (سيناريو متشائم، واقعي، متفائل)

**التكاليف:**

1. **التكاليف الثابتة**:
   - قائمة بجميع التكاليف الثابتة الشهرية/السنوية
   - (إيجار، رواتب، اشتراكات، إلخ)
   - المبلغ الإجمالي للتكاليف الثابتة

2. **التكاليف المتغيرة**:
   - التكاليف التي تتغير مع حجم المبيعات
   - (تكلفة المنتج، التسويق، الشحن، إلخ)
   - التكلفة لكل وحدة

3. **التكاليف الأولية**:
   - التكاليف اللازمة للبدء
   - (معدات، تطوير، تسويق أولي، إلخ)

4. **نقطة التعادل**:
   - كم يجب أن أبيع لأغطي التكاليف؟
   - كيف أحسب نقطة التعادل؟

5. **الاستثمارات المطلوبة**:
   - ما هي الاستثمارات اللازمة؟
   - قائمة حسب الأولوية
   - التكلفة الإجمالية`},{title:"إعداد Executive Summary",description:"أنشئ ملخصاً تنفيذياً شاملاً ومؤثراً لمشروعك.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في إعداد Executive Summary (ملخص تنفيذي):

**المكونات الأساسية:**

1. **الجملة الافتتاحية**:
   - عبارة قوية تجذب الانتباه
   - تلخص المشروع في جملة واحدة

2. **المشكلة**:
   - ما هي المشكلة التي أحلها؟
   - ما مدى خطورتها؟
   - من هم المتأثرون بها؟

3. **الحل**:
   - ما هو منتجي/خدمتي؟
   - كيف يحل المشكلة؟
   - ما الذي يميزه؟

4. **السوق**:
   - ما هو حجم السوق؟
   - ما هي الفرصة المتاحة؟
   - ما هو معدل النمو المتوقع؟

5. **النموذج الاقتصادي**:
   - كيف أكسب المال؟
   - ما هي مصادر الإيرادات؟
   - ما هي التوقعات المالية؟

6. **المنافسة**:
   - من هم المنافسون الرئيسيون؟
   - ما هي ميزتي التنافسية؟
   - كيف أتميز عنهم؟

7. **الفريق**:
   - من أنا؟ (الخبرة، المهارات)
   - لماذا أنا الشخص المناسب لهذا المشروع؟
   - هل هناك فريق؟ (إن وجد)

8. **الأهداف**:
   - أين أريد أن أكون خلال سنة؟
   - أين أريد أن أكون خلال 3 سنوات؟
   - ما هي المعالم الرئيسية؟

9. **الاحتياجات**:
   - ما الذي أحتاجه للنجاح؟
   - (تمويل، شركاء، موارد، إلخ)
   - كيف سأستخدم ما أحتاجه؟

**الملخص يجب أن يكون:**
- واضحاً ومختصراً (صفحة واحدة)
- مقنعاً ومؤثراً
- شاملاً يغطي جميع النقاط الأساسية`}],deliverable:"نموذج عمل (BMC) مكتمل ومسودة خطة أعمال من 2-3 صفحات."}]},{day:5,title:"اللمسات الأخيرة والعرض",description:"حضّر عرضًا تقديميًا مقنعًا، وتدرّب على تقديم مشروعك، وحدد خطة عملك لـ 30 يومًا القادمة.",icon:"Presentation",color:"orange",modules:[{number:9,title:"إعداد عرض Pitch Deck",duration:"3 ساعات",objectives:["فهم بنية Pitch Deck","التعرف على كيفية كتابة Pitch واضح","التعرف على كيفية التحضير للأسئلة"],prompts:[{title:"هيكلة عرض الـ Pitch Deck",description:"صمم هيكل Pitch Deck شامل ومؤثر.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. ساعدني في هيكلة Pitch Deck:

**الشرائح الأساسية (10-12 شريحة):**

1. **شريحة العنوان**:
   - اسم المشروع
   - الشعار (إن وجد)
   - الشعار الفرعي (Tagline)
   - اسمك/اسم الفريق

2. **شريحة المشكلة**:
   - ما هي المشكلة التي أحلها؟
   - ما مدى خطورتها؟
   - من هم المتأثرون؟
   - لماذا هذه المشكلة مهمة الآن؟

3. **شريحة الحل**:
   - ما هو حلي الفريد؟
   - كيف يحل المشكلة؟
   - ما الذي يميزه عن الحلول الأخرى؟

4. **شريحة المنتج/الخدمة**:
   - عرض المنتج/الخدمة (صورة، شاشة، فيديو)
   - المزايا الرئيسية
   - كيف يعمل؟ (باختصار)

5. **شريحة السوق**:
   - حجم السوق (TAM, SAM, SOM)
   - الفرصة المتاحة
   - معدل النمو
   - الاتجاهات المؤثرة

6. **شريحة النموذج الاقتصادي**:
   - كيف أكسب المال؟
   - مصادر الإيرادات
   - نموذج التسعير
   - التوقعات المالية (إن وجدت)

7. **شريحة الإنجازات/التحقق**:
   - ما الذي حققته حتى الآن؟
   - (عملاء، مبيعات، شراكات، إلخ)
   - أدلة على صحة الفكرة

8. **شريحة المنافسة**:
   - من هم المنافسون الرئيسيون؟
   - كيف أتميز عنهم؟
   - ما هو تموقعي في السوق؟

9. **شريحة الفريق**:
   - من أنا/من نحن؟
   - الخبرة والمهارات
   - لماذا نحن الأشخاص المناسبون؟

10. **شريحة الطلب (The Ask)**:
    - ما الذي أطلبه؟ (تمويل، شراكة، دعم، إلخ)
    - كم أحتاج؟
    - كيف سأستخدمه؟
    - ما هي الخطوات التالية؟

**لكل شريحة:**
- عنوان واضح
- 3-5 نقاط رئيسية (bullet points)
- تصور مقترح (صورة، رسم بياني، أيقونة)
- نص مقترح للعرض الشفهي`},{title:"كتابة نص العرض التقديمي (Pitch)",description:"اكتب نصاً واضحاً ومقنعاً للعرض التقديمي.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. مدة العرض: 3 دقائق.

ساعدني في كتابة نص العرض التقديمي:

**الهيكل الزمني:**

1. **الافتتاحية** (15 ثانية):
   - قصة شخصية أو إحصائية صادمة
   - جملة تجذب الانتباه
   - الانتقال إلى المشكلة

2. **المشكلة** (30 ثانية):
   - لماذا هذه المشكلة حقيقية ومهمة؟
   - من هم المتأثرون؟
   - ما هي التكلفة الحالية للمشكلة؟
   - الانتقال إلى الحل

3. **الحل** (45 ثانية):
   - ما هو حلي؟
   - كيف يحل المشكلة؟
   - ما الذي يميزه؟
   - الانتقال إلى الاستعراض

4. **الاستعراض** (30 ثانية):
   - كيف يعمل المنتج/الخدمة؟
   - المزايا الرئيسية
   - مثال سريع
   - الانتقال إلى السوق

5. **السوق** (20 ثانية):
   - حجم السوق والفرصة
   - لماذا الآن هو الوقت المناسب؟
   - الانتقال إلى النموذج الاقتصادي

6. **النموذج الاقتصادي** (20 ثانية):
   - كيف أكسب المال؟
   - التوقعات (إن وجدت)
   - الانتقال إلى الدعوة

7. **الدعوة (The Ask)** (20 ثانية):
   - ما الذي أطلبه؟
   - لماذا أحتاجه؟
   - ما هي الخطوات التالية؟

**نصائح:**
- استخدم لغة واضحة وبسيطة
- أضف لحظات توقف للتركيز
- استخدم انتقالات سلسة بين الأقسام
- تدرب على التوقيت`},{title:"التحضير للأسئلة الصعبة والمتوقعة",description:"استعد للإجابة على الأسئلة الصعبة والمتوقعة من المستثمرين/اللجنة.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ].
نقاط ضعفي: [اذكر 2-3 نقاط ضعف رئيسية]

ساعدني في التحضير للأسئلة:

**1. أسئلة السوق:**
   - "لماذا الآن؟ لماذا لم يبدأ أحد آخر بهذا من قبل؟"
   - "أليس السوق صغيراً جداً؟"
   - "ما هو حجم السوق الحقيقي؟"
   - "كيف سينمو السوق؟"

**2. أسئلة المنافسة:**
   - "ما الذي يمنع الآخرين من نسخ فكرتك؟"
   - "لماذا نختارك بدلاً من المنافسين؟"
   - "ما هي ميزتك التنافسية المستدامة؟"
   - "ماذا لو دخل منافس كبير السوق؟"

**3. أسئلة مالية:**
   - "كيف تبرر هذا السعر؟"
   - "متى ستصبح مربحاً؟"
   - "كيف ستستخدم التمويل؟"
   - "ما هي التوقعات المالية الواقعية؟"

**4. أسئلة الفريق:**
   - "ما هي خبرتك في هذا المجال؟"
   - "هل لديك الفريق المناسب؟"
   - "ما هي المهارات الناقصة؟"

**5. أسئلة المنتج/الخدمة:**
   - "كيف تختلف عن الحلول الموجودة؟"
   - "ما هي التحديات التقنية؟"
   - "كيف ستطور المنتج؟"

**6. أسئلة فخ/صعبة:**
   - "ما هو أكبر مخاطرك؟"
   - "ما الذي يمكن أن يفشل في مشروعك؟"
   - "ماذا لو لم ينجح؟"
   - "لماذا أنت الشخص المناسب؟"

**لكل سؤال:**
- قدم إجابة واضحة ومباشرة (30-60 ثانية)
- كن صادقاً وواقعياً
- إذا كان هناك نقطة ضعف، اعترف بها واشرح كيف تتعامل معها
- استخدم أمثلة وأدلة لدعم إجاباتك`}],deliverable:"عرض تقديمي من 5-7 شرائح جاهز للتقديم."},{number:10,title:"العرض النهائي وخطة العمل",duration:"3 ساعات",objectives:["فهم كيفية تقديم مشروع بشكل منظم","التعرف على كيفية إعداد خطة عمل قصيرة المدى"],prompts:[{title:"إنشاء خطة عمل لمدة 30 يومًا",description:"حدد الإجراءات للشهر القادم.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ].
وضعي الحالي: [أَيْنَ وَصَلْت]
هدف 30 يومًا: [مَا تُرِيدُ تَحْقِيقَه]

أنشئ خطة عمل لمدة 30 يومًا:

**الأسبوع 1: الأساسيات**
- 3 إجراءات ذات أولوية مع الوقت التقديري

**الأسبوع 2: الإطلاق**
- 3 إجراءات ذات أولوية مع مؤشرات

**الأسبوع 3: الاكتساب**
- 3 إجراءات ذات أولوية مع ميزانية

**الأسبوع 4: التحسين**
- 3 إجراءات ذات أولوية مع مؤشرات أداء

**معالم رئيسية**: 3 أهداف قابلة للقياس
**خطة بديلة**: إذا لم تتحقق النتائج`},{title:"تحديد الموارد والدعم المتاح",description:"اكتشف المساعدات المتوفرة في المغرب.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ]. مقري في [مَدِينَتُكَ] بالمغرب.

حدد الموارد المتاحة:

1. **برامج المواكبة**:
   - حاضنات في المغرب
   - مسرّعات
   - برامج حكومية

2. **التمويل**:
   - منح
   - مسابقات وجوائز
   - خيارات تمويل

3. **التكوين المستمر**:
   - دورات مجانية على الإنترنت
   - شهادات مفيدة

4. **الشبكات**:
   - جمعيات رواد الأعمال
   - مجموعات فيسبوك/لينكدإن
   - لقاءات

5. **مرشدون محتملون**:
   - أين تجدهم
   - كيف تتواصل معهم`},{title:"تحديد مؤشرات النجاح (KPIs)",description:"حدد مؤشرات التقدم.",prompt:`مشروعي هو [وَصْفُ مَشْرُوعِكَ].
هدفي خلال 6 أشهر: [هدفك]

حدد مؤشرات الأداء:

1. **مؤشرات التحقق** (أشهر 1-3):
   - مقاييس للتحقق من الاهتمام
   - أهداف رقمية واقعية

2. **مؤشرات النمو** (أشهر 3-6):
   - مقاييس الجرّ
   - أهداف رقمية

3. **المؤشرات المالية**:
   - الإيرادات، التكاليف، الربحية

4. **مؤشرات العملاء**:
   - الاستحواذ، الاحتفاظ، الرضا

5. **لوحة القيادة**:
   - 5 مقاييس تتابع أسبوعيًا
   - تنسيق تقرير مقترح`}],deliverable:"عرض نهائي مقدم وخطة عمل شخصية لـ 30 يومًا."}]}],a0=[{day:1,title:"Foundations of Entrepreneurship in the AI Era",description:"Discover digital entrepreneurship opportunities in Morocco, demystify generative AI, and formalize your project idea with a clear value proposition.",icon:"Rocket",color:"gold",modules:[{number:1,title:"The Digital Entrepreneur and Their New Ally, AI",duration:"3h",objectives:["Understand digital entrepreneurship opportunities in Morocco","Demystify generative AI and its potential for small businesses","Get inspired by local success stories"],prompts:[{title:"Analyze the digital market in your sector",description:"Use this prompt to understand market opportunities in Morocco.",prompt:`Act as a strategy consultant for the Moroccan market. My project is in the [YOUR SECTOR] sector.

Provide me with a concise analysis including:
1. Key e-commerce figures in this sector in Morocco
2. Moroccan consumer expectations
3. Most popular online sales platforms for this type of product/service
4. Opportunities and challenges specific to this market`},{title:"Understanding generative AI simply",description:"This prompt helps you understand AI with simple analogies.",prompt:`Explain to me what generative AI is as if I were a craftsman who has never used complex technology.

My field of activity is: [YOUR DOMAIN]

Use a simple analogy related to my sector. Show me 3 concrete examples of how AI can help me:
1. Find a name or develop my brand identity
2. Create marketing content (descriptions, posts, etc.)
3. Improve my customer service or operations`},{title:"Get inspired by local successes",description:"Discover Moroccan companies that have succeeded online.",prompt:`Identify 3 Moroccan companies (or operating successfully in Morocco) in the [YOUR SECTOR] sector that have a strong online presence.

For each, describe:
1. Their history and journey
2. What makes them unique in the market
3. How they communicate with their customers online
4. Lessons I can learn for my own project`}],deliverable:"A simple sentence describing your project or idea, including what you offer and to whom."},{number:2,title:"Project Discovery and Formalization",duration:"3h",objectives:["Clarify and structure your project idea","Use AI as a brainstorming assistant","Define a first value proposition"],prompts:[{title:"Complete brainstorming with AI",description:"Explore all facets of your project.",prompt:`Act as a branding and marketing expert. My project is [DESCRIBE YOUR PROJECT IN 2-3 SENTENCES].

Help me brainstorm on the following points:
1. **Brand names:** Suggest 5 creative and memorable names
2. **Slogans:** Generate 3 slogans that capture the essence of my project
3. **Marketing angles:** Suggest 3 distinct marketing angles
4. **Brand values:** Identify 3 fundamental values`},{title:"Define your Value Proposition",description:"Create a clear and impactful value proposition.",prompt:`Based on my project [DESCRIBE YOUR PROJECT], help me formulate a clear value proposition:

- **What?** (The product/service I sell)
- **For whom?** (My ideal target audience)
- **Why?** (The unique benefit)
- **How?** (What differentiates me)

Combine these elements into a powerful sentence.`},{title:"Create a complete project concept",description:"Generate a structured document presenting your concept.",prompt:`Help me create a concept document for my project: [DESCRIBE YOUR PROJECT]

The document must include:
1. **Project Name** and explanation
2. **Concept:** Description in 3-4 sentences
3. **Value Proposition:** A powerful sentence
4. **Flagship Products/Services:** List of 3 main offerings
5. **Key Message:** The main slogan`}],deliverable:"A one-page document describing your project concept and value proposition."}]},{day:2,title:"From Idea to Market",description:"Conduct a simplified market study with AI, identify your target audience, and validate your idea with a unique positioning strategy.",icon:"Target",color:"emerald",modules:[{number:3,title:"Simplified Market Study with AI",duration:"3h",objectives:["Understand the importance of market research","Use AI tools to analyze trends","Identify your target audience (persona)"],prompts:[{title:"Research market trends",description:"Identify current trends in your sector.",prompt:`Act as a market analyst specialized in [YOUR SECTOR] in Morocco.

Provide me with a trend analysis including:
1. The 5 major trends shaping this market
2. Emerging purchasing behaviors
3. Technological innovations impacting the sector
4. Niche opportunities still underutilized
5. Forecasts for the next 2-3 years`},{title:"Analyze your competitors (SWOT)",description:"Identify and analyze your main competitors.",prompt:`I'm launching a project in [YOUR SECTOR]. Help me analyze the competition.

1. Identify 3 potential direct competitors in Morocco
2. For each competitor, perform a SWOT analysis:
   - **Strengths:** What they do well
   - **Weaknesses:** Their weak points
   - **Opportunities:** What I could do better
   - **Threats:** The risks they represent

3. Conclude with 3 strategic recommendations`},{title:"Create your customer persona",description:"Define the profile of your ideal customer.",prompt:`My project is [DESCRIBE YOUR PROJECT]. Help me create a detailed persona:

1. **Identity:** First name, age, situation, profession
2. **Demographics:** Income, education, lifestyle
3. **Psychographics:** Values, interests
4. **Purchase behavior:** Where and how does he buy?
5. **Pain points:** What problems is he trying to solve?
6. **Potential objections:** Why might he hesitate?
7. **Resonating message:** What message would attract him?`}],deliverable:"A persona card and a list of 3 competitors with SWOT analysis."},{number:4,title:"Idea Validation and Positioning Strategy",duration:"3h",objectives:["Confront your idea with market reality","Define a unique positioning","Refine your value proposition"],prompts:[{title:"Create a validation survey",description:"Prepare questions to test market interest.",prompt:`My project is [DESCRIBE YOUR PROJECT]. I want to create a validation survey.

Generate a 10-question questionnaire to:
1. Validate that the problem really exists
2. Understand current solutions
3. Assess interest in my solution
4. Determine acceptable price
5. Identify priority features

For each question, indicate the type and why it's important.`},{title:"SWOT analysis of your project",description:"Evaluate strengths, weaknesses, opportunities, and threats.",prompt:`Perform a complete SWOT analysis for my project: [DESCRIBE YOUR PROJECT]

Context:
- My experience: [YOUR BACKGROUND]
- My resources: [BUDGET, TIME, TEAM]
- My target market: [YOUR TARGET]

For each category, identify at least 4 elements with explanation.

Conclude with recommendations to capitalize on strengths and mitigate weaknesses.`},{title:"Define your unique positioning",description:"Create a differentiating positioning statement.",prompt:`My project is [DESCRIBE YOUR PROJECT]. My competitors are [LIST 2-3 COMPETITORS].

Help me define a unique positioning:

1. Identify 3 possible differentiation axes
2. Choose the most relevant positioning
3. Formulate a statement: "For [target], [name] is the [category] that [benefit] because [reason]"
4. Suggest how to communicate this positioning`}],deliverable:"A SWOT analysis and final value proposition with positioning statement."}]},{day:3,title:"Brand Creation and Online Presence",description:"Create your brand identity, develop your content strategy, and launch your first website or landing page.",icon:"Palette",color:"purple",modules:[{number:5,title:"Brand Identity and Content Marketing",duration:"3h",objectives:["Create a coherent visual identity","Define your brand's key messages","Generate content ideas"],prompts:[{title:"Create your visual identity",description:"Define the visual elements of your brand.",prompt:`My project is [DESCRIBE YOUR PROJECT]. My target is [YOUR PERSONA].

Help me define my visual identity:

1. **Color palette:** 3-4 colors with hex codes and meaning
2. **Typography:** 2 recommended fonts (headings and text)
3. **Visual style:** Modern, traditional, minimalist, etc.
4. **Graphic elements:** Patterns, recurring icons
5. **Mood board:** 5 images representing my brand's universe`},{title:"Define your key messages",description:"Create the fundamental messages of your communication.",prompt:`My project is [DESCRIBE YOUR PROJECT].

Help me define my key messages:

1. **Tagline:** A short phrase (max 7 words)
2. **Elevator pitch:** 30-second presentation
3. **Brand story:** A storytelling paragraph
4. **3 key messages:** What customers should remember
5. **Voice tone:** How my brand expresses itself
6. **Words to use:** 10 words that define my brand
7. **Words to avoid:** 5 words to never use`},{title:"Plan your content",description:"Create a content calendar for your networks.",prompt:`My project is [DESCRIBE YOUR PROJECT]. I want to be present on [YOUR NETWORKS].

Create a content calendar for 2 weeks:

1. **Overall strategy:** Objectives and themes
2. **Content mix:** Distribution (educational, promotional, entertaining)
3. **14 post ideas** with:
   - Content type
   - Subject/theme
   - Hook
   - Call to action
   - Hashtags (5-10)
4. **Best times** to publish
5. **KPIs** to track`}],deliverable:"A logo, simple brand guidelines, key messages, and a mini content calendar."},{number:6,title:"Creating a Mini E-commerce Site/Showcase Site",duration:"3h",objectives:["Understand the basics of a website","Create an effective landing page","Launch your first product/service online"],prompts:[{title:"Structure your landing page",description:"Define the optimal structure of your page.",prompt:`My project is [DESCRIBE YOUR PROJECT]. I want to create an effective landing page.

Help me structure my page with:

1. **Hero Section:** Title, subtitle, CTA
2. **Problem Section:** How to present the problem
3. **Solution Section:** My solution as THE answer
4. **Benefits Section:** 3-5 key benefits
5. **Social Proof Section:** Testimonials/proof
6. **FAQ Section:** 5 frequent questions
7. **Final CTA Section:** Last call to action

For each section, provide the exact text.`},{title:"Write product descriptions",description:"Create descriptions that convert.",prompt:`My product/service is [DESCRIBE YOUR OFFER]. Price: [PRICE]. Target: [PERSONA].

Write a complete description:

1. **Title:** Catchy and descriptive
2. **Short description:** 2-3 sentences
3. **Long description:**
   - Emotional hook
   - Features (5-7 points)
   - Benefits (5-7 points)
   - Practical information
4. **Sales arguments:** 3 reasons to buy
5. **Handled objections:** Responses to hesitations`},{title:"Optimize for conversions",description:"Improve your site to maximize sales.",prompt:`I'm launching a site for [DESCRIBE YOUR PROJECT].

Give me a checklist to optimize conversions:

1. **Trust elements** to include
2. **Mobile optimization:** Key points
3. **Loading speed:** Best practices
4. **User journey:** Steps to purchase
5. **Forms:** How to optimize them
6. **CTA buttons:** Colors, texts, placements
7. **Images:** Types and required quality
8. **Payment:** Options adapted to Morocco
9. **Delivery:** How to present options
10. **Tracking:** Analytics tools to install`}],deliverable:"The link to a first version of the mini-site with at least one product/service."}]},{day:4,title:"Practical Digital Marketing and Economic Model",description:"Learn to attract and engage your audience on social media while setting up simple automations, then build a solid economic model with a structured business plan.",icon:"Cog",color:"blue",modules:[{number:7,title:"Practical Digital Marketing - Attract and Engage Your Audience",duration:"3h",objectives:["Understand the main digital marketing channels (Instagram, Facebook, TikTok, WhatsApp)","Create an engaging post (visual + text) using AI","Plan a week of content for your social networks"],prompts:[{title:"Choose your digital marketing channels",description:"Identify the most relevant social networks for your activity in Morocco.",prompt:`My project is [DESCRIBE YOUR PROJECT]. My target audience is [DESCRIBE YOUR TARGET].

Analyze the following digital marketing channels for my project: Instagram, Facebook, TikTok, WhatsApp Business.

1. For each channel, indicate:
   - The most suitable content type (stories, short videos, carousels, statuses, etc.)
   - Advantages for my activity in Morocco
   - Limitations or points of vigilance

2. Suggest 2 to 3 priority channels to use now and explain why.

3. Give me concrete recommendations to optimize my presence on these channels (publication frequency, tone, formats).`},{title:"Create an engaging post (visual + text) with AI",description:"Create a complete post for social networks using Canva AI and ChatGPT.",prompt:`My project is [DESCRIBE YOUR PROJECT]. The target network is [INSTAGRAM / FACEBOOK / TIKTOK].

Help me create a complete post (visual + text):

1. **Visual concept:**
   - Visual idea adapted to my target
   - Elements to highlight (product, benefit, testimonial, before/after, etc.)
   - Instructions for Canva AI (style, colors, atmosphere)

2. **Post text:**
   - A strong hook to capture attention
   - Clear main text (3 to 5 sentences)
   - Appropriate call to action (comment, share, message on WhatsApp, buy, etc.)

3. **Hashtags and final caption:**
   - 8 to 12 relevant hashtags for the Moroccan market
   - Complete caption ready to copy/paste under the visual.`},{title:"Plan a week of content and use WhatsApp Business",description:"Organize your publications for a week and integrate WhatsApp Business as a direct sales channel.",prompt:`My project is [DESCRIBE YOUR PROJECT]. My main networks are [LIST 2 TO 3 NETWORKS].

Help me plan my content for a week:

1. **Simple editorial calendar (7 days):**
   - For each day: platform, content type, post theme, objective (visibility, engagement, sales, trust).

2. **Detail of 3 key publications** for the week:
   - Visual idea
   - Proposed hook
   - Call to action

3. **Using WhatsApp Business:**
   - How to connect my posts to WhatsApp (buttons, links, pre-written messages)
   - Automatic message ideas (welcome, quick replies, catalog)
   - 3 best practices for using WhatsApp Business as a direct sales tool.`}],deliverable:"A complete post ready to publish and a content calendar for a week."},{number:8,title:"Economic Model and Business Plan",duration:"3h",objectives:["Build your economic model","Structure a simple business plan","Prepare key financial elements"],prompts:[{title:"Fill out the Business Model Canvas",description:"Structure your economic model on one page.",prompt:`My project is [DESCRIBE YOUR PROJECT].

Help me fill out the 9 blocks of the Business Model Canvas:

1. **Customer segments:** Who are my customers?
2. **Value proposition:** What value do I bring?
3. **Channels:** How do I reach my customers?
4. **Customer relationships:** What type of relationship?
5. **Revenue streams:** How do I make money?
6. **Key resources:** What do I need?
7. **Key activities:** What do I do daily?
8. **Key partners:** Who do I collaborate with?
9. **Cost structure:** What are my costs?

For each block, provide 3-5 concrete elements.`},{title:"Develop your financial projections",description:"Create realistic financial forecasts.",prompt:`My project is [DESCRIBE YOUR PROJECT].
Price: [YOUR PRICES]
Estimated costs: [YOUR COSTS]
Startup budget: [YOUR BUDGET]

Help me create projections for 12 months:

1. **Sales assumptions:** Pessimistic, realistic, optimistic
2. **Monthly fixed costs:** Detailed list
3. **Variable costs:** Per unit sold
4. **Break-even point:** How much to sell to be profitable?
5. **Cash flow table:** Month by month
6. **Required investments:** Prioritized list
7. **Financial KPIs** to track`},{title:"Write your executive summary",description:"Create an impactful executive summary.",prompt:`My project is [DESCRIBE YOUR PROJECT].

Write a 1-page executive summary:

1. **Hook:** A sentence that captures attention
2. **The problem:** What problem I solve
3. **The solution:** My product/service
4. **The market:** Size and opportunity
5. **The economic model:** How I make money
6. **The competition:** My competitive advantage
7. **The team:** Why I'm the right person
8. **The objectives:** Where I want to be in 1 year, 3 years
9. **The needs:** What I need to succeed`}],deliverable:"A completed Business Model Canvas and a 2-3 page business plan draft."}]},{day:5,title:"Finalization and Pitch",description:"Prepare a convincing pitch deck, practice presenting your project, and define your action plan for the next 30 days.",icon:"Presentation",color:"orange",modules:[{number:9,title:"Pitch Deck Preparation",duration:"3h",objectives:["Understand the structure of a pitch deck","Create the key slides","Practice presenting clearly"],prompts:[{title:"Structure your pitch deck",description:"Create the 10 essential slides.",prompt:`My project is [DESCRIBE YOUR PROJECT].

Help me create a 10-slide pitch deck:

1. **Title:** Name, tagline, logo
2. **Problem:** The problem I solve
3. **Solution:** My unique solution
4. **Product:** Demonstration/visual
5. **Market:** Size and opportunity
6. **Economic model:** How I make money
7. **Traction:** Validation proofs
8. **Competition:** My positioning
9. **Team:** Why us
10. **Ask:** What I'm asking for

For each slide: title, bullet points, suggested visual.`},{title:"Write your pitch script",description:"Prepare what you're going to say (3 minutes).",prompt:`My project is [DESCRIBE YOUR PROJECT]. My pitch should last 3 minutes.

Write a script including:

1. **Hook** (15 sec): Story or statistic
2. **Problem** (30 sec): Why it's a real problem
3. **Solution** (45 sec): How I solve it
4. **Demonstration** (30 sec): How it works
5. **Market** (20 sec): Business opportunity
6. **Model** (20 sec): How I make money
7. **Call to action** (20 sec): What I'm asking for

Include transitions and pause moments.`},{title:"Prepare for difficult questions",description:"Anticipate questions from the jury/investors.",prompt:`My project is [DESCRIBE YOUR PROJECT].
Weak points: [YOUR WEAKNESSES]

Prepare answers to difficult questions:

1. **Market questions:**
   - "Why now?"
   - "Isn't the market too small?"

2. **Competition questions:**
   - "What prevents others from copying you?"
   - "Why choose you?"

3. **Financial questions:**
   - "How do you justify this price?"
   - "When will you be profitable?"

4. **Team questions:**
   - "What's your experience?"

5. **Trap questions:**
   - "What's your biggest risk?"

For each question, a maximum 30-second answer.`}],deliverable:"A 5-7 slide pitch deck ready to present."},{number:10,title:"Final Pitch and Next Steps",duration:"3h",objectives:["Present your project to an audience","Receive constructive feedback","Define an action plan for the future"],prompts:[{title:"Create your 30-day action plan",description:"Define actions for the next month.",prompt:`My project is [DESCRIBE YOUR PROJECT].
Current state: [WHERE I AM]
30-day goal: [WHAT I WANT TO ACCOMPLISH]

Create an action plan for 30 days:

**Week 1: Foundations**
- 3 priority actions with estimated time

**Week 2: Launch**
- 3 priority actions with metrics

**Week 3: Acquisition**
- 3 priority actions with budget

**Week 4: Optimization**
- 3 priority actions with KPIs

**Key milestones:** 3 measurable objectives
**Plan B:** If results aren't there`},{title:"Identify your resources and support",description:"Find available help in Morocco.",prompt:`My project is [DESCRIBE YOUR PROJECT]. I'm based in [YOUR CITY] in Morocco.

Identify available resources:

1. **Support programs:**
   - Incubators in Morocco
   - Accelerators
   - Government programs

2. **Funding:**
   - Grants
   - Competitions and prizes
   - Funding options

3. **Continuing education:**
   - Free online courses
   - Useful certifications

4. **Networks:**
   - Entrepreneur associations
   - Facebook/LinkedIn groups
   - Meetups

5. **Potential mentors:**
   - Where to find them
   - How to approach them`},{title:"Define your success KPIs",description:"Establish progression indicators.",prompt:`My project is [DESCRIBE YOUR PROJECT].
6-month goal: [YOUR GOAL]

Define my KPIs:

1. **Validation KPIs** (months 1-3):
   - Metrics to validate interest
   - Realistic numerical objectives

2. **Growth KPIs** (months 3-6):
   - Traction metrics
   - Numerical objectives

3. **Financial KPIs:**
   - Revenue, costs, profitability

4. **Customer KPIs:**
   - Acquisition, retention, satisfaction

5. **Dashboard:**
   - 5 metrics to track weekly
   - Suggested reporting format`}],deliverable:"Final pitch presented and a personal action plan for the next 30 days."}]}],Ud={Rocket:y.jsx(Kh,{className:"w-8 h-8 text-white"}),Target:y.jsx(ms,{className:"w-8 h-8 text-white"}),Palette:y.jsx(Qh,{className:"w-8 h-8 text-white"}),Cog:y.jsx(Dh,{className:"w-8 h-8 text-white"}),Presentation:y.jsx(Xh,{className:"w-8 h-8 text-white"})},El={gold:{bg:"bg-[#c87433]",text:"text-[#c87433]",light:"bg-[#c87433]/20",gradient:"from-[#c87433] to-[#9b5e2e]"},emerald:{bg:"bg-[#c87433]",text:"text-[#c87433]",light:"bg-[#c87433]/20",gradient:"from-[#c87433] to-[#9b5e2e]"},purple:{bg:"bg-[#c87433]",text:"text-[#c87433]",light:"bg-[#c87433]/20",gradient:"from-[#c87433] to-[#9b5e2e]"},blue:{bg:"bg-[#c87433]",text:"text-[#c87433]",light:"bg-[#c87433]/20",gradient:"from-[#c87433] to-[#9b5e2e]"},orange:{bg:"bg-[#c87433]",text:"text-[#c87433]",light:"bg-[#c87433]/20",gradient:"from-[#c87433] to-[#9b5e2e]"}},n0={en:{moduleLabel:"Module",objectivesTitle:"Learning Objectives",practicalPromptsTitle:"Practical Prompts",deliverableTitle:"Expected Deliverable",backToProgram:"Back to program",dayLabel:"Day",footerText:'Guide created as part of the "AI-Augmented Digital Entrepreneurship" training program',programTag:"Complete Training Program - 5 Days",heroTitle:"Digital Entrepreneurship",heroHighlight:"Augmented by AI",heroSubtitle:"A complete program to transform your idea into a viable project. Learn to use AI as your ally to create, validate, and launch your digital business in Morocco.",metrics:{hours:"30 hours of training",modules:"10 practical modules",levels:"All levels"},partnerText:"In partnership with",aboutTitle:"About This Guide",aboutText:"This interactive guide accompanies entrepreneurs, with or without existing projects, in creating a digitized and AI-augmented commercial activity. The approach is pragmatic, non-elitist, and culturally adapted to the Moroccan context.",features:[{title:"Ready-to-Use Prompts",description:"Optimized prompts you can copy and use directly with ChatGPT or Gemini"},{title:"Practical Approach",description:"Each module produces a concrete deliverable you can use for your project"},{title:"Adapted to Morocco",description:"Content specifically designed for the Moroccan entrepreneurial context"}],programTitle:"Training Program",programDescription:"Click on a day to access detailed modules and prompts",ctaTitle:"Ready to Start?",ctaText:"Select a day above to access modules and prompts. Use them with ChatGPT or Gemini to transform your idea into a concrete project.",openChatgpt:"Open ChatGPT",openGemini:"Open Gemini"},fr:{moduleLabel:"Module",objectivesTitle:"Objectifs Pédagogiques",practicalPromptsTitle:"Prompts Pratiques",deliverableTitle:"Livrable Attendu",backToProgram:"Retour au programme",dayLabel:"Jour",footerText:`Guide créé dans le cadre de la formation "Entrepreneuriat Digital Augmenté par l'IA"`,programTag:"",heroTitle:"Entrepreneuriat Digital",heroHighlight:"Augmenté par l'IA",heroSubtitle:"Un programme complet pour transformer votre idée en projet viable. Apprenez à utiliser l'IA comme votre allié pour créer, valider et lancer votre entreprise digitale au Maroc.",metrics:{hours:"",modules:"10 modules pratiques",levels:"Tous niveaux"},partnerText:"En partenariat avec",aboutTitle:"À Propos de ce Guide",aboutText:"Ce guide interactif accompagne les entrepreneurs, avec ou sans projet préexistant, dans la création d'une activité commerciale digitalisée et augmentée par l'intelligence artificielle. L'approche est pragmatique, non-élitiste et culturellement adaptée au contexte marocain.",features:[{title:"Prompts Prêts à l'Emploi",description:"Des prompts optimisés que vous pouvez copier et utiliser directement avec ChatGPT ou Gemini"},{title:"Approche Pratique",description:"Chaque module produit un livrable concret que vous pourrez utiliser pour votre projet"},{title:"Adapté au Maroc",description:"Contenu spécifiquement conçu pour le contexte entrepreneurial marocain"}],programTitle:"Programme de Formation",programDescription:"Cliquez sur un jour pour accéder aux modules et prompts détaillés",ctaTitle:"Prêt à Commencer ?",ctaText:"Sélectionnez un jour ci-dessus pour accéder aux modules et prompts. Utilisez-les avec ChatGPT ou Gemini pour transformer votre idée en projet concret.",openChatgpt:"Ouvrir ChatGPT",openGemini:"Ouvrir Gemini"},ar:{moduleLabel:"الوحدة",objectivesTitle:"الأهداف التعليمية",practicalPromptsTitle:"برومبتات عملية",deliverableTitle:"المخرجات المتوقعة",backToProgram:"العودة إلى البرنامج",dayLabel:"اليوم",footerText:'دليل أُعد في إطار تكوين "ريادة الأعمال الرقمية المدعومة بالذكاء الاصطناعي"',programTag:"برنامج تكوين متكامل - 5 أيام",heroTitle:"ريادة الأعمال الرقمية",heroHighlight:"مدعومة بالذكاء الاصطناعي",heroSubtitle:"برنامج متكامل لتحويل فكرتك إلى مشروع قابل للحياة. تعلّم كيف تجعل الذكاء الاصطناعي حليفك لابتكار وإثبات وإطلاق مشروعك الرقمي في المغرب.",metrics:{hours:"30 ساعة تكوين",modules:"10 وحدات تطبيقية",levels:"مناسب لكل المستويات"},partnerText:"بشراكة مع",aboutTitle:"حول هذا الدليل",aboutText:"يرافق هذا الدليل التفاعلي رواد الأعمال، مع أو بدون مشروع مسبق، في إنشاء نشاط تجاري رقمي مدعوم بالذكاء الاصطناعي. المنهج عملي وغير نخبوي ومتوافق مع السياق المغربي.",features:[{title:"برومبتات جاهزة للاستخدام",description:"برومبتات محسّنة يمكنك نسخها واستخدامها مباشرة مع ChatGPT أو Gemini"},{title:"منهج تطبيقي",description:"كل وحدة تنتج مخرجًا عمليًا يمكنك استخدامه فورًا في مشروعك"},{title:"مُلاءم للمغرب",description:"محتوى مصمم خصيصًا للسياق الريادي المغربي"}],programTitle:"برنامج التكوين",programDescription:"اضغط على يوم للاطلاع على الوحدات والبرومبتات بالتفصيل",ctaTitle:"جاهز للانطلاق؟",ctaText:"اختر يومًا أعلاه للاطلاع على الوحدات والبرومبتات. استخدمها مع ChatGPT أو Gemini لتحويل فكرتك إلى مشروع ملموس.",openChatgpt:"افتح ChatGPT",openGemini:"افتح Gemini"}};function qd({language:x,onChange:U}){const M=document.documentElement.classList.contains("dark"),d=M?"text-white":"text-gray-900",R=M?"bg-white/10":"bg-gray-100",_="bg-[#c87433]",X=M?"border-white/20":"border-gray-300";return y.jsxs("div",{className:"flex items-center justify-end gap-2 mb-4",children:[y.jsx("button",{onClick:()=>U("en"),className:`px-3 py-1 rounded-lg text-sm font-medium border transition-colors ${x==="en"?`${_} text-white border-[#c87433]`:`${R} ${d} ${X} hover:opacity-80`}`,"aria-label":"Switch to English",children:"English"}),y.jsx("button",{onClick:()=>U("fr"),className:`px-3 py-1 rounded-lg text-sm font-medium border transition-colors ${x==="fr"?`${_} text-white border-[#c87433]`:`${R} ${d} ${X} hover:opacity-80`}`,"aria-label":"Basculer en français",children:"Français"}),y.jsx("button",{onClick:()=>U("ar"),className:`px-3 py-1 rounded-lg text-sm font-medium border transition-colors ${x==="ar"?`${_} text-white border-[#c87433]`:`${R} ${d} ${X} hover:opacity-80`}`,"aria-label":"Switch to Arabic",children:"العربية"})]})}function Hd({theme:x,onChange:U}){const M=x==="dark";return y.jsx("button",{onClick:()=>U(M?"light":"dark"),className:`p-2 rounded-lg border transition-colors ${M?"bg-white/10 text-white border-white/20 hover:bg-white/20":"bg-gray-100 text-gray-900 border-gray-300 hover:bg-gray-200"}`,"aria-label":M?"Switch to light mode":"Switch to dark mode",children:M?y.jsx(Fh,{className:"w-5 h-5"}):y.jsx(Vh,{className:"w-5 h-5"})})}function i0({prompt:x,color:U,isDark:M=!0}){const[d,R]=gt.useState(!1),[_,X]=gt.useState(!1),$=El[U]||El.gold,O=()=>{navigator.clipboard.writeText(x.prompt),R(!0),setTimeout(()=>R(!1),2e3)};return y.jsxs("div",{className:`${M?"bg-[#1f1f1f] border-[#c87433]/30 hover:border-[#c87433]/50":"bg-white border-gray-300 hover:border-[#c87433] shadow-md hover:shadow-lg"} rounded-xl border overflow-hidden transition-all duration-300`,children:[y.jsxs("div",{className:`p-5 cursor-pointer flex items-center justify-between transition-colors ${M?"bg-[#c87433]/10 hover:bg-[#c87433]/15":"bg-gradient-to-r from-[#c87433]/5 to-[#c87433]/10 hover:from-[#c87433]/10 hover:to-[#c87433]/15"}`,onClick:()=>X(!_),children:[y.jsxs("div",{className:"flex items-center gap-3",children:[y.jsx("div",{className:`w-10 h-10 rounded-full ${$.bg} flex items-center justify-center shadow-md`,children:y.jsx(_d,{className:"w-5 h-5 text-white"})}),y.jsx("h4",{className:`font-semibold ${M?"text-white":"text-gray-900"}`,children:x.title})]}),y.jsx(Rd,{className:`w-5 h-5 text-[#c87433] transition-transform duration-300 ${_?"rotate-180":""}`})]}),_&&y.jsxs("div",{className:`p-5 border-t ${M?"border-[#c87433]/30 bg-[#1f1f1f]":"border-gray-200 bg-gray-50"}`,children:[y.jsx("p",{className:`mb-4 text-sm ${M?"text-white/80":"text-gray-700"}`,children:x.description}),y.jsxs("div",{className:"relative",children:[y.jsx("pre",{className:`text-sm leading-relaxed whitespace-pre-wrap rounded-lg p-4 border shadow-inner ${M?"text-white/90 bg-[#121212] border-[#c87433]/20":"text-gray-800 bg-gray-900 border-gray-700"}`,children:y.jsx("code",{className:M?"text-white/90":"text-gray-100",children:x.prompt})}),y.jsx("button",{onClick:b=>{b.stopPropagation(),O()},className:`absolute top-3 right-3 p-2 rounded-lg ${$.bg} hover:opacity-90 text-white transition-colors shadow-lg`,title:"Copier le prompt",children:d?y.jsx(Mh,{className:"w-4 h-4"}):y.jsx(_h,{className:"w-4 h-4"})})]})]})]})}function u0({module:x,color:U,labels:M,isArabic:d,isDark:R=!0}){const _=El[U]||El.gold;return y.jsxs("section",{className:`py-12 ${d?"text-right":""}`,id:`module-${x.number}`,children:[y.jsxs("div",{className:"flex items-center gap-4 mb-8",children:[y.jsx("div",{className:`w-14 h-14 rounded-2xl bg-gradient-to-br ${_.gradient} flex items-center justify-center shadow-lg`,children:y.jsx("span",{className:"text-white font-bold text-xl",children:x.number})}),y.jsxs("div",{children:[y.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[y.jsxs("span",{className:"text-[#c87433] font-medium text-sm uppercase tracking-wider",children:[M.moduleLabel," ",x.number]}),y.jsx("span",{className:R?"text-white/40":"text-gray-400",children:"•"}),y.jsxs("span",{className:`text-sm flex items-center gap-1 ${R?"text-white/70":"text-gray-600"}`,children:[y.jsx(Dd,{className:"w-4 h-4"})," ",x.duration]})]}),y.jsx("h2",{className:`text-xl md:text-2xl font-bold ${R?"text-white":"text-gray-900"}`,children:x.title})]})]}),y.jsxs("div",{className:`${R?"bg-[#c87433]/10 border-[#c87433]/30":"bg-[#c87433]/5 border-[#c87433]/20"} rounded-xl p-6 mb-8 border`,children:[y.jsxs("h3",{className:`font-semibold mb-3 flex items-center gap-2 ${R?"text-white":"text-gray-900"}`,children:[y.jsx(ms,{className:"w-5 h-5 text-[#c87433]"}),M.objectivesTitle]}),y.jsx("ul",{className:"space-y-2",children:x.objectives.map((X,$)=>y.jsxs("li",{className:`flex items-start gap-2 ${R?"text-white/80":"text-gray-700"}`,children:[y.jsx(Wh,{className:"w-4 h-4 text-[#c87433] mt-1 flex-shrink-0"}),y.jsx("span",{children:X})]},$))})]}),y.jsxs("div",{className:"space-y-4 mb-8",children:[y.jsxs("h3",{className:`text-lg font-semibold flex items-center gap-2 ${R?"text-white":"text-gray-900"}`,children:[y.jsx(Nd,{className:"w-5 h-5 text-[#c87433]"}),M.practicalPromptsTitle]}),x.prompts.map((X,$)=>y.jsx(i0,{prompt:X,color:U,isDark:R},$))]}),y.jsxs("div",{className:`bg-gradient-to-r ${_.gradient} rounded-xl p-6 text-white`,children:[y.jsxs("h3",{className:"font-semibold mb-2 flex items-center gap-2",children:[y.jsx(qh,{className:"w-5 h-5"}),M.deliverableTitle]}),y.jsx("p",{className:"text-white/90",children:x.deliverable})]})]})}function c0({day:x,onBack:U,language:M,strings:d,onLanguageChange:R,theme:_,onThemeChange:X}){const $=El[x.color]||El.gold,O=M==="ar",b=_==="dark";return y.jsxs("div",{className:`min-h-screen ${b?"bg-[#111111]":"bg-gray-50"}`,dir:O?"rtl":"ltr",children:[y.jsx("header",{className:`bg-gradient-to-br ${$.gradient} py-16 px-4`,children:y.jsxs("div",{className:"max-w-4xl mx-auto",children:[y.jsxs("div",{className:"flex justify-end gap-2",children:[y.jsx(Hd,{theme:_,onChange:X}),y.jsx(qd,{language:M,onChange:R})]}),y.jsxs("button",{onClick:U,className:`flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors ${O?"flex-row-reverse":""}`,children:[y.jsx(Ch,{className:`w-5 h-5 ${O?"transform rotate-180":""}`}),d.backToProgram]}),y.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[y.jsx("div",{className:"w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center",children:Ud[x.icon]}),y.jsxs("div",{children:[y.jsxs("span",{className:"text-white/80 font-medium",children:[d.dayLabel," ",x.day]}),y.jsx("h1",{className:"text-3xl md:text-4xl font-bold text-white",children:x.title})]})]}),y.jsx("p",{className:`text-white/90 text-lg max-w-2xl ${O?"text-right":""}`,children:x.description}),y.jsx("div",{className:`flex flex-wrap gap-4 mt-6 ${O?"justify-end":""}`,children:x.modules.map(G=>y.jsxs("a",{href:`#module-${G.number}`,className:"bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors",children:[d.moduleLabel," ",G.number]},G.number))})]})}),y.jsx("main",{className:"max-w-4xl mx-auto px-4 py-8",children:x.modules.map(G=>y.jsx(u0,{module:G,color:x.color,labels:d,isArabic:O,isDark:b},G.number))}),y.jsx("footer",{className:`py-8 ${b?"bg-[#111111] border-[#c87433]/30":"bg-white border-gray-200"} border-t`,children:y.jsx("div",{className:`max-w-4xl mx-auto px-4 text-center ${b?"text-white/60":"text-gray-600"} text-sm`,children:y.jsx("p",{children:d.footerText})})})]})}function s0({onSelectDay:x,language:U,strings:M,onLanguageChange:d,days:R,theme:_,onThemeChange:X}){const $=U==="ar",O=_==="dark";return y.jsxs("div",{className:`min-h-screen ${O?"bg-[#111111]":"bg-gray-50"}`,dir:$?"rtl":"ltr",children:[y.jsx("header",{className:"gradient-sahara py-20 px-4",children:y.jsxs("div",{className:"max-w-5xl mx-auto text-center",children:[y.jsxs("div",{className:"flex justify-end gap-2 mb-4",children:[y.jsx(Hd,{theme:_,onChange:X}),y.jsx(qd,{language:U,onChange:d})]}),M.programTag&&y.jsxs("div",{className:"inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium mb-6",children:[y.jsx(Bh,{className:"w-4 h-4 text-[#c87433]"}),M.programTag]}),y.jsxs("h1",{className:"text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight",children:[M.heroTitle," ",y.jsx("span",{className:"text-[#c87433]",children:M.heroHighlight})]}),y.jsx("p",{className:`text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 ${$?"text-right":""}`,children:M.heroSubtitle}),y.jsxs("div",{className:"flex flex-wrap justify-center gap-4 mb-12",children:[M.metrics.hours&&y.jsxs("div",{className:"flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg",children:[y.jsx(Dd,{className:"w-5 h-5 text-[#c87433]"}),y.jsx("span",{className:"text-white font-medium",children:M.metrics.hours})]}),y.jsxs("div",{className:"flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg",children:[y.jsx(Eh,{className:"w-5 h-5 text-[#c87433]"}),y.jsx("span",{className:"text-white font-medium",children:M.metrics.modules})]}),y.jsxs("div",{className:"flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg",children:[y.jsx(e0,{className:"w-5 h-5 text-[#c87433]"}),y.jsx("span",{className:"text-white font-medium",children:M.metrics.levels})]})]})]})}),y.jsx("section",{className:`py-16 ${O?"bg-[#1f1f1f]":"bg-white"}`,children:y.jsxs("div",{className:"max-w-5xl mx-auto px-4",children:[y.jsxs("div",{className:"text-center mb-12",children:[y.jsx("h2",{className:`text-3xl font-bold mb-4 ${O?"text-white":"text-gray-900"}`,children:M.aboutTitle}),y.jsx("p",{className:`${O?"text-white/80":"text-gray-600"} max-w-3xl mx-auto ${$?"text-right":""}`,children:M.aboutText})]}),y.jsx("div",{className:"grid md:grid-cols-3 gap-6",children:M.features.map((b,G)=>{const H=G===0?Cd:G===1?Nd:ms;return y.jsxs("div",{className:`${O?"bg-[#2a2a2a]/50 border-[#c87433]/30":"bg-gray-50 border-gray-200"} rounded-xl p-6 text-center border`,children:[y.jsx("div",{className:`w-12 h-12 rounded-full ${O?"bg-[#c87433]/20":"bg-[#c87433]/10"} flex items-center justify-center mx-auto mb-4`,children:y.jsx(H,{className:"w-6 h-6 text-[#c87433]"})}),y.jsx("h3",{className:`font-semibold mb-2 ${O?"text-white":"text-gray-900"}`,children:b.title}),y.jsx("p",{className:`text-sm ${O?"text-white/70":"text-gray-600"}`,children:b.description})]},b.title)})})]})}),y.jsx("section",{className:`py-16 ${O?"bg-[#111111]":"bg-gray-50"}`,children:y.jsxs("div",{className:"max-w-5xl mx-auto px-4",children:[y.jsxs("div",{className:"text-center mb-12",children:[y.jsx("h2",{className:`text-3xl font-bold mb-4 ${O?"text-white":"text-gray-900"}`,children:M.programTitle}),y.jsx("p",{className:O?"text-white/80":"text-gray-600",children:M.programDescription})]}),y.jsx("div",{className:"space-y-6",children:R.map(b=>{const G=El[b.color]||El.gold;return y.jsx("div",{onClick:()=>x(b),className:`${O?"bg-[#1f1f1f] border-[#c87433]/30 hover:border-[#c87433]/50":"bg-white border-gray-200 hover:border-[#c87433]/50"} rounded-2xl shadow-lg border overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1`,children:y.jsxs("div",{className:"flex flex-col md:flex-row",children:[y.jsxs("div",{className:`bg-gradient-to-br ${G.gradient} p-6 md:p-8 md:w-48 flex flex-col items-center justify-center`,children:[y.jsx("div",{className:"w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3",children:Ud[b.icon]}),y.jsx("span",{className:"text-white/80 text-sm font-medium",children:M.dayLabel}),y.jsx("span",{className:"text-white text-4xl font-bold",children:b.day})]}),y.jsxs("div",{className:`p-6 md:p-8 flex-1 ${$?"text-right":""}`,children:[y.jsx("h3",{className:`text-xl md:text-2xl font-bold mb-3 ${O?"text-white":"text-gray-900"}`,children:b.title}),y.jsx("p",{className:`mb-4 ${O?"text-white/80":"text-gray-600"}`,children:b.description}),y.jsx("div",{className:"flex flex-wrap gap-2",children:b.modules.map(H=>y.jsxs("span",{className:`${O?"bg-[#c87433]/20 border-[#c87433]/30":"bg-[#c87433]/10 border-[#c87433]/20"} text-[#c87433] px-3 py-1 rounded-full text-sm font-medium border`,children:[M.moduleLabel," ",H.number,": ",H.title.split(" ").slice(0,3).join(" "),"..."]},H.number))})]}),y.jsx("div",{className:"hidden md:flex items-center pr-8",children:y.jsx("div",{className:`w-12 h-12 rounded-full ${O?"bg-[#c87433]/20 border-[#c87433]/30":"bg-[#c87433]/10 border-[#c87433]/20"} flex items-center justify-center border`,children:y.jsx(Rd,{className:"w-6 h-6 text-[#c87433] -rotate-90"})})})]})},b.day)})})]})}),y.jsx("section",{className:`py-16 ${O?"bg-[#1f1f1f] text-white":"bg-gray-100 text-gray-900"}`,children:y.jsxs("div",{className:"max-w-4xl mx-auto px-4 text-center",children:[y.jsx("h2",{className:"text-3xl font-bold mb-4",children:M.ctaTitle}),y.jsx("p",{className:`${O?"text-white/80":"text-gray-600"} mb-8 max-w-2xl mx-auto ${$?"text-right":""}`,children:M.ctaText}),y.jsxs("div",{className:"flex flex-wrap justify-center gap-4",children:[y.jsxs("a",{href:"https://chat.openai.com",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 bg-[#c87433] hover:bg-[#9b5e2e] text-white px-6 py-3 rounded-xl font-medium transition-colors",children:[y.jsx(_d,{className:"w-5 h-5"}),M.openChatgpt]}),y.jsxs("a",{href:"https://gemini.google.com",target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors border ${O?"bg-white/10 hover:bg-white/20 text-white border-white/20":"bg-white hover:bg-gray-50 text-gray-900 border-gray-300"}`,children:[y.jsx(Cd,{className:"w-5 h-5"}),M.openGemini]})]})]})}),y.jsx("footer",{className:`py-8 ${O?"bg-[#111111] border-[#c87433]/30":"bg-white border-gray-200"} border-t`,children:y.jsx("div",{className:`max-w-4xl mx-auto px-4 text-center ${O?"text-white/60":"text-gray-600"} text-sm`,children:y.jsx("p",{children:M.footerText})})})]})}function o0(){const[x,U]=gt.useState("fr"),[M,d]=gt.useState("light"),[R,_]=gt.useState(null);gt.useEffect(()=>{M==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark"),localStorage.setItem("theme",M)},[M]);const X=n0[x],$=x==="ar"?l0:x==="en"?a0:t0,O=b=>{U(b),_(null)};return R?y.jsx(c0,{day:R,onBack:()=>_(null),language:x,strings:X,onLanguageChange:O,theme:M,onThemeChange:d}):y.jsx(s0,{onSelectDay:_,language:x,strings:X,onLanguageChange:O,days:$,theme:M,onThemeChange:d})}hh.createRoot(document.getElementById("root")).render(y.jsx(gt.StrictMode,{children:y.jsx(o0,{})}));
