/*! For license information please see main.8b264fcd.js.LICENSE.txt */
(()=>{var e={219:(e,t,n)=>{"use strict";var r=n(763),i={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},a={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};function l(e){return r.isMemo(e)?o:s[e.$$typeof]||i}s[r.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},s[r.Memo]=o;var c=Object.defineProperty,d=Object.getOwnPropertyNames,u=Object.getOwnPropertySymbols,p=Object.getOwnPropertyDescriptor,h=Object.getPrototypeOf,f=Object.prototype;e.exports=function e(t,n,r){if("string"!==typeof n){if(f){var i=h(n);i&&i!==f&&e(t,i,r)}var o=d(n);u&&(o=o.concat(u(n)));for(var s=l(t),m=l(n),g=0;g<o.length;++g){var v=o[g];if(!a[v]&&(!r||!r[v])&&(!m||!m[v])&&(!s||!s[v])){var b=p(n,v);try{c(t,v,b)}catch(x){}}}}return t}},983:(e,t)=>{"use strict";var n="function"===typeof Symbol&&Symbol.for,r=n?Symbol.for("react.element"):60103,i=n?Symbol.for("react.portal"):60106,a=n?Symbol.for("react.fragment"):60107,o=n?Symbol.for("react.strict_mode"):60108,s=n?Symbol.for("react.profiler"):60114,l=n?Symbol.for("react.provider"):60109,c=n?Symbol.for("react.context"):60110,d=n?Symbol.for("react.async_mode"):60111,u=n?Symbol.for("react.concurrent_mode"):60111,p=n?Symbol.for("react.forward_ref"):60112,h=n?Symbol.for("react.suspense"):60113,f=n?Symbol.for("react.suspense_list"):60120,m=n?Symbol.for("react.memo"):60115,g=n?Symbol.for("react.lazy"):60116,v=n?Symbol.for("react.block"):60121,b=n?Symbol.for("react.fundamental"):60117,x=n?Symbol.for("react.responder"):60118,y=n?Symbol.for("react.scope"):60119;function w(e){if("object"===typeof e&&null!==e){var t=e.$$typeof;switch(t){case r:switch(e=e.type){case d:case u:case a:case s:case o:case h:return e;default:switch(e=e&&e.$$typeof){case c:case p:case g:case m:case l:return e;default:return t}}case i:return t}}}function S(e){return w(e)===u}t.AsyncMode=d,t.ConcurrentMode=u,t.ContextConsumer=c,t.ContextProvider=l,t.Element=r,t.ForwardRef=p,t.Fragment=a,t.Lazy=g,t.Memo=m,t.Portal=i,t.Profiler=s,t.StrictMode=o,t.Suspense=h,t.isAsyncMode=function(e){return S(e)||w(e)===d},t.isConcurrentMode=S,t.isContextConsumer=function(e){return w(e)===c},t.isContextProvider=function(e){return w(e)===l},t.isElement=function(e){return"object"===typeof e&&null!==e&&e.$$typeof===r},t.isForwardRef=function(e){return w(e)===p},t.isFragment=function(e){return w(e)===a},t.isLazy=function(e){return w(e)===g},t.isMemo=function(e){return w(e)===m},t.isPortal=function(e){return w(e)===i},t.isProfiler=function(e){return w(e)===s},t.isStrictMode=function(e){return w(e)===o},t.isSuspense=function(e){return w(e)===h},t.isValidElementType=function(e){return"string"===typeof e||"function"===typeof e||e===a||e===u||e===s||e===o||e===h||e===f||"object"===typeof e&&null!==e&&(e.$$typeof===g||e.$$typeof===m||e.$$typeof===l||e.$$typeof===c||e.$$typeof===p||e.$$typeof===b||e.$$typeof===x||e.$$typeof===y||e.$$typeof===v)},t.typeOf=w},763:(e,t,n)=>{"use strict";e.exports=n(983)},730:(e,t,n)=>{"use strict";var r=n(43),i=n(853);function a(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var o=new Set,s={};function l(e,t){c(e,t),c(e+"Capture",t)}function c(e,t){for(s[e]=t,e=0;e<t.length;e++)o.add(t[e])}var d=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),u=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,h={},f={};function m(e,t,n,r,i,a,o){this.acceptsBooleans=2===t||3===t||4===t,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var g={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach((function(e){g[e]=new m(e,0,!1,e,null,!1,!1)})),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach((function(e){var t=e[0];g[t]=new m(t,1,!1,e[1],null,!1,!1)})),["contentEditable","draggable","spellCheck","value"].forEach((function(e){g[e]=new m(e,2,!1,e.toLowerCase(),null,!1,!1)})),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach((function(e){g[e]=new m(e,2,!1,e,null,!1,!1)})),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach((function(e){g[e]=new m(e,3,!1,e.toLowerCase(),null,!1,!1)})),["checked","multiple","muted","selected"].forEach((function(e){g[e]=new m(e,3,!0,e,null,!1,!1)})),["capture","download"].forEach((function(e){g[e]=new m(e,4,!1,e,null,!1,!1)})),["cols","rows","size","span"].forEach((function(e){g[e]=new m(e,6,!1,e,null,!1,!1)})),["rowSpan","start"].forEach((function(e){g[e]=new m(e,5,!1,e.toLowerCase(),null,!1,!1)}));var v=/[\-:]([a-z])/g;function b(e){return e[1].toUpperCase()}function x(e,t,n,r){var i=g.hasOwnProperty(t)?g[t]:null;(null!==i?0!==i.type:r||!(2<t.length)||"o"!==t[0]&&"O"!==t[0]||"n"!==t[1]&&"N"!==t[1])&&(function(e,t,n,r){if(null===t||"undefined"===typeof t||function(e,t,n,r){if(null!==n&&0===n.type)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return!r&&(null!==n?!n.acceptsBooleans:"data-"!==(e=e.toLowerCase().slice(0,5))&&"aria-"!==e);default:return!1}}(e,t,n,r))return!0;if(r)return!1;if(null!==n)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}(t,n,i,r)&&(n=null),r||null===i?function(e){return!!u.call(f,e)||!u.call(h,e)&&(p.test(e)?f[e]=!0:(h[e]=!0,!1))}(t)&&(null===n?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=null===n?3!==i.type&&"":n:(t=i.attributeName,r=i.attributeNamespace,null===n?e.removeAttribute(t):(n=3===(i=i.type)||4===i&&!0===n?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach((function(e){var t=e.replace(v,b);g[t]=new m(t,1,!1,e,null,!1,!1)})),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach((function(e){var t=e.replace(v,b);g[t]=new m(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)})),["xml:base","xml:lang","xml:space"].forEach((function(e){var t=e.replace(v,b);g[t]=new m(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)})),["tabIndex","crossOrigin"].forEach((function(e){g[e]=new m(e,1,!1,e.toLowerCase(),null,!1,!1)})),g.xlinkHref=new m("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach((function(e){g[e]=new m(e,1,!1,e.toLowerCase(),null,!0,!0)}));var y=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,w=Symbol.for("react.element"),S=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),P=Symbol.for("react.provider"),C=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),T=Symbol.for("react.suspense"),_=Symbol.for("react.suspense_list"),R=Symbol.for("react.memo"),z=Symbol.for("react.lazy");Symbol.for("react.scope"),Symbol.for("react.debug_trace_mode");var M=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden"),Symbol.for("react.cache"),Symbol.for("react.tracing_marker");var D=Symbol.iterator;function F(e){return null===e||"object"!==typeof e?null:"function"===typeof(e=D&&e[D]||e["@@iterator"])?e:null}var I,N=Object.assign;function L(e){if(void 0===I)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);I=t&&t[1]||""}return"\n"+I+e}var B=!1;function $(e,t){if(!e||B)return"";B=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&"string"===typeof c.stack){for(var i=c.stack.split("\n"),a=r.stack.split("\n"),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(1!==o||1!==s)do{if(o--,0>--s||i[o]!==a[s]){var l="\n"+i[o].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}}while(1<=o&&0<=s);break}}}finally{B=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?L(e):""}function O(e){switch(e.tag){case 5:return L(e.type);case 16:return L("Lazy");case 13:return L("Suspense");case 19:return L("SuspenseList");case 0:case 2:case 15:return e=$(e.type,!1);case 11:return e=$(e.type.render,!1);case 1:return e=$(e.type,!0);default:return""}}function V(e){if(null==e)return null;if("function"===typeof e)return e.displayName||e.name||null;if("string"===typeof e)return e;switch(e){case k:return"Fragment";case S:return"Portal";case E:return"Profiler";case j:return"StrictMode";case T:return"Suspense";case _:return"SuspenseList"}if("object"===typeof e)switch(e.$$typeof){case C:return(e.displayName||"Context")+".Consumer";case P:return(e._context.displayName||"Context")+".Provider";case A:var t=e.render;return(e=e.displayName)||(e=""!==(e=t.displayName||t.name||"")?"ForwardRef("+e+")":"ForwardRef"),e;case R:return null!==(t=e.displayName||null)?t:V(e.type)||"Memo";case z:t=e._payload,e=e._init;try{return V(e(t))}catch(n){}}return null}function H(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=(e=t.render).displayName||e.name||"",t.displayName||(""!==e?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return V(t);case 8:return t===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof t)return t.displayName||t.name||null;if("string"===typeof t)return t}return null}function U(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":case"object":return e;default:return""}}function W(e){var t=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function G(e){e._valueTracker||(e._valueTracker=function(e){var t=W(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&"undefined"!==typeof n&&"function"===typeof n.get&&"function"===typeof n.set){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=""+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e))}function Y(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=W(e)?e.checked?"true":"false":e.value),(e=r)!==n&&(t.setValue(e),!0)}function q(e){if("undefined"===typeof(e=e||("undefined"!==typeof document?document:void 0)))return null;try{return e.activeElement||e.body}catch(t){return e.body}}function K(e,t){var n=t.checked;return N({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=n?n:e._wrapperState.initialChecked})}function Q(e,t){var n=null==t.defaultValue?"":t.defaultValue,r=null!=t.checked?t.checked:t.defaultChecked;n=U(null!=t.value?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:"checkbox"===t.type||"radio"===t.type?null!=t.checked:null!=t.value}}function X(e,t){null!=(t=t.checked)&&x(e,"checked",t,!1)}function J(e,t){X(e,t);var n=U(t.value),r=t.type;if(null!=n)"number"===r?(0===n&&""===e.value||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if("submit"===r||"reset"===r)return void e.removeAttribute("value");t.hasOwnProperty("value")?ee(e,t.type,n):t.hasOwnProperty("defaultValue")&&ee(e,t.type,U(t.defaultValue)),null==t.checked&&null!=t.defaultChecked&&(e.defaultChecked=!!t.defaultChecked)}function Z(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!("submit"!==r&&"reset"!==r||void 0!==t.value&&null!==t.value))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}""!==(n=e.name)&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,""!==n&&(e.name=n)}function ee(e,t,n){"number"===t&&q(e.ownerDocument)===e||(null==n?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var te=Array.isArray;function ne(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+U(n),t=null,i=0;i<e.length;i++){if(e[i].value===n)return e[i].selected=!0,void(r&&(e[i].defaultSelected=!0));null!==t||e[i].disabled||(t=e[i])}null!==t&&(t.selected=!0)}}function re(e,t){if(null!=t.dangerouslySetInnerHTML)throw Error(a(91));return N({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ie(e,t){var n=t.value;if(null==n){if(n=t.children,t=t.defaultValue,null!=n){if(null!=t)throw Error(a(92));if(te(n)){if(1<n.length)throw Error(a(93));n=n[0]}t=n}null==t&&(t=""),n=t}e._wrapperState={initialValue:U(n)}}function ae(e,t){var n=U(t.value),r=U(t.defaultValue);null!=n&&((n=""+n)!==e.value&&(e.value=n),null==t.defaultValue&&e.defaultValue!==n&&(e.defaultValue=n)),null!=r&&(e.defaultValue=""+r)}function oe(e){var t=e.textContent;t===e._wrapperState.initialValue&&""!==t&&null!==t&&(e.value=t)}function se(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function le(e,t){return null==e||"http://www.w3.org/1999/xhtml"===e?se(t):"http://www.w3.org/2000/svg"===e&&"foreignObject"===t?"http://www.w3.org/1999/xhtml":e}var ce,de,ue=(de=function(e,t){if("http://www.w3.org/2000/svg"!==e.namespaceURI||"innerHTML"in e)e.innerHTML=t;else{for((ce=ce||document.createElement("div")).innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ce.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}},"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(e,t,n,r){MSApp.execUnsafeLocalFunction((function(){return de(e,t)}))}:de);function pe(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&3===n.nodeType)return void(n.nodeValue=t)}e.textContent=t}var he={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fe=["Webkit","ms","Moz","O"];function me(e,t,n){return null==t||"boolean"===typeof t||""===t?"":n||"number"!==typeof t||0===t||he.hasOwnProperty(e)&&he[e]?(""+t).trim():t+"px"}function ge(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=0===n.indexOf("--"),i=me(n,t[n],r);"float"===n&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}Object.keys(he).forEach((function(e){fe.forEach((function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),he[t]=he[e]}))}));var ve=N({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function be(e,t){if(t){if(ve[e]&&(null!=t.children||null!=t.dangerouslySetInnerHTML))throw Error(a(137,e));if(null!=t.dangerouslySetInnerHTML){if(null!=t.children)throw Error(a(60));if("object"!==typeof t.dangerouslySetInnerHTML||!("__html"in t.dangerouslySetInnerHTML))throw Error(a(61))}if(null!=t.style&&"object"!==typeof t.style)throw Error(a(62))}}function xe(e,t){if(-1===e.indexOf("-"))return"string"===typeof t.is;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ye=null;function we(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}var Se=null,ke=null,je=null;function Ee(e){if(e=xi(e)){if("function"!==typeof Se)throw Error(a(280));var t=e.stateNode;t&&(t=wi(t),Se(e.stateNode,e.type,t))}}function Pe(e){ke?je?je.push(e):je=[e]:ke=e}function Ce(){if(ke){var e=ke,t=je;if(je=ke=null,Ee(e),t)for(e=0;e<t.length;e++)Ee(t[e])}}function Ae(e,t){return e(t)}function Te(){}var _e=!1;function Re(e,t,n){if(_e)return e(t,n);_e=!0;try{return Ae(e,t,n)}finally{_e=!1,(null!==ke||null!==je)&&(Te(),Ce())}}function ze(e,t){var n=e.stateNode;if(null===n)return null;var r=wi(n);if(null===r)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(r=!("button"===(e=e.type)||"input"===e||"select"===e||"textarea"===e)),e=!r;break e;default:e=!1}if(e)return null;if(n&&"function"!==typeof n)throw Error(a(231,t,typeof n));return n}var Me=!1;if(d)try{var De={};Object.defineProperty(De,"passive",{get:function(){Me=!0}}),window.addEventListener("test",De,De),window.removeEventListener("test",De,De)}catch(de){Me=!1}function Fe(e,t,n,r,i,a,o,s,l){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(d){this.onError(d)}}var Ie=!1,Ne=null,Le=!1,Be=null,$e={onError:function(e){Ie=!0,Ne=e}};function Oe(e,t,n,r,i,a,o,s,l){Ie=!1,Ne=null,Fe.apply($e,arguments)}function Ve(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do{0!==(4098&(t=e).flags)&&(n=t.return),e=t.return}while(e)}return 3===t.tag?n:null}function He(e){if(13===e.tag){var t=e.memoizedState;if(null===t&&(null!==(e=e.alternate)&&(t=e.memoizedState)),null!==t)return t.dehydrated}return null}function Ue(e){if(Ve(e)!==e)throw Error(a(188))}function We(e){return null!==(e=function(e){var t=e.alternate;if(!t){if(null===(t=Ve(e)))throw Error(a(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(null===i)break;var o=i.alternate;if(null===o){if(null!==(r=i.return)){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Ue(i),e;if(o===r)return Ue(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,l=i.child;l;){if(l===n){s=!0,n=i,r=o;break}if(l===r){s=!0,r=i,n=o;break}l=l.sibling}if(!s){for(l=o.child;l;){if(l===n){s=!0,n=o,r=i;break}if(l===r){s=!0,r=o,n=i;break}l=l.sibling}if(!s)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(3!==n.tag)throw Error(a(188));return n.stateNode.current===n?e:t}(e))?Ge(e):null}function Ge(e){if(5===e.tag||6===e.tag)return e;for(e=e.child;null!==e;){var t=Ge(e);if(null!==t)return t;e=e.sibling}return null}var Ye=i.unstable_scheduleCallback,qe=i.unstable_cancelCallback,Ke=i.unstable_shouldYield,Qe=i.unstable_requestPaint,Xe=i.unstable_now,Je=i.unstable_getCurrentPriorityLevel,Ze=i.unstable_ImmediatePriority,et=i.unstable_UserBlockingPriority,tt=i.unstable_NormalPriority,nt=i.unstable_LowPriority,rt=i.unstable_IdlePriority,it=null,at=null;var ot=Math.clz32?Math.clz32:function(e){return e>>>=0,0===e?32:31-(st(e)/lt|0)|0},st=Math.log,lt=Math.LN2;var ct=64,dt=4194304;function ut(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return 4194240&e;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return 130023424&e;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function pt(e,t){var n=e.pendingLanes;if(0===n)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=268435455&n;if(0!==o){var s=o&~i;0!==s?r=ut(s):0!==(a&=o)&&(r=ut(a))}else 0!==(o=n&~i)?r=ut(o):0!==a&&(r=ut(a));if(0===r)return 0;if(0!==t&&t!==r&&0===(t&i)&&((i=r&-r)>=(a=t&-t)||16===i&&0!==(4194240&a)))return t;if(0!==(4&r)&&(r|=16&n),0!==(t=e.entangledLanes))for(e=e.entanglements,t&=r;0<t;)i=1<<(n=31-ot(t)),r|=e[n],t&=~i;return r}function ht(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ft(e){return 0!==(e=-1073741825&e.pendingLanes)?e:1073741824&e?1073741824:0}function mt(){var e=ct;return 0===(4194240&(ct<<=1))&&(ct=64),e}function gt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vt(e,t,n){e.pendingLanes|=t,536870912!==t&&(e.suspendedLanes=0,e.pingedLanes=0),(e=e.eventTimes)[t=31-ot(t)]=n}function bt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ot(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var xt=0;function yt(e){return 1<(e&=-e)?4<e?0!==(268435455&e)?16:536870912:4:1}var wt,St,kt,jt,Et,Pt=!1,Ct=[],At=null,Tt=null,_t=null,Rt=new Map,zt=new Map,Mt=[],Dt="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ft(e,t){switch(e){case"focusin":case"focusout":At=null;break;case"dragenter":case"dragleave":Tt=null;break;case"mouseover":case"mouseout":_t=null;break;case"pointerover":case"pointerout":Rt.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":zt.delete(t.pointerId)}}function It(e,t,n,r,i,a){return null===e||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},null!==t&&(null!==(t=xi(t))&&St(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,null!==i&&-1===t.indexOf(i)&&t.push(i),e)}function Nt(e){var t=bi(e.target);if(null!==t){var n=Ve(t);if(null!==n)if(13===(t=n.tag)){if(null!==(t=He(n)))return e.blockedOn=t,void Et(e.priority,(function(){kt(n)}))}else if(3===t&&n.stateNode.current.memoizedState.isDehydrated)return void(e.blockedOn=3===n.tag?n.stateNode.containerInfo:null)}e.blockedOn=null}function Lt(e){if(null!==e.blockedOn)return!1;for(var t=e.targetContainers;0<t.length;){var n=Kt(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(null!==n)return null!==(t=xi(n))&&St(t),e.blockedOn=n,!1;var r=new(n=e.nativeEvent).constructor(n.type,n);ye=r,n.target.dispatchEvent(r),ye=null,t.shift()}return!0}function Bt(e,t,n){Lt(e)&&n.delete(t)}function $t(){Pt=!1,null!==At&&Lt(At)&&(At=null),null!==Tt&&Lt(Tt)&&(Tt=null),null!==_t&&Lt(_t)&&(_t=null),Rt.forEach(Bt),zt.forEach(Bt)}function Ot(e,t){e.blockedOn===t&&(e.blockedOn=null,Pt||(Pt=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,$t)))}function Vt(e){function t(t){return Ot(t,e)}if(0<Ct.length){Ot(Ct[0],e);for(var n=1;n<Ct.length;n++){var r=Ct[n];r.blockedOn===e&&(r.blockedOn=null)}}for(null!==At&&Ot(At,e),null!==Tt&&Ot(Tt,e),null!==_t&&Ot(_t,e),Rt.forEach(t),zt.forEach(t),n=0;n<Mt.length;n++)(r=Mt[n]).blockedOn===e&&(r.blockedOn=null);for(;0<Mt.length&&null===(n=Mt[0]).blockedOn;)Nt(n),null===n.blockedOn&&Mt.shift()}var Ht=y.ReactCurrentBatchConfig,Ut=!0;function Wt(e,t,n,r){var i=xt,a=Ht.transition;Ht.transition=null;try{xt=1,Yt(e,t,n,r)}finally{xt=i,Ht.transition=a}}function Gt(e,t,n,r){var i=xt,a=Ht.transition;Ht.transition=null;try{xt=4,Yt(e,t,n,r)}finally{xt=i,Ht.transition=a}}function Yt(e,t,n,r){if(Ut){var i=Kt(e,t,n,r);if(null===i)Ur(e,t,r,qt,n),Ft(e,r);else if(function(e,t,n,r,i){switch(t){case"focusin":return At=It(At,e,t,n,r,i),!0;case"dragenter":return Tt=It(Tt,e,t,n,r,i),!0;case"mouseover":return _t=It(_t,e,t,n,r,i),!0;case"pointerover":var a=i.pointerId;return Rt.set(a,It(Rt.get(a)||null,e,t,n,r,i)),!0;case"gotpointercapture":return a=i.pointerId,zt.set(a,It(zt.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(Ft(e,r),4&t&&-1<Dt.indexOf(e)){for(;null!==i;){var a=xi(i);if(null!==a&&wt(a),null===(a=Kt(e,t,n,r))&&Ur(e,t,r,qt,n),a===i)break;i=a}null!==i&&r.stopPropagation()}else Ur(e,t,r,null,n)}}var qt=null;function Kt(e,t,n,r){if(qt=null,null!==(e=bi(e=we(r))))if(null===(t=Ve(e)))e=null;else if(13===(n=t.tag)){if(null!==(e=He(t)))return e;e=null}else if(3===n){if(t.stateNode.current.memoizedState.isDehydrated)return 3===t.tag?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return qt=e,null}function Qt(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Je()){case Ze:return 1;case et:return 4;case tt:case nt:return 16;case rt:return 536870912;default:return 16}default:return 16}}var Xt=null,Jt=null,Zt=null;function en(){if(Zt)return Zt;var e,t,n=Jt,r=n.length,i="value"in Xt?Xt.value:Xt.textContent,a=i.length;for(e=0;e<r&&n[e]===i[e];e++);var o=r-e;for(t=1;t<=o&&n[r-t]===i[a-t];t++);return Zt=i.slice(e,1<t?1-t:void 0)}function tn(e){var t=e.keyCode;return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function nn(){return!0}function rn(){return!1}function an(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(null!=i.defaultPrevented?i.defaultPrevented:!1===i.returnValue)?nn:rn,this.isPropagationStopped=rn,this}return N(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!==typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=nn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!==typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=nn)},persist:function(){},isPersistent:nn}),t}var on,sn,ln,cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dn=an(cn),un=N({},cn,{view:0,detail:0}),pn=an(un),hn=N({},un,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:En,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ln&&(ln&&"mousemove"===e.type?(on=e.screenX-ln.screenX,sn=e.screenY-ln.screenY):sn=on=0,ln=e),on)},movementY:function(e){return"movementY"in e?e.movementY:sn}}),fn=an(hn),mn=an(N({},hn,{dataTransfer:0})),gn=an(N({},un,{relatedTarget:0})),vn=an(N({},cn,{animationName:0,elapsedTime:0,pseudoElement:0})),bn=N({},cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),xn=an(bn),yn=an(N({},cn,{data:0})),wn={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kn={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):!!(e=kn[e])&&!!t[e]}function En(){return jn}var Pn=N({},un,{key:function(e){if(e.key){var t=wn[e.key]||e.key;if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=tn(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?Sn[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:En,charCode:function(e){return"keypress"===e.type?tn(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?tn(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}}),Cn=an(Pn),An=an(N({},hn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Tn=an(N({},un,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:En})),_n=an(N({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Rn=N({},hn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zn=an(Rn),Mn=[9,13,27,32],Dn=d&&"CompositionEvent"in window,Fn=null;d&&"documentMode"in document&&(Fn=document.documentMode);var In=d&&"TextEvent"in window&&!Fn,Nn=d&&(!Dn||Fn&&8<Fn&&11>=Fn),Ln=String.fromCharCode(32),Bn=!1;function $n(e,t){switch(e){case"keyup":return-1!==Mn.indexOf(t.keyCode);case"keydown":return 229!==t.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function On(e){return"object"===typeof(e=e.detail)&&"data"in e?e.data:null}var Vn=!1;var Hn={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Un(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===t?!!Hn[e.type]:"textarea"===t}function Wn(e,t,n,r){Pe(r),0<(t=Gr(t,"onChange")).length&&(n=new dn("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Gn=null,Yn=null;function qn(e){Lr(e,0)}function Kn(e){if(Y(yi(e)))return e}function Qn(e,t){if("change"===e)return t}var Xn=!1;if(d){var Jn;if(d){var Zn="oninput"in document;if(!Zn){var er=document.createElement("div");er.setAttribute("oninput","return;"),Zn="function"===typeof er.oninput}Jn=Zn}else Jn=!1;Xn=Jn&&(!document.documentMode||9<document.documentMode)}function tr(){Gn&&(Gn.detachEvent("onpropertychange",nr),Yn=Gn=null)}function nr(e){if("value"===e.propertyName&&Kn(Yn)){var t=[];Wn(t,Yn,e,we(e)),Re(qn,t)}}function rr(e,t,n){"focusin"===e?(tr(),Yn=n,(Gn=t).attachEvent("onpropertychange",nr)):"focusout"===e&&tr()}function ir(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return Kn(Yn)}function ar(e,t){if("click"===e)return Kn(t)}function or(e,t){if("input"===e||"change"===e)return Kn(t)}var sr="function"===typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e===1/t)||e!==e&&t!==t};function lr(e,t){if(sr(e,t))return!0;if("object"!==typeof e||null===e||"object"!==typeof t||null===t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!u.call(t,i)||!sr(e[i],t[i]))return!1}return!0}function cr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function dr(e,t){var n,r=cr(e);for(e=0;r;){if(3===r.nodeType){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=cr(r)}}function ur(e,t){return!(!e||!t)&&(e===t||(!e||3!==e.nodeType)&&(t&&3===t.nodeType?ur(e,t.parentNode):"contains"in e?e.contains(t):!!e.compareDocumentPosition&&!!(16&e.compareDocumentPosition(t))))}function pr(){for(var e=window,t=q();t instanceof e.HTMLIFrameElement;){try{var n="string"===typeof t.contentWindow.location.href}catch(r){n=!1}if(!n)break;t=q((e=t.contentWindow).document)}return t}function hr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}function fr(e){var t=pr(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ur(n.ownerDocument.documentElement,n)){if(null!==r&&hr(n))if(t=r.start,void 0===(e=r.end)&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if((e=(t=n.ownerDocument||document)&&t.defaultView||window).getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=void 0===r.end?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=dr(n,a);var o=dr(n,r);i&&o&&(1!==e.rangeCount||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&((t=t.createRange()).setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}for(t=[],e=n;e=e.parentNode;)1===e.nodeType&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for("function"===typeof n.focus&&n.focus(),n=0;n<t.length;n++)(e=t[n]).element.scrollLeft=e.left,e.element.scrollTop=e.top}}var mr=d&&"documentMode"in document&&11>=document.documentMode,gr=null,vr=null,br=null,xr=!1;function yr(e,t,n){var r=n.window===n?n.document:9===n.nodeType?n:n.ownerDocument;xr||null==gr||gr!==q(r)||("selectionStart"in(r=gr)&&hr(r)?r={start:r.selectionStart,end:r.selectionEnd}:r={anchorNode:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset},br&&lr(br,r)||(br=r,0<(r=Gr(vr,"onSelect")).length&&(t=new dn("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=gr)))}function wr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Sr={animationend:wr("Animation","AnimationEnd"),animationiteration:wr("Animation","AnimationIteration"),animationstart:wr("Animation","AnimationStart"),transitionend:wr("Transition","TransitionEnd")},kr={},jr={};function Er(e){if(kr[e])return kr[e];if(!Sr[e])return e;var t,n=Sr[e];for(t in n)if(n.hasOwnProperty(t)&&t in jr)return kr[e]=n[t];return e}d&&(jr=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);var Pr=Er("animationend"),Cr=Er("animationiteration"),Ar=Er("animationstart"),Tr=Er("transitionend"),_r=new Map,Rr="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zr(e,t){_r.set(e,t),l(t,[e])}for(var Mr=0;Mr<Rr.length;Mr++){var Dr=Rr[Mr];zr(Dr.toLowerCase(),"on"+(Dr[0].toUpperCase()+Dr.slice(1)))}zr(Pr,"onAnimationEnd"),zr(Cr,"onAnimationIteration"),zr(Ar,"onAnimationStart"),zr("dblclick","onDoubleClick"),zr("focusin","onFocus"),zr("focusout","onBlur"),zr(Tr,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ir=new Set("cancel close invalid load scroll toggle".split(" ").concat(Fr));function Nr(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,function(e,t,n,r,i,o,s,l,c){if(Oe.apply(this,arguments),Ie){if(!Ie)throw Error(a(198));var d=Ne;Ie=!1,Ne=null,Le||(Le=!0,Be=d)}}(r,t,void 0,e),e.currentTarget=null}function Lr(e,t){t=0!==(4&t);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],l=s.instance,c=s.currentTarget;if(s=s.listener,l!==a&&i.isPropagationStopped())break e;Nr(i,s,c),a=l}else for(o=0;o<r.length;o++){if(l=(s=r[o]).instance,c=s.currentTarget,s=s.listener,l!==a&&i.isPropagationStopped())break e;Nr(i,s,c),a=l}}}if(Le)throw e=Be,Le=!1,Be=null,e}function Br(e,t){var n=t[mi];void 0===n&&(n=t[mi]=new Set);var r=e+"__bubble";n.has(r)||(Hr(t,e,2,!1),n.add(r))}function $r(e,t,n){var r=0;t&&(r|=4),Hr(n,e,r,t)}var Or="_reactListening"+Math.random().toString(36).slice(2);function Vr(e){if(!e[Or]){e[Or]=!0,o.forEach((function(t){"selectionchange"!==t&&(Ir.has(t)||$r(t,!1,e),$r(t,!0,e))}));var t=9===e.nodeType?e:e.ownerDocument;null===t||t[Or]||(t[Or]=!0,$r("selectionchange",!1,t))}}function Hr(e,t,n,r){switch(Qt(t)){case 1:var i=Wt;break;case 4:i=Gt;break;default:i=Yt}n=i.bind(null,t,n,e),i=void 0,!Me||"touchstart"!==t&&"touchmove"!==t&&"wheel"!==t||(i=!0),r?void 0!==i?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):void 0!==i?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Ur(e,t,n,r,i){var a=r;if(0===(1&t)&&0===(2&t)&&null!==r)e:for(;;){if(null===r)return;var o=r.tag;if(3===o||4===o){var s=r.stateNode.containerInfo;if(s===i||8===s.nodeType&&s.parentNode===i)break;if(4===o)for(o=r.return;null!==o;){var l=o.tag;if((3===l||4===l)&&((l=o.stateNode.containerInfo)===i||8===l.nodeType&&l.parentNode===i))return;o=o.return}for(;null!==s;){if(null===(o=bi(s)))return;if(5===(l=o.tag)||6===l){r=a=o;continue e}s=s.parentNode}}r=r.return}Re((function(){var r=a,i=we(n),o=[];e:{var s=_r.get(e);if(void 0!==s){var l=dn,c=e;switch(e){case"keypress":if(0===tn(n))break e;case"keydown":case"keyup":l=Cn;break;case"focusin":c="focus",l=gn;break;case"focusout":c="blur",l=gn;break;case"beforeblur":case"afterblur":l=gn;break;case"click":if(2===n.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":l=fn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":l=mn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":l=Tn;break;case Pr:case Cr:case Ar:l=vn;break;case Tr:l=_n;break;case"scroll":l=pn;break;case"wheel":l=zn;break;case"copy":case"cut":case"paste":l=xn;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":l=An}var d=0!==(4&t),u=!d&&"scroll"===e,p=d?null!==s?s+"Capture":null:s;d=[];for(var h,f=r;null!==f;){var m=(h=f).stateNode;if(5===h.tag&&null!==m&&(h=m,null!==p&&(null!=(m=ze(f,p))&&d.push(Wr(f,m,h)))),u)break;f=f.return}0<d.length&&(s=new l(s,c,null,n,i),o.push({event:s,listeners:d}))}}if(0===(7&t)){if(l="mouseout"===e||"pointerout"===e,(!(s="mouseover"===e||"pointerover"===e)||n===ye||!(c=n.relatedTarget||n.fromElement)||!bi(c)&&!c[fi])&&(l||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,l?(l=r,null!==(c=(c=n.relatedTarget||n.toElement)?bi(c):null)&&(c!==(u=Ve(c))||5!==c.tag&&6!==c.tag)&&(c=null)):(l=null,c=r),l!==c)){if(d=fn,m="onMouseLeave",p="onMouseEnter",f="mouse","pointerout"!==e&&"pointerover"!==e||(d=An,m="onPointerLeave",p="onPointerEnter",f="pointer"),u=null==l?s:yi(l),h=null==c?s:yi(c),(s=new d(m,f+"leave",l,n,i)).target=u,s.relatedTarget=h,m=null,bi(i)===r&&((d=new d(p,f+"enter",c,n,i)).target=h,d.relatedTarget=u,m=d),u=m,l&&c)e:{for(p=c,f=0,h=d=l;h;h=Yr(h))f++;for(h=0,m=p;m;m=Yr(m))h++;for(;0<f-h;)d=Yr(d),f--;for(;0<h-f;)p=Yr(p),h--;for(;f--;){if(d===p||null!==p&&d===p.alternate)break e;d=Yr(d),p=Yr(p)}d=null}else d=null;null!==l&&qr(o,s,l,d,!1),null!==c&&null!==u&&qr(o,u,c,d,!0)}if("select"===(l=(s=r?yi(r):window).nodeName&&s.nodeName.toLowerCase())||"input"===l&&"file"===s.type)var g=Qn;else if(Un(s))if(Xn)g=or;else{g=ir;var v=rr}else(l=s.nodeName)&&"input"===l.toLowerCase()&&("checkbox"===s.type||"radio"===s.type)&&(g=ar);switch(g&&(g=g(e,r))?Wn(o,g,n,i):(v&&v(e,s,r),"focusout"===e&&(v=s._wrapperState)&&v.controlled&&"number"===s.type&&ee(s,"number",s.value)),v=r?yi(r):window,e){case"focusin":(Un(v)||"true"===v.contentEditable)&&(gr=v,vr=r,br=null);break;case"focusout":br=vr=gr=null;break;case"mousedown":xr=!0;break;case"contextmenu":case"mouseup":case"dragend":xr=!1,yr(o,n,i);break;case"selectionchange":if(mr)break;case"keydown":case"keyup":yr(o,n,i)}var b;if(Dn)e:{switch(e){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else Vn?$n(e,n)&&(x="onCompositionEnd"):"keydown"===e&&229===n.keyCode&&(x="onCompositionStart");x&&(Nn&&"ko"!==n.locale&&(Vn||"onCompositionStart"!==x?"onCompositionEnd"===x&&Vn&&(b=en()):(Jt="value"in(Xt=i)?Xt.value:Xt.textContent,Vn=!0)),0<(v=Gr(r,x)).length&&(x=new yn(x,e,null,n,i),o.push({event:x,listeners:v}),b?x.data=b:null!==(b=On(n))&&(x.data=b))),(b=In?function(e,t){switch(e){case"compositionend":return On(t);case"keypress":return 32!==t.which?null:(Bn=!0,Ln);case"textInput":return(e=t.data)===Ln&&Bn?null:e;default:return null}}(e,n):function(e,t){if(Vn)return"compositionend"===e||!Dn&&$n(e,t)?(e=en(),Zt=Jt=Xt=null,Vn=!1,e):null;switch(e){case"paste":default:return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Nn&&"ko"!==t.locale?null:t.data}}(e,n))&&(0<(r=Gr(r,"onBeforeInput")).length&&(i=new yn("onBeforeInput","beforeinput",null,n,i),o.push({event:i,listeners:r}),i.data=b))}Lr(o,t)}))}function Wr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gr(e,t){for(var n=t+"Capture",r=[];null!==e;){var i=e,a=i.stateNode;5===i.tag&&null!==a&&(i=a,null!=(a=ze(e,n))&&r.unshift(Wr(e,a,i)),null!=(a=ze(e,t))&&r.push(Wr(e,a,i))),e=e.return}return r}function Yr(e){if(null===e)return null;do{e=e.return}while(e&&5!==e.tag);return e||null}function qr(e,t,n,r,i){for(var a=t._reactName,o=[];null!==n&&n!==r;){var s=n,l=s.alternate,c=s.stateNode;if(null!==l&&l===r)break;5===s.tag&&null!==c&&(s=c,i?null!=(l=ze(n,a))&&o.unshift(Wr(n,l,s)):i||null!=(l=ze(n,a))&&o.push(Wr(n,l,s))),n=n.return}0!==o.length&&e.push({event:t,listeners:o})}var Kr=/\r\n?/g,Qr=/\u0000|\uFFFD/g;function Xr(e){return("string"===typeof e?e:""+e).replace(Kr,"\n").replace(Qr,"")}function Jr(e,t,n){if(t=Xr(t),Xr(e)!==t&&n)throw Error(a(425))}function Zr(){}var ei=null,ti=null;function ni(e,t){return"textarea"===e||"noscript"===e||"string"===typeof t.children||"number"===typeof t.children||"object"===typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}var ri="function"===typeof setTimeout?setTimeout:void 0,ii="function"===typeof clearTimeout?clearTimeout:void 0,ai="function"===typeof Promise?Promise:void 0,oi="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof ai?function(e){return ai.resolve(null).then(e).catch(si)}:ri;function si(e){setTimeout((function(){throw e}))}function li(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&8===i.nodeType)if("/$"===(n=i.data)){if(0===r)return e.removeChild(i),void Vt(t);r--}else"$"!==n&&"$?"!==n&&"$!"!==n||r++;n=i}while(n);Vt(t)}function ci(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType;if(1===t||3===t)break;if(8===t){if("$"===(t=e.data)||"$!"===t||"$?"===t)break;if("/$"===t)return null}}return e}function di(e){e=e.previousSibling;for(var t=0;e;){if(8===e.nodeType){var n=e.data;if("$"===n||"$!"===n||"$?"===n){if(0===t)return e;t--}else"/$"===n&&t++}e=e.previousSibling}return null}var ui=Math.random().toString(36).slice(2),pi="__reactFiber$"+ui,hi="__reactProps$"+ui,fi="__reactContainer$"+ui,mi="__reactEvents$"+ui,gi="__reactListeners$"+ui,vi="__reactHandles$"+ui;function bi(e){var t=e[pi];if(t)return t;for(var n=e.parentNode;n;){if(t=n[fi]||n[pi]){if(n=t.alternate,null!==t.child||null!==n&&null!==n.child)for(e=di(e);null!==e;){if(n=e[pi])return n;e=di(e)}return t}n=(e=n).parentNode}return null}function xi(e){return!(e=e[pi]||e[fi])||5!==e.tag&&6!==e.tag&&13!==e.tag&&3!==e.tag?null:e}function yi(e){if(5===e.tag||6===e.tag)return e.stateNode;throw Error(a(33))}function wi(e){return e[hi]||null}var Si=[],ki=-1;function ji(e){return{current:e}}function Ei(e){0>ki||(e.current=Si[ki],Si[ki]=null,ki--)}function Pi(e,t){ki++,Si[ki]=e.current,e.current=t}var Ci={},Ai=ji(Ci),Ti=ji(!1),_i=Ci;function Ri(e,t){var n=e.type.contextTypes;if(!n)return Ci;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i,a={};for(i in n)a[i]=t[i];return r&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function zi(e){return null!==(e=e.childContextTypes)&&void 0!==e}function Mi(){Ei(Ti),Ei(Ai)}function Di(e,t,n){if(Ai.current!==Ci)throw Error(a(168));Pi(Ai,t),Pi(Ti,n)}function Fi(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,"function"!==typeof r.getChildContext)return n;for(var i in r=r.getChildContext())if(!(i in t))throw Error(a(108,H(e)||"Unknown",i));return N({},n,r)}function Ii(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ci,_i=Ai.current,Pi(Ai,e),Pi(Ti,Ti.current),!0}function Ni(e,t,n){var r=e.stateNode;if(!r)throw Error(a(169));n?(e=Fi(e,t,_i),r.__reactInternalMemoizedMergedChildContext=e,Ei(Ti),Ei(Ai),Pi(Ai,e)):Ei(Ti),Pi(Ti,n)}var Li=null,Bi=!1,$i=!1;function Oi(e){null===Li?Li=[e]:Li.push(e)}function Vi(){if(!$i&&null!==Li){$i=!0;var e=0,t=xt;try{var n=Li;for(xt=1;e<n.length;e++){var r=n[e];do{r=r(!0)}while(null!==r)}Li=null,Bi=!1}catch(i){throw null!==Li&&(Li=Li.slice(e+1)),Ye(Ze,Vi),i}finally{xt=t,$i=!1}}return null}var Hi=[],Ui=0,Wi=null,Gi=0,Yi=[],qi=0,Ki=null,Qi=1,Xi="";function Ji(e,t){Hi[Ui++]=Gi,Hi[Ui++]=Wi,Wi=e,Gi=t}function Zi(e,t,n){Yi[qi++]=Qi,Yi[qi++]=Xi,Yi[qi++]=Ki,Ki=e;var r=Qi;e=Xi;var i=32-ot(r)-1;r&=~(1<<i),n+=1;var a=32-ot(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Qi=1<<32-ot(t)+i|n<<i|r,Xi=a+e}else Qi=1<<a|n<<i|r,Xi=e}function ea(e){null!==e.return&&(Ji(e,1),Zi(e,1,0))}function ta(e){for(;e===Wi;)Wi=Hi[--Ui],Hi[Ui]=null,Gi=Hi[--Ui],Hi[Ui]=null;for(;e===Ki;)Ki=Yi[--qi],Yi[qi]=null,Xi=Yi[--qi],Yi[qi]=null,Qi=Yi[--qi],Yi[qi]=null}var na=null,ra=null,ia=!1,aa=null;function oa(e,t){var n=Rc(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,null===(t=e.deletions)?(e.deletions=[n],e.flags|=16):t.push(n)}function sa(e,t){switch(e.tag){case 5:var n=e.type;return null!==(t=1!==t.nodeType||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t)&&(e.stateNode=t,na=e,ra=ci(t.firstChild),!0);case 6:return null!==(t=""===e.pendingProps||3!==t.nodeType?null:t)&&(e.stateNode=t,na=e,ra=null,!0);case 13:return null!==(t=8!==t.nodeType?null:t)&&(n=null!==Ki?{id:Qi,overflow:Xi}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},(n=Rc(18,null,null,0)).stateNode=t,n.return=e,e.child=n,na=e,ra=null,!0);default:return!1}}function la(e){return 0!==(1&e.mode)&&0===(128&e.flags)}function ca(e){if(ia){var t=ra;if(t){var n=t;if(!sa(e,t)){if(la(e))throw Error(a(418));t=ci(n.nextSibling);var r=na;t&&sa(e,t)?oa(r,n):(e.flags=-4097&e.flags|2,ia=!1,na=e)}}else{if(la(e))throw Error(a(418));e.flags=-4097&e.flags|2,ia=!1,na=e}}}function da(e){for(e=e.return;null!==e&&5!==e.tag&&3!==e.tag&&13!==e.tag;)e=e.return;na=e}function ua(e){if(e!==na)return!1;if(!ia)return da(e),ia=!0,!1;var t;if((t=3!==e.tag)&&!(t=5!==e.tag)&&(t="head"!==(t=e.type)&&"body"!==t&&!ni(e.type,e.memoizedProps)),t&&(t=ra)){if(la(e))throw pa(),Error(a(418));for(;t;)oa(e,t),t=ci(t.nextSibling)}if(da(e),13===e.tag){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(a(317));e:{for(e=e.nextSibling,t=0;e;){if(8===e.nodeType){var n=e.data;if("/$"===n){if(0===t){ra=ci(e.nextSibling);break e}t--}else"$"!==n&&"$!"!==n&&"$?"!==n||t++}e=e.nextSibling}ra=null}}else ra=na?ci(e.stateNode.nextSibling):null;return!0}function pa(){for(var e=ra;e;)e=ci(e.nextSibling)}function ha(){ra=na=null,ia=!1}function fa(e){null===aa?aa=[e]:aa.push(e)}var ma=y.ReactCurrentBatchConfig;function ga(e,t,n){if(null!==(e=n.ref)&&"function"!==typeof e&&"object"!==typeof e){if(n._owner){if(n=n._owner){if(1!==n.tag)throw Error(a(309));var r=n.stateNode}if(!r)throw Error(a(147,e));var i=r,o=""+e;return null!==t&&null!==t.ref&&"function"===typeof t.ref&&t.ref._stringRef===o?t.ref:(t=function(e){var t=i.refs;null===e?delete t[o]:t[o]=e},t._stringRef=o,t)}if("string"!==typeof e)throw Error(a(284));if(!n._owner)throw Error(a(290,e))}return e}function va(e,t){throw e=Object.prototype.toString.call(t),Error(a(31,"[object Object]"===e?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ba(e){return(0,e._init)(e._payload)}function xa(e){function t(t,n){if(e){var r=t.deletions;null===r?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;null!==r;)t(n,r),r=r.sibling;return null}function r(e,t){for(e=new Map;null!==t;)null!==t.key?e.set(t.key,t):e.set(t.index,t),t=t.sibling;return e}function i(e,t){return(e=Mc(e,t)).index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?null!==(r=t.alternate)?(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=2,n):(t.flags|=1048576,n)}function s(t){return e&&null===t.alternate&&(t.flags|=2),t}function l(e,t,n,r){return null===t||6!==t.tag?((t=Nc(n,e.mode,r)).return=e,t):((t=i(t,n)).return=e,t)}function c(e,t,n,r){var a=n.type;return a===k?u(e,t,n.props.children,r,n.key):null!==t&&(t.elementType===a||"object"===typeof a&&null!==a&&a.$$typeof===z&&ba(a)===t.type)?((r=i(t,n.props)).ref=ga(e,t,n),r.return=e,r):((r=Dc(n.type,n.key,n.props,null,e.mode,r)).ref=ga(e,t,n),r.return=e,r)}function d(e,t,n,r){return null===t||4!==t.tag||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?((t=Lc(n,e.mode,r)).return=e,t):((t=i(t,n.children||[])).return=e,t)}function u(e,t,n,r,a){return null===t||7!==t.tag?((t=Fc(n,e.mode,r,a)).return=e,t):((t=i(t,n)).return=e,t)}function p(e,t,n){if("string"===typeof t&&""!==t||"number"===typeof t)return(t=Nc(""+t,e.mode,n)).return=e,t;if("object"===typeof t&&null!==t){switch(t.$$typeof){case w:return(n=Dc(t.type,t.key,t.props,null,e.mode,n)).ref=ga(e,null,t),n.return=e,n;case S:return(t=Lc(t,e.mode,n)).return=e,t;case z:return p(e,(0,t._init)(t._payload),n)}if(te(t)||F(t))return(t=Fc(t,e.mode,n,null)).return=e,t;va(e,t)}return null}function h(e,t,n,r){var i=null!==t?t.key:null;if("string"===typeof n&&""!==n||"number"===typeof n)return null!==i?null:l(e,t,""+n,r);if("object"===typeof n&&null!==n){switch(n.$$typeof){case w:return n.key===i?c(e,t,n,r):null;case S:return n.key===i?d(e,t,n,r):null;case z:return h(e,t,(i=n._init)(n._payload),r)}if(te(n)||F(n))return null!==i?null:u(e,t,n,r,null);va(e,n)}return null}function f(e,t,n,r,i){if("string"===typeof r&&""!==r||"number"===typeof r)return l(t,e=e.get(n)||null,""+r,i);if("object"===typeof r&&null!==r){switch(r.$$typeof){case w:return c(t,e=e.get(null===r.key?n:r.key)||null,r,i);case S:return d(t,e=e.get(null===r.key?n:r.key)||null,r,i);case z:return f(e,t,n,(0,r._init)(r._payload),i)}if(te(r)||F(r))return u(t,e=e.get(n)||null,r,i,null);va(t,r)}return null}function m(i,a,s,l){for(var c=null,d=null,u=a,m=a=0,g=null;null!==u&&m<s.length;m++){u.index>m?(g=u,u=null):g=u.sibling;var v=h(i,u,s[m],l);if(null===v){null===u&&(u=g);break}e&&u&&null===v.alternate&&t(i,u),a=o(v,a,m),null===d?c=v:d.sibling=v,d=v,u=g}if(m===s.length)return n(i,u),ia&&Ji(i,m),c;if(null===u){for(;m<s.length;m++)null!==(u=p(i,s[m],l))&&(a=o(u,a,m),null===d?c=u:d.sibling=u,d=u);return ia&&Ji(i,m),c}for(u=r(i,u);m<s.length;m++)null!==(g=f(u,i,m,s[m],l))&&(e&&null!==g.alternate&&u.delete(null===g.key?m:g.key),a=o(g,a,m),null===d?c=g:d.sibling=g,d=g);return e&&u.forEach((function(e){return t(i,e)})),ia&&Ji(i,m),c}function g(i,s,l,c){var d=F(l);if("function"!==typeof d)throw Error(a(150));if(null==(l=d.call(l)))throw Error(a(151));for(var u=d=null,m=s,g=s=0,v=null,b=l.next();null!==m&&!b.done;g++,b=l.next()){m.index>g?(v=m,m=null):v=m.sibling;var x=h(i,m,b.value,c);if(null===x){null===m&&(m=v);break}e&&m&&null===x.alternate&&t(i,m),s=o(x,s,g),null===u?d=x:u.sibling=x,u=x,m=v}if(b.done)return n(i,m),ia&&Ji(i,g),d;if(null===m){for(;!b.done;g++,b=l.next())null!==(b=p(i,b.value,c))&&(s=o(b,s,g),null===u?d=b:u.sibling=b,u=b);return ia&&Ji(i,g),d}for(m=r(i,m);!b.done;g++,b=l.next())null!==(b=f(m,i,g,b.value,c))&&(e&&null!==b.alternate&&m.delete(null===b.key?g:b.key),s=o(b,s,g),null===u?d=b:u.sibling=b,u=b);return e&&m.forEach((function(e){return t(i,e)})),ia&&Ji(i,g),d}return function e(r,a,o,l){if("object"===typeof o&&null!==o&&o.type===k&&null===o.key&&(o=o.props.children),"object"===typeof o&&null!==o){switch(o.$$typeof){case w:e:{for(var c=o.key,d=a;null!==d;){if(d.key===c){if((c=o.type)===k){if(7===d.tag){n(r,d.sibling),(a=i(d,o.props.children)).return=r,r=a;break e}}else if(d.elementType===c||"object"===typeof c&&null!==c&&c.$$typeof===z&&ba(c)===d.type){n(r,d.sibling),(a=i(d,o.props)).ref=ga(r,d,o),a.return=r,r=a;break e}n(r,d);break}t(r,d),d=d.sibling}o.type===k?((a=Fc(o.props.children,r.mode,l,o.key)).return=r,r=a):((l=Dc(o.type,o.key,o.props,null,r.mode,l)).ref=ga(r,a,o),l.return=r,r=l)}return s(r);case S:e:{for(d=o.key;null!==a;){if(a.key===d){if(4===a.tag&&a.stateNode.containerInfo===o.containerInfo&&a.stateNode.implementation===o.implementation){n(r,a.sibling),(a=i(a,o.children||[])).return=r,r=a;break e}n(r,a);break}t(r,a),a=a.sibling}(a=Lc(o,r.mode,l)).return=r,r=a}return s(r);case z:return e(r,a,(d=o._init)(o._payload),l)}if(te(o))return m(r,a,o,l);if(F(o))return g(r,a,o,l);va(r,o)}return"string"===typeof o&&""!==o||"number"===typeof o?(o=""+o,null!==a&&6===a.tag?(n(r,a.sibling),(a=i(a,o)).return=r,r=a):(n(r,a),(a=Nc(o,r.mode,l)).return=r,r=a),s(r)):n(r,a)}}var ya=xa(!0),wa=xa(!1),Sa=ji(null),ka=null,ja=null,Ea=null;function Pa(){Ea=ja=ka=null}function Ca(e){var t=Sa.current;Ei(Sa),e._currentValue=t}function Aa(e,t,n){for(;null!==e;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,null!==r&&(r.childLanes|=t)):null!==r&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ta(e,t){ka=e,Ea=ja=null,null!==(e=e.dependencies)&&null!==e.firstContext&&(0!==(e.lanes&t)&&(xs=!0),e.firstContext=null)}function _a(e){var t=e._currentValue;if(Ea!==e)if(e={context:e,memoizedValue:t,next:null},null===ja){if(null===ka)throw Error(a(308));ja=e,ka.dependencies={lanes:0,firstContext:e}}else ja=ja.next=e;return t}var Ra=null;function za(e){null===Ra?Ra=[e]:Ra.push(e)}function Ma(e,t,n,r){var i=t.interleaved;return null===i?(n.next=n,za(t)):(n.next=i.next,i.next=n),t.interleaved=n,Da(e,r)}function Da(e,t){e.lanes|=t;var n=e.alternate;for(null!==n&&(n.lanes|=t),n=e,e=e.return;null!==e;)e.childLanes|=t,null!==(n=e.alternate)&&(n.childLanes|=t),n=e,e=e.return;return 3===n.tag?n.stateNode:null}var Fa=!1;function Ia(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Na(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function La(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(e,t,n){var r=e.updateQueue;if(null===r)return null;if(r=r.shared,0!==(2&Al)){var i=r.pending;return null===i?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Da(e,n)}return null===(i=r.interleaved)?(t.next=t,za(r)):(t.next=i.next,i.next=t),r.interleaved=t,Da(e,n)}function $a(e,t,n){if(null!==(t=t.updateQueue)&&(t=t.shared,0!==(4194240&n))){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,bt(e,n)}}function Oa(e,t){var n=e.updateQueue,r=e.alternate;if(null!==r&&n===(r=r.updateQueue)){var i=null,a=null;if(null!==(n=n.firstBaseUpdate)){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};null===a?i=a=o:a=a.next=o,n=n.next}while(null!==n);null===a?i=a=t:a=a.next=t}else i=a=t;return n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},void(e.updateQueue=n)}null===(e=n.lastBaseUpdate)?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Va(e,t,n,r){var i=e.updateQueue;Fa=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(null!==s){i.shared.pending=null;var l=s,c=l.next;l.next=null,null===o?a=c:o.next=c,o=l;var d=e.alternate;null!==d&&((s=(d=d.updateQueue).lastBaseUpdate)!==o&&(null===s?d.firstBaseUpdate=c:s.next=c,d.lastBaseUpdate=l))}if(null!==a){var u=i.baseState;for(o=0,d=c=l=null,s=a;;){var p=s.lane,h=s.eventTime;if((r&p)===p){null!==d&&(d=d.next={eventTime:h,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var f=e,m=s;switch(p=t,h=n,m.tag){case 1:if("function"===typeof(f=m.payload)){u=f.call(h,u,p);break e}u=f;break e;case 3:f.flags=-65537&f.flags|128;case 0:if(null===(p="function"===typeof(f=m.payload)?f.call(h,u,p):f)||void 0===p)break e;u=N({},u,p);break e;case 2:Fa=!0}}null!==s.callback&&0!==s.lane&&(e.flags|=64,null===(p=i.effects)?i.effects=[s]:p.push(s))}else h={eventTime:h,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},null===d?(c=d=h,l=u):d=d.next=h,o|=p;if(null===(s=s.next)){if(null===(s=i.shared.pending))break;s=(p=s).next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}if(null===d&&(l=u),i.baseState=l,i.firstBaseUpdate=c,i.lastBaseUpdate=d,null!==(t=i.shared.interleaved)){i=t;do{o|=i.lane,i=i.next}while(i!==t)}else null===a&&(i.shared.lanes=0);Il|=o,e.lanes=o,e.memoizedState=u}}function Ha(e,t,n){if(e=t.effects,t.effects=null,null!==e)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(null!==i){if(r.callback=null,r=n,"function"!==typeof i)throw Error(a(191,i));i.call(r)}}}var Ua={},Wa=ji(Ua),Ga=ji(Ua),Ya=ji(Ua);function qa(e){if(e===Ua)throw Error(a(174));return e}function Ka(e,t){switch(Pi(Ya,t),Pi(Ga,e),Pi(Wa,Ua),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:le(null,"");break;default:t=le(t=(e=8===e?t.parentNode:t).namespaceURI||null,e=e.tagName)}Ei(Wa),Pi(Wa,t)}function Qa(){Ei(Wa),Ei(Ga),Ei(Ya)}function Xa(e){qa(Ya.current);var t=qa(Wa.current),n=le(t,e.type);t!==n&&(Pi(Ga,e),Pi(Wa,n))}function Ja(e){Ga.current===e&&(Ei(Wa),Ei(Ga))}var Za=ji(0);function eo(e){for(var t=e;null!==t;){if(13===t.tag){var n=t.memoizedState;if(null!==n&&(null===(n=n.dehydrated)||"$?"===n.data||"$!"===n.data))return t}else if(19===t.tag&&void 0!==t.memoizedProps.revealOrder){if(0!==(128&t.flags))return t}else if(null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var to=[];function no(){for(var e=0;e<to.length;e++)to[e]._workInProgressVersionPrimary=null;to.length=0}var ro=y.ReactCurrentDispatcher,io=y.ReactCurrentBatchConfig,ao=0,oo=null,so=null,lo=null,co=!1,uo=!1,po=0,ho=0;function fo(){throw Error(a(321))}function mo(e,t){if(null===t)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!sr(e[n],t[n]))return!1;return!0}function go(e,t,n,r,i,o){if(ao=o,oo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ro.current=null===e||null===e.memoizedState?Zo:es,e=n(r,i),uo){o=0;do{if(uo=!1,po=0,25<=o)throw Error(a(301));o+=1,lo=so=null,t.updateQueue=null,ro.current=ts,e=n(r,i)}while(uo)}if(ro.current=Jo,t=null!==so&&null!==so.next,ao=0,lo=so=oo=null,co=!1,t)throw Error(a(300));return e}function vo(){var e=0!==po;return po=0,e}function bo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return null===lo?oo.memoizedState=lo=e:lo=lo.next=e,lo}function xo(){if(null===so){var e=oo.alternate;e=null!==e?e.memoizedState:null}else e=so.next;var t=null===lo?oo.memoizedState:lo.next;if(null!==t)lo=t,so=e;else{if(null===e)throw Error(a(310));e={memoizedState:(so=e).memoizedState,baseState:so.baseState,baseQueue:so.baseQueue,queue:so.queue,next:null},null===lo?oo.memoizedState=lo=e:lo=lo.next=e}return lo}function yo(e,t){return"function"===typeof t?t(e):t}function wo(e){var t=xo(),n=t.queue;if(null===n)throw Error(a(311));n.lastRenderedReducer=e;var r=so,i=r.baseQueue,o=n.pending;if(null!==o){if(null!==i){var s=i.next;i.next=o.next,o.next=s}r.baseQueue=i=o,n.pending=null}if(null!==i){o=i.next,r=r.baseState;var l=s=null,c=null,d=o;do{var u=d.lane;if((ao&u)===u)null!==c&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var p={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};null===c?(l=c=p,s=r):c=c.next=p,oo.lanes|=u,Il|=u}d=d.next}while(null!==d&&d!==o);null===c?s=r:c.next=l,sr(r,t.memoizedState)||(xs=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=c,n.lastRenderedState=r}if(null!==(e=n.interleaved)){i=e;do{o=i.lane,oo.lanes|=o,Il|=o,i=i.next}while(i!==e)}else null===i&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function So(e){var t=xo(),n=t.queue;if(null===n)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(null!==i){n.pending=null;var s=i=i.next;do{o=e(o,s.action),s=s.next}while(s!==i);sr(o,t.memoizedState)||(xs=!0),t.memoizedState=o,null===t.baseQueue&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ko(){}function jo(e,t){var n=oo,r=xo(),i=t(),o=!sr(r.memoizedState,i);if(o&&(r.memoizedState=i,xs=!0),r=r.queue,Io(Co.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||null!==lo&&1&lo.memoizedState.tag){if(n.flags|=2048,Ro(9,Po.bind(null,n,r,i,t),void 0,null),null===Tl)throw Error(a(349));0!==(30&ao)||Eo(n,t,i)}return i}function Eo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},null===(t=oo.updateQueue)?(t={lastEffect:null,stores:null},oo.updateQueue=t,t.stores=[e]):null===(n=t.stores)?t.stores=[e]:n.push(e)}function Po(e,t,n,r){t.value=n,t.getSnapshot=r,Ao(t)&&To(e)}function Co(e,t,n){return n((function(){Ao(t)&&To(e)}))}function Ao(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!sr(e,n)}catch(r){return!0}}function To(e){var t=Da(e,1);null!==t&&nc(t,e,1,-1)}function _o(e){var t=bo();return"function"===typeof e&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:yo,lastRenderedState:e},t.queue=e,e=e.dispatch=qo.bind(null,oo,e),[t.memoizedState,e]}function Ro(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},null===(t=oo.updateQueue)?(t={lastEffect:null,stores:null},oo.updateQueue=t,t.lastEffect=e.next=e):null===(n=t.lastEffect)?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zo(){return xo().memoizedState}function Mo(e,t,n,r){var i=bo();oo.flags|=e,i.memoizedState=Ro(1|t,n,void 0,void 0===r?null:r)}function Do(e,t,n,r){var i=xo();r=void 0===r?null:r;var a=void 0;if(null!==so){var o=so.memoizedState;if(a=o.destroy,null!==r&&mo(r,o.deps))return void(i.memoizedState=Ro(t,n,a,r))}oo.flags|=e,i.memoizedState=Ro(1|t,n,a,r)}function Fo(e,t){return Mo(8390656,8,e,t)}function Io(e,t){return Do(2048,8,e,t)}function No(e,t){return Do(4,2,e,t)}function Lo(e,t){return Do(4,4,e,t)}function Bo(e,t){return"function"===typeof t?(e=e(),t(e),function(){t(null)}):null!==t&&void 0!==t?(e=e(),t.current=e,function(){t.current=null}):void 0}function $o(e,t,n){return n=null!==n&&void 0!==n?n.concat([e]):null,Do(4,4,Bo.bind(null,t,e),n)}function Oo(){}function Vo(e,t){var n=xo();t=void 0===t?null:t;var r=n.memoizedState;return null!==r&&null!==t&&mo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ho(e,t){var n=xo();t=void 0===t?null:t;var r=n.memoizedState;return null!==r&&null!==t&&mo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Uo(e,t,n){return 0===(21&ao)?(e.baseState&&(e.baseState=!1,xs=!0),e.memoizedState=n):(sr(n,t)||(n=mt(),oo.lanes|=n,Il|=n,e.baseState=!0),t)}function Wo(e,t){var n=xt;xt=0!==n&&4>n?n:4,e(!0);var r=io.transition;io.transition={};try{e(!1),t()}finally{xt=n,io.transition=r}}function Go(){return xo().memoizedState}function Yo(e,t,n){var r=tc(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ko(e))Qo(t,n);else if(null!==(n=Ma(e,t,n,r))){nc(n,e,r,ec()),Xo(n,t,r)}}function qo(e,t,n){var r=tc(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ko(e))Qo(t,i);else{var a=e.alternate;if(0===e.lanes&&(null===a||0===a.lanes)&&null!==(a=t.lastRenderedReducer))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,sr(s,o)){var l=t.interleaved;return null===l?(i.next=i,za(t)):(i.next=l.next,l.next=i),void(t.interleaved=i)}}catch(c){}null!==(n=Ma(e,t,i,r))&&(nc(n,e,r,i=ec()),Xo(n,t,r))}}function Ko(e){var t=e.alternate;return e===oo||null!==t&&t===oo}function Qo(e,t){uo=co=!0;var n=e.pending;null===n?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Xo(e,t,n){if(0!==(4194240&n)){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,bt(e,n)}}var Jo={readContext:_a,useCallback:fo,useContext:fo,useEffect:fo,useImperativeHandle:fo,useInsertionEffect:fo,useLayoutEffect:fo,useMemo:fo,useReducer:fo,useRef:fo,useState:fo,useDebugValue:fo,useDeferredValue:fo,useTransition:fo,useMutableSource:fo,useSyncExternalStore:fo,useId:fo,unstable_isNewReconciler:!1},Zo={readContext:_a,useCallback:function(e,t){return bo().memoizedState=[e,void 0===t?null:t],e},useContext:_a,useEffect:Fo,useImperativeHandle:function(e,t,n){return n=null!==n&&void 0!==n?n.concat([e]):null,Mo(4194308,4,Bo.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Mo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Mo(4,2,e,t)},useMemo:function(e,t){var n=bo();return t=void 0===t?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=bo();return t=void 0!==n?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Yo.bind(null,oo,e),[r.memoizedState,e]},useRef:function(e){return e={current:e},bo().memoizedState=e},useState:_o,useDebugValue:Oo,useDeferredValue:function(e){return bo().memoizedState=e},useTransition:function(){var e=_o(!1),t=e[0];return e=Wo.bind(null,e[1]),bo().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=oo,i=bo();if(ia){if(void 0===n)throw Error(a(407));n=n()}else{if(n=t(),null===Tl)throw Error(a(349));0!==(30&ao)||Eo(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Fo(Co.bind(null,r,o,e),[e]),r.flags|=2048,Ro(9,Po.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=bo(),t=Tl.identifierPrefix;if(ia){var n=Xi;t=":"+t+"R"+(n=(Qi&~(1<<32-ot(Qi)-1)).toString(32)+n),0<(n=po++)&&(t+="H"+n.toString(32)),t+=":"}else t=":"+t+"r"+(n=ho++).toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},es={readContext:_a,useCallback:Vo,useContext:_a,useEffect:Io,useImperativeHandle:$o,useInsertionEffect:No,useLayoutEffect:Lo,useMemo:Ho,useReducer:wo,useRef:zo,useState:function(){return wo(yo)},useDebugValue:Oo,useDeferredValue:function(e){return Uo(xo(),so.memoizedState,e)},useTransition:function(){return[wo(yo)[0],xo().memoizedState]},useMutableSource:ko,useSyncExternalStore:jo,useId:Go,unstable_isNewReconciler:!1},ts={readContext:_a,useCallback:Vo,useContext:_a,useEffect:Io,useImperativeHandle:$o,useInsertionEffect:No,useLayoutEffect:Lo,useMemo:Ho,useReducer:So,useRef:zo,useState:function(){return So(yo)},useDebugValue:Oo,useDeferredValue:function(e){var t=xo();return null===so?t.memoizedState=e:Uo(t,so.memoizedState,e)},useTransition:function(){return[So(yo)[0],xo().memoizedState]},useMutableSource:ko,useSyncExternalStore:jo,useId:Go,unstable_isNewReconciler:!1};function ns(e,t){if(e&&e.defaultProps){for(var n in t=N({},t),e=e.defaultProps)void 0===t[n]&&(t[n]=e[n]);return t}return t}function rs(e,t,n,r){n=null===(n=n(r,t=e.memoizedState))||void 0===n?t:N({},t,n),e.memoizedState=n,0===e.lanes&&(e.updateQueue.baseState=n)}var is={isMounted:function(e){return!!(e=e._reactInternals)&&Ve(e)===e},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ec(),i=tc(e),a=La(r,i);a.payload=t,void 0!==n&&null!==n&&(a.callback=n),null!==(t=Ba(e,a,i))&&(nc(t,e,i,r),$a(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ec(),i=tc(e),a=La(r,i);a.tag=1,a.payload=t,void 0!==n&&null!==n&&(a.callback=n),null!==(t=Ba(e,a,i))&&(nc(t,e,i,r),$a(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ec(),r=tc(e),i=La(n,r);i.tag=2,void 0!==t&&null!==t&&(i.callback=t),null!==(t=Ba(e,i,r))&&(nc(t,e,r,n),$a(t,e,r))}};function as(e,t,n,r,i,a,o){return"function"===typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(r,a,o):!t.prototype||!t.prototype.isPureReactComponent||(!lr(n,r)||!lr(i,a))}function os(e,t,n){var r=!1,i=Ci,a=t.contextType;return"object"===typeof a&&null!==a?a=_a(a):(i=zi(t)?_i:Ai.current,a=(r=null!==(r=t.contextTypes)&&void 0!==r)?Ri(e,i):Ci),t=new t(n,a),e.memoizedState=null!==t.state&&void 0!==t.state?t.state:null,t.updater=is,e.stateNode=t,t._reactInternals=e,r&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function ss(e,t,n,r){e=t.state,"function"===typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(n,r),"function"===typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&is.enqueueReplaceState(t,t.state,null)}function ls(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Ia(e);var a=t.contextType;"object"===typeof a&&null!==a?i.context=_a(a):(a=zi(t)?_i:Ai.current,i.context=Ri(e,a)),i.state=e.memoizedState,"function"===typeof(a=t.getDerivedStateFromProps)&&(rs(e,t,a,n),i.state=e.memoizedState),"function"===typeof t.getDerivedStateFromProps||"function"===typeof i.getSnapshotBeforeUpdate||"function"!==typeof i.UNSAFE_componentWillMount&&"function"!==typeof i.componentWillMount||(t=i.state,"function"===typeof i.componentWillMount&&i.componentWillMount(),"function"===typeof i.UNSAFE_componentWillMount&&i.UNSAFE_componentWillMount(),t!==i.state&&is.enqueueReplaceState(i,i.state,null),Va(e,n,i,r),i.state=e.memoizedState),"function"===typeof i.componentDidMount&&(e.flags|=4194308)}function cs(e,t){try{var n="",r=t;do{n+=O(r),r=r.return}while(r);var i=n}catch(a){i="\nError generating stack: "+a.message+"\n"+a.stack}return{value:e,source:t,stack:i,digest:null}}function ds(e,t,n){return{value:e,source:null,stack:null!=n?n:null,digest:null!=t?t:null}}function us(e,t){try{console.error(t.value)}catch(n){setTimeout((function(){throw n}))}}var ps="function"===typeof WeakMap?WeakMap:Map;function hs(e,t,n){(n=La(-1,n)).tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ul||(Ul=!0,Wl=r),us(0,t)},n}function fs(e,t,n){(n=La(-1,n)).tag=3;var r=e.type.getDerivedStateFromError;if("function"===typeof r){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){us(0,t)}}var a=e.stateNode;return null!==a&&"function"===typeof a.componentDidCatch&&(n.callback=function(){us(0,t),"function"!==typeof r&&(null===Gl?Gl=new Set([this]):Gl.add(this));var e=t.stack;this.componentDidCatch(t.value,{componentStack:null!==e?e:""})}),n}function ms(e,t,n){var r=e.pingCache;if(null===r){r=e.pingCache=new ps;var i=new Set;r.set(t,i)}else void 0===(i=r.get(t))&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Ec.bind(null,e,t,n),t.then(e,e))}function gs(e){do{var t;if((t=13===e.tag)&&(t=null===(t=e.memoizedState)||null!==t.dehydrated),t)return e;e=e.return}while(null!==e);return null}function vs(e,t,n,r,i){return 0===(1&e.mode)?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,1===n.tag&&(null===n.alternate?n.tag=17:((t=La(-1,1)).tag=2,Ba(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var bs=y.ReactCurrentOwner,xs=!1;function ys(e,t,n,r){t.child=null===e?wa(t,null,n,r):ya(t,e.child,n,r)}function ws(e,t,n,r,i){n=n.render;var a=t.ref;return Ta(t,i),r=go(e,t,n,r,a,i),n=vo(),null===e||xs?(ia&&n&&ea(t),t.flags|=1,ys(e,t,r,i),t.child):(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Us(e,t,i))}function Ss(e,t,n,r,i){if(null===e){var a=n.type;return"function"!==typeof a||zc(a)||void 0!==a.defaultProps||null!==n.compare||void 0!==n.defaultProps?((e=Dc(n.type,null,r,t,t.mode,i)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=a,ks(e,t,a,r,i))}if(a=e.child,0===(e.lanes&i)){var o=a.memoizedProps;if((n=null!==(n=n.compare)?n:lr)(o,r)&&e.ref===t.ref)return Us(e,t,i)}return t.flags|=1,(e=Mc(a,r)).ref=t.ref,e.return=t,t.child=e}function ks(e,t,n,r,i){if(null!==e){var a=e.memoizedProps;if(lr(a,r)&&e.ref===t.ref){if(xs=!1,t.pendingProps=r=a,0===(e.lanes&i))return t.lanes=e.lanes,Us(e,t,i);0!==(131072&e.flags)&&(xs=!0)}}return Ps(e,t,n,r,i)}function js(e,t,n){var r=t.pendingProps,i=r.children,a=null!==e?e.memoizedState:null;if("hidden"===r.mode)if(0===(1&t.mode))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pi(Ml,zl),zl|=n;else{if(0===(1073741824&n))return e=null!==a?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Pi(Ml,zl),zl|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=null!==a?a.baseLanes:n,Pi(Ml,zl),zl|=r}else null!==a?(r=a.baseLanes|n,t.memoizedState=null):r=n,Pi(Ml,zl),zl|=r;return ys(e,t,i,n),t.child}function Es(e,t){var n=t.ref;(null===e&&null!==n||null!==e&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ps(e,t,n,r,i){var a=zi(n)?_i:Ai.current;return a=Ri(t,a),Ta(t,i),n=go(e,t,n,r,a,i),r=vo(),null===e||xs?(ia&&r&&ea(t),t.flags|=1,ys(e,t,n,i),t.child):(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Us(e,t,i))}function Cs(e,t,n,r,i){if(zi(n)){var a=!0;Ii(t)}else a=!1;if(Ta(t,i),null===t.stateNode)Hs(e,t),os(t,n,r),ls(t,n,r,i),r=!0;else if(null===e){var o=t.stateNode,s=t.memoizedProps;o.props=s;var l=o.context,c=n.contextType;"object"===typeof c&&null!==c?c=_a(c):c=Ri(t,c=zi(n)?_i:Ai.current);var d=n.getDerivedStateFromProps,u="function"===typeof d||"function"===typeof o.getSnapshotBeforeUpdate;u||"function"!==typeof o.UNSAFE_componentWillReceiveProps&&"function"!==typeof o.componentWillReceiveProps||(s!==r||l!==c)&&ss(t,o,r,c),Fa=!1;var p=t.memoizedState;o.state=p,Va(t,r,o,i),l=t.memoizedState,s!==r||p!==l||Ti.current||Fa?("function"===typeof d&&(rs(t,n,d,r),l=t.memoizedState),(s=Fa||as(t,n,s,r,p,l,c))?(u||"function"!==typeof o.UNSAFE_componentWillMount&&"function"!==typeof o.componentWillMount||("function"===typeof o.componentWillMount&&o.componentWillMount(),"function"===typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount()),"function"===typeof o.componentDidMount&&(t.flags|=4194308)):("function"===typeof o.componentDidMount&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),o.props=r,o.state=l,o.context=c,r=s):("function"===typeof o.componentDidMount&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Na(e,t),s=t.memoizedProps,c=t.type===t.elementType?s:ns(t.type,s),o.props=c,u=t.pendingProps,p=o.context,"object"===typeof(l=n.contextType)&&null!==l?l=_a(l):l=Ri(t,l=zi(n)?_i:Ai.current);var h=n.getDerivedStateFromProps;(d="function"===typeof h||"function"===typeof o.getSnapshotBeforeUpdate)||"function"!==typeof o.UNSAFE_componentWillReceiveProps&&"function"!==typeof o.componentWillReceiveProps||(s!==u||p!==l)&&ss(t,o,r,l),Fa=!1,p=t.memoizedState,o.state=p,Va(t,r,o,i);var f=t.memoizedState;s!==u||p!==f||Ti.current||Fa?("function"===typeof h&&(rs(t,n,h,r),f=t.memoizedState),(c=Fa||as(t,n,c,r,p,f,l)||!1)?(d||"function"!==typeof o.UNSAFE_componentWillUpdate&&"function"!==typeof o.componentWillUpdate||("function"===typeof o.componentWillUpdate&&o.componentWillUpdate(r,f,l),"function"===typeof o.UNSAFE_componentWillUpdate&&o.UNSAFE_componentWillUpdate(r,f,l)),"function"===typeof o.componentDidUpdate&&(t.flags|=4),"function"===typeof o.getSnapshotBeforeUpdate&&(t.flags|=1024)):("function"!==typeof o.componentDidUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),"function"!==typeof o.getSnapshotBeforeUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=f),o.props=r,o.state=f,o.context=l,r=c):("function"!==typeof o.componentDidUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),"function"!==typeof o.getSnapshotBeforeUpdate||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return As(e,t,n,r,a,i)}function As(e,t,n,r,i,a){Es(e,t);var o=0!==(128&t.flags);if(!r&&!o)return i&&Ni(t,n,!1),Us(e,t,a);r=t.stateNode,bs.current=t;var s=o&&"function"!==typeof n.getDerivedStateFromError?null:r.render();return t.flags|=1,null!==e&&o?(t.child=ya(t,e.child,null,a),t.child=ya(t,null,s,a)):ys(e,t,s,a),t.memoizedState=r.state,i&&Ni(t,n,!0),t.child}function Ts(e){var t=e.stateNode;t.pendingContext?Di(0,t.pendingContext,t.pendingContext!==t.context):t.context&&Di(0,t.context,!1),Ka(e,t.containerInfo)}function _s(e,t,n,r,i){return ha(),fa(i),t.flags|=256,ys(e,t,n,r),t.child}var Rs,zs,Ms,Ds,Fs={dehydrated:null,treeContext:null,retryLane:0};function Is(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ns(e,t,n){var r,i=t.pendingProps,o=Za.current,s=!1,l=0!==(128&t.flags);if((r=l)||(r=(null===e||null!==e.memoizedState)&&0!==(2&o)),r?(s=!0,t.flags&=-129):null!==e&&null===e.memoizedState||(o|=1),Pi(Za,1&o),null===e)return ca(t),null!==(e=t.memoizedState)&&null!==(e=e.dehydrated)?(0===(1&t.mode)?t.lanes=1:"$!"===e.data?t.lanes=8:t.lanes=1073741824,null):(l=i.children,e=i.fallback,s?(i=t.mode,s=t.child,l={mode:"hidden",children:l},0===(1&i)&&null!==s?(s.childLanes=0,s.pendingProps=l):s=Ic(l,i,0,null),e=Fc(e,i,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=Is(n),t.memoizedState=Fs,e):Ls(t,l));if(null!==(o=e.memoizedState)&&null!==(r=o.dehydrated))return function(e,t,n,r,i,o,s){if(n)return 256&t.flags?(t.flags&=-257,Bs(e,t,s,r=ds(Error(a(422))))):null!==t.memoizedState?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=Ic({mode:"visible",children:r.children},i,0,null),(o=Fc(o,i,s,null)).flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,0!==(1&t.mode)&&ya(t,e.child,null,s),t.child.memoizedState=Is(s),t.memoizedState=Fs,o);if(0===(1&t.mode))return Bs(e,t,s,null);if("$!"===i.data){if(r=i.nextSibling&&i.nextSibling.dataset)var l=r.dgst;return r=l,Bs(e,t,s,r=ds(o=Error(a(419)),r,void 0))}if(l=0!==(s&e.childLanes),xs||l){if(null!==(r=Tl)){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}0!==(i=0!==(i&(r.suspendedLanes|s))?0:i)&&i!==o.retryLane&&(o.retryLane=i,Da(e,i),nc(r,e,i,-1))}return mc(),Bs(e,t,s,r=ds(Error(a(421))))}return"$?"===i.data?(t.flags|=128,t.child=e.child,t=Cc.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,ra=ci(i.nextSibling),na=t,ia=!0,aa=null,null!==e&&(Yi[qi++]=Qi,Yi[qi++]=Xi,Yi[qi++]=Ki,Qi=e.id,Xi=e.overflow,Ki=t),t=Ls(t,r.children),t.flags|=4096,t)}(e,t,l,i,r,o,n);if(s){s=i.fallback,l=t.mode,r=(o=e.child).sibling;var c={mode:"hidden",children:i.children};return 0===(1&l)&&t.child!==o?((i=t.child).childLanes=0,i.pendingProps=c,t.deletions=null):(i=Mc(o,c)).subtreeFlags=14680064&o.subtreeFlags,null!==r?s=Mc(r,s):(s=Fc(s,l,n,null)).flags|=2,s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,l=null===(l=e.child.memoizedState)?Is(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},s.memoizedState=l,s.childLanes=e.childLanes&~n,t.memoizedState=Fs,i}return e=(s=e.child).sibling,i=Mc(s,{mode:"visible",children:i.children}),0===(1&t.mode)&&(i.lanes=n),i.return=t,i.sibling=null,null!==e&&(null===(n=t.deletions)?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=i,t.memoizedState=null,i}function Ls(e,t){return(t=Ic({mode:"visible",children:t},e.mode,0,null)).return=e,e.child=t}function Bs(e,t,n,r){return null!==r&&fa(r),ya(t,e.child,null,n),(e=Ls(t,t.pendingProps.children)).flags|=2,t.memoizedState=null,e}function $s(e,t,n){e.lanes|=t;var r=e.alternate;null!==r&&(r.lanes|=t),Aa(e.return,t,n)}function Os(e,t,n,r,i){var a=e.memoizedState;null===a?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function Vs(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(ys(e,t,r.children,n),0!==(2&(r=Za.current)))r=1&r|2,t.flags|=128;else{if(null!==e&&0!==(128&e.flags))e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&$s(e,n,t);else if(19===e.tag)$s(e,n,t);else if(null!==e.child){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;null===e.sibling;){if(null===e.return||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Pi(Za,r),0===(1&t.mode))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;null!==n;)null!==(e=n.alternate)&&null===eo(e)&&(i=n),n=n.sibling;null===(n=i)?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Os(t,!1,i,n,a);break;case"backwards":for(n=null,i=t.child,t.child=null;null!==i;){if(null!==(e=i.alternate)&&null===eo(e)){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Os(t,!0,n,null,a);break;case"together":Os(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Hs(e,t){0===(1&t.mode)&&null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Us(e,t,n){if(null!==e&&(t.dependencies=e.dependencies),Il|=t.lanes,0===(n&t.childLanes))return null;if(null!==e&&t.child!==e.child)throw Error(a(153));if(null!==t.child){for(n=Mc(e=t.child,e.pendingProps),t.child=n,n.return=t;null!==e.sibling;)e=e.sibling,(n=n.sibling=Mc(e,e.pendingProps)).return=t;n.sibling=null}return t.child}function Ws(e,t){if(!ia)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;null!==t;)null!==t.alternate&&(n=t),t=t.sibling;null===n?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;null!==n;)null!==n.alternate&&(r=n),n=n.sibling;null===r?t||null===e.tail?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Gs(e){var t=null!==e.alternate&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;null!==i;)n|=i.lanes|i.childLanes,r|=14680064&i.subtreeFlags,r|=14680064&i.flags,i.return=e,i=i.sibling;else for(i=e.child;null!==i;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Ys(e,t,n){var r=t.pendingProps;switch(ta(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gs(t),null;case 1:case 17:return zi(t.type)&&Mi(),Gs(t),null;case 3:return r=t.stateNode,Qa(),Ei(Ti),Ei(Ai),no(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),null!==e&&null!==e.child||(ua(t)?t.flags|=4:null===e||e.memoizedState.isDehydrated&&0===(256&t.flags)||(t.flags|=1024,null!==aa&&(oc(aa),aa=null))),zs(e,t),Gs(t),null;case 5:Ja(t);var i=qa(Ya.current);if(n=t.type,null!==e&&null!=t.stateNode)Ms(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(null===t.stateNode)throw Error(a(166));return Gs(t),null}if(e=qa(Wa.current),ua(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[pi]=t,r[hi]=o,e=0!==(1&t.mode),n){case"dialog":Br("cancel",r),Br("close",r);break;case"iframe":case"object":case"embed":Br("load",r);break;case"video":case"audio":for(i=0;i<Fr.length;i++)Br(Fr[i],r);break;case"source":Br("error",r);break;case"img":case"image":case"link":Br("error",r),Br("load",r);break;case"details":Br("toggle",r);break;case"input":Q(r,o),Br("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},Br("invalid",r);break;case"textarea":ie(r,o),Br("invalid",r)}for(var l in be(n,o),i=null,o)if(o.hasOwnProperty(l)){var c=o[l];"children"===l?"string"===typeof c?r.textContent!==c&&(!0!==o.suppressHydrationWarning&&Jr(r.textContent,c,e),i=["children",c]):"number"===typeof c&&r.textContent!==""+c&&(!0!==o.suppressHydrationWarning&&Jr(r.textContent,c,e),i=["children",""+c]):s.hasOwnProperty(l)&&null!=c&&"onScroll"===l&&Br("scroll",r)}switch(n){case"input":G(r),Z(r,o,!0);break;case"textarea":G(r),oe(r);break;case"select":case"option":break;default:"function"===typeof o.onClick&&(r.onclick=Zr)}r=i,t.updateQueue=r,null!==r&&(t.flags|=4)}else{l=9===i.nodeType?i:i.ownerDocument,"http://www.w3.org/1999/xhtml"===e&&(e=se(n)),"http://www.w3.org/1999/xhtml"===e?"script"===n?((e=l.createElement("div")).innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):"string"===typeof r.is?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),"select"===n&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[pi]=t,e[hi]=r,Rs(e,t,!1,!1),t.stateNode=e;e:{switch(l=xe(n,r),n){case"dialog":Br("cancel",e),Br("close",e),i=r;break;case"iframe":case"object":case"embed":Br("load",e),i=r;break;case"video":case"audio":for(i=0;i<Fr.length;i++)Br(Fr[i],e);i=r;break;case"source":Br("error",e),i=r;break;case"img":case"image":case"link":Br("error",e),Br("load",e),i=r;break;case"details":Br("toggle",e),i=r;break;case"input":Q(e,r),i=K(e,r),Br("invalid",e);break;case"option":default:i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=N({},r,{value:void 0}),Br("invalid",e);break;case"textarea":ie(e,r),i=re(e,r),Br("invalid",e)}for(o in be(n,i),c=i)if(c.hasOwnProperty(o)){var d=c[o];"style"===o?ge(e,d):"dangerouslySetInnerHTML"===o?null!=(d=d?d.__html:void 0)&&ue(e,d):"children"===o?"string"===typeof d?("textarea"!==n||""!==d)&&pe(e,d):"number"===typeof d&&pe(e,""+d):"suppressContentEditableWarning"!==o&&"suppressHydrationWarning"!==o&&"autoFocus"!==o&&(s.hasOwnProperty(o)?null!=d&&"onScroll"===o&&Br("scroll",e):null!=d&&x(e,o,d,l))}switch(n){case"input":G(e),Z(e,r,!1);break;case"textarea":G(e),oe(e);break;case"option":null!=r.value&&e.setAttribute("value",""+U(r.value));break;case"select":e.multiple=!!r.multiple,null!=(o=r.value)?ne(e,!!r.multiple,o,!1):null!=r.defaultValue&&ne(e,!!r.multiple,r.defaultValue,!0);break;default:"function"===typeof i.onClick&&(e.onclick=Zr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}null!==t.ref&&(t.flags|=512,t.flags|=2097152)}return Gs(t),null;case 6:if(e&&null!=t.stateNode)Ds(e,t,e.memoizedProps,r);else{if("string"!==typeof r&&null===t.stateNode)throw Error(a(166));if(n=qa(Ya.current),qa(Wa.current),ua(t)){if(r=t.stateNode,n=t.memoizedProps,r[pi]=t,(o=r.nodeValue!==n)&&null!==(e=na))switch(e.tag){case 3:Jr(r.nodeValue,n,0!==(1&e.mode));break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&Jr(r.nodeValue,n,0!==(1&e.mode))}o&&(t.flags|=4)}else(r=(9===n.nodeType?n:n.ownerDocument).createTextNode(r))[pi]=t,t.stateNode=r}return Gs(t),null;case 13:if(Ei(Za),r=t.memoizedState,null===e||null!==e.memoizedState&&null!==e.memoizedState.dehydrated){if(ia&&null!==ra&&0!==(1&t.mode)&&0===(128&t.flags))pa(),ha(),t.flags|=98560,o=!1;else if(o=ua(t),null!==r&&null!==r.dehydrated){if(null===e){if(!o)throw Error(a(318));if(!(o=null!==(o=t.memoizedState)?o.dehydrated:null))throw Error(a(317));o[pi]=t}else ha(),0===(128&t.flags)&&(t.memoizedState=null),t.flags|=4;Gs(t),o=!1}else null!==aa&&(oc(aa),aa=null),o=!0;if(!o)return 65536&t.flags?t:null}return 0!==(128&t.flags)?(t.lanes=n,t):((r=null!==r)!==(null!==e&&null!==e.memoizedState)&&r&&(t.child.flags|=8192,0!==(1&t.mode)&&(null===e||0!==(1&Za.current)?0===Dl&&(Dl=3):mc())),null!==t.updateQueue&&(t.flags|=4),Gs(t),null);case 4:return Qa(),zs(e,t),null===e&&Vr(t.stateNode.containerInfo),Gs(t),null;case 10:return Ca(t.type._context),Gs(t),null;case 19:if(Ei(Za),null===(o=t.memoizedState))return Gs(t),null;if(r=0!==(128&t.flags),null===(l=o.rendering))if(r)Ws(o,!1);else{if(0!==Dl||null!==e&&0!==(128&e.flags))for(e=t.child;null!==e;){if(null!==(l=eo(e))){for(t.flags|=128,Ws(o,!1),null!==(r=l.updateQueue)&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;null!==n;)e=r,(o=n).flags&=14680066,null===(l=o.alternate)?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=null===e?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Pi(Za,1&Za.current|2),t.child}e=e.sibling}null!==o.tail&&Xe()>Vl&&(t.flags|=128,r=!0,Ws(o,!1),t.lanes=4194304)}else{if(!r)if(null!==(e=eo(l))){if(t.flags|=128,r=!0,null!==(n=e.updateQueue)&&(t.updateQueue=n,t.flags|=4),Ws(o,!0),null===o.tail&&"hidden"===o.tailMode&&!l.alternate&&!ia)return Gs(t),null}else 2*Xe()-o.renderingStartTime>Vl&&1073741824!==n&&(t.flags|=128,r=!0,Ws(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(null!==(n=o.last)?n.sibling=l:t.child=l,o.last=l)}return null!==o.tail?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Xe(),t.sibling=null,n=Za.current,Pi(Za,r?1&n|2:1&n),t):(Gs(t),null);case 22:case 23:return uc(),r=null!==t.memoizedState,null!==e&&null!==e.memoizedState!==r&&(t.flags|=8192),r&&0!==(1&t.mode)?0!==(1073741824&zl)&&(Gs(t),6&t.subtreeFlags&&(t.flags|=8192)):Gs(t),null;case 24:case 25:return null}throw Error(a(156,t.tag))}function qs(e,t){switch(ta(t),t.tag){case 1:return zi(t.type)&&Mi(),65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 3:return Qa(),Ei(Ti),Ei(Ai),no(),0!==(65536&(e=t.flags))&&0===(128&e)?(t.flags=-65537&e|128,t):null;case 5:return Ja(t),null;case 13:if(Ei(Za),null!==(e=t.memoizedState)&&null!==e.dehydrated){if(null===t.alternate)throw Error(a(340));ha()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 19:return Ei(Za),null;case 4:return Qa(),null;case 10:return Ca(t.type._context),null;case 22:case 23:return uc(),null;default:return null}}Rs=function(e,t){for(var n=t.child;null!==n;){if(5===n.tag||6===n.tag)e.appendChild(n.stateNode);else if(4!==n.tag&&null!==n.child){n.child.return=n,n=n.child;continue}if(n===t)break;for(;null===n.sibling;){if(null===n.return||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},zs=function(){},Ms=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,qa(Wa.current);var a,o=null;switch(n){case"input":i=K(e,i),r=K(e,r),o=[];break;case"select":i=N({},i,{value:void 0}),r=N({},r,{value:void 0}),o=[];break;case"textarea":i=re(e,i),r=re(e,r),o=[];break;default:"function"!==typeof i.onClick&&"function"===typeof r.onClick&&(e.onclick=Zr)}for(d in be(n,r),n=null,i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&null!=i[d])if("style"===d){var l=i[d];for(a in l)l.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else"dangerouslySetInnerHTML"!==d&&"children"!==d&&"suppressContentEditableWarning"!==d&&"suppressHydrationWarning"!==d&&"autoFocus"!==d&&(s.hasOwnProperty(d)?o||(o=[]):(o=o||[]).push(d,null));for(d in r){var c=r[d];if(l=null!=i?i[d]:void 0,r.hasOwnProperty(d)&&c!==l&&(null!=c||null!=l))if("style"===d)if(l){for(a in l)!l.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&l[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(o||(o=[]),o.push(d,n)),n=c;else"dangerouslySetInnerHTML"===d?(c=c?c.__html:void 0,l=l?l.__html:void 0,null!=c&&l!==c&&(o=o||[]).push(d,c)):"children"===d?"string"!==typeof c&&"number"!==typeof c||(o=o||[]).push(d,""+c):"suppressContentEditableWarning"!==d&&"suppressHydrationWarning"!==d&&(s.hasOwnProperty(d)?(null!=c&&"onScroll"===d&&Br("scroll",e),o||l===c||(o=[])):(o=o||[]).push(d,c))}n&&(o=o||[]).push("style",n);var d=o;(t.updateQueue=d)&&(t.flags|=4)}},Ds=function(e,t,n,r){n!==r&&(t.flags|=4)};var Ks=!1,Qs=!1,Xs="function"===typeof WeakSet?WeakSet:Set,Js=null;function Zs(e,t){var n=e.ref;if(null!==n)if("function"===typeof n)try{n(null)}catch(r){jc(e,t,r)}else n.current=null}function el(e,t,n){try{n()}catch(r){jc(e,t,r)}}var tl=!1;function nl(e,t,n){var r=t.updateQueue;if(null!==(r=null!==r?r.lastEffect:null)){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,void 0!==a&&el(t,n,a)}i=i.next}while(i!==r)}}function rl(e,t){if(null!==(t=null!==(t=t.updateQueue)?t.lastEffect:null)){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function il(e){var t=e.ref;if(null!==t){var n=e.stateNode;e.tag,e=n,"function"===typeof t?t(e):t.current=e}}function al(e){var t=e.alternate;null!==t&&(e.alternate=null,al(t)),e.child=null,e.deletions=null,e.sibling=null,5===e.tag&&(null!==(t=e.stateNode)&&(delete t[pi],delete t[hi],delete t[mi],delete t[gi],delete t[vi])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ol(e){return 5===e.tag||3===e.tag||4===e.tag}function sl(e){e:for(;;){for(;null===e.sibling;){if(null===e.return||ol(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;5!==e.tag&&6!==e.tag&&18!==e.tag;){if(2&e.flags)continue e;if(null===e.child||4===e.tag)continue e;e.child.return=e,e=e.child}if(!(2&e.flags))return e.stateNode}}function ll(e,t,n){var r=e.tag;if(5===r||6===r)e=e.stateNode,t?8===n.nodeType?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(8===n.nodeType?(t=n.parentNode).insertBefore(e,n):(t=n).appendChild(e),null!==(n=n._reactRootContainer)&&void 0!==n||null!==t.onclick||(t.onclick=Zr));else if(4!==r&&null!==(e=e.child))for(ll(e,t,n),e=e.sibling;null!==e;)ll(e,t,n),e=e.sibling}function cl(e,t,n){var r=e.tag;if(5===r||6===r)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(4!==r&&null!==(e=e.child))for(cl(e,t,n),e=e.sibling;null!==e;)cl(e,t,n),e=e.sibling}var dl=null,ul=!1;function pl(e,t,n){for(n=n.child;null!==n;)hl(e,t,n),n=n.sibling}function hl(e,t,n){if(at&&"function"===typeof at.onCommitFiberUnmount)try{at.onCommitFiberUnmount(it,n)}catch(s){}switch(n.tag){case 5:Qs||Zs(n,t);case 6:var r=dl,i=ul;dl=null,pl(e,t,n),ul=i,null!==(dl=r)&&(ul?(e=dl,n=n.stateNode,8===e.nodeType?e.parentNode.removeChild(n):e.removeChild(n)):dl.removeChild(n.stateNode));break;case 18:null!==dl&&(ul?(e=dl,n=n.stateNode,8===e.nodeType?li(e.parentNode,n):1===e.nodeType&&li(e,n),Vt(e)):li(dl,n.stateNode));break;case 4:r=dl,i=ul,dl=n.stateNode.containerInfo,ul=!0,pl(e,t,n),dl=r,ul=i;break;case 0:case 11:case 14:case 15:if(!Qs&&(null!==(r=n.updateQueue)&&null!==(r=r.lastEffect))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,void 0!==o&&(0!==(2&a)||0!==(4&a))&&el(n,t,o),i=i.next}while(i!==r)}pl(e,t,n);break;case 1:if(!Qs&&(Zs(n,t),"function"===typeof(r=n.stateNode).componentWillUnmount))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){jc(n,t,s)}pl(e,t,n);break;case 21:pl(e,t,n);break;case 22:1&n.mode?(Qs=(r=Qs)||null!==n.memoizedState,pl(e,t,n),Qs=r):pl(e,t,n);break;default:pl(e,t,n)}}function fl(e){var t=e.updateQueue;if(null!==t){e.updateQueue=null;var n=e.stateNode;null===n&&(n=e.stateNode=new Xs),t.forEach((function(t){var r=Ac.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))}))}}function ml(e,t){var n=t.deletions;if(null!==n)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,s=t,l=s;e:for(;null!==l;){switch(l.tag){case 5:dl=l.stateNode,ul=!1;break e;case 3:case 4:dl=l.stateNode.containerInfo,ul=!0;break e}l=l.return}if(null===dl)throw Error(a(160));hl(o,s,i),dl=null,ul=!1;var c=i.alternate;null!==c&&(c.return=null),i.return=null}catch(d){jc(i,t,d)}}if(12854&t.subtreeFlags)for(t=t.child;null!==t;)gl(t,e),t=t.sibling}function gl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ml(t,e),vl(e),4&r){try{nl(3,e,e.return),rl(3,e)}catch(g){jc(e,e.return,g)}try{nl(5,e,e.return)}catch(g){jc(e,e.return,g)}}break;case 1:ml(t,e),vl(e),512&r&&null!==n&&Zs(n,n.return);break;case 5:if(ml(t,e),vl(e),512&r&&null!==n&&Zs(n,n.return),32&e.flags){var i=e.stateNode;try{pe(i,"")}catch(g){jc(e,e.return,g)}}if(4&r&&null!=(i=e.stateNode)){var o=e.memoizedProps,s=null!==n?n.memoizedProps:o,l=e.type,c=e.updateQueue;if(e.updateQueue=null,null!==c)try{"input"===l&&"radio"===o.type&&null!=o.name&&X(i,o),xe(l,s);var d=xe(l,o);for(s=0;s<c.length;s+=2){var u=c[s],p=c[s+1];"style"===u?ge(i,p):"dangerouslySetInnerHTML"===u?ue(i,p):"children"===u?pe(i,p):x(i,u,p,d)}switch(l){case"input":J(i,o);break;case"textarea":ae(i,o);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var f=o.value;null!=f?ne(i,!!o.multiple,f,!1):h!==!!o.multiple&&(null!=o.defaultValue?ne(i,!!o.multiple,o.defaultValue,!0):ne(i,!!o.multiple,o.multiple?[]:"",!1))}i[hi]=o}catch(g){jc(e,e.return,g)}}break;case 6:if(ml(t,e),vl(e),4&r){if(null===e.stateNode)throw Error(a(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(g){jc(e,e.return,g)}}break;case 3:if(ml(t,e),vl(e),4&r&&null!==n&&n.memoizedState.isDehydrated)try{Vt(t.containerInfo)}catch(g){jc(e,e.return,g)}break;case 4:default:ml(t,e),vl(e);break;case 13:ml(t,e),vl(e),8192&(i=e.child).flags&&(o=null!==i.memoizedState,i.stateNode.isHidden=o,!o||null!==i.alternate&&null!==i.alternate.memoizedState||(Ol=Xe())),4&r&&fl(e);break;case 22:if(u=null!==n&&null!==n.memoizedState,1&e.mode?(Qs=(d=Qs)||u,ml(t,e),Qs=d):ml(t,e),vl(e),8192&r){if(d=null!==e.memoizedState,(e.stateNode.isHidden=d)&&!u&&0!==(1&e.mode))for(Js=e,u=e.child;null!==u;){for(p=Js=u;null!==Js;){switch(f=(h=Js).child,h.tag){case 0:case 11:case 14:case 15:nl(4,h,h.return);break;case 1:Zs(h,h.return);var m=h.stateNode;if("function"===typeof m.componentWillUnmount){r=h,n=h.return;try{t=r,m.props=t.memoizedProps,m.state=t.memoizedState,m.componentWillUnmount()}catch(g){jc(r,n,g)}}break;case 5:Zs(h,h.return);break;case 22:if(null!==h.memoizedState){wl(p);continue}}null!==f?(f.return=h,Js=f):wl(p)}u=u.sibling}e:for(u=null,p=e;;){if(5===p.tag){if(null===u){u=p;try{i=p.stateNode,d?"function"===typeof(o=i.style).setProperty?o.setProperty("display","none","important"):o.display="none":(l=p.stateNode,s=void 0!==(c=p.memoizedProps.style)&&null!==c&&c.hasOwnProperty("display")?c.display:null,l.style.display=me("display",s))}catch(g){jc(e,e.return,g)}}}else if(6===p.tag){if(null===u)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch(g){jc(e,e.return,g)}}else if((22!==p.tag&&23!==p.tag||null===p.memoizedState||p===e)&&null!==p.child){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;null===p.sibling;){if(null===p.return||p.return===e)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:ml(t,e),vl(e),4&r&&fl(e);case 21:}}function vl(e){var t=e.flags;if(2&t){try{e:{for(var n=e.return;null!==n;){if(ol(n)){var r=n;break e}n=n.return}throw Error(a(160))}switch(r.tag){case 5:var i=r.stateNode;32&r.flags&&(pe(i,""),r.flags&=-33),cl(e,sl(e),i);break;case 3:case 4:var o=r.stateNode.containerInfo;ll(e,sl(e),o);break;default:throw Error(a(161))}}catch(s){jc(e,e.return,s)}e.flags&=-3}4096&t&&(e.flags&=-4097)}function bl(e,t,n){Js=e,xl(e,t,n)}function xl(e,t,n){for(var r=0!==(1&e.mode);null!==Js;){var i=Js,a=i.child;if(22===i.tag&&r){var o=null!==i.memoizedState||Ks;if(!o){var s=i.alternate,l=null!==s&&null!==s.memoizedState||Qs;s=Ks;var c=Qs;if(Ks=o,(Qs=l)&&!c)for(Js=i;null!==Js;)l=(o=Js).child,22===o.tag&&null!==o.memoizedState?Sl(i):null!==l?(l.return=o,Js=l):Sl(i);for(;null!==a;)Js=a,xl(a,t,n),a=a.sibling;Js=i,Ks=s,Qs=c}yl(e)}else 0!==(8772&i.subtreeFlags)&&null!==a?(a.return=i,Js=a):yl(e)}}function yl(e){for(;null!==Js;){var t=Js;if(0!==(8772&t.flags)){var n=t.alternate;try{if(0!==(8772&t.flags))switch(t.tag){case 0:case 11:case 15:Qs||rl(5,t);break;case 1:var r=t.stateNode;if(4&t.flags&&!Qs)if(null===n)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:ns(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;null!==o&&Ha(t,o,r);break;case 3:var s=t.updateQueue;if(null!==s){if(n=null,null!==t.child)switch(t.child.tag){case 5:case 1:n=t.child.stateNode}Ha(t,s,n)}break;case 5:var l=t.stateNode;if(null===n&&4&t.flags){n=l;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:case 4:case 12:case 19:case 17:case 21:case 22:case 23:case 25:break;case 13:if(null===t.memoizedState){var d=t.alternate;if(null!==d){var u=d.memoizedState;if(null!==u){var p=u.dehydrated;null!==p&&Vt(p)}}}break;default:throw Error(a(163))}Qs||512&t.flags&&il(t)}catch(h){jc(t,t.return,h)}}if(t===e){Js=null;break}if(null!==(n=t.sibling)){n.return=t.return,Js=n;break}Js=t.return}}function wl(e){for(;null!==Js;){var t=Js;if(t===e){Js=null;break}var n=t.sibling;if(null!==n){n.return=t.return,Js=n;break}Js=t.return}}function Sl(e){for(;null!==Js;){var t=Js;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{rl(4,t)}catch(l){jc(t,n,l)}break;case 1:var r=t.stateNode;if("function"===typeof r.componentDidMount){var i=t.return;try{r.componentDidMount()}catch(l){jc(t,i,l)}}var a=t.return;try{il(t)}catch(l){jc(t,a,l)}break;case 5:var o=t.return;try{il(t)}catch(l){jc(t,o,l)}}}catch(l){jc(t,t.return,l)}if(t===e){Js=null;break}var s=t.sibling;if(null!==s){s.return=t.return,Js=s;break}Js=t.return}}var kl,jl=Math.ceil,El=y.ReactCurrentDispatcher,Pl=y.ReactCurrentOwner,Cl=y.ReactCurrentBatchConfig,Al=0,Tl=null,_l=null,Rl=0,zl=0,Ml=ji(0),Dl=0,Fl=null,Il=0,Nl=0,Ll=0,Bl=null,$l=null,Ol=0,Vl=1/0,Hl=null,Ul=!1,Wl=null,Gl=null,Yl=!1,ql=null,Kl=0,Ql=0,Xl=null,Jl=-1,Zl=0;function ec(){return 0!==(6&Al)?Xe():-1!==Jl?Jl:Jl=Xe()}function tc(e){return 0===(1&e.mode)?1:0!==(2&Al)&&0!==Rl?Rl&-Rl:null!==ma.transition?(0===Zl&&(Zl=mt()),Zl):0!==(e=xt)?e:e=void 0===(e=window.event)?16:Qt(e.type)}function nc(e,t,n,r){if(50<Ql)throw Ql=0,Xl=null,Error(a(185));vt(e,n,r),0!==(2&Al)&&e===Tl||(e===Tl&&(0===(2&Al)&&(Nl|=n),4===Dl&&sc(e,Rl)),rc(e,r),1===n&&0===Al&&0===(1&t.mode)&&(Vl=Xe()+500,Bi&&Vi()))}function rc(e,t){var n=e.callbackNode;!function(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-ot(a),s=1<<o,l=i[o];-1===l?0!==(s&n)&&0===(s&r)||(i[o]=ht(s,t)):l<=t&&(e.expiredLanes|=s),a&=~s}}(e,t);var r=pt(e,e===Tl?Rl:0);if(0===r)null!==n&&qe(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(null!=n&&qe(n),1===t)0===e.tag?function(e){Bi=!0,Oi(e)}(lc.bind(null,e)):Oi(lc.bind(null,e)),oi((function(){0===(6&Al)&&Vi()})),n=null;else{switch(yt(r)){case 1:n=Ze;break;case 4:n=et;break;case 16:default:n=tt;break;case 536870912:n=rt}n=Tc(n,ic.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ic(e,t){if(Jl=-1,Zl=0,0!==(6&Al))throw Error(a(327));var n=e.callbackNode;if(Sc()&&e.callbackNode!==n)return null;var r=pt(e,e===Tl?Rl:0);if(0===r)return null;if(0!==(30&r)||0!==(r&e.expiredLanes)||t)t=gc(e,r);else{t=r;var i=Al;Al|=2;var o=fc();for(Tl===e&&Rl===t||(Hl=null,Vl=Xe()+500,pc(e,t));;)try{bc();break}catch(l){hc(e,l)}Pa(),El.current=o,Al=i,null!==_l?t=0:(Tl=null,Rl=0,t=Dl)}if(0!==t){if(2===t&&(0!==(i=ft(e))&&(r=i,t=ac(e,i))),1===t)throw n=Fl,pc(e,0),sc(e,r),rc(e,Xe()),n;if(6===t)sc(e,r);else{if(i=e.current.alternate,0===(30&r)&&!function(e){for(var t=e;;){if(16384&t.flags){var n=t.updateQueue;if(null!==n&&null!==(n=n.stores))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!sr(a(),i))return!1}catch(s){return!1}}}if(n=t.child,16384&t.subtreeFlags&&null!==n)n.return=t,t=n;else{if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}(i)&&(2===(t=gc(e,r))&&(0!==(o=ft(e))&&(r=o,t=ac(e,o))),1===t))throw n=Fl,pc(e,0),sc(e,r),rc(e,Xe()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(a(345));case 2:case 5:wc(e,$l,Hl);break;case 3:if(sc(e,r),(130023424&r)===r&&10<(t=Ol+500-Xe())){if(0!==pt(e,0))break;if(((i=e.suspendedLanes)&r)!==r){ec(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=ri(wc.bind(null,e,$l,Hl),t);break}wc(e,$l,Hl);break;case 4:if(sc(e,r),(4194240&r)===r)break;for(t=e.eventTimes,i=-1;0<r;){var s=31-ot(r);o=1<<s,(s=t[s])>i&&(i=s),r&=~o}if(r=i,10<(r=(120>(r=Xe()-r)?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*jl(r/1960))-r)){e.timeoutHandle=ri(wc.bind(null,e,$l,Hl),r);break}wc(e,$l,Hl);break;default:throw Error(a(329))}}}return rc(e,Xe()),e.callbackNode===n?ic.bind(null,e):null}function ac(e,t){var n=Bl;return e.current.memoizedState.isDehydrated&&(pc(e,t).flags|=256),2!==(e=gc(e,t))&&(t=$l,$l=n,null!==t&&oc(t)),e}function oc(e){null===$l?$l=e:$l.push.apply($l,e)}function sc(e,t){for(t&=~Ll,t&=~Nl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ot(t),r=1<<n;e[n]=-1,t&=~r}}function lc(e){if(0!==(6&Al))throw Error(a(327));Sc();var t=pt(e,0);if(0===(1&t))return rc(e,Xe()),null;var n=gc(e,t);if(0!==e.tag&&2===n){var r=ft(e);0!==r&&(t=r,n=ac(e,r))}if(1===n)throw n=Fl,pc(e,0),sc(e,t),rc(e,Xe()),n;if(6===n)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,wc(e,$l,Hl),rc(e,Xe()),null}function cc(e,t){var n=Al;Al|=1;try{return e(t)}finally{0===(Al=n)&&(Vl=Xe()+500,Bi&&Vi())}}function dc(e){null!==ql&&0===ql.tag&&0===(6&Al)&&Sc();var t=Al;Al|=1;var n=Cl.transition,r=xt;try{if(Cl.transition=null,xt=1,e)return e()}finally{xt=r,Cl.transition=n,0===(6&(Al=t))&&Vi()}}function uc(){zl=Ml.current,Ei(Ml)}function pc(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(-1!==n&&(e.timeoutHandle=-1,ii(n)),null!==_l)for(n=_l.return;null!==n;){var r=n;switch(ta(r),r.tag){case 1:null!==(r=r.type.childContextTypes)&&void 0!==r&&Mi();break;case 3:Qa(),Ei(Ti),Ei(Ai),no();break;case 5:Ja(r);break;case 4:Qa();break;case 13:case 19:Ei(Za);break;case 10:Ca(r.type._context);break;case 22:case 23:uc()}n=n.return}if(Tl=e,_l=e=Mc(e.current,null),Rl=zl=t,Dl=0,Fl=null,Ll=Nl=Il=0,$l=Bl=null,null!==Ra){for(t=0;t<Ra.length;t++)if(null!==(r=(n=Ra[t]).interleaved)){n.interleaved=null;var i=r.next,a=n.pending;if(null!==a){var o=a.next;a.next=i,r.next=o}n.pending=r}Ra=null}return e}function hc(e,t){for(;;){var n=_l;try{if(Pa(),ro.current=Jo,co){for(var r=oo.memoizedState;null!==r;){var i=r.queue;null!==i&&(i.pending=null),r=r.next}co=!1}if(ao=0,lo=so=oo=null,uo=!1,po=0,Pl.current=null,null===n||null===n.return){Dl=1,Fl=t,_l=null;break}e:{var o=e,s=n.return,l=n,c=t;if(t=Rl,l.flags|=32768,null!==c&&"object"===typeof c&&"function"===typeof c.then){var d=c,u=l,p=u.tag;if(0===(1&u.mode)&&(0===p||11===p||15===p)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var f=gs(s);if(null!==f){f.flags&=-257,vs(f,s,l,0,t),1&f.mode&&ms(o,d,t),c=d;var m=(t=f).updateQueue;if(null===m){var g=new Set;g.add(c),t.updateQueue=g}else m.add(c);break e}if(0===(1&t)){ms(o,d,t),mc();break e}c=Error(a(426))}else if(ia&&1&l.mode){var v=gs(s);if(null!==v){0===(65536&v.flags)&&(v.flags|=256),vs(v,s,l,0,t),fa(cs(c,l));break e}}o=c=cs(c,l),4!==Dl&&(Dl=2),null===Bl?Bl=[o]:Bl.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t,Oa(o,hs(0,c,t));break e;case 1:l=c;var b=o.type,x=o.stateNode;if(0===(128&o.flags)&&("function"===typeof b.getDerivedStateFromError||null!==x&&"function"===typeof x.componentDidCatch&&(null===Gl||!Gl.has(x)))){o.flags|=65536,t&=-t,o.lanes|=t,Oa(o,fs(o,l,t));break e}}o=o.return}while(null!==o)}yc(n)}catch(y){t=y,_l===n&&null!==n&&(_l=n=n.return);continue}break}}function fc(){var e=El.current;return El.current=Jo,null===e?Jo:e}function mc(){0!==Dl&&3!==Dl&&2!==Dl||(Dl=4),null===Tl||0===(268435455&Il)&&0===(268435455&Nl)||sc(Tl,Rl)}function gc(e,t){var n=Al;Al|=2;var r=fc();for(Tl===e&&Rl===t||(Hl=null,pc(e,t));;)try{vc();break}catch(i){hc(e,i)}if(Pa(),Al=n,El.current=r,null!==_l)throw Error(a(261));return Tl=null,Rl=0,Dl}function vc(){for(;null!==_l;)xc(_l)}function bc(){for(;null!==_l&&!Ke();)xc(_l)}function xc(e){var t=kl(e.alternate,e,zl);e.memoizedProps=e.pendingProps,null===t?yc(e):_l=t,Pl.current=null}function yc(e){var t=e;do{var n=t.alternate;if(e=t.return,0===(32768&t.flags)){if(null!==(n=Ys(n,t,zl)))return void(_l=n)}else{if(null!==(n=qs(n,t)))return n.flags&=32767,void(_l=n);if(null===e)return Dl=6,void(_l=null);e.flags|=32768,e.subtreeFlags=0,e.deletions=null}if(null!==(t=t.sibling))return void(_l=t);_l=t=e}while(null!==t);0===Dl&&(Dl=5)}function wc(e,t,n){var r=xt,i=Cl.transition;try{Cl.transition=null,xt=1,function(e,t,n,r){do{Sc()}while(null!==ql);if(0!==(6&Al))throw Error(a(327));n=e.finishedWork;var i=e.finishedLanes;if(null===n)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(function(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-ot(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}(e,o),e===Tl&&(_l=Tl=null,Rl=0),0===(2064&n.subtreeFlags)&&0===(2064&n.flags)||Yl||(Yl=!0,Tc(tt,(function(){return Sc(),null}))),o=0!==(15990&n.flags),0!==(15990&n.subtreeFlags)||o){o=Cl.transition,Cl.transition=null;var s=xt;xt=1;var l=Al;Al|=4,Pl.current=null,function(e,t){if(ei=Ut,hr(e=pr())){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{var r=(n=(n=e.ownerDocument)&&n.defaultView||window).getSelection&&n.getSelection();if(r&&0!==r.rangeCount){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch(w){n=null;break e}var s=0,l=-1,c=-1,d=0,u=0,p=e,h=null;t:for(;;){for(var f;p!==n||0!==i&&3!==p.nodeType||(l=s+i),p!==o||0!==r&&3!==p.nodeType||(c=s+r),3===p.nodeType&&(s+=p.nodeValue.length),null!==(f=p.firstChild);)h=p,p=f;for(;;){if(p===e)break t;if(h===n&&++d===i&&(l=s),h===o&&++u===r&&(c=s),null!==(f=p.nextSibling))break;h=(p=h).parentNode}p=f}n=-1===l||-1===c?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(ti={focusedElem:e,selectionRange:n},Ut=!1,Js=t;null!==Js;)if(e=(t=Js).child,0!==(1028&t.subtreeFlags)&&null!==e)e.return=t,Js=e;else for(;null!==Js;){t=Js;try{var m=t.alternate;if(0!==(1024&t.flags))switch(t.tag){case 0:case 11:case 15:case 5:case 6:case 4:case 17:break;case 1:if(null!==m){var g=m.memoizedProps,v=m.memoizedState,b=t.stateNode,x=b.getSnapshotBeforeUpdate(t.elementType===t.type?g:ns(t.type,g),v);b.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var y=t.stateNode.containerInfo;1===y.nodeType?y.textContent="":9===y.nodeType&&y.documentElement&&y.removeChild(y.documentElement);break;default:throw Error(a(163))}}catch(w){jc(t,t.return,w)}if(null!==(e=t.sibling)){e.return=t.return,Js=e;break}Js=t.return}m=tl,tl=!1}(e,n),gl(n,e),fr(ti),Ut=!!ei,ti=ei=null,e.current=n,bl(n,e,i),Qe(),Al=l,xt=s,Cl.transition=o}else e.current=n;if(Yl&&(Yl=!1,ql=e,Kl=i),o=e.pendingLanes,0===o&&(Gl=null),function(e){if(at&&"function"===typeof at.onCommitFiberRoot)try{at.onCommitFiberRoot(it,e,void 0,128===(128&e.current.flags))}catch(t){}}(n.stateNode),rc(e,Xe()),null!==t)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(Ul)throw Ul=!1,e=Wl,Wl=null,e;0!==(1&Kl)&&0!==e.tag&&Sc(),o=e.pendingLanes,0!==(1&o)?e===Xl?Ql++:(Ql=0,Xl=e):Ql=0,Vi()}(e,t,n,r)}finally{Cl.transition=i,xt=r}return null}function Sc(){if(null!==ql){var e=yt(Kl),t=Cl.transition,n=xt;try{if(Cl.transition=null,xt=16>e?16:e,null===ql)var r=!1;else{if(e=ql,ql=null,Kl=0,0!==(6&Al))throw Error(a(331));var i=Al;for(Al|=4,Js=e.current;null!==Js;){var o=Js,s=o.child;if(0!==(16&Js.flags)){var l=o.deletions;if(null!==l){for(var c=0;c<l.length;c++){var d=l[c];for(Js=d;null!==Js;){var u=Js;switch(u.tag){case 0:case 11:case 15:nl(8,u,o)}var p=u.child;if(null!==p)p.return=u,Js=p;else for(;null!==Js;){var h=(u=Js).sibling,f=u.return;if(al(u),u===d){Js=null;break}if(null!==h){h.return=f,Js=h;break}Js=f}}}var m=o.alternate;if(null!==m){var g=m.child;if(null!==g){m.child=null;do{var v=g.sibling;g.sibling=null,g=v}while(null!==g)}}Js=o}}if(0!==(2064&o.subtreeFlags)&&null!==s)s.return=o,Js=s;else e:for(;null!==Js;){if(0!==(2048&(o=Js).flags))switch(o.tag){case 0:case 11:case 15:nl(9,o,o.return)}var b=o.sibling;if(null!==b){b.return=o.return,Js=b;break e}Js=o.return}}var x=e.current;for(Js=x;null!==Js;){var y=(s=Js).child;if(0!==(2064&s.subtreeFlags)&&null!==y)y.return=s,Js=y;else e:for(s=x;null!==Js;){if(0!==(2048&(l=Js).flags))try{switch(l.tag){case 0:case 11:case 15:rl(9,l)}}catch(S){jc(l,l.return,S)}if(l===s){Js=null;break e}var w=l.sibling;if(null!==w){w.return=l.return,Js=w;break e}Js=l.return}}if(Al=i,Vi(),at&&"function"===typeof at.onPostCommitFiberRoot)try{at.onPostCommitFiberRoot(it,e)}catch(S){}r=!0}return r}finally{xt=n,Cl.transition=t}}return!1}function kc(e,t,n){e=Ba(e,t=hs(0,t=cs(n,t),1),1),t=ec(),null!==e&&(vt(e,1,t),rc(e,t))}function jc(e,t,n){if(3===e.tag)kc(e,e,n);else for(;null!==t;){if(3===t.tag){kc(t,e,n);break}if(1===t.tag){var r=t.stateNode;if("function"===typeof t.type.getDerivedStateFromError||"function"===typeof r.componentDidCatch&&(null===Gl||!Gl.has(r))){t=Ba(t,e=fs(t,e=cs(n,e),1),1),e=ec(),null!==t&&(vt(t,1,e),rc(t,e));break}}t=t.return}}function Ec(e,t,n){var r=e.pingCache;null!==r&&r.delete(t),t=ec(),e.pingedLanes|=e.suspendedLanes&n,Tl===e&&(Rl&n)===n&&(4===Dl||3===Dl&&(130023424&Rl)===Rl&&500>Xe()-Ol?pc(e,0):Ll|=n),rc(e,t)}function Pc(e,t){0===t&&(0===(1&e.mode)?t=1:(t=dt,0===(130023424&(dt<<=1))&&(dt=4194304)));var n=ec();null!==(e=Da(e,t))&&(vt(e,t,n),rc(e,n))}function Cc(e){var t=e.memoizedState,n=0;null!==t&&(n=t.retryLane),Pc(e,n)}function Ac(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;null!==i&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(a(314))}null!==r&&r.delete(t),Pc(e,n)}function Tc(e,t){return Ye(e,t)}function _c(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rc(e,t,n,r){return new _c(e,t,n,r)}function zc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function Mc(e,t){var n=e.alternate;return null===n?((n=Rc(e.tag,t,e.key,e.mode)).elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=14680064&e.flags,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Dc(e,t,n,r,i,o){var s=2;if(r=e,"function"===typeof e)zc(e)&&(s=1);else if("string"===typeof e)s=5;else e:switch(e){case k:return Fc(n.children,i,o,t);case j:s=8,i|=8;break;case E:return(e=Rc(12,n,t,2|i)).elementType=E,e.lanes=o,e;case T:return(e=Rc(13,n,t,i)).elementType=T,e.lanes=o,e;case _:return(e=Rc(19,n,t,i)).elementType=_,e.lanes=o,e;case M:return Ic(n,i,o,t);default:if("object"===typeof e&&null!==e)switch(e.$$typeof){case P:s=10;break e;case C:s=9;break e;case A:s=11;break e;case R:s=14;break e;case z:s=16,r=null;break e}throw Error(a(130,null==e?e:typeof e,""))}return(t=Rc(s,n,t,i)).elementType=e,t.type=r,t.lanes=o,t}function Fc(e,t,n,r){return(e=Rc(7,e,r,t)).lanes=n,e}function Ic(e,t,n,r){return(e=Rc(22,e,r,t)).elementType=M,e.lanes=n,e.stateNode={isHidden:!1},e}function Nc(e,t,n){return(e=Rc(6,e,null,t)).lanes=n,e}function Lc(e,t,n){return(t=Rc(4,null!==e.children?e.children:[],e.key,t)).lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Bc(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gt(0),this.expirationTimes=gt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gt(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function $c(e,t,n,r,i,a,o,s,l){return e=new Bc(e,t,n,s,l),1===t?(t=1,!0===a&&(t|=8)):t=0,a=Rc(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ia(a),e}function Oc(e){if(!e)return Ci;e:{if(Ve(e=e._reactInternals)!==e||1!==e.tag)throw Error(a(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(zi(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(null!==t);throw Error(a(171))}if(1===e.tag){var n=e.type;if(zi(n))return Fi(e,n,t)}return t}function Vc(e,t,n,r,i,a,o,s,l){return(e=$c(n,r,!0,e,0,a,0,s,l)).context=Oc(null),n=e.current,(a=La(r=ec(),i=tc(n))).callback=void 0!==t&&null!==t?t:null,Ba(n,a,i),e.current.lanes=i,vt(e,i,r),rc(e,r),e}function Hc(e,t,n,r){var i=t.current,a=ec(),o=tc(i);return n=Oc(n),null===t.context?t.context=n:t.pendingContext=n,(t=La(a,o)).payload={element:e},null!==(r=void 0===r?null:r)&&(t.callback=r),null!==(e=Ba(i,t,o))&&(nc(e,i,o,a),$a(e,i,o)),o}function Uc(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function Wc(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var n=e.retryLane;e.retryLane=0!==n&&n<t?n:t}}function Gc(e,t){Wc(e,t),(e=e.alternate)&&Wc(e,t)}kl=function(e,t,n){if(null!==e)if(e.memoizedProps!==t.pendingProps||Ti.current)xs=!0;else{if(0===(e.lanes&n)&&0===(128&t.flags))return xs=!1,function(e,t,n){switch(t.tag){case 3:Ts(t),ha();break;case 5:Xa(t);break;case 1:zi(t.type)&&Ii(t);break;case 4:Ka(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;Pi(Sa,r._currentValue),r._currentValue=i;break;case 13:if(null!==(r=t.memoizedState))return null!==r.dehydrated?(Pi(Za,1&Za.current),t.flags|=128,null):0!==(n&t.child.childLanes)?Ns(e,t,n):(Pi(Za,1&Za.current),null!==(e=Us(e,t,n))?e.sibling:null);Pi(Za,1&Za.current);break;case 19:if(r=0!==(n&t.childLanes),0!==(128&e.flags)){if(r)return Vs(e,t,n);t.flags|=128}if(null!==(i=t.memoizedState)&&(i.rendering=null,i.tail=null,i.lastEffect=null),Pi(Za,Za.current),r)break;return null;case 22:case 23:return t.lanes=0,js(e,t,n)}return Us(e,t,n)}(e,t,n);xs=0!==(131072&e.flags)}else xs=!1,ia&&0!==(1048576&t.flags)&&Zi(t,Gi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Hs(e,t),e=t.pendingProps;var i=Ri(t,Ai.current);Ta(t,n),i=go(null,t,r,e,i,n);var o=vo();return t.flags|=1,"object"===typeof i&&null!==i&&"function"===typeof i.render&&void 0===i.$$typeof?(t.tag=1,t.memoizedState=null,t.updateQueue=null,zi(r)?(o=!0,Ii(t)):o=!1,t.memoizedState=null!==i.state&&void 0!==i.state?i.state:null,Ia(t),i.updater=is,t.stateNode=i,i._reactInternals=t,ls(t,r,e,n),t=As(null,t,r,!0,o,n)):(t.tag=0,ia&&o&&ea(t),ys(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Hs(e,t),e=t.pendingProps,r=(i=r._init)(r._payload),t.type=r,i=t.tag=function(e){if("function"===typeof e)return zc(e)?1:0;if(void 0!==e&&null!==e){if((e=e.$$typeof)===A)return 11;if(e===R)return 14}return 2}(r),e=ns(r,e),i){case 0:t=Ps(null,t,r,e,n);break e;case 1:t=Cs(null,t,r,e,n);break e;case 11:t=ws(null,t,r,e,n);break e;case 14:t=Ss(null,t,r,ns(r.type,e),n);break e}throw Error(a(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,Ps(e,t,r,i=t.elementType===r?i:ns(r,i),n);case 1:return r=t.type,i=t.pendingProps,Cs(e,t,r,i=t.elementType===r?i:ns(r,i),n);case 3:e:{if(Ts(t),null===e)throw Error(a(387));r=t.pendingProps,i=(o=t.memoizedState).element,Na(e,t),Va(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,256&t.flags){t=_s(e,t,r,n,i=cs(Error(a(423)),t));break e}if(r!==i){t=_s(e,t,r,n,i=cs(Error(a(424)),t));break e}for(ra=ci(t.stateNode.containerInfo.firstChild),na=t,ia=!0,aa=null,n=wa(t,null,r,n),t.child=n;n;)n.flags=-3&n.flags|4096,n=n.sibling}else{if(ha(),r===i){t=Us(e,t,n);break e}ys(e,t,r,n)}t=t.child}return t;case 5:return Xa(t),null===e&&ca(t),r=t.type,i=t.pendingProps,o=null!==e?e.memoizedProps:null,s=i.children,ni(r,i)?s=null:null!==o&&ni(r,o)&&(t.flags|=32),Es(e,t),ys(e,t,s,n),t.child;case 6:return null===e&&ca(t),null;case 13:return Ns(e,t,n);case 4:return Ka(t,t.stateNode.containerInfo),r=t.pendingProps,null===e?t.child=ya(t,null,r,n):ys(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,ws(e,t,r,i=t.elementType===r?i:ns(r,i),n);case 7:return ys(e,t,t.pendingProps,n),t.child;case 8:case 12:return ys(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,s=i.value,Pi(Sa,r._currentValue),r._currentValue=s,null!==o)if(sr(o.value,s)){if(o.children===i.children&&!Ti.current){t=Us(e,t,n);break e}}else for(null!==(o=t.child)&&(o.return=t);null!==o;){var l=o.dependencies;if(null!==l){s=o.child;for(var c=l.firstContext;null!==c;){if(c.context===r){if(1===o.tag){(c=La(-1,n&-n)).tag=2;var d=o.updateQueue;if(null!==d){var u=(d=d.shared).pending;null===u?c.next=c:(c.next=u.next,u.next=c),d.pending=c}}o.lanes|=n,null!==(c=o.alternate)&&(c.lanes|=n),Aa(o.return,n,t),l.lanes|=n;break}c=c.next}}else if(10===o.tag)s=o.type===t.type?null:o.child;else if(18===o.tag){if(null===(s=o.return))throw Error(a(341));s.lanes|=n,null!==(l=s.alternate)&&(l.lanes|=n),Aa(s,n,t),s=o.sibling}else s=o.child;if(null!==s)s.return=o;else for(s=o;null!==s;){if(s===t){s=null;break}if(null!==(o=s.sibling)){o.return=s.return,s=o;break}s=s.return}o=s}ys(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Ta(t,n),r=r(i=_a(i)),t.flags|=1,ys(e,t,r,n),t.child;case 14:return i=ns(r=t.type,t.pendingProps),Ss(e,t,r,i=ns(r.type,i),n);case 15:return ks(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ns(r,i),Hs(e,t),t.tag=1,zi(r)?(e=!0,Ii(t)):e=!1,Ta(t,n),os(t,r,i),ls(t,r,i,n),As(null,t,r,!0,e,n);case 19:return Vs(e,t,n);case 22:return js(e,t,n)}throw Error(a(156,t.tag))};var Yc="function"===typeof reportError?reportError:function(e){console.error(e)};function qc(e){this._internalRoot=e}function Kc(e){this._internalRoot=e}function Qc(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType)}function Xc(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType&&(8!==e.nodeType||" react-mount-point-unstable "!==e.nodeValue))}function Jc(){}function Zc(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if("function"===typeof i){var s=i;i=function(){var e=Uc(o);s.call(e)}}Hc(t,o,e,i)}else o=function(e,t,n,r,i){if(i){if("function"===typeof r){var a=r;r=function(){var e=Uc(o);a.call(e)}}var o=Vc(t,r,e,0,null,!1,0,"",Jc);return e._reactRootContainer=o,e[fi]=o.current,Vr(8===e.nodeType?e.parentNode:e),dc(),o}for(;i=e.lastChild;)e.removeChild(i);if("function"===typeof r){var s=r;r=function(){var e=Uc(l);s.call(e)}}var l=$c(e,0,!1,null,0,!1,0,"",Jc);return e._reactRootContainer=l,e[fi]=l.current,Vr(8===e.nodeType?e.parentNode:e),dc((function(){Hc(t,l,n,r)})),l}(n,t,e,i,r);return Uc(o)}Kc.prototype.render=qc.prototype.render=function(e){var t=this._internalRoot;if(null===t)throw Error(a(409));Hc(e,t,null,null)},Kc.prototype.unmount=qc.prototype.unmount=function(){var e=this._internalRoot;if(null!==e){this._internalRoot=null;var t=e.containerInfo;dc((function(){Hc(null,e,null,null)})),t[fi]=null}},Kc.prototype.unstable_scheduleHydration=function(e){if(e){var t=jt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Mt.length&&0!==t&&t<Mt[n].priority;n++);Mt.splice(n,0,e),0===n&&Nt(e)}},wt=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ut(t.pendingLanes);0!==n&&(bt(t,1|n),rc(t,Xe()),0===(6&Al)&&(Vl=Xe()+500,Vi()))}break;case 13:dc((function(){var t=Da(e,1);if(null!==t){var n=ec();nc(t,e,1,n)}})),Gc(e,1)}},St=function(e){if(13===e.tag){var t=Da(e,134217728);if(null!==t)nc(t,e,134217728,ec());Gc(e,134217728)}},kt=function(e){if(13===e.tag){var t=tc(e),n=Da(e,t);if(null!==n)nc(n,e,t,ec());Gc(e,t)}},jt=function(){return xt},Et=function(e,t){var n=xt;try{return xt=e,t()}finally{xt=n}},Se=function(e,t,n){switch(t){case"input":if(J(e,n),t=n.name,"radio"===n.type&&null!=t){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=wi(r);if(!i)throw Error(a(90));Y(r),J(r,i)}}}break;case"textarea":ae(e,n);break;case"select":null!=(t=n.value)&&ne(e,!!n.multiple,t,!1)}},Ae=cc,Te=dc;var ed={usingClientEntryPoint:!1,Events:[xi,yi,wi,Pe,Ce,cc]},td={findFiberByHostInstance:bi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},nd={bundleType:td.bundleType,version:td.version,rendererPackageName:td.rendererPackageName,rendererConfig:td.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:y.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return null===(e=We(e))?null:e.stateNode},findFiberByHostInstance:td.findFiberByHostInstance||function(){return null},findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var rd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rd.isDisabled&&rd.supportsFiber)try{it=rd.inject(nd),at=rd}catch(de){}}t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ed,t.createPortal=function(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!Qc(t))throw Error(a(200));return function(e,t,n){var r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:S,key:null==r?null:""+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},t.createRoot=function(e,t){if(!Qc(e))throw Error(a(299));var n=!1,r="",i=Yc;return null!==t&&void 0!==t&&(!0===t.unstable_strictMode&&(n=!0),void 0!==t.identifierPrefix&&(r=t.identifierPrefix),void 0!==t.onRecoverableError&&(i=t.onRecoverableError)),t=$c(e,1,!1,null,0,n,0,r,i),e[fi]=t.current,Vr(8===e.nodeType?e.parentNode:e),new qc(t)},t.findDOMNode=function(e){if(null==e)return null;if(1===e.nodeType)return e;var t=e._reactInternals;if(void 0===t){if("function"===typeof e.render)throw Error(a(188));throw e=Object.keys(e).join(","),Error(a(268,e))}return e=null===(e=We(t))?null:e.stateNode},t.flushSync=function(e){return dc(e)},t.hydrate=function(e,t,n){if(!Xc(t))throw Error(a(200));return Zc(null,e,t,!0,n)},t.hydrateRoot=function(e,t,n){if(!Qc(e))throw Error(a(405));var r=null!=n&&n.hydratedSources||null,i=!1,o="",s=Yc;if(null!==n&&void 0!==n&&(!0===n.unstable_strictMode&&(i=!0),void 0!==n.identifierPrefix&&(o=n.identifierPrefix),void 0!==n.onRecoverableError&&(s=n.onRecoverableError)),t=Vc(t,null,e,1,null!=n?n:null,i,0,o,s),e[fi]=t.current,Vr(e),r)for(e=0;e<r.length;e++)i=(i=(n=r[e])._getVersion)(n._source),null==t.mutableSourceEagerHydrationData?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Kc(t)},t.render=function(e,t,n){if(!Xc(t))throw Error(a(200));return Zc(null,e,t,!1,n)},t.unmountComponentAtNode=function(e){if(!Xc(e))throw Error(a(40));return!!e._reactRootContainer&&(dc((function(){Zc(null,null,e,!1,(function(){e._reactRootContainer=null,e[fi]=null}))})),!0)},t.unstable_batchedUpdates=cc,t.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Xc(n))throw Error(a(200));if(null==e||void 0===e._reactInternals)throw Error(a(38));return Zc(e,t,n,!1,r)},t.version="18.3.1-next-f1338f8080-20240426"},391:(e,t,n)=>{"use strict";var r=n(950);t.createRoot=r.createRoot,t.hydrateRoot=r.hydrateRoot},950:(e,t,n)=>{"use strict";!function e(){if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"===typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}(),e.exports=n(730)},82:(e,t)=>{"use strict";var n=60103,r=60106,i=60107,a=60108,o=60114,s=60109,l=60110,c=60112,d=60113,u=60120,p=60115,h=60116,f=60121,m=60122,g=60117,v=60129,b=60131;if("function"===typeof Symbol&&Symbol.for){var x=Symbol.for;n=x("react.element"),r=x("react.portal"),i=x("react.fragment"),a=x("react.strict_mode"),o=x("react.profiler"),s=x("react.provider"),l=x("react.context"),c=x("react.forward_ref"),d=x("react.suspense"),u=x("react.suspense_list"),p=x("react.memo"),h=x("react.lazy"),f=x("react.block"),m=x("react.server.block"),g=x("react.fundamental"),v=x("react.debug_trace_mode"),b=x("react.legacy_hidden")}function y(e){if("object"===typeof e&&null!==e){var t=e.$$typeof;switch(t){case n:switch(e=e.type){case i:case o:case a:case d:case u:return e;default:switch(e=e&&e.$$typeof){case l:case c:case h:case p:case s:return e;default:return t}}case r:return t}}}t.isValidElementType=function(e){return"string"===typeof e||"function"===typeof e||e===i||e===o||e===v||e===a||e===d||e===u||e===b||"object"===typeof e&&null!==e&&(e.$$typeof===h||e.$$typeof===p||e.$$typeof===s||e.$$typeof===l||e.$$typeof===c||e.$$typeof===g||e.$$typeof===f||e[0]===m)},t.typeOf=y},86:(e,t,n)=>{"use strict";e.exports=n(82)},153:(e,t,n)=>{"use strict";var r=n(43),i=Symbol.for("react.element"),a=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,s=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(e,t,n){var r,a={},c=null,d=null;for(r in void 0!==n&&(c=""+n),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(d=t.ref),t)o.call(t,r)&&!l.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps)void 0===a[r]&&(a[r]=t[r]);return{$$typeof:i,type:e,key:c,ref:d,props:a,_owner:s.current}}t.Fragment=a,t.jsx=c,t.jsxs=c},202:(e,t)=>{"use strict";var n=Symbol.for("react.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),u=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),h=Symbol.iterator;var f={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m=Object.assign,g={};function v(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||f}function b(){}function x(e,t,n){this.props=e,this.context=t,this.refs=g,this.updater=n||f}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if("object"!==typeof e&&"function"!==typeof e&&null!=e)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")},b.prototype=v.prototype;var y=x.prototype=new b;y.constructor=x,m(y,v.prototype),y.isPureReactComponent=!0;var w=Array.isArray,S=Object.prototype.hasOwnProperty,k={current:null},j={key:!0,ref:!0,__self:!0,__source:!0};function E(e,t,r){var i,a={},o=null,s=null;if(null!=t)for(i in void 0!==t.ref&&(s=t.ref),void 0!==t.key&&(o=""+t.key),t)S.call(t,i)&&!j.hasOwnProperty(i)&&(a[i]=t[i]);var l=arguments.length-2;if(1===l)a.children=r;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];a.children=c}if(e&&e.defaultProps)for(i in l=e.defaultProps)void 0===a[i]&&(a[i]=l[i]);return{$$typeof:n,type:e,key:o,ref:s,props:a,_owner:k.current}}function P(e){return"object"===typeof e&&null!==e&&e.$$typeof===n}var C=/\/+/g;function A(e,t){return"object"===typeof e&&null!==e&&null!=e.key?function(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,(function(e){return t[e]}))}(""+e.key):t.toString(36)}function T(e,t,i,a,o){var s=typeof e;"undefined"!==s&&"boolean"!==s||(e=null);var l=!1;if(null===e)l=!0;else switch(s){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case n:case r:l=!0}}if(l)return o=o(l=e),e=""===a?"."+A(l,0):a,w(o)?(i="",null!=e&&(i=e.replace(C,"$&/")+"/"),T(o,t,i,"",(function(e){return e}))):null!=o&&(P(o)&&(o=function(e,t){return{$$typeof:n,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}(o,i+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(C,"$&/")+"/")+e)),t.push(o)),1;if(l=0,a=""===a?".":a+":",w(e))for(var c=0;c<e.length;c++){var d=a+A(s=e[c],c);l+=T(s,t,i,d,o)}else if(d=function(e){return null===e||"object"!==typeof e?null:"function"===typeof(e=h&&e[h]||e["@@iterator"])?e:null}(e),"function"===typeof d)for(e=d.call(e),c=0;!(s=e.next()).done;)l+=T(s=s.value,t,i,d=a+A(s,c++),o);else if("object"===s)throw t=String(e),Error("Objects are not valid as a React child (found: "+("[object Object]"===t?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function _(e,t,n){if(null==e)return e;var r=[],i=0;return T(e,r,"","",(function(e){return t.call(n,e,i++)})),r}function R(e){if(-1===e._status){var t=e._result;(t=t()).then((function(t){0!==e._status&&-1!==e._status||(e._status=1,e._result=t)}),(function(t){0!==e._status&&-1!==e._status||(e._status=2,e._result=t)})),-1===e._status&&(e._status=0,e._result=t)}if(1===e._status)return e._result.default;throw e._result}var z={current:null},M={transition:null},D={ReactCurrentDispatcher:z,ReactCurrentBatchConfig:M,ReactCurrentOwner:k};function F(){throw Error("act(...) is not supported in production builds of React.")}t.Children={map:_,forEach:function(e,t,n){_(e,(function(){t.apply(this,arguments)}),n)},count:function(e){var t=0;return _(e,(function(){t++})),t},toArray:function(e){return _(e,(function(e){return e}))||[]},only:function(e){if(!P(e))throw Error("React.Children.only expected to receive a single React element child.");return e}},t.Component=v,t.Fragment=i,t.Profiler=o,t.PureComponent=x,t.StrictMode=a,t.Suspense=d,t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=D,t.act=F,t.cloneElement=function(e,t,r){if(null===e||void 0===e)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var i=m({},e.props),a=e.key,o=e.ref,s=e._owner;if(null!=t){if(void 0!==t.ref&&(o=t.ref,s=k.current),void 0!==t.key&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in t)S.call(t,c)&&!j.hasOwnProperty(c)&&(i[c]=void 0===t[c]&&void 0!==l?l[c]:t[c])}var c=arguments.length-2;if(1===c)i.children=r;else if(1<c){l=Array(c);for(var d=0;d<c;d++)l[d]=arguments[d+2];i.children=l}return{$$typeof:n,type:e.type,key:a,ref:o,props:i,_owner:s}},t.createContext=function(e){return(e={$$typeof:l,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null}).Provider={$$typeof:s,_context:e},e.Consumer=e},t.createElement=E,t.createFactory=function(e){var t=E.bind(null,e);return t.type=e,t},t.createRef=function(){return{current:null}},t.forwardRef=function(e){return{$$typeof:c,render:e}},t.isValidElement=P,t.lazy=function(e){return{$$typeof:p,_payload:{_status:-1,_result:e},_init:R}},t.memo=function(e,t){return{$$typeof:u,type:e,compare:void 0===t?null:t}},t.startTransition=function(e){var t=M.transition;M.transition={};try{e()}finally{M.transition=t}},t.unstable_act=F,t.useCallback=function(e,t){return z.current.useCallback(e,t)},t.useContext=function(e){return z.current.useContext(e)},t.useDebugValue=function(){},t.useDeferredValue=function(e){return z.current.useDeferredValue(e)},t.useEffect=function(e,t){return z.current.useEffect(e,t)},t.useId=function(){return z.current.useId()},t.useImperativeHandle=function(e,t,n){return z.current.useImperativeHandle(e,t,n)},t.useInsertionEffect=function(e,t){return z.current.useInsertionEffect(e,t)},t.useLayoutEffect=function(e,t){return z.current.useLayoutEffect(e,t)},t.useMemo=function(e,t){return z.current.useMemo(e,t)},t.useReducer=function(e,t,n){return z.current.useReducer(e,t,n)},t.useRef=function(e){return z.current.useRef(e)},t.useState=function(e){return z.current.useState(e)},t.useSyncExternalStore=function(e,t,n){return z.current.useSyncExternalStore(e,t,n)},t.useTransition=function(){return z.current.useTransition()},t.version="18.3.1"},43:(e,t,n)=>{"use strict";e.exports=n(202)},579:(e,t,n)=>{"use strict";e.exports=n(153)},234:(e,t)=>{"use strict";function n(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,i=e[r];if(!(0<a(i,t)))break e;e[r]=t,e[n]=i,n=r}}function r(e){return 0===e.length?null:e[0]}function i(e){if(0===e.length)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,i=e.length,o=i>>>1;r<o;){var s=2*(r+1)-1,l=e[s],c=s+1,d=e[c];if(0>a(l,n))c<i&&0>a(d,l)?(e[r]=d,e[c]=n,r=c):(e[r]=l,e[s]=n,r=s);else{if(!(c<i&&0>a(d,n)))break e;e[r]=d,e[c]=n,r=c}}}return t}function a(e,t){var n=e.sortIndex-t.sortIndex;return 0!==n?n:e.id-t.id}if("object"===typeof performance&&"function"===typeof performance.now){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,l=s.now();t.unstable_now=function(){return s.now()-l}}var c=[],d=[],u=1,p=null,h=3,f=!1,m=!1,g=!1,v="function"===typeof setTimeout?setTimeout:null,b="function"===typeof clearTimeout?clearTimeout:null,x="undefined"!==typeof setImmediate?setImmediate:null;function y(e){for(var t=r(d);null!==t;){if(null===t.callback)i(d);else{if(!(t.startTime<=e))break;i(d),t.sortIndex=t.expirationTime,n(c,t)}t=r(d)}}function w(e){if(g=!1,y(e),!m)if(null!==r(c))m=!0,M(S);else{var t=r(d);null!==t&&D(w,t.startTime-e)}}function S(e,n){m=!1,g&&(g=!1,b(P),P=-1),f=!0;var a=h;try{for(y(n),p=r(c);null!==p&&(!(p.expirationTime>n)||e&&!T());){var o=p.callback;if("function"===typeof o){p.callback=null,h=p.priorityLevel;var s=o(p.expirationTime<=n);n=t.unstable_now(),"function"===typeof s?p.callback=s:p===r(c)&&i(c),y(n)}else i(c);p=r(c)}if(null!==p)var l=!0;else{var u=r(d);null!==u&&D(w,u.startTime-n),l=!1}return l}finally{p=null,h=a,f=!1}}"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);var k,j=!1,E=null,P=-1,C=5,A=-1;function T(){return!(t.unstable_now()-A<C)}function _(){if(null!==E){var e=t.unstable_now();A=e;var n=!0;try{n=E(!0,e)}finally{n?k():(j=!1,E=null)}}else j=!1}if("function"===typeof x)k=function(){x(_)};else if("undefined"!==typeof MessageChannel){var R=new MessageChannel,z=R.port2;R.port1.onmessage=_,k=function(){z.postMessage(null)}}else k=function(){v(_,0)};function M(e){E=e,j||(j=!0,k())}function D(e,n){P=v((function(){e(t.unstable_now())}),n)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_continueExecution=function(){m||f||(m=!0,M(S))},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return r(c)},t.unstable_next=function(e){switch(h){case 1:case 2:case 3:var t=3;break;default:t=h}var n=h;h=t;try{return e()}finally{h=n}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=h;h=e;try{return t()}finally{h=n}},t.unstable_scheduleCallback=function(e,i,a){var o=t.unstable_now();switch("object"===typeof a&&null!==a?a="number"===typeof(a=a.delay)&&0<a?o+a:o:a=o,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return e={id:u++,callback:i,priorityLevel:e,startTime:a,expirationTime:s=a+s,sortIndex:-1},a>o?(e.sortIndex=a,n(d,e),null===r(c)&&e===r(d)&&(g?(b(P),P=-1):g=!0,D(w,a-o))):(e.sortIndex=s,n(c,e),m||f||(m=!0,M(S))),e},t.unstable_shouldYield=T,t.unstable_wrapCallback=function(e){var t=h;return function(){var n=h;h=t;try{return e.apply(this,arguments)}finally{h=n}}}},853:(e,t,n)=>{"use strict";e.exports=n(234)},324:e=>{e.exports=function(e,t,n,r){var i=n?n.call(r,e,t):void 0;if(void 0!==i)return!!i;if(e===t)return!0;if("object"!==typeof e||!e||"object"!==typeof t||!t)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(var s=Object.prototype.hasOwnProperty.bind(t),l=0;l<a.length;l++){var c=a[l];if(!s(c))return!1;var d=e[c],u=t[c];if(!1===(i=n?n.call(r,d,u,c):void 0)||void 0===i&&d!==u)return!1}return!0}}},t={};function n(r){var i=t[r];if(void 0!==i)return i.exports;var a=t[r]={exports:{}};return e[r](a,a.exports,n),a.exports}n.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return n.d(t,{a:t}),t},(()=>{var e,t=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__;n.t=function(r,i){if(1&i&&(r=this(r)),8&i)return r;if("object"===typeof r&&r){if(4&i&&r.__esModule)return r;if(16&i&&"function"===typeof r.then)return r}var a=Object.create(null);n.r(a);var o={};e=e||[null,t({}),t([]),t(t)];for(var s=2&i&&r;"object"==typeof s&&!~e.indexOf(s);s=t(s))Object.getOwnPropertyNames(s).forEach((e=>o[e]=()=>r[e]));return o.default=()=>r,n.d(a,o),a}})(),n.d=(e,t)=>{for(var r in t)n.o(t,r)&&!n.o(e,r)&&Object.defineProperty(e,r,{enumerable:!0,get:t[r]})},n.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),n.r=e=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.p="/",n.nc=void 0,(()=>{"use strict";var e,t=n(43),r=n.t(t,2),i=n(391);function a(){return a=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},a.apply(this,arguments)}!function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"}(e||(e={}));const o="popstate";function s(e,t){if(!1===e||null===e||"undefined"===typeof e)throw new Error(t)}function l(e,t){if(!e){"undefined"!==typeof console&&console.warn(t);try{throw new Error(t)}catch(n){}}}function c(e,t){return{usr:e.state,key:e.key,idx:t}}function d(e,t,n,r){return void 0===n&&(n=null),a({pathname:"string"===typeof e?e:e.pathname,search:"",hash:""},"string"===typeof t?p(t):t,{state:n,key:t&&t.key||r||Math.random().toString(36).substr(2,8)})}function u(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&"?"!==n&&(t+="?"===n.charAt(0)?n:"?"+n),r&&"#"!==r&&(t+="#"===r.charAt(0)?r:"#"+r),t}function p(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function h(t,n,r,i){void 0===i&&(i={});let{window:l=document.defaultView,v5Compat:p=!1}=i,h=l.history,f=e.Pop,m=null,g=v();function v(){return(h.state||{idx:null}).idx}function b(){f=e.Pop;let t=v(),n=null==t?null:t-g;g=t,m&&m({action:f,location:y.location,delta:n})}function x(e){let t="null"!==l.location.origin?l.location.origin:l.location.href,n="string"===typeof e?e:u(e);return n=n.replace(/ $/,"%20"),s(t,"No window.location.(origin|href) available to create URL for href: "+n),new URL(n,t)}null==g&&(g=0,h.replaceState(a({},h.state,{idx:g}),""));let y={get action(){return f},get location(){return t(l,h)},listen(e){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(o,b),m=e,()=>{l.removeEventListener(o,b),m=null}},createHref:e=>n(l,e),createURL:x,encodeLocation(e){let t=x(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:function(t,n){f=e.Push;let i=d(y.location,t,n);r&&r(i,t),g=v()+1;let a=c(i,g),o=y.createHref(i);try{h.pushState(a,"",o)}catch(s){if(s instanceof DOMException&&"DataCloneError"===s.name)throw s;l.location.assign(o)}p&&m&&m({action:f,location:y.location,delta:1})},replace:function(t,n){f=e.Replace;let i=d(y.location,t,n);r&&r(i,t),g=v();let a=c(i,g),o=y.createHref(i);h.replaceState(a,"",o),p&&m&&m({action:f,location:y.location,delta:0})},go:e=>h.go(e)};return y}var f;!function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"}(f||(f={}));new Set(["lazy","caseSensitive","path","id","index","children"]);function m(e,t,n){return void 0===n&&(n="/"),g(e,t,n,!1)}function g(e,t,n,r){let i=_(("string"===typeof t?p(t):t).pathname||"/",n);if(null==i)return null;let a=v(e);!function(e){e.sort(((e,t)=>e.score!==t.score?t.score-e.score:function(e,t){let n=e.length===t.length&&e.slice(0,-1).every(((e,n)=>e===t[n]));return n?e[e.length-1]-t[t.length-1]:0}(e.routesMeta.map((e=>e.childrenIndex)),t.routesMeta.map((e=>e.childrenIndex)))))}(a);let o=null;for(let s=0;null==o&&s<a.length;++s){let e=T(i);o=C(a[s],e,r)}return o}function v(e,t,n,r){void 0===t&&(t=[]),void 0===n&&(n=[]),void 0===r&&(r="");let i=(e,i,a)=>{let o={relativePath:void 0===a?e.path||"":a,caseSensitive:!0===e.caseSensitive,childrenIndex:i,route:e};o.relativePath.startsWith("/")&&(s(o.relativePath.startsWith(r),'Absolute route path "'+o.relativePath+'" nested under path "'+r+'" is not valid. An absolute child route path must start with the combined path of all its parent routes.'),o.relativePath=o.relativePath.slice(r.length));let l=F([r,o.relativePath]),c=n.concat(o);e.children&&e.children.length>0&&(s(!0!==e.index,'Index routes must not have child routes. Please remove all child routes from route path "'+l+'".'),v(e.children,t,c,l)),(null!=e.path||e.index)&&t.push({path:l,score:P(l,e.index),routesMeta:c})};return e.forEach(((e,t)=>{var n;if(""!==e.path&&null!=(n=e.path)&&n.includes("?"))for(let r of b(e.path))i(e,t,r);else i(e,t)})),t}function b(e){let t=e.split("/");if(0===t.length)return[];let[n,...r]=t,i=n.endsWith("?"),a=n.replace(/\?$/,"");if(0===r.length)return i?[a,""]:[a];let o=b(r.join("/")),s=[];return s.push(...o.map((e=>""===e?a:[a,e].join("/")))),i&&s.push(...o),s.map((t=>e.startsWith("/")&&""===t?"/":t))}const x=/^:[\w-]+$/,y=3,w=2,S=1,k=10,j=-2,E=e=>"*"===e;function P(e,t){let n=e.split("/"),r=n.length;return n.some(E)&&(r+=j),t&&(r+=w),n.filter((e=>!E(e))).reduce(((e,t)=>e+(x.test(t)?y:""===t?S:k)),r)}function C(e,t,n){void 0===n&&(n=!1);let{routesMeta:r}=e,i={},a="/",o=[];for(let s=0;s<r.length;++s){let e=r[s],l=s===r.length-1,c="/"===a?t:t.slice(a.length)||"/",d=A({path:e.relativePath,caseSensitive:e.caseSensitive,end:l},c),u=e.route;if(!d&&l&&n&&!r[r.length-1].route.index&&(d=A({path:e.relativePath,caseSensitive:e.caseSensitive,end:!1},c)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:F([a,d.pathname]),pathnameBase:I(F([a,d.pathnameBase])),route:u}),"/"!==d.pathnameBase&&(a=F([a,d.pathnameBase]))}return o}function A(e,t){"string"===typeof e&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=function(e,t,n){void 0===t&&(t=!1);void 0===n&&(n=!0);l("*"===e||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were "'+e.replace(/\*$/,"/*")+'" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to "'+e.replace(/\*$/,"/*")+'".');let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,((e,t,n)=>(r.push({paramName:t,isOptional:null!=n}),n?"/?([^\\/]+)?":"/([^\\/]+)")));e.endsWith("*")?(r.push({paramName:"*"}),i+="*"===e||"/*"===e?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":""!==e&&"/"!==e&&(i+="(?:(?=\\/|$))");let a=new RegExp(i,t?void 0:"i");return[a,r]}(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,"$1"),s=i.slice(1),c=r.reduce(((e,t,n)=>{let{paramName:r,isOptional:i}=t;if("*"===r){let e=s[n]||"";o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,"$1")}const l=s[n];return e[r]=i&&!l?void 0:(l||"").replace(/%2F/g,"/"),e}),{});return{params:c,pathname:a,pathnameBase:o,pattern:e}}function T(e){try{return e.split("/").map((e=>decodeURIComponent(e).replace(/\//g,"%2F"))).join("/")}catch(t){return l(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding ('+t+")."),e}}function _(e,t){if("/"===t)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&"/"!==r?null:e.slice(n)||"/"}function R(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified `to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the `to."+n+'` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.'}function z(e){return e.filter(((e,t)=>0===t||e.route.path&&e.route.path.length>0))}function M(e,t){let n=z(e);return t?n.map(((e,t)=>t===n.length-1?e.pathname:e.pathnameBase)):n.map((e=>e.pathnameBase))}function D(e,t,n,r){let i;void 0===r&&(r=!1),"string"===typeof e?i=p(e):(i=a({},e),s(!i.pathname||!i.pathname.includes("?"),R("?","pathname","search",i)),s(!i.pathname||!i.pathname.includes("#"),R("#","pathname","hash",i)),s(!i.search||!i.search.includes("#"),R("#","search","hash",i)));let o,l=""===e||""===i.pathname,c=l?"/":i.pathname;if(null==c)o=n;else{let e=t.length-1;if(!r&&c.startsWith("..")){let t=c.split("/");for(;".."===t[0];)t.shift(),e-=1;i.pathname=t.join("/")}o=e>=0?t[e]:"/"}let d=function(e,t){void 0===t&&(t="/");let{pathname:n,search:r="",hash:i=""}="string"===typeof e?p(e):e,a=n?n.startsWith("/")?n:function(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach((e=>{".."===e?n.length>1&&n.pop():"."!==e&&n.push(e)})),n.length>1?n.join("/"):"/"}(n,t):t;return{pathname:a,search:N(r),hash:L(i)}}(i,o),u=c&&"/"!==c&&c.endsWith("/"),h=(l||"."===c)&&n.endsWith("/");return d.pathname.endsWith("/")||!u&&!h||(d.pathname+="/"),d}const F=e=>e.join("/").replace(/\/\/+/g,"/"),I=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),N=e=>e&&"?"!==e?e.startsWith("?")?e:"?"+e:"",L=e=>e&&"#"!==e?e.startsWith("#")?e:"#"+e:"";Error;function B(e){return null!=e&&"number"===typeof e.status&&"string"===typeof e.statusText&&"boolean"===typeof e.internal&&"data"in e}const $=["post","put","patch","delete"],O=(new Set($),["get",...$]);new Set(O),new Set([301,302,303,307,308]),new Set([307,308]);Symbol("deferred");function V(){return V=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},V.apply(this,arguments)}const H=t.createContext(null);const U=t.createContext(null);const W=t.createContext(null);const G=t.createContext(null);const Y=t.createContext({outlet:null,matches:[],isDataRoute:!1});const q=t.createContext(null);function K(){return null!=t.useContext(G)}function Q(){return K()||s(!1),t.useContext(G).location}function X(e){t.useContext(W).static||t.useLayoutEffect(e)}function J(){let{isDataRoute:e}=t.useContext(Y);return e?function(){let{router:e}=le(oe.UseNavigateStable),n=de(se.UseNavigateStable),r=t.useRef(!1);X((()=>{r.current=!0}));let i=t.useCallback((function(t,i){void 0===i&&(i={}),r.current&&("number"===typeof t?e.navigate(t):e.navigate(t,V({fromRouteId:n},i)))}),[e,n]);return i}():function(){K()||s(!1);let e=t.useContext(H),{basename:n,future:r,navigator:i}=t.useContext(W),{matches:a}=t.useContext(Y),{pathname:o}=Q(),l=JSON.stringify(M(a,r.v7_relativeSplatPath)),c=t.useRef(!1);return X((()=>{c.current=!0})),t.useCallback((function(t,r){if(void 0===r&&(r={}),!c.current)return;if("number"===typeof t)return void i.go(t);let a=D(t,JSON.parse(l),o,"path"===r.relative);null==e&&"/"!==n&&(a.pathname="/"===a.pathname?n:F([n,a.pathname])),(r.replace?i.replace:i.push)(a,r.state,r)}),[n,i,l,o,e])}()}function Z(e,n){let{relative:r}=void 0===n?{}:n,{future:i}=t.useContext(W),{matches:a}=t.useContext(Y),{pathname:o}=Q(),s=JSON.stringify(M(a,i.v7_relativeSplatPath));return t.useMemo((()=>D(e,JSON.parse(s),o,"path"===r)),[e,s,o,r])}function ee(n,r,i,a){K()||s(!1);let{navigator:o}=t.useContext(W),{matches:l}=t.useContext(Y),c=l[l.length-1],d=c?c.params:{},u=(c&&c.pathname,c?c.pathnameBase:"/");c&&c.route;let h,f=Q();if(r){var g;let e="string"===typeof r?p(r):r;"/"===u||(null==(g=e.pathname)?void 0:g.startsWith(u))||s(!1),h=e}else h=f;let v=h.pathname||"/",b=v;if("/"!==u){let e=u.replace(/^\//,"").split("/");b="/"+v.replace(/^\//,"").split("/").slice(e.length).join("/")}let x=m(n,{pathname:b});let y=ae(x&&x.map((e=>Object.assign({},e,{params:Object.assign({},d,e.params),pathname:F([u,o.encodeLocation?o.encodeLocation(e.pathname).pathname:e.pathname]),pathnameBase:"/"===e.pathnameBase?u:F([u,o.encodeLocation?o.encodeLocation(e.pathnameBase).pathname:e.pathnameBase])}))),l,i,a);return r&&y?t.createElement(G.Provider,{value:{location:V({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:e.Pop}},y):y}function te(){let e=function(){var e;let n=t.useContext(q),r=ce(se.UseRouteError),i=de(se.UseRouteError);if(void 0!==n)return n;return null==(e=r.errors)?void 0:e[i]}(),n=B(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,i="rgba(200,200,200, 0.5)",a={padding:"0.5rem",backgroundColor:i};return t.createElement(t.Fragment,null,t.createElement("h2",null,"Unexpected Application Error!"),t.createElement("h3",{style:{fontStyle:"italic"}},n),r?t.createElement("pre",{style:a},r):null,null)}const ne=t.createElement(te,null);class re extends t.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||"idle"!==t.revalidation&&"idle"===e.revalidation?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:void 0!==e.error?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return void 0!==this.state.error?t.createElement(Y.Provider,{value:this.props.routeContext},t.createElement(q.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function ie(e){let{routeContext:n,match:r,children:i}=e,a=t.useContext(H);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),t.createElement(Y.Provider,{value:n},i)}function ae(e,n,r,i){var a;if(void 0===n&&(n=[]),void 0===r&&(r=null),void 0===i&&(i=null),null==e){var o;if(!r)return null;if(r.errors)e=r.matches;else{if(!(null!=(o=i)&&o.v7_partialHydration&&0===n.length&&!r.initialized&&r.matches.length>0))return null;e=r.matches}}let l=e,c=null==(a=r)?void 0:a.errors;if(null!=c){let e=l.findIndex((e=>e.route.id&&void 0!==(null==c?void 0:c[e.route.id])));e>=0||s(!1),l=l.slice(0,Math.min(l.length,e+1))}let d=!1,u=-1;if(r&&i&&i.v7_partialHydration)for(let t=0;t<l.length;t++){let e=l[t];if((e.route.HydrateFallback||e.route.hydrateFallbackElement)&&(u=t),e.route.id){let{loaderData:t,errors:n}=r,i=e.route.loader&&void 0===t[e.route.id]&&(!n||void 0===n[e.route.id]);if(e.route.lazy||i){d=!0,l=u>=0?l.slice(0,u+1):[l[0]];break}}}return l.reduceRight(((e,i,a)=>{let o,s=!1,p=null,h=null;var f;r&&(o=c&&i.route.id?c[i.route.id]:void 0,p=i.route.errorElement||ne,d&&(u<0&&0===a?(f="route-fallback",!1||ue[f]||(ue[f]=!0),s=!0,h=null):u===a&&(s=!0,h=i.route.hydrateFallbackElement||null)));let m=n.concat(l.slice(0,a+1)),g=()=>{let n;return n=o?p:s?h:i.route.Component?t.createElement(i.route.Component,null):i.route.element?i.route.element:e,t.createElement(ie,{match:i,routeContext:{outlet:e,matches:m,isDataRoute:null!=r},children:n})};return r&&(i.route.ErrorBoundary||i.route.errorElement||0===a)?t.createElement(re,{location:r.location,revalidation:r.revalidation,component:p,error:o,children:g(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):g()}),null)}var oe=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(oe||{}),se=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(se||{});function le(e){let n=t.useContext(H);return n||s(!1),n}function ce(e){let n=t.useContext(U);return n||s(!1),n}function de(e){let n=function(){let e=t.useContext(Y);return e||s(!1),e}(),r=n.matches[n.matches.length-1];return r.route.id||s(!1),r.route.id}const ue={};function pe(e,t){null==e||e.v7_startTransition,void 0===(null==e?void 0:e.v7_relativeSplatPath)&&(!t||t.v7_relativeSplatPath),t&&(t.v7_fetcherPersist,t.v7_normalizeFormMethod,t.v7_partialHydration,t.v7_skipActionErrorRevalidation)}r.startTransition;function he(e){s(!1)}function fe(n){let{basename:r="/",children:i=null,location:a,navigationType:o=e.Pop,navigator:l,static:c=!1,future:d}=n;K()&&s(!1);let u=r.replace(/^\/*/,"/"),h=t.useMemo((()=>({basename:u,navigator:l,static:c,future:V({v7_relativeSplatPath:!1},d)})),[u,d,l,c]);"string"===typeof a&&(a=p(a));let{pathname:f="/",search:m="",hash:g="",state:v=null,key:b="default"}=a,x=t.useMemo((()=>{let e=_(f,u);return null==e?null:{location:{pathname:e,search:m,hash:g,state:v,key:b},navigationType:o}}),[u,f,m,g,v,b,o]);return null==x?null:t.createElement(W.Provider,{value:h},t.createElement(G.Provider,{children:i,value:x}))}function me(e){let{children:t,location:n}=e;return ee(ge(t),n)}new Promise((()=>{}));t.Component;function ge(e,n){void 0===n&&(n=[]);let r=[];return t.Children.forEach(e,((e,i)=>{if(!t.isValidElement(e))return;let a=[...n,i];if(e.type===t.Fragment)return void r.push.apply(r,ge(e.props.children,a));e.type!==he&&s(!1),e.props.index&&e.props.children&&s(!1);let o={id:e.props.id||a.join("-"),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,loader:e.props.loader,action:e.props.action,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:null!=e.props.ErrorBoundary||null!=e.props.errorElement,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(o.children=ge(e.props.children,a)),r.push(o)})),r}var ve=n(950),be=n.t(ve,2);function xe(){return xe=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},xe.apply(this,arguments)}function ye(e,t){if(null==e)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(i[n]=e[n]);return i}new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);const we=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"];try{window.__reactRouterVersion="6"}catch(ny){}new Map;const Se=r.startTransition;be.flushSync,r.useId;function ke(e){let{basename:n,children:r,future:i,window:a}=e,o=t.useRef();var s;null==o.current&&(o.current=(void 0===(s={window:a,v5Compat:!0})&&(s={}),h((function(e,t){let{pathname:n,search:r,hash:i}=e.location;return d("",{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||"default")}),(function(e,t){return"string"===typeof t?t:u(t)}),null,s)));let l=o.current,[c,p]=t.useState({action:l.action,location:l.location}),{v7_startTransition:f}=i||{},m=t.useCallback((e=>{f&&Se?Se((()=>p(e))):p(e)}),[p,f]);return t.useLayoutEffect((()=>l.listen(m)),[l,m]),t.useEffect((()=>pe(i)),[i]),t.createElement(fe,{basename:n,children:r,location:c.location,navigationType:c.action,navigator:l,future:i})}const je="undefined"!==typeof window&&"undefined"!==typeof window.document&&"undefined"!==typeof window.document.createElement,Ee=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Pe=t.forwardRef((function(e,n){let r,{onClick:i,relative:a,reloadDocument:o,replace:l,state:c,target:d,to:p,preventScrollReset:h,viewTransition:f}=e,m=ye(e,we),{basename:g}=t.useContext(W),v=!1;if("string"===typeof p&&Ee.test(p)&&(r=p,je))try{let e=new URL(window.location.href),t=p.startsWith("//")?new URL(e.protocol+p):new URL(p),n=_(t.pathname,g);t.origin===e.origin&&null!=n?p=n+t.search+t.hash:v=!0}catch(ny){}let b=function(e,n){let{relative:r}=void 0===n?{}:n;K()||s(!1);let{basename:i,navigator:a}=t.useContext(W),{hash:o,pathname:l,search:c}=Z(e,{relative:r}),d=l;return"/"!==i&&(d="/"===l?i:F([i,l])),a.createHref({pathname:d,search:c,hash:o})}(p,{relative:a}),x=function(e,n){let{target:r,replace:i,state:a,preventScrollReset:o,relative:s,viewTransition:l}=void 0===n?{}:n,c=J(),d=Q(),p=Z(e,{relative:s});return t.useCallback((t=>{if(function(e,t){return 0===e.button&&(!t||"_self"===t)&&!function(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(e)}(t,r)){t.preventDefault();let n=void 0!==i?i:u(d)===u(p);c(e,{replace:n,state:a,preventScrollReset:o,relative:s,viewTransition:l})}}),[d,c,p,i,a,r,e,o,s,l])}(p,{replace:l,state:c,target:d,preventScrollReset:h,relative:a,viewTransition:f});return t.createElement("a",xe({},m,{href:r||b,onClick:v||o?i:function(e){i&&i(e),e.defaultPrevented||x(e)},ref:n,target:d}))}));var Ce,Ae;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Ce||(Ce={})),function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"}(Ae||(Ae={}));var Te=n(86),_e=n(324),Re=n.n(_e);const ze=function(e){function t(e,r,l,c,p){for(var h,f,m,g,y,S=0,k=0,j=0,E=0,P=0,z=0,D=m=h=0,I=0,N=0,L=0,B=0,$=l.length,O=$-1,V="",H="",U="",W="";I<$;){if(f=l.charCodeAt(I),I===O&&0!==k+E+j+S&&(0!==k&&(f=47===k?10:47),E=j=S=0,$++,O++),0===k+E+j+S){if(I===O&&(0<N&&(V=V.replace(u,"")),0<V.trim().length)){switch(f){case 32:case 9:case 59:case 13:case 10:break;default:V+=l.charAt(I)}f=59}switch(f){case 123:for(h=(V=V.trim()).charCodeAt(0),m=1,B=++I;I<$;){switch(f=l.charCodeAt(I)){case 123:m++;break;case 125:m--;break;case 47:switch(f=l.charCodeAt(I+1)){case 42:case 47:e:{for(D=I+1;D<O;++D)switch(l.charCodeAt(D)){case 47:if(42===f&&42===l.charCodeAt(D-1)&&I+2!==D){I=D+1;break e}break;case 10:if(47===f){I=D+1;break e}}I=D}}break;case 91:f++;case 40:f++;case 34:case 39:for(;I++<O&&l.charCodeAt(I)!==f;);}if(0===m)break;I++}if(m=l.substring(B,I),0===h&&(h=(V=V.replace(d,"").trim()).charCodeAt(0)),64===h){switch(0<N&&(V=V.replace(u,"")),f=V.charCodeAt(1)){case 100:case 109:case 115:case 45:N=r;break;default:N=R}if(B=(m=t(r,N,m,f,p+1)).length,0<M&&(y=s(3,m,N=n(R,V,L),r,A,C,B,f,p,c),V=N.join(""),void 0!==y&&0===(B=(m=y.trim()).length)&&(f=0,m="")),0<B)switch(f){case 115:V=V.replace(w,o);case 100:case 109:case 45:m=V+"{"+m+"}";break;case 107:m=(V=V.replace(v,"$1 $2"))+"{"+m+"}",m=1===_||2===_&&a("@"+m,3)?"@-webkit-"+m+"@"+m:"@"+m;break;default:m=V+m,112===c&&(H+=m,m="")}else m=""}else m=t(r,n(r,V,L),m,c,p+1);U+=m,m=L=N=D=h=0,V="",f=l.charCodeAt(++I);break;case 125:case 59:if(1<(B=(V=(0<N?V.replace(u,""):V).trim()).length))switch(0===D&&(h=V.charCodeAt(0),45===h||96<h&&123>h)&&(B=(V=V.replace(" ",":")).length),0<M&&void 0!==(y=s(1,V,r,e,A,C,H.length,c,p,c))&&0===(B=(V=y.trim()).length)&&(V="\0\0"),h=V.charCodeAt(0),f=V.charCodeAt(1),h){case 0:break;case 64:if(105===f||99===f){W+=V+l.charAt(I);break}default:58!==V.charCodeAt(B-1)&&(H+=i(V,h,f,V.charCodeAt(2)))}L=N=D=h=0,V="",f=l.charCodeAt(++I)}}switch(f){case 13:case 10:47===k?k=0:0===1+h&&107!==c&&0<V.length&&(N=1,V+="\0"),0<M*F&&s(0,V,r,e,A,C,H.length,c,p,c),C=1,A++;break;case 59:case 125:if(0===k+E+j+S){C++;break}default:switch(C++,g=l.charAt(I),f){case 9:case 32:if(0===E+S+k)switch(P){case 44:case 58:case 9:case 32:g="";break;default:32!==f&&(g=" ")}break;case 0:g="\\0";break;case 12:g="\\f";break;case 11:g="\\v";break;case 38:0===E+k+S&&(N=L=1,g="\f"+g);break;case 108:if(0===E+k+S+T&&0<D)switch(I-D){case 2:112===P&&58===l.charCodeAt(I-3)&&(T=P);case 8:111===z&&(T=z)}break;case 58:0===E+k+S&&(D=I);break;case 44:0===k+j+E+S&&(N=1,g+="\r");break;case 34:case 39:0===k&&(E=E===f?0:0===E?f:E);break;case 91:0===E+k+j&&S++;break;case 93:0===E+k+j&&S--;break;case 41:0===E+k+S&&j--;break;case 40:if(0===E+k+S){if(0===h)if(2*P+3*z===533);else h=1;j++}break;case 64:0===k+j+E+S+D+m&&(m=1);break;case 42:case 47:if(!(0<E+S+j))switch(k){case 0:switch(2*f+3*l.charCodeAt(I+1)){case 235:k=47;break;case 220:B=I,k=42}break;case 42:47===f&&42===P&&B+2!==I&&(33===l.charCodeAt(B+2)&&(H+=l.substring(B,I+1)),g="",k=0)}}0===k&&(V+=g)}z=P,P=f,I++}if(0<(B=H.length)){if(N=r,0<M&&(void 0!==(y=s(2,H,N,e,A,C,B,c,p,c))&&0===(H=y).length))return W+H+U;if(H=N.join(",")+"{"+H+"}",0!==_*T){switch(2!==_||a(H,2)||(T=0),T){case 111:H=H.replace(x,":-moz-$1")+H;break;case 112:H=H.replace(b,"::-webkit-input-$1")+H.replace(b,"::-moz-$1")+H.replace(b,":-ms-input-$1")+H}T=0}}return W+H+U}function n(e,t,n){var i=t.trim().split(m);t=i;var a=i.length,o=e.length;switch(o){case 0:case 1:var s=0;for(e=0===o?"":e[0]+" ";s<a;++s)t[s]=r(e,t[s],n).trim();break;default:var l=s=0;for(t=[];s<a;++s)for(var c=0;c<o;++c)t[l++]=r(e[c]+" ",i[s],n).trim()}return t}function r(e,t,n){var r=t.charCodeAt(0);switch(33>r&&(r=(t=t.trim()).charCodeAt(0)),r){case 38:return t.replace(g,"$1"+e.trim());case 58:return e.trim()+t.replace(g,"$1"+e.trim());default:if(0<1*n&&0<t.indexOf("\f"))return t.replace(g,(58===e.charCodeAt(0)?"":"$1")+e.trim())}return e+t}function i(e,t,n,r){var o=e+";",s=2*t+3*n+4*r;if(944===s){e=o.indexOf(":",9)+1;var l=o.substring(e,o.length-1).trim();return l=o.substring(0,e).trim()+l+";",1===_||2===_&&a(l,1)?"-webkit-"+l+l:l}if(0===_||2===_&&!a(o,1))return o;switch(s){case 1015:return 97===o.charCodeAt(10)?"-webkit-"+o+o:o;case 951:return 116===o.charCodeAt(3)?"-webkit-"+o+o:o;case 963:return 110===o.charCodeAt(5)?"-webkit-"+o+o:o;case 1009:if(100!==o.charCodeAt(4))break;case 969:case 942:return"-webkit-"+o+o;case 978:return"-webkit-"+o+"-moz-"+o+o;case 1019:case 983:return"-webkit-"+o+"-moz-"+o+"-ms-"+o+o;case 883:if(45===o.charCodeAt(8))return"-webkit-"+o+o;if(0<o.indexOf("image-set(",11))return o.replace(P,"$1-webkit-$2")+o;break;case 932:if(45===o.charCodeAt(4))switch(o.charCodeAt(5)){case 103:return"-webkit-box-"+o.replace("-grow","")+"-webkit-"+o+"-ms-"+o.replace("grow","positive")+o;case 115:return"-webkit-"+o+"-ms-"+o.replace("shrink","negative")+o;case 98:return"-webkit-"+o+"-ms-"+o.replace("basis","preferred-size")+o}return"-webkit-"+o+"-ms-"+o+o;case 964:return"-webkit-"+o+"-ms-flex-"+o+o;case 1023:if(99!==o.charCodeAt(8))break;return"-webkit-box-pack"+(l=o.substring(o.indexOf(":",15)).replace("flex-","").replace("space-between","justify"))+"-webkit-"+o+"-ms-flex-pack"+l+o;case 1005:return h.test(o)?o.replace(p,":-webkit-")+o.replace(p,":-moz-")+o:o;case 1e3:switch(t=(l=o.substring(13).trim()).indexOf("-")+1,l.charCodeAt(0)+l.charCodeAt(t)){case 226:l=o.replace(y,"tb");break;case 232:l=o.replace(y,"tb-rl");break;case 220:l=o.replace(y,"lr");break;default:return o}return"-webkit-"+o+"-ms-"+l+o;case 1017:if(-1===o.indexOf("sticky",9))break;case 975:switch(t=(o=e).length-10,s=(l=(33===o.charCodeAt(t)?o.substring(0,t):o).substring(e.indexOf(":",7)+1).trim()).charCodeAt(0)+(0|l.charCodeAt(7))){case 203:if(111>l.charCodeAt(8))break;case 115:o=o.replace(l,"-webkit-"+l)+";"+o;break;case 207:case 102:o=o.replace(l,"-webkit-"+(102<s?"inline-":"")+"box")+";"+o.replace(l,"-webkit-"+l)+";"+o.replace(l,"-ms-"+l+"box")+";"+o}return o+";";case 938:if(45===o.charCodeAt(5))switch(o.charCodeAt(6)){case 105:return l=o.replace("-items",""),"-webkit-"+o+"-webkit-box-"+l+"-ms-flex-"+l+o;case 115:return"-webkit-"+o+"-ms-flex-item-"+o.replace(k,"")+o;default:return"-webkit-"+o+"-ms-flex-line-pack"+o.replace("align-content","").replace(k,"")+o}break;case 973:case 989:if(45!==o.charCodeAt(3)||122===o.charCodeAt(4))break;case 931:case 953:if(!0===E.test(e))return 115===(l=e.substring(e.indexOf(":")+1)).charCodeAt(0)?i(e.replace("stretch","fill-available"),t,n,r).replace(":fill-available",":stretch"):o.replace(l,"-webkit-"+l)+o.replace(l,"-moz-"+l.replace("fill-",""))+o;break;case 962:if(o="-webkit-"+o+(102===o.charCodeAt(5)?"-ms-"+o:"")+o,211===n+r&&105===o.charCodeAt(13)&&0<o.indexOf("transform",10))return o.substring(0,o.indexOf(";",27)+1).replace(f,"$1-webkit-$2")+o}return o}function a(e,t){var n=e.indexOf(1===t?":":"{"),r=e.substring(0,3!==t?n:10);return n=e.substring(n+1,e.length-1),D(2!==t?r:r.replace(j,"$1"),n,t)}function o(e,t){var n=i(t,t.charCodeAt(0),t.charCodeAt(1),t.charCodeAt(2));return n!==t+";"?n.replace(S," or ($1)").substring(4):"("+t+")"}function s(e,t,n,r,i,a,o,s,l,d){for(var u,p=0,h=t;p<M;++p)switch(u=z[p].call(c,e,h,n,r,i,a,o,s,l,d)){case void 0:case!1:case!0:case null:break;default:h=u}if(h!==t)return h}function l(e){return void 0!==(e=e.prefix)&&(D=null,e?"function"!==typeof e?_=1:(_=2,D=e):_=0),l}function c(e,n){var r=e;if(33>r.charCodeAt(0)&&(r=r.trim()),r=[r],0<M){var i=s(-1,n,r,r,A,C,0,0,0,0);void 0!==i&&"string"===typeof i&&(n=i)}var a=t(R,r,n,0,0);return 0<M&&(void 0!==(i=s(-2,a,r,r,A,C,a.length,0,0,0))&&(a=i)),T=0,C=A=1,a}var d=/^\0+/g,u=/[\0\r\f]/g,p=/: */g,h=/zoo|gra/,f=/([,: ])(transform)/g,m=/,\r+?/g,g=/([\t\r\n ])*\f?&/g,v=/@(k\w+)\s*(\S*)\s*/,b=/::(place)/g,x=/:(read-only)/g,y=/[svh]\w+-[tblr]{2}/,w=/\(\s*(.*)\s*\)/g,S=/([\s\S]*?);/g,k=/-self|flex-/g,j=/[^]*?(:[rp][el]a[\w-]+)[^]*/,E=/stretch|:\s*\w+\-(?:conte|avail)/,P=/([^-])(image-set\()/,C=1,A=1,T=0,_=1,R=[],z=[],M=0,D=null,F=0;return c.use=function e(t){switch(t){case void 0:case null:M=z.length=0;break;default:if("function"===typeof t)z[M++]=t;else if("object"===typeof t)for(var n=0,r=t.length;n<r;++n)e(t[n]);else F=0|!!t}return e},c.set=l,void 0!==e&&l(e),c};const Me={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function De(e){var t=Object.create(null);return function(n){return void 0===t[n]&&(t[n]=e(n)),t[n]}}var Fe=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,Ie=De((function(e){return Fe.test(e)||111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&e.charCodeAt(2)<91})),Ne=n(219),Le=n.n(Ne);function Be(){return(Be=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var $e=function(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n},Oe=function(e){return null!==e&&"object"==typeof e&&"[object Object]"===(e.toString?e.toString():Object.prototype.toString.call(e))&&!(0,Te.typeOf)(e)},Ve=Object.freeze([]),He=Object.freeze({});function Ue(e){return"function"==typeof e}function We(e){return e.displayName||e.name||"Component"}function Ge(e){return e&&"string"==typeof e.styledComponentId}var Ye="undefined"!=typeof process&&void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}&&({NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.REACT_APP_SC_ATTR||{NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.SC_ATTR)||"data-styled",qe="undefined"!=typeof window&&"HTMLElement"in window,Ke=Boolean("boolean"==typeof SC_DISABLE_SPEEDY?SC_DISABLE_SPEEDY:"undefined"!=typeof process&&void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}&&(void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.REACT_APP_SC_DISABLE_SPEEDY&&""!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.REACT_APP_SC_DISABLE_SPEEDY?"false"!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.REACT_APP_SC_DISABLE_SPEEDY&&{NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.REACT_APP_SC_DISABLE_SPEEDY:void 0!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.SC_DISABLE_SPEEDY&&""!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.SC_DISABLE_SPEEDY&&("false"!=={NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.SC_DISABLE_SPEEDY&&{NODE_ENV:"production",PUBLIC_URL:"",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0,REACT_APP_FIREBASE_API_KEY:"AIzaSyBBrFfio7_3WSIM90krm-lqycBLYyaxe7Q",REACT_APP_FIREBASE_AUTH_DOMAIN:"blog-website-d0187.firebaseapp.com",REACT_APP_FIREBASE_PROJECT_ID:"blog-website-d0187",REACT_APP_FIREBASE_STORAGE_BUCKET:"blog-website-d0187.firebasestorage.app",REACT_APP_FIREBASE_MESSAGING_SENDER_ID:"123814095646",REACT_APP_FIREBASE_APP_ID:"1:123814095646:web:4f6847bbcddd89f437770f",REACT_APP_FIREBASE_MEASUREMENT_ID:"G-W131QLE6DS"}.SC_DISABLE_SPEEDY))),Qe={};function Xe(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];throw new Error("An error occurred. See https://git.io/JUIaE#"+e+" for more information."+(n.length>0?" Args: "+n.join(", "):""))}var Je=function(){function e(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}var t=e.prototype;return t.indexOfGroup=function(e){for(var t=0,n=0;n<e;n++)t+=this.groupSizes[n];return t},t.insertRules=function(e,t){if(e>=this.groupSizes.length){for(var n=this.groupSizes,r=n.length,i=r;e>=i;)(i<<=1)<0&&Xe(16,""+e);this.groupSizes=new Uint32Array(i),this.groupSizes.set(n),this.length=i;for(var a=r;a<i;a++)this.groupSizes[a]=0}for(var o=this.indexOfGroup(e+1),s=0,l=t.length;s<l;s++)this.tag.insertRule(o,t[s])&&(this.groupSizes[e]++,o++)},t.clearGroup=function(e){if(e<this.length){var t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(var i=n;i<r;i++)this.tag.deleteRule(n)}},t.getGroup=function(e){var t="";if(e>=this.length||0===this.groupSizes[e])return t;for(var n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n,a=r;a<i;a++)t+=this.tag.getRule(a)+"/*!sc*/\n";return t},e}(),Ze=new Map,et=new Map,tt=1,nt=function(e){if(Ze.has(e))return Ze.get(e);for(;et.has(tt);)tt++;var t=tt++;return Ze.set(e,t),et.set(t,e),t},rt=function(e){return et.get(e)},it=function(e,t){t>=tt&&(tt=t+1),Ze.set(e,t),et.set(t,e)},at="style["+Ye+'][data-styled-version="5.3.11"]',ot=new RegExp("^"+Ye+'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),st=function(e,t,n){for(var r,i=n.split(","),a=0,o=i.length;a<o;a++)(r=i[a])&&e.registerName(t,r)},lt=function(e,t){for(var n=(t.textContent||"").split("/*!sc*/\n"),r=[],i=0,a=n.length;i<a;i++){var o=n[i].trim();if(o){var s=o.match(ot);if(s){var l=0|parseInt(s[1],10),c=s[2];0!==l&&(it(c,l),st(e,c,s[3]),e.getTag().insertRules(l,r)),r.length=0}else r.push(o)}}},ct=function(){return n.nc},dt=function(e){var t=document.head,n=e||t,r=document.createElement("style"),i=function(e){for(var t=e.childNodes,n=t.length;n>=0;n--){var r=t[n];if(r&&1===r.nodeType&&r.hasAttribute(Ye))return r}}(n),a=void 0!==i?i.nextSibling:null;r.setAttribute(Ye,"active"),r.setAttribute("data-styled-version","5.3.11");var o=ct();return o&&r.setAttribute("nonce",o),n.insertBefore(r,a),r},ut=function(){function e(e){var t=this.element=dt(e);t.appendChild(document.createTextNode("")),this.sheet=function(e){if(e.sheet)return e.sheet;for(var t=document.styleSheets,n=0,r=t.length;n<r;n++){var i=t[n];if(i.ownerNode===e)return i}Xe(17)}(t),this.length=0}var t=e.prototype;return t.insertRule=function(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch(e){return!1}},t.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.getRule=function(e){var t=this.sheet.cssRules[e];return void 0!==t&&"string"==typeof t.cssText?t.cssText:""},e}(),pt=function(){function e(e){var t=this.element=dt(e);this.nodes=t.childNodes,this.length=0}var t=e.prototype;return t.insertRule=function(e,t){if(e<=this.length&&e>=0){var n=document.createTextNode(t),r=this.nodes[e];return this.element.insertBefore(n,r||null),this.length++,!0}return!1},t.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},e}(),ht=function(){function e(e){this.rules=[],this.length=0}var t=e.prototype;return t.insertRule=function(e,t){return e<=this.length&&(this.rules.splice(e,0,t),this.length++,!0)},t.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.getRule=function(e){return e<this.length?this.rules[e]:""},e}(),ft=qe,mt={isServer:!qe,useCSSOMInjection:!Ke},gt=function(){function e(e,t,n){void 0===e&&(e=He),void 0===t&&(t={}),this.options=Be({},mt,{},e),this.gs=t,this.names=new Map(n),this.server=!!e.isServer,!this.server&&qe&&ft&&(ft=!1,function(e){for(var t=document.querySelectorAll(at),n=0,r=t.length;n<r;n++){var i=t[n];i&&"active"!==i.getAttribute(Ye)&&(lt(e,i),i.parentNode&&i.parentNode.removeChild(i))}}(this))}e.registerId=function(e){return nt(e)};var t=e.prototype;return t.reconstructWithOptions=function(t,n){return void 0===n&&(n=!0),new e(Be({},this.options,{},t),this.gs,n&&this.names||void 0)},t.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.getTag=function(){return this.tag||(this.tag=(n=(t=this.options).isServer,r=t.useCSSOMInjection,i=t.target,e=n?new ht(i):r?new ut(i):new pt(i),new Je(e)));var e,t,n,r,i},t.hasNameForId=function(e,t){return this.names.has(e)&&this.names.get(e).has(t)},t.registerName=function(e,t){if(nt(e),this.names.has(e))this.names.get(e).add(t);else{var n=new Set;n.add(t),this.names.set(e,n)}},t.insertRules=function(e,t,n){this.registerName(e,t),this.getTag().insertRules(nt(e),n)},t.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.clearRules=function(e){this.getTag().clearGroup(nt(e)),this.clearNames(e)},t.clearTag=function(){this.tag=void 0},t.toString=function(){return function(e){for(var t=e.getTag(),n=t.length,r="",i=0;i<n;i++){var a=rt(i);if(void 0!==a){var o=e.names.get(a),s=t.getGroup(i);if(o&&s&&o.size){var l=Ye+".g"+i+'[id="'+a+'"]',c="";void 0!==o&&o.forEach((function(e){e.length>0&&(c+=e+",")})),r+=""+s+l+'{content:"'+c+'"}/*!sc*/\n'}}}return r}(this)},e}(),vt=/(a)(d)/gi,bt=function(e){return String.fromCharCode(e+(e>25?39:97))};function xt(e){var t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=bt(t%52)+n;return(bt(t%52)+n).replace(vt,"$1-$2")}var yt=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},wt=function(e){return yt(5381,e)};function St(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(Ue(n)&&!Ge(n))return!1}return!0}var kt=wt("5.3.11"),jt=function(){function e(e,t,n){this.rules=e,this.staticRulesId="",this.isStatic=(void 0===n||n.isStatic)&&St(e),this.componentId=t,this.baseHash=yt(kt,t),this.baseStyle=n,gt.registerId(t)}return e.prototype.generateAndInjectStyles=function(e,t,n){var r=this.componentId,i=[];if(this.baseStyle&&i.push(this.baseStyle.generateAndInjectStyles(e,t,n)),this.isStatic&&!n.hash)if(this.staticRulesId&&t.hasNameForId(r,this.staticRulesId))i.push(this.staticRulesId);else{var a=Vt(this.rules,e,t,n).join(""),o=xt(yt(this.baseHash,a)>>>0);if(!t.hasNameForId(r,o)){var s=n(a,"."+o,void 0,r);t.insertRules(r,o,s)}i.push(o),this.staticRulesId=o}else{for(var l=this.rules.length,c=yt(this.baseHash,n.hash),d="",u=0;u<l;u++){var p=this.rules[u];if("string"==typeof p)d+=p;else if(p){var h=Vt(p,e,t,n),f=Array.isArray(h)?h.join(""):h;c=yt(c,f+u),d+=f}}if(d){var m=xt(c>>>0);if(!t.hasNameForId(r,m)){var g=n(d,"."+m,void 0,r);t.insertRules(r,m,g)}i.push(m)}}return i.join(" ")},e}(),Et=/^\s*\/\/.*$/gm,Pt=[":","[",".","#"];function Ct(e){var t,n,r,i,a=void 0===e?He:e,o=a.options,s=void 0===o?He:o,l=a.plugins,c=void 0===l?Ve:l,d=new ze(s),u=[],p=function(e){function t(t){if(t)try{e(t+"}")}catch(e){}}return function(n,r,i,a,o,s,l,c,d,u){switch(n){case 1:if(0===d&&64===r.charCodeAt(0))return e(r+";"),"";break;case 2:if(0===c)return r+"/*|*/";break;case 3:switch(c){case 102:case 112:return e(i[0]+r),"";default:return r+(0===u?"/*|*/":"")}case-2:r.split("/*|*/}").forEach(t)}}}((function(e){u.push(e)})),h=function(e,r,a){return 0===r&&-1!==Pt.indexOf(a[n.length])||a.match(i)?e:"."+t};function f(e,a,o,s){void 0===s&&(s="&");var l=e.replace(Et,""),c=a&&o?o+" "+a+" { "+l+" }":l;return t=s,n=a,r=new RegExp("\\"+n+"\\b","g"),i=new RegExp("(\\"+n+"\\b){2,}"),d(o||!a?"":a,c)}return d.use([].concat(c,[function(e,t,i){2===e&&i.length&&i[0].lastIndexOf(n)>0&&(i[0]=i[0].replace(r,h))},p,function(e){if(-2===e){var t=u;return u=[],t}}])),f.hash=c.length?c.reduce((function(e,t){return t.name||Xe(15),yt(e,t.name)}),5381).toString():"",f}var At=t.createContext(),Tt=(At.Consumer,t.createContext()),_t=(Tt.Consumer,new gt),Rt=Ct();function zt(){return(0,t.useContext)(At)||_t}function Mt(){return(0,t.useContext)(Tt)||Rt}function Dt(e){var n=(0,t.useState)(e.stylisPlugins),r=n[0],i=n[1],a=zt(),o=(0,t.useMemo)((function(){var t=a;return e.sheet?t=e.sheet:e.target&&(t=t.reconstructWithOptions({target:e.target},!1)),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t}),[e.disableCSSOMInjection,e.sheet,e.target]),s=(0,t.useMemo)((function(){return Ct({options:{prefix:!e.disableVendorPrefixes},plugins:r})}),[e.disableVendorPrefixes,r]);return(0,t.useEffect)((function(){Re()(r,e.stylisPlugins)||i(e.stylisPlugins)}),[e.stylisPlugins]),t.createElement(At.Provider,{value:o},t.createElement(Tt.Provider,{value:s},e.children))}var Ft=function(){function e(e,t){var n=this;this.inject=function(e,t){void 0===t&&(t=Rt);var r=n.name+t.hash;e.hasNameForId(n.id,r)||e.insertRules(n.id,r,t(n.rules,r,"@keyframes"))},this.toString=function(){return Xe(12,String(n.name))},this.name=e,this.id="sc-keyframes-"+e,this.rules=t}return e.prototype.getName=function(e){return void 0===e&&(e=Rt),this.name+e.hash},e}(),It=/([A-Z])/,Nt=/([A-Z])/g,Lt=/^ms-/,Bt=function(e){return"-"+e.toLowerCase()};function $t(e){return It.test(e)?e.replace(Nt,Bt).replace(Lt,"-ms-"):e}var Ot=function(e){return null==e||!1===e||""===e};function Vt(e,t,n,r){if(Array.isArray(e)){for(var i,a=[],o=0,s=e.length;o<s;o+=1)""!==(i=Vt(e[o],t,n,r))&&(Array.isArray(i)?a.push.apply(a,i):a.push(i));return a}return Ot(e)?"":Ge(e)?"."+e.styledComponentId:Ue(e)?"function"!=typeof(l=e)||l.prototype&&l.prototype.isReactComponent||!t?e:Vt(e(t),t,n,r):e instanceof Ft?n?(e.inject(n,r),e.getName(r)):e:Oe(e)?function e(t,n){var r,i,a=[];for(var o in t)t.hasOwnProperty(o)&&!Ot(t[o])&&(Array.isArray(t[o])&&t[o].isCss||Ue(t[o])?a.push($t(o)+":",t[o],";"):Oe(t[o])?a.push.apply(a,e(t[o],o)):a.push($t(o)+": "+(r=o,(null==(i=t[o])||"boolean"==typeof i||""===i?"":"number"!=typeof i||0===i||r in Me||r.startsWith("--")?String(i).trim():i+"px")+";")));return n?[n+" {"].concat(a,["}"]):a}(e):e.toString();var l}var Ht=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function Ut(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return Ue(e)||Oe(e)?Ht(Vt($e(Ve,[e].concat(n)))):0===n.length&&1===e.length&&"string"==typeof e[0]?e:Ht(Vt($e(e,n)))}new Set;var Wt=function(e,t,n){return void 0===n&&(n=He),e.theme!==n.theme&&e.theme||t||n.theme},Gt=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Yt=/(^-|-$)/g;function qt(e){return e.replace(Gt,"-").replace(Yt,"")}var Kt=function(e){return xt(wt(e)>>>0)};function Qt(e){return"string"==typeof e&&!0}var Xt=function(e){return"function"==typeof e||"object"==typeof e&&null!==e&&!Array.isArray(e)},Jt=function(e){return"__proto__"!==e&&"constructor"!==e&&"prototype"!==e};function Zt(e,t,n){var r=e[n];Xt(t)&&Xt(r)?en(r,t):e[n]=t}function en(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];for(var i=0,a=n;i<a.length;i++){var o=a[i];if(Xt(o))for(var s in o)Jt(s)&&Zt(e,o[s],s)}return e}var tn=t.createContext();tn.Consumer;function nn(e){var n=(0,t.useContext)(tn),r=(0,t.useMemo)((function(){return function(e,t){return e?Ue(e)?e(t):Array.isArray(e)||"object"!=typeof e?Xe(8):t?Be({},t,{},e):e:Xe(14)}(e.theme,n)}),[e.theme,n]);return e.children?t.createElement(tn.Provider,{value:r},e.children):null}var rn={};function an(e,n,r){var i=Ge(e),a=!Qt(e),o=n.attrs,s=void 0===o?Ve:o,l=n.componentId,c=void 0===l?function(e,t){var n="string"!=typeof e?"sc":qt(e);rn[n]=(rn[n]||0)+1;var r=n+"-"+Kt("5.3.11"+n+rn[n]);return t?t+"-"+r:r}(n.displayName,n.parentComponentId):l,d=n.displayName,u=void 0===d?function(e){return Qt(e)?"styled."+e:"Styled("+We(e)+")"}(e):d,p=n.displayName&&n.componentId?qt(n.displayName)+"-"+n.componentId:n.componentId||c,h=i&&e.attrs?Array.prototype.concat(e.attrs,s).filter(Boolean):s,f=n.shouldForwardProp;i&&e.shouldForwardProp&&(f=n.shouldForwardProp?function(t,r,i){return e.shouldForwardProp(t,r,i)&&n.shouldForwardProp(t,r,i)}:e.shouldForwardProp);var m,g=new jt(r,p,i?e.componentStyle:void 0),v=g.isStatic&&0===s.length,b=function(e,n){return function(e,n,r,i){var a=e.attrs,o=e.componentStyle,s=e.defaultProps,l=e.foldedComponentIds,c=e.shouldForwardProp,d=e.styledComponentId,u=e.target,p=function(e,t,n){void 0===e&&(e=He);var r=Be({},t,{theme:e}),i={};return n.forEach((function(e){var t,n,a,o=e;for(t in Ue(o)&&(o=o(r)),o)r[t]=i[t]="className"===t?(n=i[t],a=o[t],n&&a?n+" "+a:n||a):o[t]})),[r,i]}(Wt(n,(0,t.useContext)(tn),s)||He,n,a),h=p[0],f=p[1],m=function(e,t,n){var r=zt(),i=Mt();return t?e.generateAndInjectStyles(He,r,i):e.generateAndInjectStyles(n,r,i)}(o,i,h),g=r,v=f.$as||n.$as||f.as||n.as||u,b=Qt(v),x=f!==n?Be({},n,{},f):n,y={};for(var w in x)"$"!==w[0]&&"as"!==w&&("forwardedAs"===w?y.as=x[w]:(c?c(w,Ie,v):!b||Ie(w))&&(y[w]=x[w]));return n.style&&f.style!==n.style&&(y.style=Be({},n.style,{},f.style)),y.className=Array.prototype.concat(l,d,m!==d?m:null,n.className,f.className).filter(Boolean).join(" "),y.ref=g,(0,t.createElement)(v,y)}(m,e,n,v)};return b.displayName=u,(m=t.forwardRef(b)).attrs=h,m.componentStyle=g,m.displayName=u,m.shouldForwardProp=f,m.foldedComponentIds=i?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):Ve,m.styledComponentId=p,m.target=i?e.target:e,m.withComponent=function(e){var t=n.componentId,i=function(e,t){if(null==e)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(i[n]=e[n]);return i}(n,["componentId"]),a=t&&t+"-"+(Qt(e)?e:qt(We(e)));return an(e,Be({},i,{attrs:h,componentId:a}),r)},Object.defineProperty(m,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(t){this._foldedDefaultProps=i?en({},e.defaultProps,t):t}}),Object.defineProperty(m,"toString",{value:function(){return"."+m.styledComponentId}}),a&&Le()(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),m}var on=function(e){return function e(t,n,r){if(void 0===r&&(r=He),!(0,Te.isValidElementType)(n))return Xe(1,String(n));var i=function(){return t(n,r,Ut.apply(void 0,arguments))};return i.withConfig=function(i){return e(t,n,Be({},r,{},i))},i.attrs=function(i){return e(t,n,Be({},r,{attrs:Array.prototype.concat(r.attrs,i).filter(Boolean)}))},i}(an,e)};["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","textPath","tspan"].forEach((function(e){on[e]=on(e)}));var sn=function(){function e(e,t){this.rules=e,this.componentId=t,this.isStatic=St(e),gt.registerId(this.componentId+1)}var t=e.prototype;return t.createStyles=function(e,t,n,r){var i=r(Vt(this.rules,t,n,r).join(""),""),a=this.componentId+e;n.insertRules(a,a,i)},t.removeStyles=function(e,t){t.clearRules(this.componentId+e)},t.renderStyles=function(e,t,n,r){e>2&&gt.registerId(this.componentId+e),this.removeStyles(e,n),this.createStyles(e,t,n,r)},e}();function ln(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];var i=Ut.apply(void 0,[e].concat(n)).join(""),a=Kt(i);return new Ft(a,i)}!function(){function e(){var e=this;this._emitSheetCSS=function(){var t=e.instance.toString();if(!t)return"";var n=ct();return"<style "+[n&&'nonce="'+n+'"',Ye+'="true"','data-styled-version="5.3.11"'].filter(Boolean).join(" ")+">"+t+"</style>"},this.getStyleTags=function(){return e.sealed?Xe(2):e._emitSheetCSS()},this.getStyleElement=function(){var n;if(e.sealed)return Xe(2);var r=((n={})[Ye]="",n["data-styled-version"]="5.3.11",n.dangerouslySetInnerHTML={__html:e.instance.toString()},n),i=ct();return i&&(r.nonce=i),[t.createElement("style",Be({},r,{key:"sc-0-0"}))]},this.seal=function(){e.sealed=!0},this.instance=new gt({isServer:!0}),this.sealed=!1}var n=e.prototype;n.collectStyles=function(e){return this.sealed?Xe(2):t.createElement(Dt,{sheet:this.instance},e)},n.interleaveWithNodeStream=function(e){return Xe(3)}}();const cn=on,dn=(function(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];var a=Ut.apply(void 0,[e].concat(r)),o="sc-global-"+Kt(JSON.stringify(a)),s=new sn(a,o);function l(e){var n=zt(),r=Mt(),i=(0,t.useContext)(tn),a=(0,t.useRef)(n.allocateGSInstance(o)).current;return n.server&&c(a,e,n,i,r),(0,t.useLayoutEffect)((function(){if(!n.server)return c(a,e,n,i,r),function(){return s.removeStyles(a,n)}}),[a,e,n,i,r]),null}function c(e,t,n,r,i){if(s.isStatic)s.renderStyles(e,Qe,n,i);else{var a=Be({},t,{theme:Wt(t,r,l.defaultProps)});s.renderStyles(e,a,n,i)}}return t.memo(l)})`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Dancing+Script:wght@400;500;600;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    overflow-x: hidden;
  }

  body {
    font-family: ${e=>e.theme.fonts.body};
    background: ${e=>e.theme.colors.background};
    color: ${e=>e.theme.colors.text};
    line-height: 1.6;
    overflow-x: hidden;
    position: relative;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${e=>e.theme.fonts.heading};
    font-weight: 700;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    border: none;
    cursor: pointer;
    font-family: inherit;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  .container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
  }

  /* Advanced Animations */
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }

  @keyframes glow {
    from { text-shadow: 0 0 20px #DAA520, 0 0 30px #DAA520, 0 0 40px #DAA520; }
    to { text-shadow: 0 0 30px #FF9933, 0 0 40px #FF9933, 0 0 50px #FF9933; }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: .5; }
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8,0,1,1); }
    50% { transform: none; animation-timing-function: cubic-bezier(0,0,0.2,1); }
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes wiggle {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }

  @keyframes slideInLeft {
    from { transform: translateX(-100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes fadeInUp {
    from { transform: translateY(30px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  @keyframes scaleIn {
    from { transform: scale(0.8); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }

  @keyframes ripple {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 12px;
  }

  ::-webkit-scrollbar-track {
    background: linear-gradient(180deg, ${e=>e.theme.colors.lightGray}, ${e=>e.theme.colors.background});
  }

  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.colors.gradient.primary};
    border-radius: 6px;
    border: 2px solid ${e=>e.theme.colors.background};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${e=>e.theme.colors.gradient.sunset};
  }

  /* Selection */
  ::selection {
    background: ${e=>e.theme.colors.primary};
    color: white;
  }

  /* Utility Classes */
  .gradient-text {
    background: ${e=>e.theme.colors.gradient.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .glass-effect {
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.18);
  }

  .floating {
    animation: ${e=>e.theme.animations.float};
  }

  .glowing {
    animation: ${e=>e.theme.animations.glow};
  }
`,un={colors:{primary:"#FF6B35",secondary:"#FF6B35",accent:"#3B5998",background:"#FFF8E7",darkBackground:"#1A1A2E",text:"#2D2D2D",gold:"#DAA520",lightGold:"#F4E4BC",white:"#FFFFFF",lightGray:"#F8F9FA",darkGray:"#666666",purple:"#6C5CE7",pink:"#FD79A8",blue:"#74B9FF",green:"#00B894",red:"#E17055",gradient:{primary:"linear-gradient(135deg, #ab353d 0%, #de8634ff 100%)",secondary:"linear-gradient(135deg, #3B5998 0%, #6C5CE7 100%)",sunset:"linear-gradient(135deg, #FF6B35 0%, #FF9933 50%, #DAA520 100%)",divine:"linear-gradient(135deg, #FFD700 0%, #FF9933 50%, #FF6B35 100%)",mystical:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",temple:"linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"}},fonts:{heading:"'Playfair Display', serif",body:"'Poppins', sans-serif",decorative:"'Dancing Script', cursive"},breakpoints:{mobile:"768px",tablet:"1024px",desktop:"1200px"},shadows:{card:"0 20px 60px rgba(0, 0, 0, 0.1)",cardHover:"0 30px 80px rgba(0, 0, 0, 0.15)",button:"0 10px 30px rgba(255, 153, 51, 0.4)",buttonHover:"0 15px 40px rgba(255, 153, 51, 0.6)",glass:"0 8px 32px 0 rgba(31, 38, 135, 0.37)",glow:"0 0 30px rgba(255, 153, 51, 0.5)",divine:"0 0 50px rgba(218, 165, 32, 0.6)"},animations:{float:"float 6s ease-in-out infinite",glow:"glow 2s ease-in-out infinite alternate",pulse:"pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",bounce:"bounce 1s infinite",spin:"spin 1s linear infinite",wiggle:"wiggle 1s ease-in-out infinite"}},pn=(0,t.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"}),hn=(0,t.createContext)({}),fn=(0,t.createContext)(null),mn="undefined"!==typeof document,gn=mn?t.useLayoutEffect:t.useEffect,vn=(0,t.createContext)({strict:!1}),bn=e=>e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase(),xn="data-"+bn("framerAppearId");function yn(e){return e&&"object"===typeof e&&Object.prototype.hasOwnProperty.call(e,"current")}function wn(e){return"string"===typeof e||Array.isArray(e)}function Sn(e){return null!==e&&"object"===typeof e&&"function"===typeof e.start}const kn=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],jn=["initial",...kn];function En(e){return Sn(e.animate)||jn.some((t=>wn(e[t])))}function Pn(e){return Boolean(En(e)||e.variants)}function Cn(e){const{initial:n,animate:r}=function(e,t){if(En(e)){const{initial:t,animate:n}=e;return{initial:!1===t||wn(t)?t:void 0,animate:wn(n)?n:void 0}}return!1!==e.inherit?t:{}}(e,(0,t.useContext)(hn));return(0,t.useMemo)((()=>({initial:n,animate:r})),[An(n),An(r)])}function An(e){return Array.isArray(e)?e.join(" "):e}const Tn={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},_n={};for(const n in Tn)_n[n]={isEnabled:e=>Tn[n].some((t=>!!e[t]))};const Rn=(0,t.createContext)({}),zn=(0,t.createContext)({}),Mn=Symbol.for("motionComponentSymbol");function Dn(e){let{preloadedFeatures:n,createVisualElement:r,useRender:i,useVisualState:a,Component:o}=e;n&&function(e){for(const t in e)_n[t]={..._n[t],...e[t]}}(n);const s=(0,t.forwardRef)((function(e,s){let l;const c={...(0,t.useContext)(pn),...e,layoutId:Fn(e)},{isStatic:d}=c,u=Cn(e),p=a(e,d);if(!d&&mn){u.visualElement=function(e,n,r,i){const{visualElement:a}=(0,t.useContext)(hn),o=(0,t.useContext)(vn),s=(0,t.useContext)(fn),l=(0,t.useContext)(pn).reducedMotion,c=(0,t.useRef)();i=i||o.renderer,!c.current&&i&&(c.current=i(e,{visualState:n,parent:a,props:r,presenceContext:s,blockInitialAnimation:!!s&&!1===s.initial,reducedMotionConfig:l}));const d=c.current;(0,t.useInsertionEffect)((()=>{d&&d.update(r,s)}));const u=(0,t.useRef)(Boolean(r[xn]&&!window.HandoffComplete));return gn((()=>{d&&(d.render(),u.current&&d.animationState&&d.animationState.animateChanges())})),(0,t.useEffect)((()=>{d&&(d.updateFeatures(),!u.current&&d.animationState&&d.animationState.animateChanges(),u.current&&(u.current=!1,window.HandoffComplete=!0))})),d}(o,p,c,r);const e=(0,t.useContext)(zn),i=(0,t.useContext)(vn).strict;u.visualElement&&(l=u.visualElement.loadFeatures(c,i,n,e))}return t.createElement(hn.Provider,{value:u},l&&u.visualElement?t.createElement(l,{visualElement:u.visualElement,...c}):null,i(o,e,function(e,n,r){return(0,t.useCallback)((t=>{t&&e.mount&&e.mount(t),n&&(t?n.mount(t):n.unmount()),r&&("function"===typeof r?r(t):yn(r)&&(r.current=t))}),[n])}(p,u.visualElement,s),p,d,u.visualElement))}));return s[Mn]=o,s}function Fn(e){let{layoutId:n}=e;const r=(0,t.useContext)(Rn).id;return r&&void 0!==n?r+"-"+n:n}function In(e){function t(t){return Dn(e(t,arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}))}if("undefined"===typeof Proxy)return t;const n=new Map;return new Proxy(t,{get:(e,r)=>(n.has(r)||n.set(r,t(r)),n.get(r))})}const Nn=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Ln(e){return"string"===typeof e&&!e.includes("-")&&!!(Nn.indexOf(e)>-1||/[A-Z]/.test(e))}const Bn={};const $n=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],On=new Set($n);function Vn(e,t){let{layout:n,layoutId:r}=t;return On.has(e)||e.startsWith("origin")||(n||void 0!==r)&&(!!Bn[e]||"opacity"===e)}const Hn=e=>Boolean(e&&e.getVelocity),Un={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Wn=$n.length;const Gn=e=>t=>"string"===typeof t&&t.startsWith(e),Yn=Gn("--"),qn=Gn("var(--"),Kn=(e,t)=>t&&"number"===typeof e?t.transform(e):e,Qn=(e,t,n)=>Math.min(Math.max(n,e),t),Xn={test:e=>"number"===typeof e,parse:parseFloat,transform:e=>e},Jn={...Xn,transform:e=>Qn(0,1,e)},Zn={...Xn,default:1},er=e=>Math.round(1e5*e)/1e5,tr=/(-)?([\d]*\.?[\d])+/g,nr=/(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,rr=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;function ir(e){return"string"===typeof e}const ar=e=>({test:t=>ir(t)&&t.endsWith(e)&&1===t.split(" ").length,parse:parseFloat,transform:t=>`${t}${e}`}),or=ar("deg"),sr=ar("%"),lr=ar("px"),cr=ar("vh"),dr=ar("vw"),ur={...sr,parse:e=>sr.parse(e)/100,transform:e=>sr.transform(100*e)},pr={...Xn,transform:Math.round},hr={borderWidth:lr,borderTopWidth:lr,borderRightWidth:lr,borderBottomWidth:lr,borderLeftWidth:lr,borderRadius:lr,radius:lr,borderTopLeftRadius:lr,borderTopRightRadius:lr,borderBottomRightRadius:lr,borderBottomLeftRadius:lr,width:lr,maxWidth:lr,height:lr,maxHeight:lr,size:lr,top:lr,right:lr,bottom:lr,left:lr,padding:lr,paddingTop:lr,paddingRight:lr,paddingBottom:lr,paddingLeft:lr,margin:lr,marginTop:lr,marginRight:lr,marginBottom:lr,marginLeft:lr,rotate:or,rotateX:or,rotateY:or,rotateZ:or,scale:Zn,scaleX:Zn,scaleY:Zn,scaleZ:Zn,skew:or,skewX:or,skewY:or,distance:lr,translateX:lr,translateY:lr,translateZ:lr,x:lr,y:lr,z:lr,perspective:lr,transformPerspective:lr,opacity:Jn,originX:ur,originY:ur,originZ:lr,zIndex:pr,fillOpacity:Jn,strokeOpacity:Jn,numOctaves:pr};function fr(e,t,n,r){const{style:i,vars:a,transform:o,transformOrigin:s}=e;let l=!1,c=!1,d=!0;for(const u in t){const e=t[u];if(Yn(u)){a[u]=e;continue}const n=hr[u],r=Kn(e,n);if(On.has(u)){if(l=!0,o[u]=r,!d)continue;e!==(n.default||0)&&(d=!1)}else u.startsWith("origin")?(c=!0,s[u]=r):i[u]=r}if(t.transform||(l||r?i.transform=function(e,t,n,r){let{enableHardwareAcceleration:i=!0,allowTransformNone:a=!0}=t,o="";for(let s=0;s<Wn;s++){const t=$n[s];void 0!==e[t]&&(o+=`${Un[t]||t}(${e[t]}) `)}return i&&!e.z&&(o+="translateZ(0)"),o=o.trim(),r?o=r(e,n?"":o):a&&n&&(o="none"),o}(e.transform,n,d,r):i.transform&&(i.transform="none")),c){const{originX:e="50%",originY:t="50%",originZ:n=0}=s;i.transformOrigin=`${e} ${t} ${n}`}}const mr=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function gr(e,t,n){for(const r in t)Hn(t[r])||Vn(r,n)||(e[r]=t[r])}function vr(e,n,r){const i={};return gr(i,e.style||{},e),Object.assign(i,function(e,n,r){let{transformTemplate:i}=e;return(0,t.useMemo)((()=>{const e={style:{},transform:{},transformOrigin:{},vars:{}};return fr(e,n,{enableHardwareAcceleration:!r},i),Object.assign({},e.vars,e.style)}),[n])}(e,n,r)),e.transformValues?e.transformValues(i):i}function br(e,t,n){const r={},i=vr(e,t,n);return e.drag&&!1!==e.dragListener&&(r.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=!0===e.drag?"none":"pan-"+("x"===e.drag?"y":"x")),void 0===e.tabIndex&&(e.onTap||e.onTapStart||e.whileTap)&&(r.tabIndex=0),r.style=i,r}const xr=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","transformValues","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function yr(e){return e.startsWith("while")||e.startsWith("drag")&&"draggable"!==e||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||xr.has(e)}let wr=e=>!yr(e);try{(Sr=require("@emotion/is-prop-valid").default)&&(wr=e=>e.startsWith("on")?!yr(e):Sr(e))}catch(ry){}var Sr;function kr(e,t,n){return"string"===typeof e?e:lr.transform(t+n*e)}const jr={offset:"stroke-dashoffset",array:"stroke-dasharray"},Er={offset:"strokeDashoffset",array:"strokeDasharray"};function Pr(e,t,n,r,i){let{attrX:a,attrY:o,attrScale:s,originX:l,originY:c,pathLength:d,pathSpacing:u=1,pathOffset:p=0,...h}=t;if(fr(e,h,n,i),r)return void(e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox));e.attrs=e.style,e.style={};const{attrs:f,style:m,dimensions:g}=e;f.transform&&(g&&(m.transform=f.transform),delete f.transform),g&&(void 0!==l||void 0!==c||m.transform)&&(m.transformOrigin=function(e,t,n){return`${kr(t,e.x,e.width)} ${kr(n,e.y,e.height)}`}(g,void 0!==l?l:.5,void 0!==c?c:.5)),void 0!==a&&(f.x=a),void 0!==o&&(f.y=o),void 0!==s&&(f.scale=s),void 0!==d&&function(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,i=!(arguments.length>4&&void 0!==arguments[4])||arguments[4];e.pathLength=1;const a=i?jr:Er;e[a.offset]=lr.transform(-r);const o=lr.transform(t),s=lr.transform(n);e[a.array]=`${o} ${s}`}(f,d,u,p,!1)}const Cr=()=>({style:{},transform:{},transformOrigin:{},vars:{},attrs:{}}),Ar=e=>"string"===typeof e&&"svg"===e.toLowerCase();function Tr(e,n,r,i){const a=(0,t.useMemo)((()=>{const t={style:{},transform:{},transformOrigin:{},vars:{},attrs:{}};return Pr(t,n,{enableHardwareAcceleration:!1},Ar(i),e.transformTemplate),{...t.attrs,style:{...t.style}}}),[n]);if(e.style){const t={};gr(t,e.style,e),a.style={...t,...a.style}}return a}function _r(){let e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return(n,r,i,a,o)=>{let{latestValues:s}=a;const l=(Ln(n)?Tr:br)(r,s,o,n),c=function(e,t,n){const r={};for(const i in e)"values"===i&&"object"===typeof e.values||(wr(i)||!0===n&&yr(i)||!t&&!yr(i)||e.draggable&&i.startsWith("onDrag"))&&(r[i]=e[i]);return r}(r,"string"===typeof n,e),d={...c,...l,ref:i},{children:u}=r,p=(0,t.useMemo)((()=>Hn(u)?u.get():u),[u]);return(0,t.createElement)(n,{...d,children:p})}}function Rr(e,t,n,r){let{style:i,vars:a}=t;Object.assign(e.style,i,r&&r.getProjectionStyles(n));for(const o in a)e.style.setProperty(o,a[o])}const zr=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function Mr(e,t,n,r){Rr(e,t,void 0,r);for(const i in t.attrs)e.setAttribute(zr.has(i)?i:bn(i),t.attrs[i])}function Dr(e,t){const{style:n}=e,r={};for(const i in n)(Hn(n[i])||t.style&&Hn(t.style[i])||Vn(i,e))&&(r[i]=n[i]);return r}function Fr(e,t){const n=Dr(e,t);for(const r in e)if(Hn(e[r])||Hn(t[r])){n[-1!==$n.indexOf(r)?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r]=e[r]}return n}function Ir(e,t,n){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{};return"function"===typeof t&&(t=t(void 0!==n?n:e.custom,r,i)),"string"===typeof t&&(t=e.variants&&e.variants[t]),"function"===typeof t&&(t=t(void 0!==n?n:e.custom,r,i)),t}function Nr(e){const n=(0,t.useRef)(null);return null===n.current&&(n.current=e()),n.current}const Lr=e=>Array.isArray(e),Br=e=>Lr(e)?e[e.length-1]||0:e;function $r(e){const t=Hn(e)?e.get():e;return(e=>Boolean(e&&"object"===typeof e&&e.mix&&e.toValue))(t)?t.toValue():t}const Or=e=>(n,r)=>{const i=(0,t.useContext)(hn),a=(0,t.useContext)(fn),o=()=>function(e,t,n,r){let{scrapeMotionValuesFromProps:i,createRenderState:a,onMount:o}=e;const s={latestValues:Vr(t,n,r,i),renderState:a()};return o&&(s.mount=e=>o(t,e,s)),s}(e,n,i,a);return r?o():Nr(o)};function Vr(e,t,n,r){const i={},a=r(e,{});for(const p in a)i[p]=$r(a[p]);let{initial:o,animate:s}=e;const l=En(e),c=Pn(e);t&&c&&!l&&!1!==e.inherit&&(void 0===o&&(o=t.initial),void 0===s&&(s=t.animate));let d=!!n&&!1===n.initial;d=d||!1===o;const u=d?s:o;if(u&&"boolean"!==typeof u&&!Sn(u)){(Array.isArray(u)?u:[u]).forEach((t=>{const n=Ir(e,t);if(!n)return;const{transitionEnd:r,transition:a,...o}=n;for(const e in o){let t=o[e];if(Array.isArray(t)){t=t[d?t.length-1:0]}null!==t&&(i[e]=t)}for(const e in r)i[e]=r[e]}))}return i}const Hr=e=>e;class Ur{constructor(){this.order=[],this.scheduled=new Set}add(e){if(!this.scheduled.has(e))return this.scheduled.add(e),this.order.push(e),!0}remove(e){const t=this.order.indexOf(e);-1!==t&&(this.order.splice(t,1),this.scheduled.delete(e))}clear(){this.order.length=0,this.scheduled.clear()}}const Wr=["prepare","read","update","preRender","render","postRender"];const{schedule:Gr,cancel:Yr,state:qr,steps:Kr}=function(e,t){let n=!1,r=!0;const i={delta:0,timestamp:0,isProcessing:!1},a=Wr.reduce(((e,t)=>(e[t]=function(e){let t=new Ur,n=new Ur,r=0,i=!1,a=!1;const o=new WeakSet,s={schedule:function(e){const a=arguments.length>2&&void 0!==arguments[2]&&arguments[2]&&i,s=a?t:n;return arguments.length>1&&void 0!==arguments[1]&&arguments[1]&&o.add(e),s.add(e)&&a&&i&&(r=t.order.length),e},cancel:e=>{n.remove(e),o.delete(e)},process:l=>{if(i)a=!0;else{if(i=!0,[t,n]=[n,t],n.clear(),r=t.order.length,r)for(let n=0;n<r;n++){const r=t.order[n];r(l),o.has(r)&&(s.schedule(r),e())}i=!1,a&&(a=!1,s.process(l))}}};return s}((()=>n=!0)),e)),{}),o=e=>a[e].process(i),s=()=>{const a=performance.now();n=!1,i.delta=r?1e3/60:Math.max(Math.min(a-i.timestamp,40),1),i.timestamp=a,i.isProcessing=!0,Wr.forEach(o),i.isProcessing=!1,n&&t&&(r=!1,e(s))},l=Wr.reduce(((t,o)=>{const l=a[o];return t[o]=function(t){let a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=arguments.length>2&&void 0!==arguments[2]&&arguments[2];return n||(n=!0,r=!0,i.isProcessing||e(s)),l.schedule(t,a,o)},t}),{});return{schedule:l,cancel:e=>Wr.forEach((t=>a[t].cancel(e))),state:i,steps:a}}("undefined"!==typeof requestAnimationFrame?requestAnimationFrame:Hr,!0),Qr={useVisualState:Or({scrapeMotionValuesFromProps:Fr,createRenderState:Cr,onMount:(e,t,n)=>{let{renderState:r,latestValues:i}=n;Gr.read((()=>{try{r.dimensions="function"===typeof t.getBBox?t.getBBox():t.getBoundingClientRect()}catch(ny){r.dimensions={x:0,y:0,width:0,height:0}}})),Gr.render((()=>{Pr(r,i,{enableHardwareAcceleration:!1},Ar(t.tagName),e.transformTemplate),Mr(t,r)}))}})},Xr={useVisualState:Or({scrapeMotionValuesFromProps:Dr,createRenderState:mr})};function Jr(e,t,n){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{passive:!0};return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n)}const Zr=e=>"mouse"===e.pointerType?"number"!==typeof e.button||e.button<=0:!1!==e.isPrimary;function ei(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"page";return{point:{x:e[t+"X"],y:e[t+"Y"]}}}function ti(e,t,n,r){return Jr(e,t,(e=>t=>Zr(t)&&e(t,ei(t)))(n),r)}const ni=(e,t)=>n=>t(e(n)),ri=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return t.reduce(ni)};function ii(e){let t=null;return()=>{const n=()=>{t=null};return null===t&&(t=e,n)}}const ai=ii("dragHorizontal"),oi=ii("dragVertical");function si(e){let t=!1;if("y"===e)t=oi();else if("x"===e)t=ai();else{const e=ai(),n=oi();e&&n?t=()=>{e(),n()}:(e&&e(),n&&n())}return t}function li(){const e=si(!0);return!e||(e(),!1)}class ci{constructor(e){this.isMounted=!1,this.node=e}update(){}}function di(e,t){const n="pointer"+(t?"enter":"leave"),r="onHover"+(t?"Start":"End");return ti(e.current,n,((n,i)=>{if("touch"===n.pointerType||li())return;const a=e.getProps();e.animationState&&a.whileHover&&e.animationState.setActive("whileHover",t),a[r]&&Gr.update((()=>a[r](n,i)))}),{passive:!e.getProps()[r]})}const ui=(e,t)=>!!t&&(e===t||ui(e,t.parentElement));function pi(e,t){if(!t)return;const n=new PointerEvent("pointer"+e);t(n,ei(n))}const hi=new WeakMap,fi=new WeakMap,mi=e=>{const t=hi.get(e.target);t&&t(e)},gi=e=>{e.forEach(mi)};function vi(e,t,n){const r=function(e){let{root:t,...n}=e;const r=t||document;fi.has(r)||fi.set(r,{});const i=fi.get(r),a=JSON.stringify(n);return i[a]||(i[a]=new IntersectionObserver(gi,{root:t,...n})),i[a]}(t);return hi.set(e,n),r.observe(e),()=>{hi.delete(e),r.unobserve(e)}}const bi={some:0,all:1};const xi={inView:{Feature:class extends ci{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r="some",once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:"number"===typeof r?r:bi[r]};return vi(this.node.current,a,(e=>{const{isIntersecting:t}=e;if(this.isInView===t)return;if(this.isInView=t,i&&!t&&this.hasEnteredView)return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",t);const{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)}))}mount(){this.startObserver()}update(){if("undefined"===typeof IntersectionObserver)return;const{props:e,prevProps:t}=this.node,n=["amount","margin","root"].some(function(e){let{viewport:t={}}=e,{viewport:n={}}=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return e=>t[e]!==n[e]}(e,t));n&&this.startObserver()}unmount(){}}},tap:{Feature:class extends ci{constructor(){super(...arguments),this.removeStartListeners=Hr,this.removeEndListeners=Hr,this.removeAccessibleListeners=Hr,this.startPointerPress=(e,t)=>{if(this.isPressing)return;this.removeEndListeners();const n=this.node.getProps(),r=ti(window,"pointerup",((e,t)=>{if(!this.checkPressEnd())return;const{onTap:n,onTapCancel:r,globalTapTarget:i}=this.node.getProps();Gr.update((()=>{i||ui(this.node.current,e.target)?n&&n(e,t):r&&r(e,t)}))}),{passive:!(n.onTap||n.onPointerUp)}),i=ti(window,"pointercancel",((e,t)=>this.cancelPress(e,t)),{passive:!(n.onTapCancel||n.onPointerCancel)});this.removeEndListeners=ri(r,i),this.startPress(e,t)},this.startAccessiblePress=()=>{const e=Jr(this.node.current,"keydown",(e=>{if("Enter"!==e.key||this.isPressing)return;this.removeEndListeners(),this.removeEndListeners=Jr(this.node.current,"keyup",(e=>{"Enter"===e.key&&this.checkPressEnd()&&pi("up",((e,t)=>{const{onTap:n}=this.node.getProps();n&&Gr.update((()=>n(e,t)))}))})),pi("down",((e,t)=>{this.startPress(e,t)}))})),t=Jr(this.node.current,"blur",(()=>{this.isPressing&&pi("cancel",((e,t)=>this.cancelPress(e,t)))}));this.removeAccessibleListeners=ri(e,t)}}startPress(e,t){this.isPressing=!0;const{onTapStart:n,whileTap:r}=this.node.getProps();r&&this.node.animationState&&this.node.animationState.setActive("whileTap",!0),n&&Gr.update((()=>n(e,t)))}checkPressEnd(){this.removeEndListeners(),this.isPressing=!1;return this.node.getProps().whileTap&&this.node.animationState&&this.node.animationState.setActive("whileTap",!1),!li()}cancelPress(e,t){if(!this.checkPressEnd())return;const{onTapCancel:n}=this.node.getProps();n&&Gr.update((()=>n(e,t)))}mount(){const e=this.node.getProps(),t=ti(e.globalTapTarget?window:this.node.current,"pointerdown",this.startPointerPress,{passive:!(e.onTapStart||e.onPointerStart)}),n=Jr(this.node.current,"focus",this.startAccessiblePress);this.removeStartListeners=ri(t,n)}unmount(){this.removeStartListeners(),this.removeEndListeners(),this.removeAccessibleListeners()}}},focus:{Feature:class extends ci{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch(ny){e=!0}e&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=ri(Jr(this.node.current,"focus",(()=>this.onFocus())),Jr(this.node.current,"blur",(()=>this.onBlur())))}unmount(){}}},hover:{Feature:class extends ci{mount(){this.unmount=ri(di(this.node,!0),di(this.node,!1))}unmount(){}}}};function yi(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}function wi(e,t,n){const r=e.getProps();return Ir(r,t,void 0!==n?n:r.custom,function(e){const t={};return e.values.forEach(((e,n)=>t[n]=e.get())),t}(e),function(e){const t={};return e.values.forEach(((e,n)=>t[n]=e.getVelocity())),t}(e))}let Si=Hr,ki=Hr;const ji=e=>1e3*e,Ei=e=>e/1e3,Pi=!1,Ci=e=>Array.isArray(e)&&"number"===typeof e[0];function Ai(e){return Boolean(!e||"string"===typeof e&&_i[e]||Ci(e)||Array.isArray(e)&&e.every(Ai))}const Ti=e=>{let[t,n,r,i]=e;return`cubic-bezier(${t}, ${n}, ${r}, ${i})`},_i={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ti([0,.65,.55,1]),circOut:Ti([.55,0,1,.45]),backIn:Ti([.31,.01,.66,-.59]),backOut:Ti([.33,1.53,.69,.99])};function Ri(e){if(e)return Ci(e)?Ti(e):Array.isArray(e)?e.map(Ri):_i[e]}const zi=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e;function Mi(e,t,n,r){if(e===t&&n===r)return Hr;const i=t=>function(e,t,n,r,i){let a,o,s=0;do{o=t+(n-t)/2,a=zi(o,r,i)-e,a>0?n=o:t=o}while(Math.abs(a)>1e-7&&++s<12);return o}(t,0,1,e,n);return e=>0===e||1===e?e:zi(i(e),t,r)}const Di=Mi(.42,0,1,1),Fi=Mi(0,0,.58,1),Ii=Mi(.42,0,.58,1),Ni=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Li=e=>t=>1-e(1-t),Bi=e=>1-Math.sin(Math.acos(e)),$i=Li(Bi),Oi=Ni(Bi),Vi=Mi(.33,1.53,.69,.99),Hi=Li(Vi),Ui=Ni(Hi),Wi={linear:Hr,easeIn:Di,easeInOut:Ii,easeOut:Fi,circIn:Bi,circInOut:Oi,circOut:$i,backIn:Hi,backInOut:Ui,backOut:Vi,anticipate:e=>(e*=2)<1?.5*Hi(e):.5*(2-Math.pow(2,-10*(e-1)))},Gi=e=>{if(Array.isArray(e)){ki(4===e.length,"Cubic bezier arrays must contain four numerical values.");const[t,n,r,i]=e;return Mi(t,n,r,i)}return"string"===typeof e?(ki(void 0!==Wi[e],`Invalid easing type '${e}'`),Wi[e]):e},Yi=(e,t)=>n=>Boolean(ir(n)&&rr.test(n)&&n.startsWith(e)||t&&Object.prototype.hasOwnProperty.call(n,t)),qi=(e,t,n)=>r=>{if(!ir(r))return r;const[i,a,o,s]=r.match(tr);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:void 0!==s?parseFloat(s):1}},Ki={...Xn,transform:e=>Math.round((e=>Qn(0,255,e))(e))},Qi={test:Yi("rgb","red"),parse:qi("red","green","blue"),transform:e=>{let{red:t,green:n,blue:r,alpha:i=1}=e;return"rgba("+Ki.transform(t)+", "+Ki.transform(n)+", "+Ki.transform(r)+", "+er(Jn.transform(i))+")"}};const Xi={test:Yi("#"),parse:function(e){let t="",n="",r="",i="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}},transform:Qi.transform},Ji={test:Yi("hsl","hue"),parse:qi("hue","saturation","lightness"),transform:e=>{let{hue:t,saturation:n,lightness:r,alpha:i=1}=e;return"hsla("+Math.round(t)+", "+sr.transform(er(n))+", "+sr.transform(er(r))+", "+er(Jn.transform(i))+")"}},Zi={test:e=>Qi.test(e)||Xi.test(e)||Ji.test(e),parse:e=>Qi.test(e)?Qi.parse(e):Ji.test(e)?Ji.parse(e):Xi.parse(e),transform:e=>ir(e)?e:e.hasOwnProperty("red")?Qi.transform(e):Ji.transform(e)},ea=(e,t,n)=>-n*e+n*t+e;function ta(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}const na=(e,t,n)=>{const r=e*e;return Math.sqrt(Math.max(0,n*(t*t-r)+r))},ra=[Xi,Qi,Ji];function ia(e){const t=(e=>ra.find((t=>t.test(e))))(e);ki(Boolean(t),`'${e}' is not an animatable color. Use the equivalent color code instead.`);let n=t.parse(e);return t===Ji&&(n=function(e){let{hue:t,saturation:n,lightness:r,alpha:i}=e;t/=360,n/=100,r/=100;let a=0,o=0,s=0;if(n){const e=r<.5?r*(1+n):r+n-r*n,i=2*r-e;a=ta(i,e,t+1/3),o=ta(i,e,t),s=ta(i,e,t-1/3)}else a=o=s=r;return{red:Math.round(255*a),green:Math.round(255*o),blue:Math.round(255*s),alpha:i}}(n)),n}const aa=(e,t)=>{const n=ia(e),r=ia(t),i={...n};return e=>(i.red=na(n.red,r.red,e),i.green=na(n.green,r.green,e),i.blue=na(n.blue,r.blue,e),i.alpha=ea(n.alpha,r.alpha,e),Qi.transform(i))};const oa={regex:/var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g,countKey:"Vars",token:"${v}",parse:Hr},sa={regex:nr,countKey:"Colors",token:"${c}",parse:Zi.parse},la={regex:tr,countKey:"Numbers",token:"${n}",parse:Xn.parse};function ca(e,t){let{regex:n,countKey:r,token:i,parse:a}=t;const o=e.tokenised.match(n);o&&(e["num"+r]=o.length,e.tokenised=e.tokenised.replace(n,i),e.values.push(...o.map(a)))}function da(e){const t=e.toString(),n={value:t,tokenised:t,values:[],numVars:0,numColors:0,numNumbers:0};return n.value.includes("var(--")&&ca(n,oa),ca(n,sa),ca(n,la),n}function ua(e){return da(e).values}function pa(e){const{values:t,numColors:n,numVars:r,tokenised:i}=da(e),a=t.length;return e=>{let t=i;for(let i=0;i<a;i++)t=i<r?t.replace(oa.token,e[i]):i<r+n?t.replace(sa.token,Zi.transform(e[i])):t.replace(la.token,er(e[i]));return t}}const ha=e=>"number"===typeof e?0:e;const fa={test:function(e){var t,n;return isNaN(e)&&ir(e)&&((null===(t=e.match(tr))||void 0===t?void 0:t.length)||0)+((null===(n=e.match(nr))||void 0===n?void 0:n.length)||0)>0},parse:ua,createTransformer:pa,getAnimatableNone:function(e){const t=ua(e);return pa(e)(t.map(ha))}},ma=(e,t)=>n=>`${n>0?t:e}`;function ga(e,t){return"number"===typeof e?n=>ea(e,t,n):Zi.test(e)?aa(e,t):e.startsWith("var(")?ma(e,t):xa(e,t)}const va=(e,t)=>{const n=[...e],r=n.length,i=e.map(((e,n)=>ga(e,t[n])));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}},ba=(e,t)=>{const n={...e,...t},r={};for(const i in n)void 0!==e[i]&&void 0!==t[i]&&(r[i]=ga(e[i],t[i]));return e=>{for(const t in r)n[t]=r[t](e);return n}},xa=(e,t)=>{const n=fa.createTransformer(t),r=da(e),i=da(t);return r.numVars===i.numVars&&r.numColors===i.numColors&&r.numNumbers>=i.numNumbers?ri(va(r.values,i.values),n):(Si(!0,`Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`),ma(e,t))},ya=(e,t,n)=>{const r=t-e;return 0===r?1:(n-e)/r},wa=(e,t)=>n=>ea(e,t,n);function Sa(e,t,n){const r=[],i=n||function(e){return"number"===typeof e?wa:"string"===typeof e?Zi.test(e)?aa:xa:Array.isArray(e)?va:"object"===typeof e?ba:wa}(e[0]),a=e.length-1;for(let o=0;o<a;o++){let n=i(e[o],e[o+1]);if(t){const e=Array.isArray(t)?t[o]||Hr:t;n=ri(e,n)}r.push(n)}return r}function ka(e,t){let{clamp:n=!0,ease:r,mixer:i}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};const a=e.length;if(ki(a===t.length,"Both input and output ranges must be the same length"),1===a)return()=>t[0];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());const o=Sa(t,r,i),s=o.length,l=t=>{let n=0;if(s>1)for(;n<e.length-2&&!(t<e[n+1]);n++);const r=ya(e[n],e[n+1],t);return o[n](r)};return n?t=>l(Qn(e[0],e[a-1],t)):l}function ja(e){const t=[0];return function(e,t){const n=e[e.length-1];for(let r=1;r<=t;r++){const i=ya(0,t,r);e.push(ea(n,1,i))}}(t,e.length-1),t}function Ea(e){let{duration:t=300,keyframes:n,times:r,ease:i="easeInOut"}=e;const a=(e=>Array.isArray(e)&&"number"!==typeof e[0])(i)?i.map(Gi):Gi(i),o={done:!1,value:n[0]},s=function(e,t){return e.map((e=>e*t))}(r&&r.length===n.length?r:ja(n),t),l=ka(s,n,{ease:Array.isArray(a)?a:(c=n,d=a,c.map((()=>d||Ii)).splice(0,c.length-1))});var c,d;return{calculatedDuration:t,next:e=>(o.value=l(e),o.done=e>=t,o)}}function Pa(e,t){return t?e*(1e3/t):0}function Ca(e,t,n){const r=Math.max(t-5,0);return Pa(n-e(r),t-r)}const Aa=.001;function Ta(e){let t,n,{duration:r=800,bounce:i=.25,velocity:a=0,mass:o=1}=e;Si(r<=ji(10),"Spring duration must be 10 seconds or less");let s=1-i;s=Qn(.05,1,s),r=Qn(.01,10,Ei(r)),s<1?(t=e=>{const t=e*s,n=t*r,i=t-a,o=Ra(e,s),l=Math.exp(-n);return Aa-i/o*l},n=e=>{const n=e*s*r,i=n*a+a,o=Math.pow(s,2)*Math.pow(e,2)*r,l=Math.exp(-n),c=Ra(Math.pow(e,2),s);return(-t(e)+Aa>0?-1:1)*((i-o)*l)/c}):(t=e=>Math.exp(-e*r)*((e-a)*r+1)-.001,n=e=>Math.exp(-e*r)*(r*r*(a-e)));const l=function(e,t,n){let r=n;for(let i=1;i<_a;i++)r-=e(r)/t(r);return r}(t,n,5/r);if(r=ji(r),isNaN(l))return{stiffness:100,damping:10,duration:r};{const e=Math.pow(l,2)*o;return{stiffness:e,damping:2*s*Math.sqrt(o*e),duration:r}}}const _a=12;function Ra(e,t){return e*Math.sqrt(1-t*t)}const za=["duration","bounce"],Ma=["stiffness","damping","mass"];function Da(e,t){return t.some((t=>void 0!==e[t]))}function Fa(e){let{keyframes:t,restDelta:n,restSpeed:r,...i}=e;const a=t[0],o=t[t.length-1],s={done:!1,value:a},{stiffness:l,damping:c,mass:d,duration:u,velocity:p,isResolvedFromDuration:h}=function(e){let t={velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1,...e};if(!Da(e,Ma)&&Da(e,za)){const n=Ta(e);t={...t,...n,mass:1},t.isResolvedFromDuration=!0}return t}({...i,velocity:-Ei(i.velocity||0)}),f=p||0,m=c/(2*Math.sqrt(l*d)),g=o-a,v=Ei(Math.sqrt(l/d)),b=Math.abs(g)<5;let x;if(r||(r=b?.01:2),n||(n=b?.005:.5),m<1){const e=Ra(v,m);x=t=>{const n=Math.exp(-m*v*t);return o-n*((f+m*v*g)/e*Math.sin(e*t)+g*Math.cos(e*t))}}else if(1===m)x=e=>o-Math.exp(-v*e)*(g+(f+v*g)*e);else{const e=v*Math.sqrt(m*m-1);x=t=>{const n=Math.exp(-m*v*t),r=Math.min(e*t,300);return o-n*((f+m*v*g)*Math.sinh(r)+e*g*Math.cosh(r))/e}}return{calculatedDuration:h&&u||null,next:e=>{const t=x(e);if(h)s.done=e>=u;else{let i=f;0!==e&&(i=m<1?Ca(x,e,t):0);const a=Math.abs(i)<=r,l=Math.abs(o-t)<=n;s.done=a&&l}return s.value=s.done?o:t,s}}}function Ia(e){let{keyframes:t,velocity:n=0,power:r=.8,timeConstant:i=325,bounceDamping:a=10,bounceStiffness:o=500,modifyTarget:s,min:l,max:c,restDelta:d=.5,restSpeed:u}=e;const p=t[0],h={done:!1,value:p},f=e=>void 0===l?c:void 0===c||Math.abs(l-e)<Math.abs(c-e)?l:c;let m=r*n;const g=p+m,v=void 0===s?g:s(g);v!==g&&(m=v-p);const b=e=>-m*Math.exp(-e/i),x=e=>v+b(e),y=e=>{const t=b(e),n=x(e);h.done=Math.abs(t)<=d,h.value=h.done?v:n};let w,S;const k=e=>{(e=>void 0!==l&&e<l||void 0!==c&&e>c)(h.value)&&(w=e,S=Fa({keyframes:[h.value,f(h.value)],velocity:Ca(x,e,h.value),damping:a,stiffness:o,restDelta:d,restSpeed:u}))};return k(0),{calculatedDuration:null,next:e=>{let t=!1;return S||void 0!==w||(t=!0,y(e),k(e)),void 0!==w&&e>w?S.next(e-w):(!t&&y(e),h)}}}const Na=e=>{const t=t=>{let{timestamp:n}=t;return e(n)};return{start:()=>Gr.update(t,!0),stop:()=>Yr(t),now:()=>qr.isProcessing?qr.timestamp:performance.now()}};function La(e){let t=0;let n=e.next(t);for(;!n.done&&t<2e4;)t+=50,n=e.next(t);return t>=2e4?1/0:t}const Ba={decay:Ia,inertia:Ia,tween:Ea,keyframes:Ea,spring:Fa};function $a(e){let t,n,{autoplay:r=!0,delay:i=0,driver:a=Na,keyframes:o,type:s="keyframes",repeat:l=0,repeatDelay:c=0,repeatType:d="loop",onPlay:u,onStop:p,onComplete:h,onUpdate:f,...m}=e,g=1,v=!1;const b=()=>{n=new Promise((e=>{t=e}))};let x;b();const y=Ba[s]||Ea;let w;y!==Ea&&"number"!==typeof o[0]&&(w=ka([0,100],o,{clamp:!1}),o=[0,100]);const S=y({...m,keyframes:o});let k;"mirror"===d&&(k=y({...m,keyframes:[...o].reverse(),velocity:-(m.velocity||0)}));let j="idle",E=null,P=null,C=null;null===S.calculatedDuration&&l&&(S.calculatedDuration=La(S));const{calculatedDuration:A}=S;let T=1/0,_=1/0;null!==A&&(T=A+c,_=T*(l+1)-c);let R=0;const z=e=>{if(null===P)return;g>0&&(P=Math.min(P,e)),g<0&&(P=Math.min(e-_/g,P)),R=null!==E?E:Math.round(e-P)*g;const t=R-i*(g>=0?1:-1),n=g>=0?t<0:t>_;R=Math.max(t,0),"finished"===j&&null===E&&(R=_);let r=R,a=S;if(l){const e=Math.min(R,_)/T;let t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),1===n&&t--,t=Math.min(t,l+1);Boolean(t%2)&&("reverse"===d?(n=1-n,c&&(n-=c/T)):"mirror"===d&&(a=k)),r=Qn(0,1,n)*T}const s=n?{done:!1,value:o[0]}:a.next(r);w&&(s.value=w(s.value));let{done:u}=s;n||null===A||(u=g>=0?R>=_:R<=0);const p=null===E&&("finished"===j||"running"===j&&u);return f&&f(s.value),p&&F(),s},M=()=>{x&&x.stop(),x=void 0},D=()=>{j="idle",M(),t(),b(),P=C=null},F=()=>{j="finished",h&&h(),M(),t()},I=()=>{if(v)return;x||(x=a(z));const e=x.now();u&&u(),null!==E?P=e-E:P&&"finished"!==j||(P=e),"finished"===j&&b(),C=P,E=null,j="running",x.start()};r&&I();const N={then:(e,t)=>n.then(e,t),get time(){return Ei(R)},set time(e){e=ji(e),R=e,null===E&&x&&0!==g?P=x.now()-e/g:E=e},get duration(){const e=null===S.calculatedDuration?La(S):S.calculatedDuration;return Ei(e)},get speed(){return g},set speed(e){e!==g&&x&&(g=e,N.time=Ei(R))},get state(){return j},play:I,pause:()=>{j="paused",E=R},stop:()=>{v=!0,"idle"!==j&&(j="idle",p&&p(),D())},cancel:()=>{null!==C&&z(C),D()},complete:()=>{j="finished"},sample:e=>(P=0,z(e))};return N}const Oa=function(e){let t;return()=>(void 0===t&&(t=e()),t)}((()=>Object.hasOwnProperty.call(Element.prototype,"animate"))),Va=new Set(["opacity","clipPath","filter","transform","backgroundColor"]);function Ha(e,t,n){let{onUpdate:r,onComplete:i,...a}=n;if(!(Oa()&&Va.has(t)&&!a.repeatDelay&&"mirror"!==a.repeatType&&0!==a.damping&&"inertia"!==a.type))return!1;let o,s,l=!1,c=!1;const d=()=>{s=new Promise((e=>{o=e}))};d();let{keyframes:u,duration:p=300,ease:h,times:f}=a;if(((e,t)=>"spring"===t.type||"backgroundColor"===e||!Ai(t.ease))(t,a)){const e=$a({...a,repeat:0,delay:0});let t={done:!1,value:u[0]};const n=[];let r=0;for(;!t.done&&r<2e4;)t=e.sample(r),n.push(t.value),r+=10;f=void 0,u=n,p=r-10,h="linear"}const m=function(e,t,n){let{delay:r=0,duration:i,repeat:a=0,repeatType:o="loop",ease:s,times:l}=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};const c={[t]:n};l&&(c.offset=l);const d=Ri(s);return Array.isArray(d)&&(c.easing=d),e.animate(c,{delay:r,duration:i,easing:Array.isArray(d)?"linear":d,fill:"both",iterations:a+1,direction:"reverse"===o?"alternate":"normal"})}(e.owner.current,t,u,{...a,duration:p,ease:h,times:f}),g=()=>{c=!1,m.cancel()},v=()=>{c=!0,Gr.update(g),o(),d()};m.onfinish=()=>{c||(e.set(function(e,t){let{repeat:n,repeatType:r="loop"}=t;return e[n&&"loop"!==r&&n%2===1?0:e.length-1]}(u,a)),i&&i(),v())};return{then:(e,t)=>s.then(e,t),attachTimeline:e=>(m.timeline=e,m.onfinish=null,Hr),get time(){return Ei(m.currentTime||0)},set time(e){m.currentTime=ji(e)},get speed(){return m.playbackRate},set speed(e){m.playbackRate=e},get duration(){return Ei(p)},play:()=>{l||(m.play(),Yr(g))},pause:()=>m.pause(),stop:()=>{if(l=!0,"idle"===m.playState)return;const{currentTime:t}=m;if(t){const n=$a({...a,autoplay:!1});e.setWithVelocity(n.sample(t-10).value,n.sample(t).value,10)}v()},complete:()=>{c||m.finish()},cancel:v}}const Ua={type:"spring",stiffness:500,damping:25,restSpeed:10},Wa={type:"keyframes",duration:.8},Ga={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Ya=(e,t)=>{let{keyframes:n}=t;return n.length>2?Wa:On.has(e)?e.startsWith("scale")?{type:"spring",stiffness:550,damping:0===n[1]?2*Math.sqrt(550):30,restSpeed:10}:Ua:Ga},qa=(e,t)=>"zIndex"!==e&&(!("number"!==typeof t&&!Array.isArray(t))||!("string"!==typeof t||!fa.test(t)&&"0"!==t||t.startsWith("url("))),Ka=new Set(["brightness","contrast","saturate","opacity"]);function Qa(e){const[t,n]=e.slice(0,-1).split("(");if("drop-shadow"===t)return e;const[r]=n.match(tr)||[];if(!r)return e;const i=n.replace(r,"");let a=Ka.has(t)?1:0;return r!==n&&(a*=100),t+"("+a+i+")"}const Xa=/([a-z-]*)\(.*?\)/g,Ja={...fa,getAnimatableNone:e=>{const t=e.match(Xa);return t?t.map(Qa).join(" "):e}},Za={...hr,color:Zi,backgroundColor:Zi,outlineColor:Zi,fill:Zi,stroke:Zi,borderColor:Zi,borderTopColor:Zi,borderRightColor:Zi,borderBottomColor:Zi,borderLeftColor:Zi,filter:Ja,WebkitFilter:Ja},eo=e=>Za[e];function to(e,t){let n=eo(e);return n!==Ja&&(n=fa),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const no=e=>/^0[^.\s]+$/.test(e);function ro(e){return"number"===typeof e?0===e:null!==e?"none"===e||"0"===e||no(e):void 0}function io(e,t){return e[t]||e.default||e}const ao=!1,oo=function(e,t,n){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};return i=>{const a=io(r,e)||{},o=a.delay||r.delay||0;let{elapsed:s=0}=r;s-=ji(o);const l=function(e,t,n,r){const i=qa(t,n);let a;a=Array.isArray(n)?[...n]:[null,n];const o=void 0!==r.from?r.from:e.get();let s;const l=[];for(let c=0;c<a.length;c++)null===a[c]&&(a[c]=0===c?o:a[c-1]),ro(a[c])&&l.push(c),"string"===typeof a[c]&&"none"!==a[c]&&"0"!==a[c]&&(s=a[c]);if(i&&l.length&&s)for(let c=0;c<l.length;c++)a[l[c]]=to(t,s);return a}(t,e,n,a),c=l[0],d=l[l.length-1],u=qa(e,c),p=qa(e,d);Si(u===p,`You are trying to animate ${e} from "${c}" to "${d}". ${c} is not an animatable value - to enable this animation set ${c} to a value animatable to ${d} via the \`style\` property.`);let h={keyframes:l,velocity:t.getVelocity(),ease:"easeOut",...a,delay:-s,onUpdate:e=>{t.set(e),a.onUpdate&&a.onUpdate(e)},onComplete:()=>{i(),a.onComplete&&a.onComplete()}};if(function(e){let{when:t,delay:n,delayChildren:r,staggerChildren:i,staggerDirection:a,repeat:o,repeatType:s,repeatDelay:l,from:c,elapsed:d,...u}=e;return!!Object.keys(u).length}(a)||(h={...h,...Ya(e,h)}),h.duration&&(h.duration=ji(h.duration)),h.repeatDelay&&(h.repeatDelay=ji(h.repeatDelay)),!u||!p||Pi||!1===a.type||ao)return function(e){let{keyframes:t,delay:n,onUpdate:r,onComplete:i}=e;const a=()=>(r&&r(t[t.length-1]),i&&i(),{time:0,speed:1,duration:0,play:Hr,pause:Hr,stop:Hr,then:e=>(e(),Promise.resolve()),cancel:Hr,complete:Hr});return n?$a({keyframes:[0,1],duration:0,delay:n,onComplete:a}):a()}(Pi?{...h,delay:0}:h);if(!r.isHandoff&&t.owner&&t.owner.current instanceof HTMLElement&&!t.owner.getProps().onUpdate){const n=Ha(t,e,h);if(n)return n}return $a(h)}};function so(e){return Boolean(Hn(e)&&e.add)}const lo=e=>/^\-?\d*\.?\d+$/.test(e);function co(e,t){-1===e.indexOf(t)&&e.push(t)}function uo(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}class po{constructor(){this.subscriptions=[]}add(e){return co(this.subscriptions,e),()=>uo(this.subscriptions,e)}notify(e,t,n){const r=this.subscriptions.length;if(r)if(1===r)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){const r=this.subscriptions[i];r&&r(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const ho={current:void 0};class fo{constructor(e){var t=this;let n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};var r;this.version="10.18.0",this.timeDelta=0,this.lastUpdated=0,this.canTrackVelocity=!1,this.events={},this.updateAndNotify=function(e){let n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];t.prev=t.current,t.current=e;const{delta:r,timestamp:i}=qr;t.lastUpdated!==i&&(t.timeDelta=r,t.lastUpdated=i,Gr.postRender(t.scheduleVelocityCheck)),t.prev!==t.current&&t.events.change&&t.events.change.notify(t.current),t.events.velocityChange&&t.events.velocityChange.notify(t.getVelocity()),n&&t.events.renderRequest&&t.events.renderRequest.notify(t.current)},this.scheduleVelocityCheck=()=>Gr.postRender(this.velocityCheck),this.velocityCheck=e=>{let{timestamp:t}=e;t!==this.lastUpdated&&(this.prev=this.current,this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()))},this.hasAnimated=!1,this.prev=this.current=e,this.canTrackVelocity=(r=this.current,!isNaN(parseFloat(r))),this.owner=n.owner}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new po);const n=this.events[e].add(t);return"change"===e?()=>{n(),Gr.read((()=>{this.events.change.getSize()||this.stop()}))}:n}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){let t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];t&&this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e,t)}setWithVelocity(e,t,n){this.set(t),this.prev=e,this.timeDelta=n}jump(e){this.updateAndNotify(e),this.prev=e,this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return ho.current&&ho.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){return this.canTrackVelocity?Pa(parseFloat(this.current)-parseFloat(this.prev),this.timeDelta):0}start(e){return this.stop(),new Promise((t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()})).then((()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()}))}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function mo(e,t){return new fo(e,t)}const go=e=>t=>t.test(e),vo=[Xn,lr,sr,or,dr,cr,{test:e=>"auto"===e,parse:e=>e}],bo=e=>vo.find(go(e)),xo=[...vo,Zi,fa],yo=e=>xo.find(go(e));function wo(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,mo(n))}function So(e,t){const n=wi(e,t);let{transitionEnd:r={},transition:i={},...a}=n?e.makeTargetAnimatable(n,!1):{};a={...a,...r};for(const o in a){wo(e,o,Br(a[o]))}}function ko(e,t){if(!t)return;return(t[e]||t.default||t).from}function jo(e,t){let{protectedKeys:n,needsAnimating:r}=e;const i=n.hasOwnProperty(t)&&!0!==r[t];return r[t]=!1,i}function Eo(e,t){const n=e.get();if(!Array.isArray(t))return n!==t;for(let r=0;r<t.length;r++)if(t[r]!==n)return!0}function Po(e,t){let{delay:n=0,transitionOverride:r,type:i}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},{transition:a=e.getDefaultTransition(),transitionEnd:o,...s}=e.makeTargetAnimatable(t);const l=e.getValue("willChange");r&&(a=r);const c=[],d=i&&e.animationState&&e.animationState.getState()[i];for(const u in s){const t=e.getValue(u),r=s[u];if(!t||void 0===r||d&&jo(d,u))continue;const i={delay:n,elapsed:0,...io(a||{},u)};if(window.HandoffAppearAnimations){const n=e.getProps()[xn];if(n){const e=window.HandoffAppearAnimations(n,u,t,Gr);null!==e&&(i.elapsed=e,i.isHandoff=!0)}}let o=!i.isHandoff&&!Eo(t,r);if("spring"===i.type&&(t.getVelocity()||i.velocity)&&(o=!1),t.animation&&(o=!1),o)continue;t.start(oo(u,t,r,e.shouldReduceMotion&&On.has(u)?{type:!1}:i));const p=t.animation;so(l)&&(l.add(u),p.then((()=>l.remove(u)))),c.push(p)}return o&&Promise.all(c).then((()=>{o&&So(e,o)})),c}function Co(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};const r=wi(e,t,n.custom);let{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);const a=r?()=>Promise.all(Po(e,r,n)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?function(){let r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;const{delayChildren:a=0,staggerChildren:o,staggerDirection:s}=i;return function(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0,i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,a=arguments.length>5?arguments[5]:void 0;const o=[],s=(e.variantChildren.size-1)*r,l=1===i?function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)*r}:function(){return s-(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)*r};return Array.from(e.variantChildren).sort(Ao).forEach(((e,r)=>{e.notify("AnimationStart",t),o.push(Co(e,t,{...a,delay:n+l(r)}).then((()=>e.notify("AnimationComplete",t))))})),Promise.all(o)}(e,t,a+r,o,s,n)}:()=>Promise.resolve(),{when:s}=i;if(s){const[e,t]="beforeChildren"===s?[a,o]:[o,a];return e().then((()=>t()))}return Promise.all([a(),o(n.delay)])}function Ao(e,t){return e.sortNodePosition(t)}const To=[...kn].reverse(),_o=kn.length;function Ro(e){return t=>Promise.all(t.map((t=>{let{animation:n,options:r}=t;return function(e,t){let n,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(e.notify("AnimationStart",t),Array.isArray(t)){const i=t.map((t=>Co(e,t,r)));n=Promise.all(i)}else if("string"===typeof t)n=Co(e,t,r);else{const i="function"===typeof t?wi(e,t,r.custom):t;n=Promise.all(Po(e,i,r))}return n.then((()=>e.notify("AnimationComplete",t)))}(e,n,r)})))}function zo(e){let t=Ro(e);const n={animate:Do(!0),whileInView:Do(),whileHover:Do(),whileTap:Do(),whileDrag:Do(),whileFocus:Do(),exit:Do()};let r=!0;const i=(t,n)=>{const r=wi(e,n);if(r){const{transition:e,transitionEnd:n,...i}=r;t={...t,...i,...n}}return t};function a(a,o){const s=e.getProps(),l=e.getVariantContext(!0)||{},c=[],d=new Set;let u={},p=1/0;for(let t=0;t<_o;t++){const h=To[t],f=n[h],m=void 0!==s[h]?s[h]:l[h],g=wn(m),v=h===o?f.isActive:null;!1===v&&(p=t);let b=m===l[h]&&m!==s[h]&&g;if(b&&r&&e.manuallyAnimateOnMount&&(b=!1),f.protectedKeys={...u},!f.isActive&&null===v||!m&&!f.prevProp||Sn(m)||"boolean"===typeof m)continue;let x=Mo(f.prevProp,m)||h===o&&f.isActive&&!b&&g||t>p&&g,y=!1;const w=Array.isArray(m)?m:[m];let S=w.reduce(i,{});!1===v&&(S={});const{prevResolvedValues:k={}}=f,j={...k,...S},E=e=>{x=!0,d.has(e)&&(y=!0,d.delete(e)),f.needsAnimating[e]=!0};for(const e in j){const t=S[e],n=k[e];if(u.hasOwnProperty(e))continue;let r=!1;r=Lr(t)&&Lr(n)?!yi(t,n):t!==n,r?void 0!==t?E(e):d.add(e):void 0!==t&&d.has(e)?E(e):f.protectedKeys[e]=!0}f.prevProp=m,f.prevResolvedValues=S,f.isActive&&(u={...u,...S}),r&&e.blockInitialAnimation&&(x=!1),!x||b&&!y||c.push(...w.map((e=>({animation:e,options:{type:h,...a}}))))}if(d.size){const t={};d.forEach((n=>{const r=e.getBaseTarget(n);void 0!==r&&(t[n]=r)})),c.push({animation:t})}let h=Boolean(c.length);return!r||!1!==s.initial&&s.initial!==s.animate||e.manuallyAnimateOnMount||(h=!1),r=!1,h?t(c):Promise.resolve()}return{animateChanges:a,setActive:function(t,r,i){var o;if(n[t].isActive===r)return Promise.resolve();null===(o=e.variantChildren)||void 0===o||o.forEach((e=>{var n;return null===(n=e.animationState)||void 0===n?void 0:n.setActive(t,r)})),n[t].isActive=r;const s=a(i,t);for(const e in n)n[e].protectedKeys={};return s},setAnimateFunction:function(n){t=n(e)},getState:()=>n}}function Mo(e,t){return"string"===typeof t?t!==e:!!Array.isArray(t)&&!yi(t,e)}function Do(){return{isActive:arguments.length>0&&void 0!==arguments[0]&&arguments[0],protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}let Fo=0;const Io={animation:{Feature:class extends ci{constructor(e){super(e),e.animationState||(e.animationState=zo(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();this.unmount(),Sn(e)&&(this.unmount=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){}}},exit:{Feature:class extends ci{constructor(){super(...arguments),this.id=Fo++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t,custom:n}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const i=this.node.animationState.setActive("exit",!e,{custom:null!==n&&void 0!==n?n:this.node.getProps().custom});t&&!e&&i.then((()=>t(this.id)))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}}},No=(e,t)=>Math.abs(e-t);class Lo{constructor(e,t){let{transformPagePoint:n,contextWindow:r,dragSnapToOrigin:i=!1}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!this.lastMoveEvent||!this.lastMoveEventInfo)return;const e=Oo(this.lastMoveEventInfo,this.history),t=null!==this.startEvent,n=function(e,t){const n=No(e.x,t.x),r=No(e.y,t.y);return Math.sqrt(n**2+r**2)}(e.offset,{x:0,y:0})>=3;if(!t&&!n)return;const{point:r}=e,{timestamp:i}=qr;this.history.push({...r,timestamp:i});const{onStart:a,onMove:o}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastMoveEventInfo=Bo(t,this.transformPagePoint),Gr.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();const{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if(this.dragSnapToOrigin&&i&&i(),!this.lastMoveEvent||!this.lastMoveEventInfo)return;const a=Oo("pointercancel"===e.type?this.lastMoveEventInfo:Bo(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,a),r&&r(e,a)},!Zr(e))return;this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.contextWindow=r||window;const a=Bo(ei(e),this.transformPagePoint),{point:o}=a,{timestamp:s}=qr;this.history=[{...o,timestamp:s}];const{onSessionStart:l}=t;l&&l(e,Oo(a,this.history)),this.removeListeners=ri(ti(this.contextWindow,"pointermove",this.handlePointerMove),ti(this.contextWindow,"pointerup",this.handlePointerUp),ti(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),Yr(this.updatePoint)}}function Bo(e,t){return t?{point:t(e.point)}:e}function $o(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Oo(e,t){let{point:n}=e;return{point:n,delta:$o(n,Ho(t)),offset:$o(n,Vo(t)),velocity:Uo(t,.1)}}function Vo(e){return e[0]}function Ho(e){return e[e.length-1]}function Uo(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null;const i=Ho(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>ji(t)));)n--;if(!r)return{x:0,y:0};const a=Ei(i.timestamp-r.timestamp);if(0===a)return{x:0,y:0};const o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function Wo(e){return e.max-e.min}function Go(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:.01;return Math.abs(e-t)<=n}function Yo(e,t,n){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:.5;e.origin=r,e.originPoint=ea(t.min,t.max,e.origin),e.scale=Wo(n)/Wo(t),(Go(e.scale,1,1e-4)||isNaN(e.scale))&&(e.scale=1),e.translate=ea(n.min,n.max,e.origin)-e.originPoint,(Go(e.translate)||isNaN(e.translate))&&(e.translate=0)}function qo(e,t,n,r){Yo(e.x,t.x,n.x,r?r.originX:void 0),Yo(e.y,t.y,n.y,r?r.originY:void 0)}function Ko(e,t,n){e.min=n.min+t.min,e.max=e.min+Wo(t)}function Qo(e,t,n){e.min=t.min-n.min,e.max=e.min+Wo(t)}function Xo(e,t,n){Qo(e.x,t.x,n.x),Qo(e.y,t.y,n.y)}function Jo(e,t,n){return{min:void 0!==t?e.min+t:void 0,max:void 0!==n?e.max+n-(e.max-e.min):void 0}}function Zo(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}const es=.35;function ts(e,t,n){return{min:ns(e,t),max:ns(e,n)}}function ns(e,t){return"number"===typeof e?e:e[t]||0}function rs(e){return[e("x"),e("y")]}function is(e){let{top:t,left:n,right:r,bottom:i}=e;return{x:{min:n,max:r},y:{min:t,max:i}}}function as(e){return void 0===e||1===e}function os(e){let{scale:t,scaleX:n,scaleY:r}=e;return!as(t)||!as(n)||!as(r)}function ss(e){return os(e)||ls(e)||e.z||e.rotate||e.rotateX||e.rotateY}function ls(e){return cs(e.x)||cs(e.y)}function cs(e){return e&&"0%"!==e}function ds(e,t,n){return n+t*(e-n)}function us(e,t,n,r,i){return void 0!==i&&(e=ds(e,i,r)),ds(e,n,r)+t}function ps(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,r=arguments.length>3?arguments[3]:void 0,i=arguments.length>4?arguments[4]:void 0;e.min=us(e.min,t,n,r,i),e.max=us(e.max,t,n,r,i)}function hs(e,t){let{x:n,y:r}=t;ps(e.x,n.translate,n.scale,n.originPoint),ps(e.y,r.translate,r.scale,r.originPoint)}function fs(e){return Number.isInteger(e)||e>1.0000000000001||e<.999999999999?e:1}function ms(e,t){e.min=e.min+t,e.max=e.max+t}function gs(e,t,n){let[r,i,a]=n;const o=void 0!==t[a]?t[a]:.5,s=ea(e.min,e.max,o);ps(e,t[r],t[i],s,t.scale)}const vs=["x","scaleX","originX"],bs=["y","scaleY","originY"];function xs(e,t){gs(e.x,t,vs),gs(e.y,t,bs)}function ys(e,t){return is(function(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}(e.getBoundingClientRect(),t))}const ws=e=>{let{current:t}=e;return t?t.ownerDocument.defaultView:null},Ss=new WeakMap;class ks{constructor(e){this.openGlobalLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic={x:{min:0,max:0},y:{min:0,max:0}},this.visualElement=e}start(e){let{snapToCursor:t=!1}=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};const{presenceContext:n}=this.visualElement;if(n&&!1===n.isPresent)return;const{dragSnapToOrigin:r}=this.getProps();this.panSession=new Lo(e,{onSessionStart:e=>{const{dragSnapToOrigin:n}=this.getProps();n?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(ei(e,"page").point)},onStart:(e,t)=>{const{drag:n,dragPropagation:r,onDragStart:i}=this.getProps();if(n&&!r&&(this.openGlobalLock&&this.openGlobalLock(),this.openGlobalLock=si(n),!this.openGlobalLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),rs((e=>{let t=this.getAxisMotionValue(e).get()||0;if(sr.test(t)){const{projection:n}=this.visualElement;if(n&&n.layout){const r=n.layout.layoutBox[e];if(r){t=Wo(r)*(parseFloat(t)/100)}}}this.originPoint[e]=t})),i&&Gr.update((()=>i(e,t)),!1,!0);const{animationState:a}=this.visualElement;a&&a.setActive("whileDrag",!0)},onMove:(e,t)=>{const{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openGlobalLock)return;const{offset:o}=t;if(r&&null===this.currentDirection)return this.currentDirection=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:10,n=null;Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x");return n}(o),void(null!==this.currentDirection&&i&&i(this.currentDirection));this.updateAxis("x",t.point,o),this.updateAxis("y",t.point,o),this.visualElement.render(),a&&a(e,t)},onSessionEnd:(e,t)=>this.stop(e,t),resumeAnimation:()=>rs((e=>{var t;return"paused"===this.getAnimationState(e)&&(null===(t=this.getAxisMotionValue(e).animation)||void 0===t?void 0:t.play())}))},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:r,contextWindow:ws(this.visualElement)})}stop(e,t){const n=this.isDragging;if(this.cancel(),!n)return;const{velocity:r}=t;this.startAnimation(r);const{onDragEnd:i}=this.getProps();i&&Gr.update((()=>i(e,t)))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:n}=this.getProps();!n&&this.openGlobalLock&&(this.openGlobalLock(),this.openGlobalLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,n){const{drag:r}=this.getProps();if(!n||!js(e,r,this.currentDirection))return;const i=this.getAxisMotionValue(e);let a=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(a=function(e,t,n){let{min:r,max:i}=t;return void 0!==r&&e<r?e=n?ea(r,e,n.min):Math.max(e,r):void 0!==i&&e>i&&(e=n?ea(i,e,n.max):Math.min(e,i)),e}(a,this.constraints[e],this.elastic[e])),i.set(a)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:n}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):null===(e=this.visualElement.projection)||void 0===e?void 0:e.layout,i=this.constraints;t&&yn(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):this.constraints=!(!t||!r)&&function(e,t){let{top:n,left:r,bottom:i,right:a}=t;return{x:Jo(e.x,r,a),y:Jo(e.y,n,i)}}(r.layoutBox,t),this.elastic=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:es;return!1===e?e=0:!0===e&&(e=es),{x:ts(e,"left","right"),y:ts(e,"top","bottom")}}(n),i!==this.constraints&&r&&this.constraints&&!this.hasMutatedConstraints&&rs((e=>{this.getAxisMotionValue(e)&&(this.constraints[e]=function(e,t){const n={};return void 0!==t.min&&(n.min=t.min-e.min),void 0!==t.max&&(n.max=t.max-e.min),n}(r.layoutBox[e],this.constraints[e]))}))}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!yn(e))return!1;const n=e.current;ki(null!==n,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");const{projection:r}=this.visualElement;if(!r||!r.layout)return!1;const i=function(e,t,n){const r=ys(e,n),{scroll:i}=t;return i&&(ms(r.x,i.offset.x),ms(r.y,i.offset.y)),r}(n,r.root,this.visualElement.getTransformPagePoint());let a=function(e,t){return{x:Zo(e.x,t.x),y:Zo(e.y,t.y)}}(r.layout.layoutBox,i);if(t){const e=t(function(e){let{x:t,y:n}=e;return{top:n.min,right:t.max,bottom:n.max,left:t.min}}(a));this.hasMutatedConstraints=!!e,e&&(a=is(e))}return a}startAnimation(e){const{drag:t,dragMomentum:n,dragElastic:r,dragTransition:i,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},l=rs((o=>{if(!js(o,t,this.currentDirection))return;let l=s&&s[o]||{};a&&(l={min:0,max:0});const c=r?200:1e6,d=r?40:1e7,u={type:"inertia",velocity:n?e[o]:0,bounceStiffness:c,bounceDamping:d,timeConstant:750,restDelta:1,restSpeed:10,...i,...l};return this.startAxisValueAnimation(o,u)}));return Promise.all(l).then(o)}startAxisValueAnimation(e,t){const n=this.getAxisMotionValue(e);return n.start(oo(e,n,0,t))}stopAnimation(){rs((e=>this.getAxisMotionValue(e).stop()))}pauseAnimation(){rs((e=>{var t;return null===(t=this.getAxisMotionValue(e).animation)||void 0===t?void 0:t.pause()}))}getAnimationState(e){var t;return null===(t=this.getAxisMotionValue(e).animation)||void 0===t?void 0:t.state}getAxisMotionValue(e){const t="_drag"+e.toUpperCase(),n=this.visualElement.getProps(),r=n[t];return r||this.visualElement.getValue(e,(n.initial?n.initial[e]:void 0)||0)}snapToCursor(e){rs((t=>{const{drag:n}=this.getProps();if(!js(t,n,this.currentDirection))return;const{projection:r}=this.visualElement,i=this.getAxisMotionValue(t);if(r&&r.layout){const{min:n,max:a}=r.layout.layoutBox[t];i.set(e[t]-ea(n,a,.5))}}))}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!yn(t)||!n||!this.constraints)return;this.stopAnimation();const r={x:0,y:0};rs((e=>{const t=this.getAxisMotionValue(e);if(t){const n=t.get();r[e]=function(e,t){let n=.5;const r=Wo(e),i=Wo(t);return i>r?n=ya(t.min,t.max-r,e.min):r>i&&(n=ya(e.min,e.max-i,t.min)),Qn(0,1,n)}({min:n,max:n},this.constraints[e])}}));const{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},""):"none",n.root&&n.root.updateScroll(),n.updateLayout(),this.resolveConstraints(),rs((t=>{if(!js(t,e,null))return;const n=this.getAxisMotionValue(t),{min:i,max:a}=this.constraints[t];n.set(ea(i,a,r[t]))}))}addListeners(){if(!this.visualElement.current)return;Ss.set(this.visualElement,this);const e=ti(this.visualElement.current,"pointerdown",(e=>{const{drag:t,dragListener:n=!0}=this.getProps();t&&n&&this.start(e)})),t=()=>{const{dragConstraints:e}=this.getProps();yn(e)&&(this.constraints=this.resolveRefConstraints())},{projection:n}=this.visualElement,r=n.addEventListener("measure",t);n&&!n.layout&&(n.root&&n.root.updateScroll(),n.updateLayout()),t();const i=Jr(window,"resize",(()=>this.scalePositionWithinConstraints())),a=n.addEventListener("didUpdate",(e=>{let{delta:t,hasLayoutChanged:n}=e;this.isDragging&&n&&(rs((e=>{const n=this.getAxisMotionValue(e);n&&(this.originPoint[e]+=t[e].translate,n.set(n.get()+t[e].translate))})),this.visualElement.render())}));return()=>{i(),e(),r(),a&&a()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:a=es,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:r,dragConstraints:i,dragElastic:a,dragMomentum:o}}}function js(e,t,n){return(!0===t||t===e)&&(null===n||n===e)}const Es=e=>(t,n)=>{e&&Gr.update((()=>e(t,n)))};const Ps={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function Cs(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const As={correct:(e,t)=>{if(!t.target)return e;if("string"===typeof e){if(!lr.test(e))return e;e=parseFloat(e)}return`${Cs(e,t.target.x)}% ${Cs(e,t.target.y)}%`}},Ts={correct:(e,t)=>{let{treeScale:n,projectionDelta:r}=t;const i=e,a=fa.parse(e);if(a.length>5)return i;const o=fa.createTransformer(e),s="number"!==typeof a[0]?1:0,l=r.x.scale*n.x,c=r.y.scale*n.y;a[0+s]/=l,a[1+s]/=c;const d=ea(l,c,.5);return"number"===typeof a[2+s]&&(a[2+s]/=d),"number"===typeof a[3+s]&&(a[3+s]/=d),o(a)}};class _s extends t.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,{projection:i}=e;var a;a=zs,Object.assign(Bn,a),i&&(t.group&&t.group.add(i),n&&n.register&&r&&n.register(i),i.root.didUpdate(),i.addEventListener("animationComplete",(()=>{this.safeToRemove()})),i.setOptions({...i.options,onExitComplete:()=>this.safeToRemove()})),Ps.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:n,drag:r,isPresent:i}=this.props,a=n.projection;return a?(a.isPresent=i,r||e.layoutDependency!==t||void 0===t?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||Gr.postRender((()=>{const e=a.getStack();e&&e.members.length||this.safeToRemove()}))),null):null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),queueMicrotask((()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()})))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:r}=e;r&&(r.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(r),n&&n.deregister&&n.deregister(r))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function Rs(e){const[n,r]=function(){const e=(0,t.useContext)(fn);if(null===e)return[!0,null];const{isPresent:n,onExitComplete:r,register:i}=e,a=(0,t.useId)();return(0,t.useEffect)((()=>i(a)),[]),!n&&r?[!1,()=>r&&r(a)]:[!0]}(),i=(0,t.useContext)(Rn);return t.createElement(_s,{...e,layoutGroup:i,switchLayoutGroup:(0,t.useContext)(zn),isPresent:n,safeToRemove:r})}const zs={borderRadius:{...As,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:As,borderTopRightRadius:As,borderBottomLeftRadius:As,borderBottomRightRadius:As,boxShadow:Ts},Ms=["TopLeft","TopRight","BottomLeft","BottomRight"],Ds=Ms.length,Fs=e=>"string"===typeof e?parseFloat(e):e,Is=e=>"number"===typeof e||lr.test(e);function Ns(e,t){return void 0!==e[t]?e[t]:e.borderRadius}const Ls=$s(0,.5,$i),Bs=$s(.5,.95,Hr);function $s(e,t,n){return r=>r<e?0:r>t?1:n(ya(e,t,r))}function Os(e,t){e.min=t.min,e.max=t.max}function Vs(e,t){Os(e.x,t.x),Os(e.y,t.y)}function Hs(e,t,n,r,i){return e=ds(e-=t,1/n,r),void 0!==i&&(e=ds(e,1/i,r)),e}function Us(e,t,n,r,i){let[a,o,s]=n;!function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:.5,i=arguments.length>4?arguments[4]:void 0,a=arguments.length>5&&void 0!==arguments[5]?arguments[5]:e,o=arguments.length>6&&void 0!==arguments[6]?arguments[6]:e;sr.test(t)&&(t=parseFloat(t),t=ea(o.min,o.max,t/100)-o.min);if("number"!==typeof t)return;let s=ea(a.min,a.max,r);e===a&&(s-=t),e.min=Hs(e.min,t,n,s,i),e.max=Hs(e.max,t,n,s,i)}(e,t[a],t[o],t[s],t.scale,r,i)}const Ws=["x","scaleX","originX"],Gs=["y","scaleY","originY"];function Ys(e,t,n,r){Us(e.x,t,Ws,n?n.x:void 0,r?r.x:void 0),Us(e.y,t,Gs,n?n.y:void 0,r?r.y:void 0)}function qs(e){return 0===e.translate&&1===e.scale}function Ks(e){return qs(e.x)&&qs(e.y)}function Qs(e,t){return Math.round(e.x.min)===Math.round(t.x.min)&&Math.round(e.x.max)===Math.round(t.x.max)&&Math.round(e.y.min)===Math.round(t.y.min)&&Math.round(e.y.max)===Math.round(t.y.max)}function Xs(e){return Wo(e.x)/Wo(e.y)}class Js{constructor(){this.members=[]}add(e){co(this.members,e),e.scheduleRender()}remove(e){if(uo(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){const t=this.members.findIndex((t=>e===t));if(0===t)return!1;let n;for(let r=t;r>=0;r--){const e=this.members[r];if(!1!==e.isPresent){n=e;break}}return!!n&&(this.promote(n),!0)}promote(e,t){const n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.instance&&n.scheduleRender(),e.scheduleRender(),e.resumeFrom=n,t&&(e.resumeFrom.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:r}=e.options;!1===r&&n.hide()}}exitAnimationComplete(){this.members.forEach((e=>{const{options:t,resumingFrom:n}=e;t.onExitComplete&&t.onExitComplete(),n&&n.options.onExitComplete&&n.options.onExitComplete()}))}scheduleRender(){this.members.forEach((e=>{e.instance&&e.scheduleRender(!1)}))}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function Zs(e,t,n){let r="";const i=e.x.translate/t.x,a=e.y.translate/t.y;if((i||a)&&(r=`translate3d(${i}px, ${a}px, 0) `),1===t.x&&1===t.y||(r+=`scale(${1/t.x}, ${1/t.y}) `),n){const{rotate:e,rotateX:t,rotateY:i}=n;e&&(r+=`rotate(${e}deg) `),t&&(r+=`rotateX(${t}deg) `),i&&(r+=`rotateY(${i}deg) `)}const o=e.x.scale*t.x,s=e.y.scale*t.y;return 1===o&&1===s||(r+=`scale(${o}, ${s})`),r||"none"}const el=(e,t)=>e.depth-t.depth;class tl{constructor(){this.children=[],this.isDirty=!1}add(e){co(this.children,e),this.isDirty=!0}remove(e){uo(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(el),this.isDirty=!1,this.children.forEach(e)}}const nl=["","X","Y","Z"],rl={visibility:"hidden"};let il=0;const al={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0};function ol(e){let{attachResizeListener:t,defaultParent:n,measureScroll:r,checkIsScrollRoot:i,resetTransform:a}=e;return class{constructor(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null===n||void 0===n?void 0:n();this.id=il++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,al.totalNodes=al.resolvedTargetDeltas=al.recalculatedProjection=0,this.nodes.forEach(cl),this.nodes.forEach(gl),this.nodes.forEach(vl),this.nodes.forEach(dl),function(e){window.MotionDebug&&window.MotionDebug.record(e)}(al)},this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=t?t.root||t:this,this.path=t?[...t.path,t]:[],this.parent=t,this.depth=t?t.depth+1:0;for(let n=0;n<this.path.length;n++)this.path[n].shouldResetTransform=!0;this.root===this&&(this.nodes=new tl)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new po),this.eventHandlers.get(e).add(t)}notifyListeners(e){const t=this.eventHandlers.get(e);for(var n=arguments.length,r=new Array(n>1?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];t&&t.notify(...r)}hasListeners(e){return this.eventHandlers.has(e)}mount(e){let n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.root.hasTreeAnimated;if(this.instance)return;var r;this.isSVG=(r=e)instanceof SVGElement&&"svg"!==r.tagName,this.instance=e;const{layoutId:i,layout:a,visualElement:o}=this.options;if(o&&!o.current&&o.mount(e),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),n&&(a||i)&&(this.isLayoutDirty=!0),t){let n;const r=()=>this.root.updateBlockedByResize=!1;t(e,(()=>{this.root.updateBlockedByResize=!0,n&&n(),n=function(e,t){const n=performance.now(),r=i=>{let{timestamp:a}=i;const o=a-n;o>=t&&(Yr(r),e(o-t))};return Gr.read(r,!0),()=>Yr(r)}(r,250),Ps.hasAnimatedSinceResize&&(Ps.hasAnimatedSinceResize=!1,this.nodes.forEach(ml))}))}i&&this.root.registerSharedNode(i,this),!1!==this.options.animate&&o&&(i||a)&&this.addEventListener("didUpdate",(e=>{let{delta:t,hasLayoutChanged:n,hasRelativeTargetChanged:r,layout:i}=e;if(this.isTreeAnimationBlocked())return this.target=void 0,void(this.relativeTarget=void 0);const a=this.options.transition||o.getDefaultTransition()||kl,{onLayoutAnimationStart:s,onLayoutAnimationComplete:l}=o.getProps(),c=!this.targetLayout||!Qs(this.targetLayout,i)||r,d=!n&&r;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||d||n&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(t,d);const e={...io(a,"layout"),onPlay:s,onComplete:l};(o.shouldReduceMotion||this.options.layoutRoot)&&(e.delay=0,e.type=!1),this.startAnimation(e)}else n||ml(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=i}))}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,Yr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(bl),this.animationId++)}getTransformTemplate(){const{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(){let e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked())return void(this.options.onExitComplete&&this.options.onExitComplete());if(!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let i=0;i<this.path.length;i++){const e=this.path[i];e.shouldResetTransform=!0,e.updateScroll("snapshot"),e.options.layoutRoot&&e.willUpdate(!1)}const{layoutId:t,layout:n}=this.options;if(void 0===t&&!n)return;const r=this.getTransformTemplate();this.prevTransformTemplateValue=r?r(this.latestValues,""):void 0,this.updateSnapshot(),e&&this.notifyListeners("willUpdate")}update(){this.updateScheduled=!1;if(this.isUpdateBlocked())return this.unblockUpdate(),this.clearAllSnapshots(),void this.nodes.forEach(pl);this.isUpdating||this.nodes.forEach(hl),this.isUpdating=!1,this.nodes.forEach(fl),this.nodes.forEach(sl),this.nodes.forEach(ll),this.clearAllSnapshots();const e=performance.now();qr.delta=Qn(0,1e3/60,e-qr.timestamp),qr.timestamp=e,qr.isProcessing=!0,Kr.update.process(qr),Kr.preRender.process(qr),Kr.render.process(qr),qr.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,queueMicrotask((()=>this.update())))}clearAllSnapshots(){this.nodes.forEach(ul),this.sharedNodes.forEach(xl)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Gr.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Gr.postRender((()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()}))}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure())}updateLayout(){if(!this.instance)return;if(this.updateScroll(),(!this.options.alwaysMeasureLayout||!this.isLead())&&!this.isLayoutDirty)return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let n=0;n<this.path.length;n++){this.path[n].updateScroll()}const e=this.layout;this.layout=this.measure(!1),this.layoutCorrected={x:{min:0,max:0},y:{min:0,max:0}},this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:t}=this.options;t&&t.notify("LayoutMeasure",this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"measure",t=Boolean(this.options.layoutScroll&&this.instance);this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t&&(this.scroll={animationId:this.root.animationId,phase:e,isRoot:i(this.instance),offset:r(this.instance)})}resetTransform(){if(!a)return;const e=this.isLayoutDirty||this.shouldResetTransform,t=this.projectionDelta&&!Ks(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,""):void 0,i=r!==this.prevTransformTemplateValue;e&&(t||ss(this.latestValues)||i)&&(a(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(){let e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];const t=this.measurePageBox();let n=this.removeElementScroll(t);var r;return e&&(n=this.removeTransform(n)),Pl((r=n).x),Pl(r.y),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:e}=this.options;if(!e)return{x:{min:0,max:0},y:{min:0,max:0}};const t=e.measureViewportBox(),{scroll:n}=this.root;return n&&(ms(t.x,n.offset.x),ms(t.y,n.offset.y)),t}removeElementScroll(e){const t={x:{min:0,max:0},y:{min:0,max:0}};Vs(t,e);for(let n=0;n<this.path.length;n++){const r=this.path[n],{scroll:i,options:a}=r;if(r!==this.root&&i&&a.layoutScroll){if(i.isRoot){Vs(t,e);const{scroll:n}=this.root;n&&(ms(t.x,-n.offset.x),ms(t.y,-n.offset.y))}ms(t.x,i.offset.x),ms(t.y,i.offset.y)}}return t}applyTransform(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const n={x:{min:0,max:0},y:{min:0,max:0}};Vs(n,e);for(let r=0;r<this.path.length;r++){const e=this.path[r];!t&&e.options.layoutScroll&&e.scroll&&e!==e.root&&xs(n,{x:-e.scroll.offset.x,y:-e.scroll.offset.y}),ss(e.latestValues)&&xs(n,e.latestValues)}return ss(this.latestValues)&&xs(n,this.latestValues),n}removeTransform(e){const t={x:{min:0,max:0},y:{min:0,max:0}};Vs(t,e);for(let n=0;n<this.path.length;n++){const e=this.path[n];if(!e.instance)continue;if(!ss(e.latestValues))continue;os(e.latestValues)&&e.updateSnapshot();const r={x:{min:0,max:0},y:{min:0,max:0}};Vs(r,e.measurePageBox()),Ys(t,e.latestValues,e.snapshot?e.snapshot.layoutBox:void 0,r)}return ss(this.latestValues)&&Ys(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:void 0===e.crossfade||e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==qr.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(){let e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];var t;const n=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=n.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=n.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=n.isSharedProjectionDirty);const r=Boolean(this.resumingFrom)||this!==n;if(!(e||r&&this.isSharedProjectionDirty||this.isProjectionDirty||(null===(t=this.parent)||void 0===t?void 0:t.isProjectionDirty)||this.attemptToResolveRelativeTarget))return;const{layout:i,layoutId:a}=this.options;if(this.layout&&(i||a)){if(this.resolvedRelativeTargetAt=qr.timestamp,!this.targetDelta&&!this.relativeTarget){const e=this.getClosestProjectingParent();e&&e.layout&&1!==this.animationProgress?(this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget={x:{min:0,max:0},y:{min:0,max:0}},this.relativeTargetOrigin={x:{min:0,max:0},y:{min:0,max:0}},Xo(this.relativeTargetOrigin,this.layout.layoutBox,e.layout.layoutBox),Vs(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(this.relativeTarget||this.targetDelta){var o,s,l;if(this.target||(this.target={x:{min:0,max:0},y:{min:0,max:0}},this.targetWithTransforms={x:{min:0,max:0},y:{min:0,max:0}}),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),o=this.target,s=this.relativeTarget,l=this.relativeParent.target,Ko(o.x,s.x,l.x),Ko(o.y,s.y,l.y)):this.targetDelta?(Boolean(this.resumingFrom)?this.target=this.applyTransform(this.layout.layoutBox):Vs(this.target,this.layout.layoutBox),hs(this.target,this.targetDelta)):Vs(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const e=this.getClosestProjectingParent();e&&Boolean(e.resumingFrom)===Boolean(this.resumingFrom)&&!e.options.layoutScroll&&e.target&&1!==this.animationProgress?(this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget={x:{min:0,max:0},y:{min:0,max:0}},this.relativeTargetOrigin={x:{min:0,max:0},y:{min:0,max:0}},Xo(this.relativeTargetOrigin,this.target,e.target),Vs(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}al.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(this.parent&&!os(this.parent.latestValues)&&!ls(this.parent.latestValues))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return Boolean((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var e;const t=this.getLead(),n=Boolean(this.resumingFrom)||this!==t;let r=!0;if((this.isProjectionDirty||(null===(e=this.parent)||void 0===e?void 0:e.isProjectionDirty))&&(r=!1),n&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(r=!1),this.resolvedRelativeTargetAt===qr.timestamp&&(r=!1),r)return;const{layout:i,layoutId:a}=this.options;if(this.isTreeAnimating=Boolean(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!i&&!a)return;Vs(this.layoutCorrected,this.layout.layoutBox);const o=this.treeScale.x,s=this.treeScale.y;!function(e,t,n){let r=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const i=n.length;if(!i)return;let a,o;t.x=t.y=1;for(let s=0;s<i;s++){a=n[s],o=a.projectionDelta;const i=a.instance;i&&i.style&&"contents"===i.style.display||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&xs(e,{x:-a.scroll.offset.x,y:-a.scroll.offset.y}),o&&(t.x*=o.x.scale,t.y*=o.y.scale,hs(e,o)),r&&ss(a.latestValues)&&xs(e,a.latestValues))}t.x=fs(t.x),t.y=fs(t.y)}(this.layoutCorrected,this.treeScale,this.path,n),!t.layout||t.target||1===this.treeScale.x&&1===this.treeScale.y||(t.target=t.layout.layoutBox);const{target:l}=t;if(!l)return void(this.projectionTransform&&(this.projectionDelta={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}},this.projectionTransform="none",this.scheduleRender()));this.projectionDelta||(this.projectionDelta={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}},this.projectionDeltaWithTransform={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}});const c=this.projectionTransform;qo(this.projectionDelta,this.layoutCorrected,l,this.latestValues),this.projectionTransform=Zs(this.projectionDelta,this.treeScale),this.projectionTransform===c&&this.treeScale.x===o&&this.treeScale.y===s||(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",l)),al.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(){let e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(this.options.scheduleRender&&this.options.scheduleRender(),e){const e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}setAnimationOrigin(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const n=this.snapshot,r=n?n.latestValues:{},i={...this.latestValues},a={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}};this.relativeParent&&this.relativeParent.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;const o={x:{min:0,max:0},y:{min:0,max:0}},s=(n?n.source:void 0)!==(this.layout?this.layout.source:void 0),l=this.getStack(),c=!l||l.members.length<=1,d=Boolean(s&&!c&&!0===this.options.crossfade&&!this.path.some(Sl));let u;this.animationProgress=0,this.mixTargetDelta=t=>{const n=t/1e3;var l,p,h,f;yl(a.x,e.x,n),yl(a.y,e.y,n),this.setTargetDelta(a),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Xo(o,this.layout.layoutBox,this.relativeParent.layout.layoutBox),l=this.relativeTarget,p=this.relativeTargetOrigin,h=o,f=n,wl(l.x,p.x,h.x,f),wl(l.y,p.y,h.y,f),u&&function(e,t){return e.x.min===t.x.min&&e.x.max===t.x.max&&e.y.min===t.y.min&&e.y.max===t.y.max}(this.relativeTarget,u)&&(this.isProjectionDirty=!1),u||(u={x:{min:0,max:0},y:{min:0,max:0}}),Vs(u,this.relativeTarget)),s&&(this.animationValues=i,function(e,t,n,r,i,a){i?(e.opacity=ea(0,void 0!==n.opacity?n.opacity:1,Ls(r)),e.opacityExit=ea(void 0!==t.opacity?t.opacity:1,0,Bs(r))):a&&(e.opacity=ea(void 0!==t.opacity?t.opacity:1,void 0!==n.opacity?n.opacity:1,r));for(let o=0;o<Ds;o++){const i=`border${Ms[o]}Radius`;let a=Ns(t,i),s=Ns(n,i);void 0===a&&void 0===s||(a||(a=0),s||(s=0),0===a||0===s||Is(a)===Is(s)?(e[i]=Math.max(ea(Fs(a),Fs(s),r),0),(sr.test(s)||sr.test(a))&&(e[i]+="%")):e[i]=s)}(t.rotate||n.rotate)&&(e.rotate=ea(t.rotate||0,n.rotate||0,r))}(i,r,this.latestValues,n,d,c)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(Yr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Gr.update((()=>{Ps.hasAnimatedSinceResize=!0,this.currentAnimation=function(e,t,n){const r=Hn(e)?e:mo(e);return r.start(oo("",r,t,n)),r.animation}(0,1e3,{...e,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0}))}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(1e3),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const e=this.getLead();let{targetWithTransforms:t,target:n,layout:r,latestValues:i}=e;if(t&&n&&r){if(this!==e&&this.layout&&r&&Cl(this.options.animationType,this.layout.layoutBox,r.layoutBox)){n=this.target||{x:{min:0,max:0},y:{min:0,max:0}};const t=Wo(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;const r=Wo(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+r}Vs(t,n),xs(t,i),qo(this.projectionDeltaWithTransform,this.layoutCorrected,t,i)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new Js);this.sharedNodes.get(e).add(t);const n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){const e=this.getStack();return!e||e.lead===this}getLead(){var e;const{layoutId:t}=this.options;return t&&(null===(e=this.getStack())||void 0===e?void 0:e.lead)||this}getPrevLead(){var e;const{layoutId:t}=this.options;return t?null===(e=this.getStack())||void 0===e?void 0:e.prevLead:void 0}getStack(){const{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote(){let{needsReset:e,transition:t,preserveFollowOpacity:n}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};const r=this.getStack();r&&r.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){const e=this.getStack();return!!e&&e.relegate(this)}resetRotation(){const{visualElement:e}=this.options;if(!e)return;let t=!1;const{latestValues:n}=e;if((n.rotate||n.rotateX||n.rotateY||n.rotateZ)&&(t=!0),!t)return;const r={};for(let i=0;i<nl.length;i++){const t="rotate"+nl[i];n[t]&&(r[t]=n[t],e.setStaticValue(t,0))}e.render();for(const i in r)e.setStaticValue(i,r[i]);e.scheduleRender()}getProjectionStyles(e){var t,n;if(!this.instance||this.isSVG)return;if(!this.isVisible)return rl;const r={visibility:""},i=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,r.opacity="",r.pointerEvents=$r(null===e||void 0===e?void 0:e.pointerEvents)||"",r.transform=i?i(this.latestValues,""):"none",r;const a=this.getLead();if(!this.projectionDelta||!this.layout||!a.target){const t={};return this.options.layoutId&&(t.opacity=void 0!==this.latestValues.opacity?this.latestValues.opacity:1,t.pointerEvents=$r(null===e||void 0===e?void 0:e.pointerEvents)||""),this.hasProjected&&!ss(this.latestValues)&&(t.transform=i?i({},""):"none",this.hasProjected=!1),t}const o=a.animationValues||a.latestValues;this.applyTransformsToTarget(),r.transform=Zs(this.projectionDeltaWithTransform,this.treeScale,o),i&&(r.transform=i(o,r.transform));const{x:s,y:l}=this.projectionDelta;r.transformOrigin=`${100*s.origin}% ${100*l.origin}% 0`,a.animationValues?r.opacity=a===this?null!==(n=null!==(t=o.opacity)&&void 0!==t?t:this.latestValues.opacity)&&void 0!==n?n:1:this.preserveOpacity?this.latestValues.opacity:o.opacityExit:r.opacity=a===this?void 0!==o.opacity?o.opacity:"":void 0!==o.opacityExit?o.opacityExit:0;for(const c in Bn){if(void 0===o[c])continue;const{correct:e,applyTo:t}=Bn[c],n="none"===r.transform?o[c]:e(o[c],a);if(t){const e=t.length;for(let i=0;i<e;i++)r[t[i]]=n}else r[c]=n}return this.options.layoutId&&(r.pointerEvents=a===this?$r(null===e||void 0===e?void 0:e.pointerEvents)||"":"none"),r}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach((e=>{var t;return null===(t=e.currentAnimation)||void 0===t?void 0:t.stop()})),this.root.nodes.forEach(pl),this.root.sharedNodes.clear()}}}function sl(e){e.updateLayout()}function ll(e){var t;const n=(null===(t=e.resumeFrom)||void 0===t?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&n&&e.hasListeners("didUpdate")){const{layoutBox:t,measuredBox:r}=e.layout,{animationType:i}=e.options,a=n.source!==e.layout.source;"size"===i?rs((e=>{const r=a?n.measuredBox[e]:n.layoutBox[e],i=Wo(r);r.min=t[e].min,r.max=r.min+i})):Cl(i,n.layoutBox,t)&&rs((r=>{const i=a?n.measuredBox[r]:n.layoutBox[r],o=Wo(t[r]);i.max=i.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[r].max=e.relativeTarget[r].min+o)}));const o={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}};qo(o,t,n.layoutBox);const s={x:{translate:0,scale:1,origin:0,originPoint:0},y:{translate:0,scale:1,origin:0,originPoint:0}};a?qo(s,e.applyTransform(r,!0),n.measuredBox):qo(s,t,n.layoutBox);const l=!Ks(o);let c=!1;if(!e.resumeFrom){const r=e.getClosestProjectingParent();if(r&&!r.resumeFrom){const{snapshot:i,layout:a}=r;if(i&&a){const o={x:{min:0,max:0},y:{min:0,max:0}};Xo(o,n.layoutBox,i.layoutBox);const s={x:{min:0,max:0},y:{min:0,max:0}};Xo(s,t,a.layoutBox),Qs(o,s)||(c=!0),r.options.layoutRoot&&(e.relativeTarget=s,e.relativeTargetOrigin=o,e.relativeParent=r)}}}e.notifyListeners("didUpdate",{layout:t,snapshot:n,delta:s,layoutDelta:o,hasLayoutChanged:l,hasRelativeTargetChanged:c})}else if(e.isLead()){const{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function cl(e){al.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=Boolean(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function dl(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function ul(e){e.clearSnapshot()}function pl(e){e.clearMeasurements()}function hl(e){e.isLayoutDirty=!1}function fl(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function ml(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function gl(e){e.resolveTargetDelta()}function vl(e){e.calcProjection()}function bl(e){e.resetRotation()}function xl(e){e.removeLeadSnapshot()}function yl(e,t,n){e.translate=ea(t.translate,0,n),e.scale=ea(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function wl(e,t,n,r){e.min=ea(t.min,n.min,r),e.max=ea(t.max,n.max,r)}function Sl(e){return e.animationValues&&void 0!==e.animationValues.opacityExit}const kl={duration:.45,ease:[.4,0,.1,1]},jl=e=>"undefined"!==typeof navigator&&navigator.userAgent.toLowerCase().includes(e),El=jl("applewebkit/")&&!jl("chrome/")?Math.round:Hr;function Pl(e){e.min=El(e.min),e.max=El(e.max)}function Cl(e,t,n){return"position"===e||"preserve-aspect"===e&&!Go(Xs(t),Xs(n),.2)}const Al=ol({attachResizeListener:(e,t)=>Jr(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Tl={current:void 0},_l=ol({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Tl.current){const e=new Al({});e.mount(window),e.setOptions({layoutScroll:!0}),Tl.current=e}return Tl.current},resetTransform:(e,t)=>{e.style.transform=void 0!==t?t:"none"},checkIsScrollRoot:e=>Boolean("fixed"===window.getComputedStyle(e).position)}),Rl={pan:{Feature:class extends ci{constructor(){super(...arguments),this.removePointerDownListener=Hr}onPointerDown(e){this.session=new Lo(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:ws(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:Es(e),onStart:Es(t),onMove:n,onEnd:(e,t)=>{delete this.session,r&&Gr.update((()=>r(e,t)))}}}mount(){this.removePointerDownListener=ti(this.node.current,"pointerdown",(e=>this.onPointerDown(e)))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}},drag:{Feature:class extends ci{constructor(e){super(e),this.removeGroupControls=Hr,this.removeListeners=Hr,this.controls=new ks(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Hr}unmount(){this.removeGroupControls(),this.removeListeners()}},ProjectionNode:_l,MeasureLayout:Rs}},zl=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;function Ml(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;ki(n<=4,`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);const[r,i]=function(e){const t=zl.exec(e);if(!t)return[,];const[,n,r]=t;return[n,r]}(e);if(!r)return;const a=window.getComputedStyle(t).getPropertyValue(r);if(a){const e=a.trim();return lo(e)?parseFloat(e):e}return qn(i)?Ml(i,t,n+1):i}const Dl=new Set(["width","height","top","left","right","bottom","x","y","translateX","translateY"]),Fl=e=>Dl.has(e),Il=e=>e===Xn||e===lr,Nl=(e,t)=>parseFloat(e.split(", ")[t]),Ll=(e,t)=>(n,r)=>{let{transform:i}=r;if("none"===i||!i)return 0;const a=i.match(/^matrix3d\((.+)\)$/);if(a)return Nl(a[1],t);{const t=i.match(/^matrix\((.+)\)$/);return t?Nl(t[1],e):0}},Bl=new Set(["x","y","z"]),$l=$n.filter((e=>!Bl.has(e)));const Ol={width:(e,t)=>{let{x:n}=e,{paddingLeft:r="0",paddingRight:i="0"}=t;return n.max-n.min-parseFloat(r)-parseFloat(i)},height:(e,t)=>{let{y:n}=e,{paddingTop:r="0",paddingBottom:i="0"}=t;return n.max-n.min-parseFloat(r)-parseFloat(i)},top:(e,t)=>{let{top:n}=t;return parseFloat(n)},left:(e,t)=>{let{left:n}=t;return parseFloat(n)},bottom:(e,t)=>{let{y:n}=e,{top:r}=t;return parseFloat(r)+(n.max-n.min)},right:(e,t)=>{let{x:n}=e,{left:r}=t;return parseFloat(r)+(n.max-n.min)},x:Ll(4,13),y:Ll(5,14)};Ol.translateX=Ol.x,Ol.translateY=Ol.y;const Vl=function(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};t={...t},r={...r};const i=Object.keys(t).filter(Fl);let a=[],o=!1;const s=[];if(i.forEach((i=>{const l=e.getValue(i);if(!e.hasValue(i))return;let c=n[i],d=bo(c);const u=t[i];let p;if(Lr(u)){const e=u.length,t=null===u[0]?1:0;c=u[t],d=bo(c);for(let n=t;n<e&&null!==u[n];n++)p?ki(bo(u[n])===p,"All keyframes must be of the same type"):(p=bo(u[n]),ki(p===d||Il(d)&&Il(p),"Keyframes must be of the same dimension as the current value"))}else p=bo(u);if(d!==p)if(Il(d)&&Il(p)){const e=l.get();"string"===typeof e&&l.set(parseFloat(e)),"string"===typeof u?t[i]=parseFloat(u):Array.isArray(u)&&p===lr&&(t[i]=u.map(parseFloat))}else(null===d||void 0===d?void 0:d.transform)&&(null===p||void 0===p?void 0:p.transform)&&(0===c||0===u)?0===c?l.set(p.transform(c)):t[i]=d.transform(u):(o||(a=function(e){const t=[];return $l.forEach((n=>{const r=e.getValue(n);void 0!==r&&(t.push([n,r.get()]),r.set(n.startsWith("scale")?1:0))})),t.length&&e.render(),t}(e),o=!0),s.push(i),r[i]=void 0!==r[i]?r[i]:t[i],l.jump(u))})),s.length){const n=s.indexOf("height")>=0?window.pageYOffset:null,i=((e,t,n)=>{const r=t.measureViewportBox(),i=t.current,a=getComputedStyle(i),{display:o}=a,s={};"none"===o&&t.setStaticValue("display",e.display||"block"),n.forEach((e=>{s[e]=Ol[e](r,a)})),t.render();const l=t.measureViewportBox();return n.forEach((n=>{const r=t.getValue(n);r&&r.jump(s[n]),e[n]=Ol[n](l,a)})),e})(t,e,s);return a.length&&a.forEach((t=>{let[n,r]=t;e.getValue(n).set(r)})),e.render(),mn&&null!==n&&window.scrollTo({top:n}),{target:i,transitionEnd:r}}return{target:t,transitionEnd:r}};function Hl(e,t,n,r){return(e=>Object.keys(e).some(Fl))(t)?Vl(e,t,n,r):{target:t,transitionEnd:r}}const Ul=(e,t,n,r)=>{const i=function(e,t,n){let{...r}=t;const i=e.current;if(!(i instanceof Element))return{target:r,transitionEnd:n};n&&(n={...n}),e.values.forEach((e=>{const t=e.get();if(!qn(t))return;const n=Ml(t,i);n&&e.set(n)}));for(const a in r){const e=r[a];if(!qn(e))continue;const t=Ml(e,i);t&&(r[a]=t,n||(n={}),void 0===n[a]&&(n[a]=e))}return{target:r,transitionEnd:n}}(e,t,r);return Hl(e,t=i.target,n,r=i.transitionEnd)},Wl={current:null},Gl={current:!1};const Yl=new WeakMap,ql=Object.keys(_n),Kl=ql.length,Ql=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],Xl=jn.length;class Jl{constructor(e){let{parent:t,props:n,presenceContext:r,reducedMotionConfig:i,visualState:a}=e,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.scheduleRender=()=>Gr.render(this.render,!1,!0);const{latestValues:s,renderState:l}=a;this.latestValues=s,this.baseTarget={...s},this.initialValues=n.initial?{...s}:{},this.renderState=l,this.parent=t,this.props=n,this.presenceContext=r,this.depth=t?t.depth+1:0,this.reducedMotionConfig=i,this.options=o,this.isControllingVariants=En(n),this.isVariantNode=Pn(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=Boolean(t&&t.current);const{willChange:c,...d}=this.scrapeMotionValuesFromProps(n,{});for(const u in d){const e=d[u];void 0!==s[u]&&Hn(e)&&(e.set(s[u],!1),so(c)&&c.add(u))}}scrapeMotionValuesFromProps(e,t){return{}}mount(e){this.current=e,Yl.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach(((e,t)=>this.bindToMotionValue(t,e))),Gl.current||function(){if(Gl.current=!0,mn)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>Wl.current=e.matches;e.addListener(t),t()}else Wl.current=!1}(),this.shouldReduceMotion="never"!==this.reducedMotionConfig&&("always"===this.reducedMotionConfig||Wl.current),this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Yl.delete(this.current),this.projection&&this.projection.unmount(),Yr(this.notifyUpdate),Yr(this.render),this.valueSubscriptions.forEach((e=>e())),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features)this.features[e].unmount();this.current=null}bindToMotionValue(e,t){const n=On.has(e),r=t.on("change",(t=>{this.latestValues[e]=t,this.props.onUpdate&&Gr.update(this.notifyUpdate,!1,!0),n&&this.projection&&(this.projection.isTransformDirty=!0)})),i=t.on("renderRequest",this.scheduleRender);this.valueSubscriptions.set(e,(()=>{r(),i()}))}sortNodePosition(e){return this.current&&this.sortInstanceNodePosition&&this.type===e.type?this.sortInstanceNodePosition(this.current,e.current):0}loadFeatures(e,t,n,r){let i,a,{children:o,...s}=e;for(let l=0;l<Kl;l++){const e=ql[l],{isEnabled:t,Feature:n,ProjectionNode:r,MeasureLayout:o}=_n[e];r&&(i=r),t(s)&&(!this.features[e]&&n&&(this.features[e]=new n(this)),o&&(a=o))}if(("html"===this.type||"svg"===this.type)&&!this.projection&&i){this.projection=new i(this.latestValues,this.parent&&this.parent.projection);const{layoutId:e,layout:t,drag:n,dragConstraints:a,layoutScroll:o,layoutRoot:l}=s;this.projection.setOptions({layoutId:e,layout:t,alwaysMeasureLayout:Boolean(n)||a&&yn(a),visualElement:this,scheduleRender:()=>this.scheduleRender(),animationType:"string"===typeof t?t:"both",initialPromotionConfig:r,layoutScroll:o,layoutRoot:l})}return a}updateFeatures(){for(const e in this.features){const t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}triggerBuild(){this.build(this.renderState,this.latestValues,this.options,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):{x:{min:0,max:0},y:{min:0,max:0}}}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}makeTargetAnimatable(e){let t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return this.makeTargetAnimatableFromInstance(e,this.props,t)}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let n=0;n<Ql.length;n++){const t=Ql[n];this.propEventSubscriptions[t]&&(this.propEventSubscriptions[t](),delete this.propEventSubscriptions[t]);const r=e["on"+t];r&&(this.propEventSubscriptions[t]=this.on(t,r))}this.prevMotionValues=function(e,t,n){const{willChange:r}=t;for(const i in t){const a=t[i],o=n[i];if(Hn(a))e.addValue(i,a),so(r)&&r.add(i);else if(Hn(o))e.addValue(i,mo(a,{owner:e})),so(r)&&r.remove(i);else if(o!==a)if(e.hasValue(i)){const t=e.getValue(i);!t.hasAnimated&&t.set(a)}else{const t=e.getStaticValue(i);e.addValue(i,mo(void 0!==t?t:a,{owner:e}))}}for(const i in n)void 0===t[i]&&e.removeValue(i);return t}(this,this.scrapeMotionValuesFromProps(e,this.prevProps),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}getVariantContext(){if(arguments.length>0&&void 0!==arguments[0]&&arguments[0])return this.parent?this.parent.getVariantContext():void 0;if(!this.isControllingVariants){const e=this.parent&&this.parent.getVariantContext()||{};return void 0!==this.props.initial&&(e.initial=this.props.initial),e}const e={};for(let t=0;t<Xl;t++){const n=jn[t],r=this.props[n];(wn(r)||!1===r)&&(e[n]=r)}return e}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){t!==this.values.get(e)&&(this.removeValue(e),this.bindToMotionValue(e,t)),this.values.set(e,t),this.latestValues[e]=t.get()}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return void 0===n&&void 0!==t&&(n=mo(t,{owner:this}),this.addValue(e,n)),n}readValue(e){var t;return void 0===this.latestValues[e]&&this.current?null!==(t=this.getBaseTargetFromProps(this.props,e))&&void 0!==t?t:this.readValueFromInstance(this.current,e,this.options):this.latestValues[e]}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:n}=this.props,r="string"===typeof n||"object"===typeof n?null===(t=Ir(this.props,n))||void 0===t?void 0:t[e]:void 0;if(n&&void 0!==r)return r;const i=this.getBaseTargetFromProps(this.props,e);return void 0===i||Hn(i)?void 0!==this.initialValues[e]&&void 0===r?void 0:this.baseTarget[e]:i}on(e,t){return this.events[e]||(this.events[e]=new po),this.events[e].add(t)}notify(e){if(this.events[e]){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];this.events[e].notify(...n)}}}class Zl extends Jl{sortInstanceNodePosition(e,t){return 2&e.compareDocumentPosition(t)?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,t){let{vars:n,style:r}=t;delete n[e],delete r[e]}makeTargetAnimatableFromInstance(e,t,n){let{transition:r,transitionEnd:i,...a}=e,{transformValues:o}=t,s=function(e,t,n){const r={};for(const i in e){const e=ko(i,t);if(void 0!==e)r[i]=e;else{const e=n.getValue(i);e&&(r[i]=e.get())}}return r}(a,r||{},this);if(o&&(i&&(i=o(i)),a&&(a=o(a)),s&&(s=o(s))),n){!function(e,t,n){var r,i;const a=Object.keys(t).filter((t=>!e.hasValue(t))),o=a.length;if(o)for(let s=0;s<o;s++){const o=a[s],l=t[o];let c=null;Array.isArray(l)&&(c=l[0]),null===c&&(c=null!==(i=null!==(r=n[o])&&void 0!==r?r:e.readValue(o))&&void 0!==i?i:t[o]),void 0!==c&&null!==c&&("string"===typeof c&&(lo(c)||no(c))?c=parseFloat(c):!yo(c)&&fa.test(l)&&(c=to(o,l)),e.addValue(o,mo(c,{owner:e})),void 0===n[o]&&(n[o]=c),null!==c&&e.setBaseTarget(o,c))}}(this,a,s);const e=Ul(this,a,s,i);i=e.transitionEnd,a=e.target}return{transition:r,transitionEnd:i,...a}}}class ec extends Zl{constructor(){super(...arguments),this.type="html"}readValueFromInstance(e,t){if(On.has(t)){const e=eo(t);return e&&e.default||0}{const r=(n=e,window.getComputedStyle(n)),i=(Yn(t)?r.getPropertyValue(t):r[t])||0;return"string"===typeof i?i.trim():i}var n}measureInstanceViewportBox(e,t){let{transformPagePoint:n}=t;return ys(e,n)}build(e,t,n,r){fr(e,t,n,r.transformTemplate)}scrapeMotionValuesFromProps(e,t){return Dr(e,t)}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Hn(e)&&(this.childSubscription=e.on("change",(e=>{this.current&&(this.current.textContent=`${e}`)})))}renderInstance(e,t,n,r){Rr(e,t,n,r)}}class tc extends Zl{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(On.has(t)){const e=eo(t);return e&&e.default||0}return t=zr.has(t)?t:bn(t),e.getAttribute(t)}measureInstanceViewportBox(){return{x:{min:0,max:0},y:{min:0,max:0}}}scrapeMotionValuesFromProps(e,t){return Fr(e,t)}build(e,t,n,r){Pr(e,t,n,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,n,r){Mr(e,t,0,r)}mount(e){this.isSVGTag=Ar(e.tagName),super.mount(e)}}const nc=(e,t)=>Ln(e)?new tc(t,{enableHardwareAcceleration:!1}):new ec(t,{enableHardwareAcceleration:!0}),rc={...Io,...xi,...Rl,...{layout:{ProjectionNode:_l,MeasureLayout:Rs}}},ic=In(((e,t)=>function(e,t,n,r){let{forwardMotionProps:i=!1}=t;return{...Ln(e)?Qr:Xr,preloadedFeatures:n,useRender:_r(i),createVisualElement:r,Component:e}}(e,t,rc,nc)));function ac(){const e=(0,t.useRef)(!1);return gn((()=>(e.current=!0,()=>{e.current=!1})),[]),e}class oc extends t.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const e=this.props.sizeRef.current;e.height=t.offsetHeight||0,e.width=t.offsetWidth||0,e.top=t.offsetTop,e.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function sc(e){let{children:n,isPresent:r}=e;const i=(0,t.useId)(),a=(0,t.useRef)(null),o=(0,t.useRef)({width:0,height:0,top:0,left:0});return(0,t.useInsertionEffect)((()=>{const{width:e,height:t,top:n,left:s}=o.current;if(r||!a.current||!e||!t)return;a.current.dataset.motionPopId=i;const l=document.createElement("style");return document.head.appendChild(l),l.sheet&&l.sheet.insertRule(`\n          [data-motion-pop-id="${i}"] {\n            position: absolute !important;\n            width: ${e}px !important;\n            height: ${t}px !important;\n            top: ${n}px !important;\n            left: ${s}px !important;\n          }\n        `),()=>{document.head.removeChild(l)}}),[r]),t.createElement(oc,{isPresent:r,childRef:a,sizeRef:o},t.cloneElement(n,{ref:a}))}const lc=e=>{let{children:n,initial:r,isPresent:i,onExitComplete:a,custom:o,presenceAffectsLayout:s,mode:l}=e;const c=Nr(cc),d=(0,t.useId)(),u=(0,t.useMemo)((()=>({id:d,initial:r,isPresent:i,custom:o,onExitComplete:e=>{c.set(e,!0);for(const t of c.values())if(!t)return;a&&a()},register:e=>(c.set(e,!1),()=>c.delete(e))})),s?void 0:[i]);return(0,t.useMemo)((()=>{c.forEach(((e,t)=>c.set(t,!1)))}),[i]),t.useEffect((()=>{!i&&!c.size&&a&&a()}),[i]),"popLayout"===l&&(n=t.createElement(sc,{isPresent:i},n)),t.createElement(fn.Provider,{value:u},n)};function cc(){return new Map}const dc=e=>e.key||"";const uc=e=>{let{children:n,custom:r,initial:i=!0,onExitComplete:a,exitBeforeEnter:o,presenceAffectsLayout:s=!0,mode:l="sync"}=e;ki(!o,"Replace exitBeforeEnter with mode='wait'");const c=(0,t.useContext)(Rn).forceRender||function(){const e=ac(),[n,r]=(0,t.useState)(0),i=(0,t.useCallback)((()=>{e.current&&r(n+1)}),[n]);return[(0,t.useCallback)((()=>Gr.postRender(i)),[i]),n]}()[0],d=ac(),u=function(e){const n=[];return t.Children.forEach(e,(e=>{(0,t.isValidElement)(e)&&n.push(e)})),n}(n);let p=u;const h=(0,t.useRef)(new Map).current,f=(0,t.useRef)(p),m=(0,t.useRef)(new Map).current,g=(0,t.useRef)(!0);var v;if(gn((()=>{g.current=!1,function(e,t){e.forEach((e=>{const n=dc(e);t.set(n,e)}))}(u,m),f.current=p})),v=()=>{g.current=!0,m.clear(),h.clear()},(0,t.useEffect)((()=>()=>v()),[]),g.current)return t.createElement(t.Fragment,null,p.map((e=>t.createElement(lc,{key:dc(e),isPresent:!0,initial:!!i&&void 0,presenceAffectsLayout:s,mode:l},e))));p=[...p];const b=f.current.map(dc),x=u.map(dc),y=b.length;for(let t=0;t<y;t++){const e=b[t];-1!==x.indexOf(e)||h.has(e)||h.set(e,void 0)}return"wait"===l&&h.size&&(p=[]),h.forEach(((e,n)=>{if(-1!==x.indexOf(n))return;const i=m.get(n);if(!i)return;const o=b.indexOf(n);let g=e;if(!g){const e=()=>{h.delete(n);const e=Array.from(m.keys()).filter((e=>!x.includes(e)));if(e.forEach((e=>m.delete(e))),f.current=u.filter((t=>{const r=dc(t);return r===n||e.includes(r)})),!h.size){if(!1===d.current)return;c(),a&&a()}};g=t.createElement(lc,{key:dc(i),isPresent:!1,onExitComplete:e,custom:r,presenceAffectsLayout:s,mode:l},i),h.set(n,g)}p.splice(o,0,g)})),p=p.map((e=>{const n=e.key;return h.has(n)?e:t.createElement(lc,{key:dc(e),isPresent:!0,presenceAffectsLayout:s,mode:l},e)})),t.createElement(t.Fragment,null,h.size?p:p.map((e=>(0,t.cloneElement)(e))))};var pc=n(579);const hc=cn(ic.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1rem 0;
  background: ${e=>e.scrolled?"rgba(255, 248, 231, 0.95)":"rgba(255, 248, 231, 0.8)"};
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 153, 51, 0.2);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${e=>e.scrolled?"0 10px 40px rgba(0, 0, 0, 0.1)":"none"};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: ${e=>e.theme.colors.gradient.primary};
    opacity: ${e=>e.scrolled?1:0};
    transition: opacity 0.5s ease;
  }
`,fc=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
`,mc=cn(ic.div)`
  font-family: ${e=>e.theme.fonts.heading};
  font-size: 2.2rem;
  font-weight: 800;
  background: ${e=>e.theme.colors.gradient.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 2px;
    background: ${e=>e.theme.colors.gradient.primary};
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover::after {
    transform: scaleX(1);
  }
`,gc=cn(ic.span)`
  font-size: 2.8rem;
  background: ${e=>e.theme.colors.gradient.divine};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 10px rgba(218, 165, 32, 0.5));
`,vc=cn.div`
  display: flex;
  gap: 3rem;
  align-items: center;

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    display: none;
  }
`,bc=cn(Pe)`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${e=>e.theme.colors.text};
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0.5rem 1rem;
  border-radius: 25px;

  &:hover {
    color: ${e=>e.theme.colors.primary};
    background: rgba(255, 153, 51, 0.1);
    transform: translateY(-2px);
  }

  &.active {
    color: ${e=>e.theme.colors.primary};
    background: rgba(255, 153, 51, 0.15);
    box-shadow: 0 5px 15px rgba(255, 153, 51, 0.3);
  }

  &::before {
    content: "";
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 3px;
    background: ${e=>e.theme.colors.gradient.primary};
    border-radius: 2px;
    transition: width 0.3s ease;
  }

  &:hover::before,
  &.active::before {
    width: 80%;
  }
`,xc=cn(ic.button)`
  display: none;
  background: ${e=>e.theme.colors.gradient.primary};
  color: white;
  font-size: 1.5rem;
  padding: 0.8rem;
  border-radius: 12px;
  box-shadow: ${e=>e.theme.shadows.button};

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,yc=cn(ic.div)`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: rgba(255, 248, 231, 0.98);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-bottom: 1px solid rgba(255, 153, 51, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`,wc=cn(Pe)`
  display: block;
  padding: 1.5rem 0;
  font-weight: 600;
  font-size: 1.2rem;
  color: ${e=>e.theme.colors.text};
  border-bottom: 1px solid rgba(255, 153, 51, 0.1);
  transition: all 0.3s ease;
  position: relative;

  &:hover,
  &.active {
    color: ${e=>e.theme.colors.primary};
    padding-left: 1rem;
  }

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 0;
    height: 100%;
    background: rgba(255, 153, 51, 0.1);
    transition: width 0.3s ease;
  }

  &:hover::before,
  &.active::before {
    width: 4px;
  }
`,Sc=()=>{const[e,n]=(0,t.useState)(!1),[r,i]=(0,t.useState)(!1),a=Q();(0,t.useEffect)((()=>{const e=()=>{n(window.scrollY>50)};return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)}),[]);const o=[{path:"/",label:"Home"},{path:"/temples",label:"Temples"},{path:"/book-puja",label:"Book Puja"},{path:"/live-darshan",label:"Live Darshan"},{path:"/shop",label:"Shop"},{path:"/bhajans",label:"Bhajans"},{path:"/blogs",label:"Blogs"}];return(0,pc.jsxs)(hc,{scrolled:e,initial:{y:-100},animate:{y:0},transition:{duration:.8,ease:"easeOut"},children:[(0,pc.jsxs)(fc,{children:[(0,pc.jsxs)(mc,{whileHover:{scale:1.05},whileTap:{scale:.95},children:[(0,pc.jsx)(gc,{animate:{filter:["drop-shadow(0 0 10px rgba(218, 165, 32, 0.5))","drop-shadow(0 0 20px rgba(255, 153, 51, 0.8))","drop-shadow(0 0 10px rgba(218, 165, 32, 0.5))"]},transition:{duration:3,repeat:Number.POSITIVE_INFINITY,repeatType:"reverse"},children:"\u0950"}),"DevotionHub"]}),(0,pc.jsx)(vc,{children:o.map(((e,t)=>(0,pc.jsx)(ic.div,{initial:{opacity:0,y:-20},animate:{opacity:1,y:0},transition:{duration:.5,delay:.1*t},children:(0,pc.jsx)(bc,{to:e.path,className:a.pathname===e.path?"active":"",children:e.label})},e.path)))}),(0,pc.jsx)(xc,{onClick:()=>i(!r),whileHover:{scale:1.1},whileTap:{scale:.9},children:"\u2630"})]}),(0,pc.jsx)(uc,{children:r&&(0,pc.jsx)(yc,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.4,ease:"easeInOut"},children:o.map(((e,t)=>(0,pc.jsx)(ic.div,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{duration:.3,delay:.1*t},children:(0,pc.jsx)(wc,{to:e.path,className:a.pathname===e.path?"active":"",onClick:()=>i(!1),children:e.label})},e.path)))})})]})},kc=n.p+"static/media/India.be129e8a07b5ea938c51.png",jc=cn.div`
  min-height: 100vh;
  padding-top: 100px;
`,Ec=cn.section`
  background: linear-gradient(
    135deg,
    ${e=>e.theme.colors.background},
    rgba(255, 153, 51, 0.1)
  );
  text-align: center;
`,Pc=cn(ic.h1)`
  font-size: 2.1rem;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 1rem;

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    font-size: 1.3rem;
  }
`,Cc=cn(ic.p)`
  font-size: 1rem;
  color: ${e=>e.theme.colors.darkGray};
  max-width: 600px;
  margin: 0 auto;
`,Ac=cn.section`
  padding: 1rem 0;
`,Tc=cn.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 10px 20px;
  align-items: start;
`,_c=cn(ic.div)`
  background: ${e=>e.theme.colors.white};
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  border: 1px solid #eee;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`,Rc=cn.div`
  height: 200px;
  position: relative;
  overflow: hidden;
`,zc=cn.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,Mc=cn.div`
  padding: 1.5rem;
`,Dc=cn.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 0.5rem;
`,Fc=cn.p`
  color: ${e=>e.theme.colors.primary};
  margin-bottom: 1rem;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
`,Ic=cn.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
  gap: 0.4rem;
`,Nc=cn.span`
  color: ${e=>e.theme.colors.darkGray};
  font-size: 0.9rem;
`,Lc=cn.span`
  color: ${e=>e.theme.colors.text};
  font-weight: 500;
  font-size: 0.9rem;
`,Bc=cn.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`,$c=cn(ic.button)`
  flex: 1;
  padding: 0.8rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  background: transparent;
  color: ${e=>e.theme.colors.primary};
  border: 1px solid ${e=>e.theme.colors.primary};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: rgba(255, 153, 51, 0.1);
  }
`,Oc=cn(ic.button)`
  flex: 1;
  padding: 0.8rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  background: ${e=>e.theme.colors.primary};
  color: white;
  border: none;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: ${e=>e.theme.colors.primaryDark};
    transform: translateY(-2px);
  }
`,Vc=cn.button`
  padding: 0.5rem 1.2rem;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;

  &.primary {
    background: ${e=>e.theme.colors.primary};
    color: white;

    &:hover {
      background: ${e=>e.theme.colors.gold};
      transform: translateY(-2px);
    }
  }

  &.secondary {
    background: transparent;
    color: ${e=>e.theme.colors.primary};
    border: 2px solid ${e=>e.theme.colors.primary};

    &:hover {
      background: ${e=>e.theme.colors.primary};
      color: white;
      transform: translateY(-2px);
    }
  }
`,Hc=[{name:"All",image:kc},{name:"Ayodhya",image:"https://imgs.search.brave.com/zS0HKW7iNh0nSlY3OeRWSghw0Vi4GTC9seiFCaXkL9k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTk0/MDkyNjg2Ny9waG90/by9hLWdlbmVyYWwt/dmlldy1vZi1hLXRl/bXBsZS10by1oaW5k/dS1kZWl0eS1yYW0t/b24tdGhlLWV2ZS1v/Zi1pdHMtY29uc2Vj/cmF0aW9uLWNlcmVt/b255LWluLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz0zZU5W/YlNLeTNFUEJRZFdO/T0g0TXE5QlFtVTdy/aVRoMmtsZVNXMDR1/SFhVPQ"},{name:"Varanasi",image:"https://imgs.search.brave.com/vtLuEF9ewiI7j5wACfx1hG85Hfd2iMI9uf6Am0t-TOY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODIz/ODU4MjY4L3Bob3Rv/L21hbmlrYXJuaWth/LWdoYXQtaW4tdmFy/YW5hc2ktaW5kaWEu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PU40ajg4U2hzS3B1/anNzN1V3dl8ycUVG/ckVOdy1hZ185c2Fl/LTl0cWI0MzQ9"},{name:"Andhra pradesh",image:"https://imgs.search.brave.com/45u5nMGwZQRxHkFDlGaIEogjQe3M86of3p3a3-Q_rKA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudHJhdmVsdHJp/YW5nbGUuY29tL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MTkvMTIvVmVua2F0/ZXN3YXJhLVRlbXBs/ZS10aXJ1cGF0aS5q/cGc"},{name:"Mathura",image:"https://imgs.search.brave.com/cjAJYo3sJVI1NA6qdY5oO_vFsDHGPnLtQ6_r3XRjgdg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dG91cm15aW5kaWEu/Y29tL2Jsb2cvL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIxLzA2/L0R3YXJrYWRoaXNo/LVRlbXBsZS1NYXRo/dXJhLmpwZw"},{name:"Vrindavan",image:"https://imgs.search.brave.com/B7br7Q6Rj7kjAg_riOnoaCGdBsJBXVJcTGCB11RkGo0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wcm9w/YWNpdHkuY29tL2Js/b2dzL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDI0LzA2L1ByZW0t/TWFuZGlyLTIuanBn"},{name:"Odisha",image:"https://imgs.search.brave.com/KdvZBl6XFP-z5-8FMlxDWzjwaFXgd52N4k1N9dLkp8s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy81/LzU1L0phZ2FubmF0/aF9UZW1wbGUsX1B1/cmkuanBn"},{name:"Punjab",image:"https://imgs.search.brave.com/ZH796PCB-gq0b1ozv7bj4gxTPzmkRWA0iXQGlU5Bkng/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdHls/ZXNhdGxpZmUuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDE5/LzAyL0R1cmdpYW5h/LVRlbXBsZS1pbi1B/bXJpdHNhci5qcGc"},{name:"Haridwar",image:"https://imgs.search.brave.com/XYNxPCa-qD_sVc20pMRQqbqhuJjxvXYvvd0z6qPor70/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aGFyaWR3YXJyaXNo/aWtlc2h0b3VyaXNt/LmNvbS9oYXJpZHdh/ci1waG90b3MvMTIu/anBn"},{name:"Uttarakhand",image:"https://imgs.search.brave.com/jQbZOAxouTz0S95i2q3RqmzqLVkxK1wqZjJoWPklQmc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zN2Fw/MS5zY2VuZTcuY29t/L2lzL2ltYWdlL2lu/Y3JlZGlibGVpbmRp/YS90cmF5YW1iYWtl/c2h3YXItdGVtcGxl/LXJpc2hpa2VzaC11/dHRyYWtoYW5kLWF0/dHItbmVhcmJ5P3Fs/dD04MiZ0cz0xNzI2/NjQ2MjcxODc4"},{name:"Tamil Nadu",image:"https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"}],Uc=cn.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  padding: 2rem 0 1rem 0;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #f3f3f3;
  background: transparent;
`,Wc=cn.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  min-width: 80px;
`,Gc=cn.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  margin-bottom: 0.5rem;
  border-radius: 50%;
  border: 3px solid transparent;
  transition: border 0.2s, box-shadow 0.2s;
  &.active {
    border-color: #ab353d;
    box-shadow: 0 0 0 4px #f3e3e5;
  }
  &:hover {
    border-color: #e67c1c;
  }
`,Yc=cn.span`
  font-size: 1rem;
  color: #888;
  font-weight: 500;
  transition: color 0.2s, font-weight 0.2s;
  &.active {
    color: #ab353d;
    font-weight: 700;
  }
`,qc=cn.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
  }
`,Kc=cn.div`
  flex: 1.2;
  text-align: left;
  @media (max-width: 900px) {
    text-align: center;
  }
`,Qc=cn.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`,Xc=cn.img`
  width: 400px;
  max-width: 100%;
  display: block;
  margin-left: auto;
  margin-right: 0;
`,Jc=cn.ul`
  padding: 0;
  list-style: none;
`,Zc=cn.li`
  display: flex;
  align-items: center;
  font-size: 1.25rem;
  color: #888;
  margin-bottom: 1rem;
  &::before {
    content: '✔';
    color: orange;
    font-size: 1.3rem;
    margin-right: 0.8rem;
  }
`,ed=cn.div`
  display: flex;
  gap: 1.2rem;
  margin-bottom: 1.5rem;
`,td=()=>{const e=J(),[n,r]=(0,t.useState)("All"),i=[{id:1,name:"Jagannath Temple",location:"Puri, Odisha",deity:"Lord Jagannath",timings:"6AM-9PM",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s"},{id:2,name:"Golden Temple",location:"Amritsar, Punjab",deity:"Guru Granth Sahib",timings:"Open 24 Hours",image:"https://static.toiimg.com/photo/61820954.cms"},{id:3,name:"Meenakshi Temple",location:"Madurai, Tamil Nadu",deity:"Goddess Meenakshi",timings:"5AM-12:30PM, 4PM-9:30PM",image:"https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"},{id:4,name:"Kedarnath Temple",location:"Uttarakhand",deity:"Lord Shiva",timings:"6AM-3PM, 5PM-7PM",image:"https://static.toiimg.com/photo/61820954.cms"},{id:5,name:"Tirupati Balaji",location:"Andhra Pradesh",deity:"Lord Venkateswara",timings:"3AM-11:30PM",image:"https://imgs.search.brave.com/45u5nMGwZQRxHkFDlGaIEogjQe3M86of3p3a3-Q_rKA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudHJhdmVsdHJp/YW5nbGUuY29tL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MTkvMTIvVmVua2F0/ZXN3YXJhLVRlbXBs/ZS10aXJ1cGF0aS5q/cGc"}],a={hidden:{y:50,opacity:0},visible:{y:0,opacity:1,transition:{duration:.6,ease:"easeOut"}}},o="All"===n?i:i.filter((e=>e.location.toLowerCase().includes(n.toLowerCase())));return(0,pc.jsxs)(jc,{children:[(0,pc.jsxs)(Ec,{style:{background:"linear-gradient(to top, rgb(255, 247, 239) 0%, rgb(247, 226, 186) 100%)"},children:[(0,pc.jsxs)(qc,{children:[(0,pc.jsxs)(Kc,{children:[(0,pc.jsx)(Pc,{initial:{y:50,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8},children:"Embark on a Sacred Journey through India's Divine Temples"}),(0,pc.jsx)(Cc,{initial:{y:50,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8,delay:.2}}),(0,pc.jsxs)(Jc,{children:[(0,pc.jsx)(Zc,{children:"Explore the stories, rituals, and glory of ancient shrines"}),(0,pc.jsx)(Zc,{children:"Connect with temples dedicated to your beloved deities"}),(0,pc.jsx)(Zc,{children:"Participate in holy festivals and support temple activities"})]}),(0,pc.jsx)(ed,{children:(0,pc.jsx)(Vc,{className:"primary",children:"Explore Temples of India"})})]}),(0,pc.jsx)(Qc,{children:(0,pc.jsx)(Xc,{src:kc,alt:"India Map"})})]}),(0,pc.jsx)(Uc,{children:Hc.map((e=>{const t=n.trim().toLowerCase()===e.name.trim().toLowerCase();return(0,pc.jsxs)(Wc,{onClick:()=>r(e.name),children:[(0,pc.jsx)(Gc,{src:e.image,alt:e.name,className:t?"active":""}),(0,pc.jsx)(Yc,{className:t?"active":"",children:e.name})]},e.name)}))})]}),(0,pc.jsx)(Ac,{children:(0,pc.jsx)(ic.div,{variants:{hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.1}}},initial:"hidden",animate:"visible",children:(0,pc.jsx)(Tc,{children:o.map((t=>(0,pc.jsxs)(_c,{variants:a,whileHover:{y:-5},children:[(0,pc.jsx)(Rc,{children:(0,pc.jsx)(zc,{src:t.image,alt:t.name})}),(0,pc.jsxs)(Mc,{children:[(0,pc.jsx)(Dc,{children:t.name}),(0,pc.jsxs)(Fc,{children:["\ud83d\udccd ",t.location]}),(0,pc.jsxs)(Ic,{children:[(0,pc.jsx)("span",{role:"img","aria-label":"Om",children:"\ud83d\udd49\ufe0f"}),(0,pc.jsx)(Nc,{children:"Deity:"}),(0,pc.jsx)(Lc,{children:t.deity})]}),(0,pc.jsxs)(Ic,{children:[(0,pc.jsx)("span",{role:"img","aria-label":"Clock",children:"\ud83d\udd52"}),(0,pc.jsx)(Nc,{children:"Timings:"}),(0,pc.jsx)(Lc,{children:t.timings})]}),(0,pc.jsxs)(Bc,{children:[(0,pc.jsx)($c,{onClick:()=>{return n=t.id,void e(`/templeDetails/${n}`);var n},whileHover:{scale:1.02},whileTap:{scale:.98},children:"View Details"}),(0,pc.jsx)(Oc,{onClick:()=>{return n=t.id,void e("/book-seva",{state:{templeId:n}});var n},whileHover:{scale:1.02},whileTap:{scale:.98},children:"Book Seva"})]})]})]},t.id)))})})})]})},nd=cn.div`
  min-height: 100vh;
  padding-top: 100px;
  background: linear-gradient(135deg, ${e=>e.theme.colors.background}, rgba(255, 153, 51, 0.05));
`,rd=cn.section`
  padding: 3rem 0;
  text-align: center;
`,id=cn(ic.h1)`
  font-size: 3rem;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 1rem;

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`,ad=cn.section`
  padding: 2rem 0 4rem;
`,od=cn(ic.div)`
  max-width: 800px;
  margin: 0 auto;
  background: ${e=>e.theme.colors.white};
  border-radius: 20px;
  padding: 3rem;
  box-shadow: ${e=>e.theme.shadows.card};

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    margin: 0 20px;
    padding: 2rem;
  }
`,sd=cn.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`,ld=cn.div`
  display: flex;
  flex-direction: column;
`,cd=cn.label`
  font-weight: 600;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 0.5rem;
`,dd=cn.input`
  padding: 1rem;
  border: 2px solid ${e=>e.theme.colors.lightGray};
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.1);
  }
`,ud=cn.select`
  padding: 1rem;
  border: 2px solid ${e=>e.theme.colors.lightGray};
  border-radius: 10px;
  font-size: 1rem;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.1);
  }
`,pd=cn.textarea`
  padding: 1rem;
  border: 2px solid ${e=>e.theme.colors.lightGray};
  border-radius: 10px;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.1);
  }
`,hd=cn(ic.button)`
  width: 100%;
  background: linear-gradient(135deg, ${e=>e.theme.colors.primary}, ${e=>e.theme.colors.gold});
  color: white;
  padding: 1.2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 10px;
  box-shadow: ${e=>e.theme.shadows.button};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 153, 51, 0.4);
  }
`,fd=cn.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`,md=cn(ic.div)`
  background: ${e=>e.selected?`linear-gradient(135deg, ${e.theme.colors.primary}, ${e.theme.colors.gold})`:e.theme.colors.lightGray};
  color: ${e=>e.selected?"white":e.theme.colors.text};
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-2px);
    border-color: ${e=>e.theme.colors.primary};
  }
`,gd=()=>{const[e,n]=(0,t.useState)(""),[r,i]=(0,t.useState)({name:"",email:"",phone:"",temple:"",date:"",time:"",specialRequests:""}),a=e=>{i({...r,[e.target.name]:e.target.value})};return(0,pc.jsxs)(nd,{children:[(0,pc.jsx)(rd,{children:(0,pc.jsx)("div",{className:"container",children:(0,pc.jsx)(id,{initial:{y:50,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8},children:"Book Your Sacred Puja"})})}),(0,pc.jsx)(ad,{children:(0,pc.jsx)("div",{className:"container",children:(0,pc.jsxs)(od,{initial:{y:50,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8,delay:.2},children:[(0,pc.jsx)("h3",{style:{marginBottom:"2rem",textAlign:"center",color:"#2D2D2D"},children:"Select Your Puja Type"}),(0,pc.jsx)(fd,{children:[{id:"maha-aarti",name:"Maha Aarti",price:"\u20b9501"},{id:"rudrabhishek",name:"Rudrabhishek",price:"\u20b91001"},{id:"lakshmi-puja",name:"Lakshmi Puja",price:"\u20b9751"},{id:"hanuman-chalisa",name:"Hanuman Chalisa",price:"\u20b9301"},{id:"ganga-aarti",name:"Ganga Aarti",price:"\u20b9401"},{id:"special-abhishek",name:"Special Abhishek",price:"\u20b91501"}].map((t=>(0,pc.jsxs)(md,{selected:e===t.id,onClick:()=>n(t.id),whileHover:{scale:1.05},whileTap:{scale:.95},children:[(0,pc.jsx)("h4",{children:t.name}),(0,pc.jsx)("p",{style:{margin:"0.5rem 0",fontSize:"1.2rem",fontWeight:"bold"},children:t.price})]},t.id)))}),(0,pc.jsxs)("form",{onSubmit:t=>{t.preventDefault(),console.log("Puja booking submitted:",{selectedPuja:e,...r}),alert("Your puja booking has been submitted successfully! We will contact you shortly.")},children:[(0,pc.jsxs)(sd,{children:[(0,pc.jsxs)(ld,{children:[(0,pc.jsx)(cd,{children:"Full Name *"}),(0,pc.jsx)(dd,{type:"text",name:"name",value:r.name,onChange:a,required:!0,placeholder:"Enter your full name"})]}),(0,pc.jsxs)(ld,{children:[(0,pc.jsx)(cd,{children:"Email Address *"}),(0,pc.jsx)(dd,{type:"email",name:"email",value:r.email,onChange:a,required:!0,placeholder:"Enter your email"})]}),(0,pc.jsxs)(ld,{children:[(0,pc.jsx)(cd,{children:"Phone Number *"}),(0,pc.jsx)(dd,{type:"tel",name:"phone",value:r.phone,onChange:a,required:!0,placeholder:"Enter your phone number"})]}),(0,pc.jsxs)(ld,{children:[(0,pc.jsx)(cd,{children:"Select Temple *"}),(0,pc.jsxs)(ud,{name:"temple",value:r.temple,onChange:a,required:!0,children:[(0,pc.jsx)("option",{value:"",children:"Choose a temple"}),["Jagannath Temple, Puri","Golden Temple, Amritsar","Meenakshi Temple, Madurai","Kedarnath Temple","Tirupati Balaji","Somnath Temple","Vaishno Devi Temple","Kashi Vishwanath Temple"].map(((e,t)=>(0,pc.jsx)("option",{value:e,children:e},t)))]})]}),(0,pc.jsxs)(ld,{children:[(0,pc.jsx)(cd,{children:"Preferred Date *"}),(0,pc.jsx)(dd,{type:"date",name:"date",value:r.date,onChange:a,required:!0,min:(new Date).toISOString().split("T")[0]})]}),(0,pc.jsxs)(ld,{children:[(0,pc.jsx)(cd,{children:"Preferred Time"}),(0,pc.jsxs)(ud,{name:"time",value:r.time,onChange:a,children:[(0,pc.jsx)("option",{value:"",children:"Select time"}),(0,pc.jsx)("option",{value:"morning",children:"Morning (6:00 AM - 12:00 PM)"}),(0,pc.jsx)("option",{value:"afternoon",children:"Afternoon (12:00 PM - 6:00 PM)"}),(0,pc.jsx)("option",{value:"evening",children:"Evening (6:00 PM - 10:00 PM)"})]})]})]}),(0,pc.jsxs)(ld,{style:{marginBottom:"2rem"},children:[(0,pc.jsx)(cd,{children:"Special Requests or Prayers"}),(0,pc.jsx)(pd,{name:"specialRequests",value:r.specialRequests,onChange:a,placeholder:"Any specific prayers, intentions, or special requirements..."})]}),(0,pc.jsx)(hd,{type:"submit",whileHover:{scale:1.02},whileTap:{scale:.98},disabled:!e,children:"Book Puja Now"})]})]})})})]})},vd=n.p+"static/media/Hall_01.07f6f00e05f6f778b3a7.webp",bd=n.p+"static/media/Hall_02.424d9a8cf873c5226c63.jpg",xd=n.p+"static/media/Hall_03.8ade43264343a28f273b.jpg",yd=cn.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #FFF7ED 0%, #FEF3C7 50%, #FBBF24 100%);
`,wd=cn.div`
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 50%, #EC4899 100%);
  color: white;
  padding: 4rem 1.5rem;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,0.2); }
  &::after { content: '🪷'; position: absolute; top: 2rem; left: 2rem; font-size: 4rem; opacity: 0.2; animation: pulse 2s infinite; }

  @keyframes pulse { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.4; } }
`,Sd=cn(ic.h1)`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #FEF08A 0%, #FED7AA 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  position: relative;
  z-index: 2;
`,kd=cn(ic.p)`
  font-size: 1.5rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`,jd=cn.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
`,Ed=(cn.h2`
  font-size: 2.5rem;
  font-weight: bold;
  color: #9A3412;
  text-align: center;
  margin-bottom: 2rem;
`,cn.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`),Pd=cn(ic.div)`
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  cursor: pointer;
  box-shadow: ${e=>e.selected?"0 20px 40px rgba(234, 88, 12, 0.3), 0 0 0 4px #EA580C":"0 10px 30px rgba(0, 0, 0, 0.1)"};
  transition: all 0.3s ease;

  &:hover { transform: scale(1.05); box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15); }
`,Cd=cn.div`
  position: relative;
  height: 200px;
  background-image: url(${e=>e.src});
  background-size: cover;
  background-position: center;
  transition: background-image 0.5s ease;

  &::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%); }
`,Ad=cn.div`
  position: relative;
  height: 200px;
  overflow: hidden;
`,Td=cn.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${e=>e.src});
  background-size: cover;
  background-position: center;
  opacity: ${e=>e.active?1:0};
  transition: opacity 0.5s ease;
`,_d=cn.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 3;
`,Rd=cn.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.active?"white":"rgba(255, 255, 255, 0.5)"};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: white;
  }
`,zd=cn.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }

  &.prev {
    left: 0.5rem;
  }

  &.next {
    right: 0.5rem;
  }
`,Md=cn.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: #EA580C;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: bold;
  z-index: 2;
`,Dd=cn(ic.div)`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #10B981;
  color: white;
  border-radius: 50%;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  z-index: 2;
`,Fd=cn.div`
  padding: 1.5rem;

  h3 { font-size: 1.5rem; font-weight: bold; color: #9A3412; margin-bottom: 0.5rem; }
  .capacity { color: #EA580C; font-weight: 600; margin-bottom: 1rem; }
  .features { display: flex; flex-direction: column; gap: 0.5rem; }
  .feature { display: flex; align-items: center; font-size: 0.9rem; color: #6B7280; gap: 0.5rem; }
`,Id=cn.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  align-items: stretch;

  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`,Nd=cn.div`
  background: ${e=>e.summary?"linear-gradient(135deg, #FFF7ED 0%, #FEF3C7 100%)":"white"};
  border-radius: 1rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  border: ${e=>e.summary?"2px solid #FED7AA":"1px solid #FED7AA"};
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 600px;

  h3 { 
    font-size: 2rem; 
    font-weight: bold; 
    color: #9A3412; 
    margin-bottom: 1.5rem; 
    display: flex; 
    align-items: center; 
    gap: 0.75rem;
    white-space: nowrap;
  }
`,Ld=cn.div`
  display: grid;
  grid-template-columns: ${e=>e.full?"1fr":"1fr 1fr"};
  gap: 1.5rem;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`,Bd=cn.div`
  label { color: #B45309; font-weight: 600; margin-bottom: 0.5rem; display: block; }
`,$d=cn.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #FED7AA;
  border-radius: 0.5rem;
  transition: all 0.2s;
  font-size: 1rem;

  &:focus { outline: none; border-color: #EA580C; box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1); }
`,Od=cn.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #FED7AA;
  border-radius: 0.5rem;
  transition: all 0.2s;
  font-size: 1rem;
  background: white;

  &:focus { outline: none; border-color: #EA580C; box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1); }
`,Vd=cn(ic.button)`
  width: 100%;
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 100%);
  color: white;
  font-weight: bold;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-size: 1.1rem;
  box-shadow: 0 10px 20px rgba(234, 88, 12, 0.3);
  border: none;
  cursor: pointer;

  &:hover { box-shadow: 0 15px 30px rgba(234, 88, 12, 0.4); transform: translateY(-2px); }
`,Hd=cn.div`
  background: ${e=>e.total?"linear-gradient(135deg, #EA580C 0%, #DC2626 100%)":"white"};
  color: ${e=>e.total?"white":"inherit"};
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: ${e=>e.total?"0 10px 20px rgba(234, 88, 12, 0.3)":"0 2px 8px rgba(0, 0, 0, 0.05)"};

  .row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
  .row:last-child { margin-bottom: 0; }
  .label { font-weight: 600; color: ${e=>e.total?"white":"#6B7280"}; }
  .value { color: ${e=>e.total?"white":"#EA580C"}; font-weight: ${e=>e.total?"bold":"600"}; font-size: ${e=>e.total?"1.5rem":"1rem"}; }
`,Ud=cn.div`
  text-align: center;
  padding: 2rem 0;
  .icon { font-size: 4rem; margin-bottom: 1rem; }
  .text { color: #EA580C; font-weight: 600; }
`,Wd=cn.div`
  text-align: center;
  font-size: 0.9rem;
  color: #6B7280;
  margin-top: 1rem;
  div { margin-bottom: 0.25rem; }
`,Gd=()=>{const[e,n]=(0,t.useState)(null),[r,i]=(0,t.useState)(""),[a,o]=(0,t.useState)("12:00"),[s,l]=(0,t.useState)(""),[c,d]=(0,t.useState)(""),[u,p]=(0,t.useState)(""),[h,f]=(0,t.useState)(0),m=[vd,bd,xd];(0,t.useEffect)((()=>{const e=setInterval((()=>{f((e=>e===m.length-1?0:e+1))}),3e3);return()=>clearInterval(e)}),[m.length]);const g=[{id:1,name:"Shiv Mandapam",capacity:"200 people",images:m,price:5e3,features:["AC Available","Parking","Decoration"]},{id:2,name:"Ganesh Sabha",capacity:"150 people",images:m,price:4e3,features:["Traditional Setup","Sound System","Parking"]},{id:3,name:"Durga Darbar",capacity:"300 people",images:m,price:6e3,features:["Premium Hall","Full AC","Catering Support"]}];return(0,pc.jsxs)(yd,{children:[(0,pc.jsxs)(wd,{children:[(0,pc.jsxs)(Sd,{initial:{opacity:0,y:-30},animate:{opacity:1,y:0},children:[(0,pc.jsx)("span",{style:{fontSize:"3rem",marginRight:"0.5rem"},children:"\u0950"})," Sacred Hall Booking"]}),(0,pc.jsx)(kd,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.2},children:"Reserve our divine halls for your spiritual celebrations and sacred ceremonies"})]}),(0,pc.jsxs)(jd,{children:[(0,pc.jsx)(Ed,{children:g.map(((t,r)=>(0,pc.jsxs)(Pd,{initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{delay:.3+.1*r},onClick:()=>n(t),selected:(null===e||void 0===e?void 0:e.id)===t.id,children:[t.images?(0,pc.jsxs)(Ad,{children:[t.images.map(((e,t)=>(0,pc.jsx)(Td,{src:e,active:h===t},t))),(0,pc.jsxs)(Md,{children:["\u20b9",t.price.toLocaleString()]}),(null===e||void 0===e?void 0:e.id)===t.id&&(0,pc.jsx)(Dd,{initial:{scale:0},animate:{scale:1},children:"\u2713"}),(0,pc.jsx)(zd,{className:"prev",onClick:e=>{e.stopPropagation(),f((e=>0===e?m.length-1:e-1))},children:"\u2039"}),(0,pc.jsx)(zd,{className:"next",onClick:e=>{e.stopPropagation(),f((e=>e===m.length-1?0:e+1))},children:"\u203a"}),(0,pc.jsx)(_d,{children:t.images.map(((e,t)=>(0,pc.jsx)(Rd,{active:h===t,onClick:e=>{e.stopPropagation(),(e=>{f(e)})(t)}},t)))})]}):(0,pc.jsxs)(Cd,{src:t.image,children:[(0,pc.jsxs)(Md,{children:["\u20b9",t.price.toLocaleString()]}),(null===e||void 0===e?void 0:e.id)===t.id&&(0,pc.jsx)(Dd,{initial:{scale:0},animate:{scale:1},children:"\u2713"})]}),(0,pc.jsxs)(Fd,{children:[(0,pc.jsx)("h3",{children:t.name}),(0,pc.jsxs)("div",{className:"capacity",children:["\ud83d\udc65 Capacity: ",t.capacity]}),(0,pc.jsx)("div",{className:"features",children:t.features.map(((e,t)=>(0,pc.jsxs)("div",{className:"feature",children:[(0,pc.jsx)("span",{style:{color:"#EA580C"},children:"\u2728"}),e]},t)))})]})]},t.id)))}),(0,pc.jsxs)(Id,{children:[(0,pc.jsxs)(Nd,{children:[(0,pc.jsxs)("h3",{children:[(0,pc.jsx)("span",{children:"\ud83d\udcdd"}),"Booking Details"]}),(0,pc.jsxs)(Ld,{children:[(0,pc.jsxs)(Bd,{children:[(0,pc.jsx)("label",{children:"Your Name"}),(0,pc.jsx)($d,{type:"text",value:s,onChange:e=>l(e.target.value),placeholder:"Enter your full name"})]}),(0,pc.jsxs)(Bd,{children:[(0,pc.jsx)("label",{children:"Phone Number"}),(0,pc.jsx)($d,{type:"tel",value:u,onChange:e=>p(e.target.value),placeholder:"Enter your phone number"})]})]}),(0,pc.jsx)(Ld,{full:!0,children:(0,pc.jsxs)(Bd,{children:[(0,pc.jsx)("label",{children:"Email Address"}),(0,pc.jsx)($d,{type:"email",value:c,onChange:e=>d(e.target.value),placeholder:"Enter your email address"})]})}),(0,pc.jsxs)(Ld,{children:[(0,pc.jsxs)(Bd,{children:[(0,pc.jsx)("label",{children:"Event Date"}),(0,pc.jsx)($d,{type:"date",value:r,onChange:e=>i(e.target.value)})]}),(0,pc.jsxs)(Bd,{children:[(0,pc.jsx)("label",{children:"Event Time"}),(0,pc.jsxs)(Od,{value:a,onChange:e=>o(e.target.value),children:[(0,pc.jsx)("option",{value:"08:00",children:"\ud83c\udf05 8:00 AM"}),(0,pc.jsx)("option",{value:"12:00",children:"\u2600\ufe0f 12:00 PM"}),(0,pc.jsx)("option",{value:"16:00",children:"\ud83c\udf07 4:00 PM"}),(0,pc.jsx)("option",{value:"20:00",children:"\ud83c\udf19 8:00 PM"})]})]})]}),(0,pc.jsx)(Vd,{onClick:()=>e?s&&c&&u&&r?void alert(`Booking confirmed for ${e.name}!`):alert("Please fill all required fields"):alert("Please select a hall"),whileHover:{scale:1.02},whileTap:{scale:.98},children:"\ud83d\ude4f Confirm Sacred Booking"})]}),(0,pc.jsxs)(Nd,{summary:!0,children:[(0,pc.jsxs)("h3",{children:[(0,pc.jsx)("span",{children:"\ud83d\udccb"}),"Booking Summary"]}),e?(0,pc.jsxs)("div",{children:[(0,pc.jsxs)(Hd,{children:[(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Hall:"}),(0,pc.jsx)("span",{className:"value",children:e.name})]}),(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Capacity:"}),(0,pc.jsx)("span",{className:"value",children:e.capacity})]})]}),(0,pc.jsxs)(Hd,{children:[(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Date:"}),(0,pc.jsx)("span",{className:"value",children:r||"Not selected"})]}),(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Time:"}),(0,pc.jsx)("span",{className:"value",children:a})]})]}),(0,pc.jsx)(Hd,{total:!0,children:(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Total Amount:"}),(0,pc.jsxs)("span",{className:"value",children:["\u20b9",e.price.toLocaleString()]})]})}),(0,pc.jsxs)(Wd,{children:[(0,pc.jsx)("div",{children:"\u2728 Includes basic decoration and setup"}),(0,pc.jsx)("div",{children:"\ud83c\udfb5 Sound system available"}),(0,pc.jsx)("div",{children:"\ud83d\ude97 Free parking included"})]})]}):(0,pc.jsxs)(Ud,{children:[(0,pc.jsx)("div",{className:"icon",children:"\ud83c\udfdb\ufe0f"}),(0,pc.jsx)("div",{className:"text",children:"Please select a hall to see booking summary"})]})]})]})]})]})},Yd=cn.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #FFF7ED 0%, #FEF3C7 50%, #FBBF24 100%);
`,qd=cn.div`
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 50%, #EC4899 100%);
  color: white;
  padding: 4rem 1.5rem;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,0.2); }
  &::after { content: '🪷'; position: absolute; top: 2rem; left: 2rem; font-size: 4rem; opacity: 0.2; animation: pulse 2s infinite; }

  @keyframes pulse { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.4; } }
`,Kd=cn(ic.h1)`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #FEF08A 0%, #FED7AA 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  position: relative;
  z-index: 2;
`,Qd=cn(ic.p)`
  font-size: 1.5rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`,Xd=cn.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
`,Jd=cn.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`,Zd=cn(ic.div)`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  cursor: pointer;
  text-align: center;
  box-shadow: ${e=>e.selected?"0 20px 40px rgba(234, 88, 12, 0.3), 0 0 0 4px #EA580C":"0 10px 30px rgba(0, 0, 0, 0.1)"};
  transition: all 0.3s ease;

  &:hover { transform: scale(1.05); }
`,eu=cn.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #EA580C;
`,tu=cn.h4`
  font-size: 1.25rem;
  font-weight: bold;
  color: #9A3412;
  margin-bottom: 0.5rem;
`,nu=cn.div`
  color: #EA580C;
  font-weight: 600;
  font-size: 1.1rem;
`,ru=cn.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`,iu=cn.div`
  background: ${e=>e.summary?"linear-gradient(135deg, #FFF7ED 0%, #FEF3C7 100%)":"white"};
  border-radius: 1rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  border: ${e=>e.summary?"2px solid #FED7AA":"1px solid #FED7AA"};
  height: 100%;

  h3 { 
    font-size: 2rem; 
    font-weight: bold; 
    color: #9A3412; 
    margin-bottom: 1.5rem; 
    display: flex; 
    align-items: center; 
    gap: 0.75rem;
  }
`,au=cn.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
`,ou=cn.div`
  label { color: #B45309; font-weight: 600; margin-bottom: 0.5rem; display: block; }
`,su=cn.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #FED7AA;
  border-radius: 0.5rem;
  transition: all 0.2s;
  font-size: 1rem;

  &:focus { outline: none; border-color: #EA580C; box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1); }
`,lu=cn.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #FED7AA;
  border-radius: 0.5rem;
  transition: all 0.2s;
  font-size: 1rem;
  background: white;

  &:focus { outline: none; border-color: #EA580C; box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1); }
`,cu=cn(ic.button)`
  width: 100%;
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 100%);
  color: white;
  font-weight: bold;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-size: 1.1rem;
  box-shadow: 0 10px 20px rgba(234, 88, 12, 0.3);
  border: none;
  cursor: pointer;

  &:hover { box-shadow: 0 15px 30px rgba(234, 88, 12, 0.4); transform: translateY(-2px); }
`,du=cn.div`
  background: ${e=>e.total?"linear-gradient(135deg, #EA580C 0%, #DC2626 100%)":"white"};
  color: ${e=>e.total?"white":"inherit"};
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: ${e=>e.total?"0 10px 20px rgba(234, 88, 12, 0.3)":"0 2px 8px rgba(0, 0, 0, 0.05)"};

  .row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
  .row:last-child { margin-bottom: 0; }
  .label { font-weight: 600; color: ${e=>e.total?"white":"#6B7280"}; }
  .value { color: ${e=>e.total?"white":"#EA580C"}; font-weight: ${e=>e.total?"bold":"600"}; font-size: ${e=>e.total?"1.5rem":"1rem"}; }
`,uu=[{name:"Rudrabhishek",price:1500,icon:"\ud83d\udd49\ufe0f"},{name:"Navagraha Puja",price:2500,icon:"\u2600\ufe0f"},{name:"Satyanarayan Katha",price:3e3,icon:"\ud83d\udcff"},{name:"Chandi Path",price:4500,icon:"\ud83e\ude94"}],pu=["Morning (8 AM \u2013 10 AM)","Midday (11 AM \u2013 1 PM)","Afternoon (2 PM \u2013 4 PM)","Evening (5 PM \u2013 7 PM)"],hu=()=>{const[e,n]=(0,t.useState)(uu[0]),[r,i]=(0,t.useState)(""),[a,o]=(0,t.useState)(10),[s,l]=(0,t.useState)(pu[0]);return(0,pc.jsxs)(Yd,{children:[(0,pc.jsxs)(qd,{children:[(0,pc.jsxs)(Kd,{initial:{opacity:0,y:-30},animate:{opacity:1,y:0},children:[(0,pc.jsx)("span",{style:{fontSize:"3rem",marginRight:"0.5rem"},children:"\ud83e\ude94"})," Sacred Puja Booking"]}),(0,pc.jsx)(Qd,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.2},children:"Book divine pujas for spiritual blessings and prosperity"})]}),(0,pc.jsxs)(Xd,{children:[(0,pc.jsx)("h2",{style:{fontSize:"2.5rem",fontWeight:"bold",color:"#9A3412",textAlign:"center",marginBottom:"2rem"},children:"Select Your Puja"}),(0,pc.jsx)(Jd,{children:uu.map((t=>(0,pc.jsxs)(Zd,{onClick:()=>n(t),selected:e.name===t.name,whileHover:{scale:1.02},children:[(0,pc.jsx)(eu,{children:t.icon}),(0,pc.jsx)(tu,{children:t.name}),(0,pc.jsxs)(nu,{children:["\u20b9",t.price.toLocaleString()]})]},t.name)))}),(0,pc.jsxs)(ru,{children:[(0,pc.jsxs)(iu,{children:[(0,pc.jsxs)("h3",{children:[(0,pc.jsx)("span",{children:"\ud83d\udcc5"})," Booking Details"]}),(0,pc.jsxs)(au,{children:[(0,pc.jsxs)(ou,{children:[(0,pc.jsx)("label",{children:"Puja Date"}),(0,pc.jsx)(su,{type:"date",value:r,onChange:e=>i(e.target.value)})]}),(0,pc.jsxs)(ou,{children:[(0,pc.jsx)("label",{children:"Number of Participants"}),(0,pc.jsx)(su,{type:"number",min:"1",value:a,onChange:e=>o(e.target.value)})]}),(0,pc.jsxs)(ou,{children:[(0,pc.jsx)("label",{children:"Preferred Time Slot"}),(0,pc.jsx)(lu,{value:s,onChange:e=>l(e.target.value),children:pu.map((e=>(0,pc.jsx)("option",{value:e,children:e},e)))})]})]}),(0,pc.jsx)(cu,{onClick:()=>{if(!r)return alert("Please select a date");alert(`Puja booking confirmed for ${e.name}!`)},whileHover:{scale:1.02},whileTap:{scale:.98},children:"\ud83d\ude4f Book Sacred Puja"})]}),(0,pc.jsxs)(iu,{summary:!0,children:[(0,pc.jsxs)("h3",{children:[(0,pc.jsx)("span",{children:"\ud83d\udccb"})," Puja Summary"]}),(0,pc.jsxs)(du,{children:[(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Puja:"}),(0,pc.jsx)("span",{className:"value",children:e.name})]}),(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Price:"}),(0,pc.jsxs)("span",{className:"value",children:["\u20b9",e.price.toLocaleString()]})]})]}),(0,pc.jsxs)(du,{children:[(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Date:"}),(0,pc.jsx)("span",{className:"value",children:r||"Not selected"})]}),(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Time Slot:"}),(0,pc.jsx)("span",{className:"value",children:s})]}),(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Participants:"}),(0,pc.jsx)("span",{className:"value",children:a})]})]}),(0,pc.jsx)(du,{total:!0,children:(0,pc.jsxs)("div",{className:"row",children:[(0,pc.jsx)("span",{className:"label",children:"Total Amount:"}),(0,pc.jsxs)("span",{className:"value",children:["\u20b9",e.price.toLocaleString()]})]})})]})]})]})]})},fu=cn.div`
  min-height: 100vh;
  background: #FFF8F0;
  position: relative;
  overflow-x: hidden;
  font-family: 'Poppins', sans-serif;
  padding-top: 100px; /* Add padding to account for fixed navbar */
`,mu=cn.div`
  position: relative;
  padding: 3rem 0 2rem;
  background: linear-gradient(135deg, #FFF5E6 0%, #FFE4C4 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 20% 30%, rgba(218, 165, 32, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 80% 70%, rgba(184, 115, 51, 0.08) 0%, transparent 50%);
    pointer-events: none;
  }
`,gu=cn.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
`,vu=cn.div`
  text-align: center;
  margin-bottom: 2.5rem;
  position: relative;
  padding: 0 1rem;
`,bu=cn.h1`
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  font-weight: 700;
  color: #8B4513;
  margin-bottom: 0.5rem;
  letter-spacing: 1px;
  position: relative;
  display: inline-block;
  text-shadow: 2px 2px 4px rgba(139, 69, 19, 0.1);
  
  &::after {
    content: "";
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 3px;
    background: linear-gradient(90deg, #D2691E, #8B4513);
    border-radius: 3px;
  }
`,xu=cn.p`
  font-family: 'Poppins', sans-serif;
  font-size: 1.25rem;
  color: #D2691E;
  font-weight: 500;
  margin-top: 1rem;
`,yu=cn.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  opacity: 0.08;
  pointer-events: none;
  z-index: 1;
  
  &::before {
    content: "🕉️";
    position: absolute;
    top: 20%;
    left: 10%;
    font-size: 3rem;
    animation: float 6s ease-in-out infinite;
  }
  
  &::after {
    content: "🔔";
    position: absolute;
    top: 30%;
    right: 15%;
    font-size: 2rem;
    animation: float 4s ease-in-out infinite reverse;
  }
`,wu=cn.div`
  background: linear-gradient(90deg, #D2691E, #8B4513);
  border-radius: 50px;
  padding: 0.5rem;
  margin: 0 auto;
  max-width: 800px;
  box-shadow: 0 8px 24px rgba(139, 69, 19, 0.3);
`,Su=cn.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
`,ku=cn.button`
  background: ${e=>e.active?"rgba(255, 255, 255, 0.95)":"transparent"};
  color: ${e=>e.active?"#8B4513":"white"};
  border: none;
  padding: 0.75rem 1.75rem;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  
  &:hover {
    background: rgba(255, 255, 255, 0.85);
    color: ${e=>e.active?"#8B4513":"#D2691E"};
  }
`,ju=cn.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 2rem;
`,Eu=cn.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
  padding: 0 1rem;
`,Pu=cn.div`
  font-size: 2rem;
  color: #D2691E;
`,Cu=cn.h2`
  font-family: 'Playfair Display', serif;
  font-size: 2.25rem;
  font-weight: 600;
  color: #8B4513;
  position: relative;
  
  &::after {
    content: "";
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, #D2691E, #8B4513);
  }
`,Au=cn.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  margin-top: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`,Tu=cn(ic.div)`
  background: white;
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px rgba(139, 69, 19, 0.1);
  border: 1px solid rgba(210, 105, 30, 0.2);
  height: fit-content;
`,_u=cn.h3`
  font-family: 'Playfair Display', serif;
  font-size: 1.75rem;
  font-weight: 600;
  color: #8B4513;
  margin-bottom: 2rem;
  text-align: center;
  position: relative;
  
  &::after {
    content: "";
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 2px;
    background: linear-gradient(90deg, #D2691E, #8B4513);
  }
`,Ru=cn.div`
  margin-bottom: 1.75rem;
`,zu=cn.label`
  display: block;
  font-weight: 600;
  color: #8B4513;
  margin-bottom: 0.75rem;
  font-size: 1rem;
  font-family: 'Poppins', sans-serif;
`,Mu=cn.select`
  width: 100%;
  padding: 1rem;
  border: 1px solid rgba(210, 105, 30, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  color: #8B4513;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Poppins', sans-serif;
  
  &:focus {
    outline: none;
    border-color: #D2691E;
    box-shadow: 0 0 0 3px rgba(210, 105, 30, 0.1);
  }
`,Du=cn.input`
  width: 100%;
  padding: 1rem;
  border: 1px solid rgba(210, 105, 30, 0.3);
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  color: #8B4513;
  transition: all 0.3s ease;
  font-family: 'Poppins', sans-serif;
  
  &:focus {
    outline: none;
    border-color: #D2691E;
    box-shadow: 0 0 0 3px rgba(210, 105, 30, 0.1);
  }
`,Fu=cn(ic.div)`
  background: white;
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px rgba(139, 69, 19, 0.1);
  border: 1px solid rgba(210, 105, 30, 0.2);
  position: relative;
  height: fit-content;
  
  &::before {
    content: "";
    position: absolute;
    top: 15px;
    left: 15px;
    right: 15px;
    bottom: 15px;
    border: 1px solid rgba(218, 165, 32, 0.2);
    border-radius: 12px;
    pointer-events: none;
    z-index: -1;
  }
`,Iu=cn.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background: rgba(255, 248, 231, 0.6);
  border-radius: 8px;
  margin-bottom: 1rem;
  border: 1px solid rgba(210, 105, 30, 0.15);
`,Nu=cn.span`
  font-size: 1.5rem;
  color: #D2691E;
`,Lu=cn.span`
  font-weight: 600;
  color: #8B4513;
  font-family: 'Poppins', sans-serif;
`,Bu=cn.div`
  background: rgba(255, 248, 231, 0.6);
  padding: 1.25rem;
  border-radius: 8px;
  margin: 1.25rem 0;
  border: 1px solid rgba(210, 105, 30, 0.15);
  font-family: 'Poppins', sans-serif;
`,$u=cn.div`
  background: rgba(255, 248, 231, 0.6);
  padding: 1.25rem;
  border-radius: 8px;
  margin: 1.25rem 0;
  border: 1px solid rgba(210, 105, 30, 0.15);
  font-family: 'Poppins', sans-serif;
`,Ou=cn.div`
  margin: 2rem 0;
  padding: 1.5rem;
  background: rgba(255, 248, 231, 0.6);
  border-radius: 8px;
  border: 1px solid rgba(210, 105, 30, 0.15);
  font-family: 'Poppins', sans-serif;
`,Vu=cn.h4`
  font-weight: 700;
  color: #8B4513;
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
`,Hu=cn.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #D2691E;
`,Uu=cn(ic.button)`
  width: 100%;
  padding: 1.25rem;
  background: linear-gradient(90deg, #D2691E, #8B4513);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(139, 69, 19, 0.3);
  font-family: 'Poppins', sans-serif;
  letter-spacing: 0.5px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 25px rgba(139, 69, 19, 0.4);
    background: linear-gradient(90deg, #8B4513, #D2691E);
  }
`,Wu=cn.div`
  text-align: center;
  margin: 3rem 0;
  font-size: 2rem;
  color: #D2691E;
  animation: float 4s ease-in-out infinite;
`,Gu=cn(ic.div)`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 8px 25px rgba(139, 69, 19, 0.1);
  border: 1px solid rgba(210, 105, 30, 0.2);
  display: flex;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }
`,Yu=cn.img`
  width: 100px;
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
  border: 2px solid rgba(210, 105, 30, 0.3);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`,qu=cn.div`
  flex: 1;
`,Ku=cn.h3`
  font-family: 'Playfair Display', serif;
  font-size: 1.75rem;
  font-weight: 600;
  color: #8B4513;
  margin-bottom: 0.5rem;
`,Qu=cn.p`
  color: #D2691E;
  font-weight: 500;
  margin-bottom: 0.5rem;
  font-family: 'Poppins', sans-serif;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: "📍";
  }
`,Xu=cn.p`
  color: #8B4513;
  font-size: 1rem;
  font-family: 'Poppins', sans-serif;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: "🕉️";
  }
`,Ju=()=>{const e=Q(),[n,r]=(0,t.useState)(["Flowers","Sweets"]),[i,a]=(0,t.useState)("2024-04-24"),[o,s]=(0,t.useState)("Shree Ganesh Mandir"),[l,c]=(0,t.useState)(null),[d,u]=(0,t.useState)("chadhava"),p=[{id:1,name:"Kashi Vishwanath Temple",location:"Varanasi, Uttar Pradesh",deity:"Lord Shiva",timings:"5AM-11AM, 4PM-9PM",image:"https://i.pinimg.com/736x/9e/90/70/9e90707222c55c19f922ff7097c5975d.jpg"},{id:2,name:"Jagannath Temple",location:"Puri, Odisha",deity:"Lord Jagannath",timings:"6AM-9PM",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s"},{id:3,name:"Meenakshi Temple",location:"Madurai, Tamil Nadu",deity:"Goddess Meenakshi",timings:"5AM-12:30PM, 4PM-9:30PM",image:"https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"},{id:4,name:"Tirupati Balaji Temple",location:"Andhra Pradesh",deity:"Lord Venkateswara",timings:"3AM-11:30PM",image:"https://www.pilgrimagetour.in/blog/wp-content/uploads/2023/09/How-to-Reach-Tirupati-Balaji-Temple.jpg"},{id:5,name:"Somnath Temple",location:"Gujarat",deity:"Lord Shiva",timings:"6AM-10PM",image:"https://c9admin.cottage9.com/uploads/5839/somnath-temple.jpg"},{id:6,name:"Golden Temple",location:"Amritsar, Punjab",deity:"Guru Granth Sahib",timings:"Open 24 Hours",image:"https://static.toiimg.com/photo/61820954.cms"}];(0,t.useEffect)((()=>{var t;if(window.scrollTo(0,0),null!==(t=e.state)&&void 0!==t&&t.templeId){const t=p.find((t=>t.id===e.state.templeId));t&&(c(t),s(t.name))}}),[e.state]),(0,t.useEffect)((()=>{window.scrollTo({top:0,left:0,behavior:"smooth"})}),[]);return(0,pc.jsxs)(fu,{children:[(0,pc.jsx)(mu,{children:(0,pc.jsxs)(gu,{children:[(0,pc.jsxs)(vu,{children:[(0,pc.jsx)(yu,{}),(0,pc.jsx)(bu,{children:"Book Seva"}),(0,pc.jsx)(xu,{children:"Experience divine blessings through sacred offerings"})]}),(0,pc.jsx)(wu,{children:(0,pc.jsxs)(Su,{children:[(0,pc.jsx)(ku,{active:"chadhava"===d,onClick:()=>u("chadhava"),children:"Chadhava"}),(0,pc.jsx)(ku,{active:"hall-booking"===d,onClick:()=>u("hall-booking"),children:"Hall Booking"}),(0,pc.jsx)(ku,{active:"special-puja"===d,onClick:()=>u("special-puja"),children:"Special Puja"}),(0,pc.jsx)(ku,{active:"donations"===d,onClick:()=>u("donations"),children:"Donations"}),(0,pc.jsx)(ku,{active:"volunteering"===d,onClick:()=>u("volunteering"),children:"Volunteering"})]})})]})}),(0,pc.jsxs)(ju,{children:["chadhava"===d&&(0,pc.jsxs)(pc.Fragment,{children:[l&&(0,pc.jsxs)(Gu,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6},children:[(0,pc.jsx)(Yu,{src:l.image,alt:l.name}),(0,pc.jsxs)(qu,{children:[(0,pc.jsx)(Ku,{children:l.name}),(0,pc.jsx)(Qu,{children:l.location}),(0,pc.jsx)(Xu,{children:l.deity})]})]}),(0,pc.jsxs)(Eu,{children:[(0,pc.jsx)(Pu,{children:"\ud83e\ude94"}),(0,pc.jsx)(Cu,{children:"Chadhava Offerings"})]}),(0,pc.jsxs)(Au,{children:[(0,pc.jsxs)(Tu,{initial:{opacity:0,x:-50},animate:{opacity:1,x:0},transition:{duration:.6},children:[(0,pc.jsx)(_u,{children:"Select Offerings"}),(0,pc.jsxs)(Ru,{children:[(0,pc.jsx)(zu,{children:"Offering Type"}),(0,pc.jsxs)(Mu,{children:[(0,pc.jsx)("option",{children:"Flowers (\u20b9200-\u20b9500)"}),(0,pc.jsx)("option",{children:"Sweets (\u20b9300-\u20b9600)"}),(0,pc.jsx)("option",{children:"Fruits (\u20b9150-\u20b9400)"}),(0,pc.jsx)("option",{children:"Incense (\u20b9100-\u20b9300)"}),(0,pc.jsx)("option",{children:"Oil (\u20b9250-\u20b9500)"}),(0,pc.jsx)("option",{children:"Special Prasadam (\u20b9500-\u20b91000)"})]})]}),(0,pc.jsxs)(Ru,{children:[(0,pc.jsx)(zu,{children:"Preferred Date"}),(0,pc.jsx)(Du,{type:"date",value:i,onChange:e=>a(e.target.value),min:(new Date).toISOString().split("T")[0]})]}),(0,pc.jsxs)(Ru,{children:[(0,pc.jsx)(zu,{children:"Temple Location"}),(0,pc.jsx)(Du,{type:"text",value:o,onChange:e=>s(e.target.value),placeholder:"Enter temple name or location"})]})]}),(0,pc.jsxs)(Fu,{initial:{opacity:0,x:50},animate:{opacity:1,x:0},transition:{duration:.6,delay:.2},children:[(0,pc.jsx)(_u,{children:"Order Summary"}),n.map(((e,t)=>(0,pc.jsxs)(Iu,{children:[(0,pc.jsx)(Nu,{children:"Flowers"===e?"\ud83c\udf38":"Sweets"===e?"\ud83c\udf6c":"Fruits"===e?"\ud83c\udf4e":"\ud83e\ude94"}),(0,pc.jsx)(Lu,{children:e})]},t))),(0,pc.jsxs)(Bu,{children:[(0,pc.jsx)("strong",{children:"Selected Date:"})," ",(h=i,new Date(h).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric",weekday:"long"}))]}),(0,pc.jsxs)($u,{children:[(0,pc.jsx)("strong",{children:"Temple Location:"})," ",o]}),(0,pc.jsxs)(Ou,{children:[(0,pc.jsx)(Vu,{children:"Estimated Cost Range"}),(0,pc.jsx)(Hu,{children:"\u20b9500 - \u20b91000"}),(0,pc.jsx)("small",{children:"(Final amount will be confirmed after verification)"})]}),(0,pc.jsx)(Uu,{whileHover:{scale:1.02},whileTap:{scale:.98},children:"Proceed to Payment"})]})]})]}),"hall-booking"===d&&(0,pc.jsx)(Gd,{}),"special-puja"===d&&(0,pc.jsx)(hu,{}),"donations"===d&&(0,pc.jsxs)("div",{style:{textAlign:"center",padding:"4rem 2rem"},children:[(0,pc.jsx)("h2",{style:{color:"#8B4513",marginBottom:"1rem"},children:"Donations"}),(0,pc.jsx)("p",{style:{color:"#D2691E"},children:"Coming Soon..."})]}),"volunteering"===d&&(0,pc.jsxs)("div",{style:{textAlign:"center",padding:"4rem 2rem"},children:[(0,pc.jsx)("h2",{style:{color:"#8B4513",marginBottom:"1rem"},children:"Volunteering"}),(0,pc.jsx)("p",{style:{color:"#D2691E"},children:"Coming Soon..."})]})]}),(0,pc.jsx)(Wu,{children:"\ud83e\udeb7"})]});var h},Zu=cn.div`
  min-height: 100vh;
  padding-top: 100px;
`,ep=cn.section`
  background: linear-gradient(135deg, ${e=>e.theme.colors.background}, rgba(255, 153, 51, 0.1));
  padding: 3rem 0;
  text-align: center;
`,tp=cn(ic.h1)`
  font-size: 3rem;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 1rem;

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`,np=cn.section`
  padding: 4rem 0;
`,rp=cn.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: ${e=>e.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`,ip=cn(ic.div)`
  background: ${e=>e.theme.colors.white};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${e=>e.theme.shadows.card};
`,ap=cn.div`
  width: 100%;
  height: 400px;
  background: linear-gradient(135deg, ${e=>e.theme.colors.primary}, ${e=>e.theme.colors.gold});
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 4rem;

  &::before {
    content: '📺';
    position: absolute;
  }

  &::after {
    content: 'LIVE';
    position: absolute;
    top: 20px;
    right: 20px;
    background: red;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: bold;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.7; }
    100% { opacity: 1; }
  }
`,op=cn.div`
  padding: 1.5rem;
`,sp=cn.h3`
  font-size: 1.5rem;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 0.5rem;
`,lp=cn.p`
  color: ${e=>e.theme.colors.darkGray};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,cp=cn(ic.div)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,dp=cn.div`
  background: ${e=>e.theme.colors.white};
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: ${e=>e.theme.shadows.card};
`,up=cn.h3`
  color: ${e=>e.theme.colors.text};
  margin-bottom: 1rem;
  font-size: 1.3rem;
`,pp=cn(ic.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    background: ${e=>e.theme.colors.background};
    border-color: ${e=>e.theme.colors.primary};
  }

  &.active {
    background: linear-gradient(135deg, ${e=>e.theme.colors.primary}, ${e=>e.theme.colors.gold});
    color: white;
  }
`,hp=cn.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${e=>e.active?"rgba(255,255,255,0.2)":e.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`,fp=cn.div`
  flex: 1;
`,mp=cn.h4`
  margin-bottom: 0.2rem;
  font-size: 1rem;
`,gp=cn.p`
  font-size: 0.8rem;
  opacity: 0.8;
`,vp=cn.div`
  background: ${e=>e.theme.colors.white};
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: ${e=>e.theme.shadows.card};
  height: 300px;
  display: flex;
  flex-direction: column;
`,bp=cn.div`
  flex: 1;
  overflow-y: auto;
  margin-bottom: 1rem;
  padding-right: 0.5rem;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.colors.primary};
    border-radius: 2px;
  }
`,xp=cn.div`
  margin-bottom: 0.8rem;
  padding: 0.5rem;
  border-radius: 8px;
  background: ${e=>e.theme.colors.background};
`,yp=cn.span`
  font-weight: 600;
  color: ${e=>e.theme.colors.primary};
  font-size: 0.9rem;
`,wp=cn.p`
  margin: 0.2rem 0 0 0;
  font-size: 0.9rem;
  color: ${e=>e.theme.colors.text};
`,Sp=cn.input`
  width: 100%;
  padding: 0.8rem;
  border: 2px solid ${e=>e.theme.colors.lightGray};
  border-radius: 20px;
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
  }
`,kp=()=>{const[e,n]=(0,t.useState)(0),[r,i]=(0,t.useState)(""),a=[{id:1,name:"Jagannath Temple",location:"Puri, Odisha",status:"Live Now",viewers:15420,icon:"\ud83c\udfdb\ufe0f"},{id:2,name:"Golden Temple",location:"Amritsar, Punjab",status:"Live Now",viewers:8930,icon:"\ud83d\udd4c"},{id:3,name:"Meenakshi Temple",location:"Madurai, Tamil Nadu",status:"Starting Soon",viewers:0,icon:"\ud83c\udfdb\ufe0f"},{id:4,name:"Tirupati Balaji",location:"Andhra Pradesh",status:"Live Now",viewers:25670,icon:"\u26e9\ufe0f"}];return(0,pc.jsxs)(Zu,{children:[(0,pc.jsx)(ep,{children:(0,pc.jsx)("div",{className:"container",children:(0,pc.jsx)(tp,{initial:{y:50,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8},children:"Live Temple Darshan"})})}),(0,pc.jsx)(np,{children:(0,pc.jsxs)(rp,{children:[(0,pc.jsxs)(ip,{initial:{x:-50,opacity:0},animate:{x:0,opacity:1},transition:{duration:.8},children:[(0,pc.jsx)(ap,{}),(0,pc.jsxs)(op,{children:[(0,pc.jsx)(sp,{children:a[e].name}),(0,pc.jsxs)(lp,{children:["\ud83d\udc65 ",a[e].viewers.toLocaleString()," viewers watching"]}),(0,pc.jsx)("p",{style:{color:"#666",lineHeight:1.6},children:"Experience the divine presence and sacred atmosphere of this holy temple. Join thousands of devotees in this spiritual journey from the comfort of your home."})]})]}),(0,pc.jsxs)(cp,{initial:{x:50,opacity:0},animate:{x:0,opacity:1},transition:{duration:.8,delay:.2},children:[(0,pc.jsxs)(dp,{children:[(0,pc.jsx)(up,{children:"Available Temples"}),a.map(((t,r)=>(0,pc.jsxs)(pp,{className:e===r?"active":"",onClick:()=>n(r),whileHover:{scale:1.02},whileTap:{scale:.98},children:[(0,pc.jsx)(hp,{active:e===r,children:t.icon}),(0,pc.jsxs)(fp,{children:[(0,pc.jsx)(mp,{children:t.name}),(0,pc.jsx)(gp,{children:t.status})]})]},t.id)))]}),(0,pc.jsxs)(vp,{children:[(0,pc.jsx)(up,{children:"Live Chat"}),(0,pc.jsx)(bp,{children:[{user:"Devotee123",message:"Har Har Mahadev! \ud83d\ude4f"},{user:"Spiritual_Soul",message:"Such peaceful darshan, feeling blessed"},{user:"PrayerWarrior",message:"Om Namah Shivaya"},{user:"BlessedOne",message:"Thank you for this beautiful service \ud83c\udf38"},{user:"DevoteeHeart",message:"Jai Jagannath! \ud83d\udea9"}].map(((e,t)=>(0,pc.jsxs)(xp,{children:[(0,pc.jsxs)(yp,{children:[e.user,":"]}),(0,pc.jsx)(wp,{children:e.message})]},t)))}),(0,pc.jsx)("form",{onSubmit:e=>{e.preventDefault(),r.trim()&&(console.log("Chat message:",r),i(""))},children:(0,pc.jsx)(Sp,{type:"text",value:r,onChange:e=>i(e.target.value),placeholder:"Share your prayers and blessings..."})})]})]})]})})]})},jp=n.p+"static/media/footer_01.6263d8db9275dca79982.png",Ep=n.p+"static/media/footer_02.e3666e343f6928a3ee5a.png",Pp=n.p+"static/media/testimonial_01.ffd5f5f068b6827eadb2.png",Cp=cn.footer`
  background-image: url(${Pp});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  color: #EDEDED;
  padding: 0;
  overflow: hidden;
  min-height: 600px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.82);
    z-index: 1;
  }
`,Ap=cn.div`
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 60px 0;
`,Tp=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 80px;
`,_p=cn.div`
  display: flex;
  align-items: flex-start;
  gap: 40px;
`,Rp=cn.h2`
  font-family: 'Poppins', sans-serif;
  font-weight: 700;
  font-size: 2.5rem;
  color: #FFFFFF;
  margin: 0;
  
  span {
    color: #F59E0B;
  }
`,zp=cn.p`
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  font-size: 1rem;
  color: #F3F4F6;
  max-width: 280px;
  line-height: 1.5;
  margin: 0;
`,Mp=cn.div`
  text-align: right;
`,Dp=cn.h3`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1.2rem;
  color: #FFFFFF;
  margin-bottom: 20px;
`,Fp=cn.form`
  display: flex;
  align-items: center;
  gap: 15px;
`,Ip=cn.input`
  padding: 15px 20px;
  border-radius: 30px;
  border: none;
  width: 300px;
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  background-color: #FFFFFF;
  color: #333;

  &::placeholder {
    color: #999;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #F59E0B;
  }
`,Np=cn.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF6A00, #FF8C00);
  border: none;
  color: white;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 15px rgba(255, 106, 0, 0.3);
  }
`,Lp=cn.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 60px;
  margin-bottom: 80px;
`,Bp=cn.div``,$p=cn.h3`
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1.2rem;
  color: #FFFFFF;
  margin-bottom: 20px;
`,Op=cn.a`
  display: block;
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  font-size: 1rem;
  color: #F3F4F6;
  margin-bottom: 12px;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #F59E0B;
  }
`,Vp=cn.div`
  background: transparent;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding-top: 0;
  position: relative;
  z-index: 4;
  box-sizing: border-box;
  width: 100%;
  border-top: 1px solid rgba(255,255,255,0.2);
  margin-top: 0;

  @media (max-width: 700px) {
    flex-wrap: wrap;
    gap: 12px;
    padding: 20px 0 0 0;
  }
`,Hp=cn.span`
  font-family: 'Inter', 'Roboto', 'Poppins', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #f3f4f6;
  margin: 0 12px;
  letter-spacing: 0.01em;
  white-space: nowrap;
  transition: color 0.2s;
  cursor: pointer;

  &:hover {
    color: #f59e0b;
  }

  @media (max-width: 700px) {
    font-size: 14px;
    margin: 0 6px;
  }
`,Up=cn.img`
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200px;
  z-index: 3;
  opacity: 0.8;

  @media (max-width: 768px) {
    display: none;
  }
`,Wp=cn.img`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 300px;
  z-index: 3;
  opacity: 0.8;

  @media (max-width: 768px) {
    display: none;
  }
`,Gp=()=>(0,pc.jsxs)(Cp,{children:[(0,pc.jsx)(Up,{src:Ep,alt:"Small Temple Illustration"}),(0,pc.jsx)(Wp,{src:jp,alt:"Big Temple Illustration"}),(0,pc.jsxs)(Ap,{children:[(0,pc.jsxs)(Tp,{children:[(0,pc.jsxs)(_p,{children:[(0,pc.jsxs)(Rp,{children:["TEMPLE",(0,pc.jsx)("span",{children:"NAME"})]}),(0,pc.jsx)(zp,{children:"Because we take you to the most peaceful and divine places."})]}),(0,pc.jsxs)(Mp,{children:[(0,pc.jsx)(Dp,{children:"Get Updates"}),(0,pc.jsxs)(Fp,{children:[(0,pc.jsx)(Ip,{type:"email",placeholder:"Enter your email..."}),(0,pc.jsx)(Np,{type:"submit",children:"\u2192"})]})]})]}),(0,pc.jsxs)(Lp,{children:[(0,pc.jsxs)(Bp,{children:[(0,pc.jsx)($p,{children:"Resources"}),(0,pc.jsx)(Op,{href:"#",children:"Why Temple?"}),(0,pc.jsx)(Op,{href:"#",children:"Articles"}),(0,pc.jsx)(Op,{href:"#",children:"Shop"}),(0,pc.jsx)(Op,{href:"#",children:"Bookings"})]}),(0,pc.jsxs)(Bp,{children:[(0,pc.jsx)($p,{children:"Company"}),(0,pc.jsx)(Op,{href:"#",children:"About us"}),(0,pc.jsx)(Op,{href:"#",children:"Gallery"}),(0,pc.jsx)(Op,{href:"#",children:"Temple List"}),(0,pc.jsx)(Op,{href:"#",children:"Contact Us"})]}),(0,pc.jsxs)(Bp,{children:[(0,pc.jsx)($p,{children:"Get latens"}),(0,pc.jsx)(Op,{href:"#",children:"Facebook"}),(0,pc.jsx)(Op,{href:"#",children:"Twitter"}),(0,pc.jsx)(Op,{href:"#",children:"LinkedIn"}),(0,pc.jsx)(Op,{href:"#",children:"YouTube"})]}),(0,pc.jsxs)(Bp,{children:[(0,pc.jsx)($p,{children:"Social"}),(0,pc.jsx)(Op,{href:"#",children:"Facebook"}),(0,pc.jsx)(Op,{href:"#",children:"Twitter"}),(0,pc.jsx)(Op,{href:"#",children:"LinkedIn"}),(0,pc.jsx)(Op,{href:"#",children:"YouTube"})]})]}),(0,pc.jsxs)(Vp,{children:[(0,pc.jsx)(Hp,{children:"\xa9 2024 Temple"}),(0,pc.jsx)(Hp,{children:"Support"}),(0,pc.jsx)(Hp,{children:"Privacy Policy"}),(0,pc.jsx)(Hp,{children:"Terms of Use"}),(0,pc.jsx)(Hp,{children:"Cookie Policy"}),(0,pc.jsx)(Hp,{children:"Cookie Policy"})]})]})]}),Yp=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return t.filter(((e,t,n)=>Boolean(e)&&""!==e.trim()&&n.indexOf(e)===t)).join(" ").trim()};var qp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Kp=(0,t.forwardRef)(((e,n)=>{let{color:r="currentColor",size:i=24,strokeWidth:a=2,absoluteStrokeWidth:o,className:s="",children:l,iconNode:c,...d}=e;return(0,t.createElement)("svg",{ref:n,...qp,width:i,height:i,stroke:r,strokeWidth:o?24*Number(a)/Number(i):a,className:Yp("lucide",s),...d},[...c.map((e=>{let[n,r]=e;return(0,t.createElement)(n,r)})),...Array.isArray(l)?l:[l]])})),Qp=(e,n)=>{const r=(0,t.forwardRef)(((r,i)=>{let{className:a,...o}=r;return(0,t.createElement)(Kp,{ref:i,iconNode:n,className:Yp(`lucide-${s=e,s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,a),...o});var s}));return r.displayName=`${e}`,r},Xp=Qp("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]),Jp=Qp("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]),Zp=Qp("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]),eh=Qp("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),th=n.p+"static/media/durgaMaa.739515de657cb8474fa8.png",nh=n.p+"static/media/Ganesh.622fc26788fab3632248.png",rh=n.p+"static/media/LordShiva.9704926990ce96e390bd.png",ih=ln`
  from {
    opacity: 0;
    transform: translate3d(0, 60px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,ah=ln`
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
`,oh=ln`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`,sh=ln`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`,lh=cn.div`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
`,ch=cn.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateX(${e=>e.active?"0":"100%"});
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  background-image: url(${e=>e.img});
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  animation: ${e=>e.active?Ut`gradientShift 8s ease infinite`:"none"};

  @keyframes gradientShift {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`,dh=cn.div`
  max-width: 1200px;
  padding: 0.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  z-index: 2;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
`,uh=cn.div`
  color: white;
  animation: ${e=>e.active?ih:"none"} 1s ease-out 0.3s
    both;
`,ph=cn.h1`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  margin-bottom: 1.5rem;
  background: linear-gradient(45deg, #fff, rgb(255, 153, 51));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
  animation: ${e=>e.active?ih:"none"} 1s ease-out 0.5s
    both;
`,hh=cn.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
  animation: ${e=>e.active?ih:"none"} 1s ease-out 0.7s
    both;
`,fh=cn.div`
  display: flex;
  gap: 1rem;
  animation: ${e=>e.active?ih:"none"} 1s ease-out 0.9s
    both;

  @media (max-width: 768px) {
    justify-content: center;
  }
`,mh=cn.button`
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(255, 107, 107, 0.4);
    animation: ${sh} 2s infinite;
  }
`,gh=cn.button`
  background: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-2px);
  }
`,vh=cn.div`
  position: relative;
  animation: ${e=>e.active?ah:"none"} 1s ease-out 0.2s
    both;
`,bh=cn.div`
  opacity: 0.3;
  width: ${e=>e.size||"300px"};
  height: ${e=>e.size||"300px"};
  background: ${e=>e.bg||"linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))"};
  border-radius: 50%;
  position: absolute;
  top: ${e=>e.top||"50%"};
  left: ${e=>e.left||"50%"};
  transform: translate(-50%, -50%);
  animation: ${oh} ${e=>e.duration||"6s"} ease-in-out infinite;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  z-index: ${e=>e.zIndex||1};

  &::before {
    content: "";
    position: absolute;
    top: 20%;
    left: 20%;
    width: 60%;
    height: 60%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.2) 0%,
      transparent 70%
    );
    border-radius: 50%;
  }
`,xh=cn.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
  align-items: center;
  z-index: 10;
`,yh=cn.button`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(1.1);
  }
`,wh=cn.div`
  display: flex;
  gap: 0.5rem;
  margin: 0 1rem;
`,Sh=cn.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.active?"white":"rgba(255, 255, 255, 0.3)"};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.7);
    transform: scale(1.2);
  }
`,kh=cn.div`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 4px;
  background: linear-gradient(90deg, #ff6b6b, #ee5a24);
  width: ${e=>e.progress}%;
  transition: width 0.1s linear;
  z-index: 10;
`,jh=[{id:1,title:"Maa Durga\u2019s Blessings for All",subtitle:"She rises with strength, protects with grace, The divine energy in every time and space.",gradient:"linear-gradient(135deg, #DC143C 0%, #FF8C00 100%)",cta1:"Get Started",cta2:"Watch Demo",img:th},{id:2,title:"Divine Beginnings with Lord Ganesha",subtitle:"Seek blessings under the sacred shade,Where wisdom and new journeys are made.",gradient:"linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",cta1:"Explore",cta2:"More",img:nh},{id:3,title:"Ganesh Chaturthi Celebrations Begin",subtitle:"In the heart of nature, Bappa arrives with grace,Let wisdom and joy fill every sacred space.",gradient:"linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",cta1:"Start Free Trial",cta2:"View Pricing",img:rh}];function Eh(){const[e,n]=(0,t.useState)(0),[r,i]=(0,t.useState)(0),[a,o]=(0,t.useState)(!0);(0,t.useEffect)((()=>{if(!a)return;const e=setInterval((()=>{i((e=>e>=100?(n((e=>(e+1)%jh.length)),0):e+.5))}),50);return()=>clearInterval(e)}),[a]);return(0,pc.jsxs)(lh,{onMouseEnter:()=>o(!1),onMouseLeave:()=>o(!0),children:[jh.map(((t,n)=>(0,pc.jsx)(ch,{active:n===e,gradient:t.gradient,img:t.img,children:(0,pc.jsxs)(dh,{children:[(0,pc.jsxs)(uh,{active:n===e,children:[(0,pc.jsx)(ph,{active:n===e,children:t.title}),(0,pc.jsx)(hh,{active:n===e,children:t.subtitle}),(0,pc.jsxs)(fh,{active:n===e,children:[(0,pc.jsxs)(mh,{children:[t.cta1,(0,pc.jsx)(Xp,{size:20})]}),(0,pc.jsxs)(gh,{children:[(0,pc.jsx)(Jp,{size:20}),t.cta2]})]})]}),(0,pc.jsxs)(vh,{active:n===e,children:[(0,pc.jsx)(bh,{size:"400px",duration:"8s",zIndex:1}),(0,pc.jsx)(bh,{size:"200px",top:"30%",left:"70%",duration:"6s",bg:"linear-gradient(45deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))",zIndex:2}),(0,pc.jsx)(bh,{size:"120px",top:"70%",left:"20%",duration:"4s",bg:"linear-gradient(45deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))",zIndex:3})]})]})},t.id))),(0,pc.jsxs)(xh,{children:[(0,pc.jsx)(yh,{onClick:()=>{n((e=>(e-1+jh.length)%jh.length)),i(0)},children:(0,pc.jsx)(Zp,{size:24})}),(0,pc.jsx)(wh,{children:jh.map(((t,r)=>(0,pc.jsx)(Sh,{active:r===e,onClick:()=>(e=>{n(e),i(0)})(r)},r)))}),(0,pc.jsx)(yh,{onClick:()=>{n((e=>(e+1)%jh.length)),i(0)},children:(0,pc.jsx)(eh,{size:24})})]}),(0,pc.jsx)(kh,{progress:r})]})}const Ph=cn.section`
  padding: 2.5rem 0;
  background: url('https://ayodhyadarshanam.com/static/media/SubHeroBg.eefb8ef14f7af1951305.png');
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
        circle at 20% 80%,
        rgba(255, 153, 51, 0.05),
        transparent 50%
      ),
      radial-gradient(
        circle at 80% 20%,
        rgba(218, 165, 32, 0.05),
        transparent 50%
      );
  }
`,Ch=cn.div`
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
`,Ah=cn(ic.h2)`
  font-size: 4rem;
  font-weight: 900;
  background: #ab353d;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.5rem;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 4px;
    background: ${e=>e.theme.colors.gradient.primary};
    border-radius: 2px;
  }

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    font-size: 2.5rem;
  }
`,Th=cn(ic.p)`
  font-size: 1.3rem;
  color: ${e=>e.theme.colors.darkGray};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`,_h=cn.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 2;

  @media (max-width: ${e=>e.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`,Rh=cn(ic.div)`
  background: ${e=>e.theme.colors.white};
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  border: 1px solid #eee;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`,zh=cn.div`
  height: 200px;
  position: relative;
  overflow: hidden;
`,Mh=cn.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,Dh=cn.div`
  padding: 1.5rem;
`,Fh=cn.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${e=>e.theme.colors.text};
  margin-bottom: 0.5rem;
`,Ih=cn.p`
  color: ${e=>e.theme.colors.primary};
  margin-bottom: 1rem;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
`,Nh=cn.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
  gap: 0.4rem;
`,Lh=cn.span`
  color: ${e=>e.theme.colors.darkGray};
  font-size: 0.9rem;
`,Bh=cn.span`
  color: ${e=>e.theme.colors.text};
  font-weight: 500;
  font-size: 0.9rem;
`,$h=cn.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`,Oh=cn(ic.button)`
  flex: 1;
  padding: 0.8rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  background: transparent;
  color: ${e=>e.theme.colors.primary};
  border: 1px solid ${e=>e.theme.colors.primary};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: rgba(255, 153, 51, 0.1);
  }
`,Vh=cn(ic.button)`
  flex: 1;
  padding: 0.8rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  background: ${e=>e.theme.colors.primary};
  color: white;
  border: none;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: ${e=>e.theme.colors.primaryDark};
    transform: translateY(-2px);
  }
`,Hh=()=>{const e=J(),t={hidden:{y:20,opacity:0},visible:{y:0,opacity:1,transition:{duration:.5}}};return(0,pc.jsx)(Ph,{children:(0,pc.jsxs)("div",{className:"container",children:[(0,pc.jsxs)(Ch,{children:[(0,pc.jsx)(Ah,{initial:{y:50,opacity:0},whileInView:{y:0,opacity:1},transition:{duration:.8},viewport:{once:!0},children:"Sacred Temples"}),(0,pc.jsx)(Th,{initial:{y:30,opacity:0},whileInView:{y:0,opacity:1},transition:{duration:.8,delay:.2},viewport:{once:!0},children:"Discover India's most revered temples and plan your visit"})]}),(0,pc.jsx)(ic.div,{variants:{hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.1}}},initial:"hidden",whileInView:"visible",viewport:{once:!0},children:(0,pc.jsx)(_h,{children:[{id:1,name:"Kashi Vishwanath Temple",location:"Varanasi, Uttar Pradesh",deity:"Lord Shiva",timings:"5AM-11AM, 4PM-9PM",image:"https://i.pinimg.com/736x/9e/90/70/9e90707222c55c19f922ff7097c5975d.jpg"},{id:2,name:"Jagannath Temple",location:"Puri, Odisha",deity:"Lord Jagannath",timings:"6AM-9PM",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s"},{id:3,name:"Meenakshi Temple",location:"Madurai, Tamil Nadu",deity:"Goddess Meenakshi",timings:"5AM-12:30PM, 4PM-9:30PM",image:"https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"},{id:4,name:"Tirupati Balaji Temple",location:"Andhra Pradesh",deity:"Lord Venkateswara",timings:"3AM-11:30PM",image:"https://www.pilgrimagetour.in/blog/wp-content/uploads/2023/09/How-to-Reach-Tirupati-Balaji-Temple.jpg"},{id:5,name:"Somnath Temple",location:"Gujarat",deity:"Lord Shiva",timings:"6AM-10PM",image:"https://c9admin.cottage9.com/uploads/5839/somnath-temple.jpg"},{id:6,name:"Golden Temple",location:"Amritsar, Punjab",deity:"Guru Granth Sahib",timings:"Open 24 Hours",image:"https://static.toiimg.com/photo/61820954.cms"}].map((n=>(0,pc.jsxs)(Rh,{variants:t,whileHover:{y:-5},children:[(0,pc.jsx)(zh,{children:(0,pc.jsx)(Mh,{src:n.image,alt:n.name})}),(0,pc.jsxs)(Dh,{children:[(0,pc.jsx)(Fh,{children:n.name}),(0,pc.jsxs)(Ih,{children:["\ud83d\udccd ",n.location]}),(0,pc.jsxs)(Nh,{children:[(0,pc.jsx)("span",{role:"img","aria-label":"Om",children:"\ud83d\udd49\ufe0f"}),(0,pc.jsx)(Lh,{children:"Deity:"}),(0,pc.jsx)(Bh,{children:n.deity})]}),(0,pc.jsxs)(Nh,{children:[(0,pc.jsx)("span",{role:"img","aria-label":"Clock",children:"\ud83d\udd52"}),(0,pc.jsx)(Lh,{children:"Timings:"}),(0,pc.jsx)(Bh,{children:n.timings})]}),(0,pc.jsxs)($h,{children:[(0,pc.jsx)(Oh,{whileHover:{scale:1.02},whileTap:{scale:.98},children:"View Details"}),(0,pc.jsx)(Vh,{onClick:()=>{return t=n.id,void e("/book-seva",{state:{templeId:t}});var t},whileHover:{scale:1.02},whileTap:{scale:.98},children:"Book Seva"})]})]})]},n.id)))})})]})})},Uh=cn.section`
  width: 100%;
  height: 88vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-image: url(${Pp});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 153, 51, 0.3), rgba(255, 193, 7, 0.2));
    z-index: 1;
  }
`,Wh=cn.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  text-align: center;
`,Gh=cn(ic.h2)`
  font-family: 'Lora', serif;
  font-size: 3.5rem;
  font-weight: bold;
  color: white;
  margin-bottom: 0.5rem;
  text-align: center;
  
  &::after {
    content: '';
    display: block;
    width: 100px;
    height: 2px;
    background: white;
    margin: 1rem auto;
  }
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`,Yh=cn(ic.p)`
  font-family: 'Inter', sans-serif;
  font-size: 1.2rem;
  color: white;
  margin-bottom: 3rem;
  line-height: 1.6;
  opacity: 0.9;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`,qh=cn.div`
  position: relative;
  width: 100%;
  max-width: 800px;
  height: 380px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
`,Kh=cn(ic.div)`
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  color: white;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`,Qh=cn.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`,Xh=cn.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1rem;
`,Jh=cn.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff9933, #ffcc33);
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  color: white;
  
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
    font-size: 1.8rem;
  }
`,Zh=cn.h4`
  font-family: 'Inter', sans-serif;
  font-weight: bold;
  font-size: 1.3rem;
  margin-bottom: 0.25rem;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`,ef=cn.p`
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  opacity: 0.7;
  
  @media (max-width: 768px) {
    font-size: 0.85rem;
  }
`,tf=cn.div`
  display: flex;
  justify-content: center;
  margin: 0.5rem 0;
`,nf=cn.div`
  text-align: center;
  
  .stars {
    color: white;
    font-size: 1.5rem;
    margin-bottom: 0.25rem;
  }
  
  .label {
    font-family: 'Inter', sans-serif;
    font-size: 0.85rem;
    opacity: 0.8;
  }
`,rf=cn.p`
  font-family: 'Inter', sans-serif;
  line-height: 1.7;
  font-size: 1rem;
  font-style: italic;
  max-width: 600px;
  margin: 0.5rem 0;
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    font-size: 0.95rem;
    line-height: 1.6;
    padding: 0;
  }
`,af=cn.div`
  position: absolute;
  width: calc(100% - 40px);
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
  z-index: 10;
  
  @media (min-width: 768px) {
    width: calc(100% - 100px);
    left: 50px;
  }
`,of=cn.button`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: #ffc464ff;
  border: 2px solid white;
  color: white;
  font-size: 1.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  pointer-events: auto;
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  
  &:hover {
    background: #ff8c1a;
    transform: scale(1.1);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }
`,sf=()=>{const[e,n]=(0,t.useState)(0),r=[{id:1,name:"Priya Sharma",location:"Mumbai, India",text:"The live darshan feature is absolutely amazing! I could participate in the morning aarti at Tirupati from my home. The video quality is excellent and the experience felt so divine.",avatar:"PS"},{id:2,name:"Rajesh Kumar",location:"Delhi, India",text:"Booking puja online was so convenient. The priests performed the ritual with complete devotion and I received the prasad within 3 days. Highly recommended service!",avatar:"RK"},{id:3,name:"Meera Patel",location:"Ahmedabad, Gujarat",text:"The bhajan collection is soul-stirring. I listen to them during my daily prayers and meditation. The quality of audio and the selection of bhajans is outstanding.",avatar:"MP"},{id:4,name:"Suresh Reddy",location:"Hyderabad, Telangana",text:"As someone living abroad, this platform helps me stay connected to my roots. The astrology consultation was very insightful and accurate. Thank you for this wonderful service.",avatar:"SR"},{id:5,name:"Kavita Singh",location:"Jaipur, Rajasthan",text:"The prasad delivery service is exceptional. Everything was packed beautifully and reached in perfect condition. It truly felt like receiving blessings directly from the temple.",avatar:"KS"},{id:6,name:"Amit Gupta",location:"Kolkata, West Bengal",text:"The spiritual blogs section is very informative. I've learned so much about different festivals and their significance. The content is well-researched and beautifully written.",avatar:"AG"}];(0,t.useEffect)((()=>{const e=setInterval((()=>{n((e=>(e+1)%r.length))}),4e3);return()=>clearInterval(e)}),[r.length]);return(0,pc.jsx)(Uh,{children:(0,pc.jsxs)(Wh,{children:[(0,pc.jsx)(Gh,{initial:{y:50,opacity:0},whileInView:{y:0,opacity:1},transition:{duration:.8},viewport:{once:!0},children:"What Our Devotees Say"}),(0,pc.jsx)(Yh,{initial:{y:30,opacity:0},whileInView:{y:0,opacity:1},transition:{duration:.8,delay:.2},viewport:{once:!0},children:"Hear from our users about their spiritual experiences and how our platform has enriched their lives"}),(0,pc.jsx)(qh,{children:(0,pc.jsx)(uc,{mode:"wait",children:(0,pc.jsx)(Kh,{variants:{enter:{x:300,opacity:0},center:{zIndex:1,x:0,opacity:1},exit:{zIndex:0,x:-300,opacity:0}},initial:"enter",animate:"center",exit:"exit",transition:{x:{type:"spring",stiffness:300,damping:30},opacity:{duration:.2}},children:(0,pc.jsxs)(Qh,{children:[(0,pc.jsxs)(Xh,{children:[(0,pc.jsx)(Jh,{children:r[e].avatar}),(0,pc.jsx)(Zh,{children:r[e].name}),(0,pc.jsx)(ef,{children:r[e].location})]}),(0,pc.jsx)(tf,{children:(0,pc.jsxs)(nf,{children:[(0,pc.jsx)("div",{className:"stars",children:"\u2605\u2605\u2605\u2605\u2605"}),(0,pc.jsx)("div",{className:"label",children:"Rating"})]})}),(0,pc.jsx)(rf,{children:r[e].text})]})},e)})}),(0,pc.jsxs)(af,{children:[(0,pc.jsx)(of,{onClick:()=>{n((e=>(e-1+r.length)%r.length))},children:"\u2190"}),(0,pc.jsx)(of,{onClick:()=>{n((e=>(e+1)%r.length))},children:"\u2192"})]})]})})},lf=cn.section`
  padding: 4.5rem 0 3.5rem 0;
  background: #fff;
  text-align: center;
`,cf=cn.h2`
  font-size: 3.2rem;
  font-weight: 1000;
  color: #111;
  margin-bottom: 1.1rem;
  letter-spacing: -1px;
  line-height: 1.12;
  text-align: center;
`,df=cn.p`
  font-size: 1.22rem;
  color: #444;
  margin-bottom: 3.2rem;
  font-weight: 400;
`,uf=cn.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.2rem 3.8rem;
  max-width: 1100px;
  margin: 0 auto;
`,pf=cn.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 1.1rem;
`,hf=cn.div`
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  font-size: 2.1rem;
  background: ${e=>{let{color:t}=e;return t||"#F4A300"}};
  color: #fff;
  margin-bottom: 0.2rem;
`,ff=cn.h3`
  font-size: 1.45rem;
  font-weight: 950;
  color: #111;
  margin-bottom: 0;
  margin-top: 0;
`,mf=cn.p`
  font-size: 1.04rem;
  color: #444;
  line-height: 1.6;
  font-weight: 500;
  margin: 0;
  margin-top: 0;
`,gf=[{icon:"\ud83d\uded5",color:"#F4A300",title:"Digital Temple",desc:"Carry your temple in your pocket and feel the divine presence anytime, anywhere."},{icon:"\ud83d\udcc5",color:"#E86A33",title:"Puja Booking",desc:"Book sevas and rituals online with ease and personalized Sankalp details."},{icon:"\ud83d\udcb0",color:"#A259FF",title:"Easy Donations",desc:"Offer your support securely and receive instant digital receipts."},{icon:"\ud83d\udce9",color:"#2EC4B6",title:"Devotee Connect",desc:"Send blessings, aarti timings, and festival updates directly to devotees."},{icon:"\ud83d\udd14",color:"#FFB703",title:"Ritual Alerts",desc:"Get reminders for aartis, fasts, and sacred festivals every day."},{icon:"\ud83c\udf38",color:"#FF6F61",title:"Virtual Seva",desc:"Light a diya, offer flowers, and stay connected with devotion from anywhere."}],vf=()=>(0,pc.jsxs)(lf,{children:[(0,pc.jsx)(cf,{children:"One App for all your devotional needs"}),(0,pc.jsx)(df,{children:"Sri Mandir brings these amazing features for you, get these features for free and start your devotional journey now."}),(0,pc.jsx)(uf,{children:gf.map(((e,t)=>(0,pc.jsxs)(pf,{children:[(0,pc.jsx)(hf,{color:e.color,children:e.icon}),(0,pc.jsx)(ff,{children:e.title}),(0,pc.jsx)(mf,{children:e.desc})]},t)))})]}),bf=cn.section`
  padding: 4rem 0;
  background: #fff;
`,xf=cn.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`,yf=cn.div`
  text-align: center;
  margin-bottom: 3rem;
`,wf=cn.h2`
  font-size: 2.5rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 1rem;
`,Sf=cn.p`
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`,kf=cn.a`
  color: #FF6B35;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.3s ease;

  &:hover {
    color: #E55A2B;
  }
`,jf=cn.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Ef=cn.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
`,Pf=cn.div`
  width: 100%;
  height: 180px;
  background: ${e=>{let{bgColor:t}=e;return t}};
  background-image: ${e=>{let{imageUrl:t}=e;return t?`url(${t})`:"none"}};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #fff;
`,Cf=cn.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`,Af=cn.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #111;
  margin-bottom: 0.8rem;
`,Tf=cn.p`
  font-size: 0.95rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.2rem;
  flex: 1;
`,_f=cn.a`
  color: #FF6B35;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: color 0.3s ease;

  &:hover {
    color: #E55A2B;
    text-decoration: underline;
  }
`,Rf=[{id:1,title:"Aarti",description:"Find the lyrics and significance of popular Aartis to enrich your daily worship rituals.",imageUrl:"https://localnation.co.in/cdn/shop/products/YW2t9tqdzm.jpg?v=1665294178",bgColor:"#FF9933",link:"/aarti"},{id:2,title:"Chalisa",description:"Read powerful Chalisas dedicated to various deities. Chant to seek blessings and divine grace.",imageUrl:"https://img.freepik.com/free-photo/view-ancient-scroll-writing-documenting-history_23-2151751702.jpg?semt=ais_hybrid&w=740",bgColor:"#E86A33",link:"/chalisa"},{id:3,title:"Mantra",description:"Discover potent Vedic mantras to bring peace, focus, and spiritual strength into your life.",imageUrl:"https://moditoys.com/cdn/shop/articles/The-Power-of-Chanting-Vedic-Mantras-Explained.jpg?v=1739479315",bgColor:"#3B5998",link:"/mantra"},{id:4,title:"Blogs",description:"Read inspiring devotional blogs on fasting tips, festivals, Vedic stories, and spiritual journeys.",imageUrl:"https://img.freepik.com/premium-vector/blog-icons-design_18591-34330.jpg",bgColor:"#6C5CE7",link:"/blogs"}],zf=()=>(0,pc.jsx)(bf,{children:(0,pc.jsxs)(xf,{children:[(0,pc.jsxs)(yf,{children:[(0,pc.jsx)(wf,{children:"Discover Devotional Wisdom from Sanatan Dharma"}),(0,pc.jsx)(Sf,{children:"Explore enlightening articles on festivals, fasts, mantras, rituals, and holistic living \u2014 rooted in the timeless teachings of Sanatan Dharma."}),(0,pc.jsx)(kf,{href:"/blogs",children:"Explore All Articles \u2192"})]}),(0,pc.jsx)(jf,{children:Rf.map((e=>(0,pc.jsxs)(Ef,{children:[(0,pc.jsx)(Pf,{bgColor:e.bgColor,imageUrl:e.imageUrl}),(0,pc.jsxs)(Cf,{children:[(0,pc.jsx)(Af,{children:e.title}),(0,pc.jsx)(Tf,{children:e.description}),(0,pc.jsx)(_f,{href:e.link,children:"Read All \u2192"})]})]},e.id)))})]})}),Mf=n.p+"static/media/temple_01.26ee47d4a835c489540c.png",Df=n.p+"static/media/temple_02.c2d2228aa99ba4a8735a.png",Ff=n.p+"static/media/temple_03.79b60c1f5f18af2e7eb1.png",If=n.p+"static/media/temple_04.a61ec1a102477b7c71f2.png",Nf=cn.section`
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #fff;
`,Lf=cn.div`
  /* position: absolute; */
  position: relative;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
`,Bf=cn.div`
  height: 100vh;
  width: 100%;
  background-image: ${e=>{let{imageUrl:t}=e;return`url(${t})`}};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-position-y: 30%;
`,$f=cn.h2`
  font-family: "Playfair Display", serif;
  font-weight: 700;
  font-size: 36px;
  line-height: 44px;
  color: #000000;
  margin-bottom: 16px;
`,Of=cn.button`
  background: #ebcf89;
  color: #333333;
  border: none;
  border-radius: 9999px;
  padding: 12px 28px;
  font-family: "Inter", sans-serif;
  font-weight: 600;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #d4b876;
    transform: scale(1.02);
  }
`,Vf=cn.section`
  background: #fff;
  padding: 60px 0;
  display: flex;
  justify-content: center;
`,Hf=cn.div`
  max-width: 1140px;
  width: 100%;
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 48px;
  align-items: center;
  padding: 0 32px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`,Uf=cn.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`,Wf=cn.h2`
  font-family: "Lora", serif;
  font-weight: 500;
  font-size: 40px;
  line-height: 48px;
  color: #2d253f;
  margin-bottom: 2rem;
`,Gf=cn.p`
  font-family: "Lora", serif;
  font-weight: 400;
  font-size: 22px;
  line-height: 34px;
  color: rgb(67, 63, 76);
  margin-bottom: 1.5rem;
  text-align: left;
  &:last-child {
    margin-bottom: 0;
  }
`,Yf=cn.img`
  width: 100%;
  border-radius: 20px;
  object-fit: cover;
  max-height: 420px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
`,qf=cn.div`
  position: absolute;
  top: 65%;
  right: 6%;
  transform: translateY(-50%);
  background: #ffffff;
  border-radius: 20px;
  padding: 40px;
  width: 480px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  z-index: 10;
`,Kf=cn.div`
  position: absolute;
  top: 10%;
  left: 8%;
  background: #ffffff;
  border-radius: 20px;
  padding: 40px;
  width: 480px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  z-index: 10;
`,Qf=cn.div`
  position: absolute;
  top: 48%;
  right: 4%;
  background: #ffffff;
  border-radius: 20px;
  padding: 40px;
  width: 480px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  z-index: 10;
`,Xf=cn.p`
  font-family: "Lora", serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 30px;
  color: #55525a;
  margin-bottom: 28px;
`,Jf=()=>(0,pc.jsxs)(pc.Fragment,{children:[(0,pc.jsxs)(Nf,{children:[(0,pc.jsx)(Lf,{children:(0,pc.jsx)(Bf,{imageUrl:Mf})}),(0,pc.jsxs)(qf,{children:[(0,pc.jsx)($f,{children:"Science Behind Hindu Temples"}),(0,pc.jsx)(Xf,{children:"Discover the Ancient Science of Temple Architecture and Vaastu Shastras."}),(0,pc.jsx)(Of,{children:"LEARN MORE"})]})]}),(0,pc.jsx)(Vf,{children:(0,pc.jsxs)(Hf,{children:[(0,pc.jsxs)(Uf,{children:[(0,pc.jsx)(Wf,{children:"Not Anyone Can Restore Ancient Temples"}),(0,pc.jsx)(Gf,{children:"Temple architecture is an entire field of knowledge on its own and is based upon deep scientific and spiritual principles. Various texts like the Agamas and Shilpa Sastras teach the principles of temple architecture. Renovation cannot and must not be done by traditional contractors who have no regard towards the ancient texts/methodologies."}),(0,pc.jsx)(Gf,{children:"Instead, highly-qualified, trained, and established temple architects, or sthapathis as they are known, must undertake the renovation of these ancient temples so that the subtle energies do not get disturbed or ruined."}),(0,pc.jsx)(Gf,{children:"Behind Every Temple only utilizes these highly trained individuals to ensure 100% authentic renovations are done."})]}),(0,pc.jsx)(Yf,{src:Df,alt:"Ancient ruined temple"})]})}),(0,pc.jsxs)(Nf,{children:[(0,pc.jsx)(Lf,{children:(0,pc.jsx)(Bf,{imageUrl:Ff})}),(0,pc.jsxs)(Kf,{children:[(0,pc.jsx)($f,{children:"Completed Temple Renovations"}),(0,pc.jsx)(Xf,{children:"Explore some of the completed temple renovation projects!"}),(0,pc.jsx)(Of,{children:"LEARN MORE"})]})]}),(0,pc.jsxs)(Nf,{children:[(0,pc.jsx)(Lf,{children:(0,pc.jsx)(Bf,{imageUrl:If})}),(0,pc.jsxs)(Qf,{children:[(0,pc.jsx)($f,{children:"Upcoming Temple Projects"}),(0,pc.jsx)(Xf,{children:"Discover temples that are currently under restoration and how you can contribute!"}),(0,pc.jsx)(Of,{children:"LEARN MORE"})]})]})]}),Zf=cn.section`
  padding: 5rem 0 5rem 0;
  background: #fff;
`,em=cn.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
`,tm=cn.h2`
  font-family: 'Lora', serif;
  font-weight: 500;
  font-size: 44px;
  line-height: 54px;
  color: #2d253f;
  text-align: center;
  margin-bottom: 3.5rem;
`,nm=cn.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,rm=cn.div`
  background: #2d253f;
  border-radius: 24px;
  padding: 2.5rem 2rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 340px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.10);
`,im=cn.h3`
  font-family: 'Lora', serif;
  font-weight: 500;
  font-size: 36px;
  line-height: 44px;
  color: rgb(235, 207, 137);
  margin-bottom: 1.3rem;
`,am=cn.p`
  font-family: 'Lora', serif;
  font-weight: 400;
  font-size: 22px;
  line-height: 32px;
  color: rgb(217, 231, 230);
  margin-bottom: 2.2rem;
`,om=cn.button`
  background: #ebcf89;
  color: #232136;
  border: none;
  padding: 0.85rem 2.2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  margin-top: auto;
  transition: background 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 10px rgba(235, 207, 137, 0.10);
  &:hover {
    background: #ffe7a0;
    box-shadow: 0 4px 18px rgba(235, 207, 137, 0.18);
  }
`,sm=[{title:"Donate",description:"Help us directly restore ancient temples by contributing to verified projects rooted in dharma and tradition.",buttonText:"Donate Now"},{title:"Volunteer",description:"Join hands on-site or remotely\u2014assist with temple events, education, documentation, and outreach.",buttonText:"Volunteer"},{title:"Share",description:"Amplify our mission. Share stories, spread awareness, and inspire others to reconnect with Sanatan Dharma.",buttonText:"Share"}],lm=()=>(0,pc.jsx)(Zf,{children:(0,pc.jsxs)(em,{children:[(0,pc.jsx)(tm,{children:"3 Ways You Can Help Restore Temples & Protect Dharma"}),(0,pc.jsx)(nm,{children:sm.map(((e,t)=>(0,pc.jsxs)(rm,{children:[(0,pc.jsx)(im,{children:e.title}),(0,pc.jsx)(am,{children:e.description}),(0,pc.jsx)(om,{children:e.buttonText})]},e.title)))})]})}),cm=cn.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
  font-family: 'Poppins', sans-serif;
`,dm=cn(ic.button)`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 100%);
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 8px 25px rgba(234, 88, 12, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 12px 35px rgba(234, 88, 12, 0.4);
  }
`,um=cn(ic.div)`
  position: absolute;
  bottom: 80px;
  right: 0;
  width: 380px;
  height: 480px;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  border: 2px solid #FED7AA;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 85vw;
    height: 60vh;
    right: 7.5vw;
  }
`,pm=cn.div`
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 100%);
  color: white;
  padding: 0.875rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);

  h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .online-indicator {
    width: 12px;
    height: 12px;
    background: #10B981;
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.2);
  }



  .header-buttons {
    display: flex;
    gap: 0.5rem;
  }

  .header-btn {
    background: none;
    border: none;
    color: white;
    font-size: 1rem;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;

    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  }
`,hm=cn.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #FFF8F0;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #FED7AA;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: #EA580C;
    border-radius: 3px;
  }
`,fm=cn(ic.div)`
  max-width: 85%;
  padding: 0.875rem 1rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  line-height: 1.4;
  word-wrap: break-word;

  ${e=>e.isUser?"\n    background: linear-gradient(135deg, #EA580C 0%, #DC2626 100%);\n    color: white;\n    align-self: flex-end;\n    border-bottom-right-radius: 0.25rem;\n  ":"\n    background: white;\n    color: #374151;\n    align-self: flex-start;\n    border: 1px solid #FED7AA;\n    border-bottom-left-radius: 0.25rem;\n  "}

  /* Bot message formatting */
  ${e=>!e.isUser&&"\n    h1, h2, h3, h4, h5, h6 {\n      color: #EA580C;\n      margin: 0.5rem 0;\n      font-weight: 600;\n    }\n\n    h1 { font-size: 1.1rem; }\n    h2 { font-size: 1rem; }\n    h3 { font-size: 0.95rem; }\n\n    strong, b {\n      color: #EA580C;\n      font-weight: 600;\n    }\n\n    em, i {\n      color: #B45309;\n      font-style: italic;\n    }\n\n    ul, ol {\n      margin: 0.5rem 0;\n      padding-left: 1.5rem;\n    }\n\n    li {\n      margin: 0.25rem 0;\n    }\n\n    p {\n      margin: 0.5rem 0;\n    }\n\n    .highlight {\n      background: #FEF3C7;\n      padding: 0.25rem 0.5rem;\n      border-radius: 0.25rem;\n      color: #B45309;\n      font-weight: 500;\n    }\n\n    .highlight-saffron {\n      color: #FF6B35;\n      font-weight: 600;\n    }\n\n    .divider {\n      border-top: 1px solid #FED7AA;\n      margin: 0.75rem 0;\n    }\n  "}
`,mm=cn.div`
  padding: 0.875rem;
  border-top: 1px solid #FED7AA;
  background: white;
  display: flex;
  gap: 0.5rem;
  align-items: center;
`,gm=cn.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 2px solid #FED7AA;
  border-radius: 2rem;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #EA580C;
  }

  &::placeholder {
    color: #9CA3AF;
  }
`,vm=cn.button`
  background: linear-gradient(135deg, #EA580C 0%, #DC2626 100%);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1rem;

  &:hover {
    transform: scale(1.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`,bm=cn.div`
  display: flex;
  gap: 0.25rem;
  padding: 0.75rem 1rem;
  background: white;
  border: 1px solid #FED7AA;
  border-radius: 1rem;
  align-self: flex-start;
  border-bottom-left-radius: 0.25rem;

  .dot {
    width: 8px;
    height: 8px;
    background: #EA580C;
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out;

    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
  }

  @keyframes bounce {
    0%, 80%, 100% {
      transform: scale(0);
    }
    40% {
      transform: scale(1);
    }
  }
`,xm=()=>{const[e,n]=(0,t.useState)(!1),[r,i]=(0,t.useState)([{id:1,text:"Namaste! \ud83d\ude4f I'm your temple assistant. How can I help you today?",isUser:!1,timestamp:new Date}]),[a,o]=(0,t.useState)(""),[s,l]=(0,t.useState)(!1),c=(0,t.useRef)(null),d=(0,t.useRef)(null);(0,t.useEffect)((()=>{(()=>{var e;null===(e=c.current)||void 0===e||e.scrollIntoView({behavior:"smooth"})})()}),[r]),(0,t.useEffect)((()=>{e&&d.current&&d.current.focus()}),[e]);const u=async()=>{if(!a.trim()||s)return;const e={id:Date.now(),text:a.trim(),isUser:!0,timestamp:new Date};i((t=>[...t,e])),o(""),l(!0);try{const t=await fetch("https://niraj-22.app.n8n.cloud/webhook/33e18bf6-e658-434b-b53c-2993ea8151aa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:e.text})}),n=await t.json();let r;console.log("API Response:",n),"output"in n?r=n.output:"response"in n?r=n.response:"text"in n?r=n.text:"message"in n?r=n.message:(console.log("Response structure:",n),r=JSON.stringify(n));const a=(e=>{if(!e)return e;let t=e.replace(/^### (.*$)/gim,"<h3>$1</h3>").replace(/^## (.*$)/gim,"<h2>$1</h2>").replace(/^# (.*$)/gim,"<h1>$1</h1>").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/__(.*?)__/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/_(.*?)_/g,"<em>$1</em>").replace(/^\* (.*$)/gim,"<li>$1</li>").replace(/^- (.*$)/gim,"<li>$1</li>").replace(/\n\n/g,"</p><p>").replace(/\n/g,"<br>").replace(/\[(.*?)\]/g,'<span class="highlight">$1</span>').replace(/---/g,'<div class="divider"></div>');return t=t.replace(/\b(Temple|Mandir|Gurudwara|Church|Mosque)\b/gi,'<span class="highlight-saffron">$1</span>').replace(/\b(Lord|Goddess|Shiva|Vishnu|Brahma|Ganesh|Krishna|Rama|Hanuman|Durga|Lakshmi|Saraswati|Kali|Kartikeya|Ganesha|Shiv|Vishnu|Brahma|Ganesh|Krishna|Rama|Hanuman|Durga|Lakshmi|Saraswati|Kali|Kartikeya)\b/gi,'<span class="highlight-saffron">$1</span>').replace(/\b(Puja|Pooja|Aarti|Bhajan|Kirtan|Prasad|Prasadam|Darshan|Darsanam|Abhishek|Abhishekam|Havan|Yagya|Yajna|Mantra|Sloka|Stotra|Stotram)\b/gi,'<span class="highlight-saffron">$1</span>').replace(/\b(Morning|Evening|Afternoon|Night|Dawn|Dusk|Sunrise|Sunset|AM|PM|O'Clock|Hours|Minutes|Days|Weeks|Months|Years)\b/gi,'<span class="highlight-saffron">$1</span>').replace(/\b(\u20b9\d+|\d+\s*(rupees|rs|rupee)|Rs\.?\s*\d+)\b/gi,'<span class="highlight-saffron">$1</span>').replace(/\b(\d{10}|\d{3}-\d{3}-\d{4}|\+91\s*\d{10})\b/g,'<span class="highlight-saffron">$1</span>').replace(/\b(Book|Booking|Reserve|Reservation|Register|Registration|Schedule|Appointment|Visit|Attend|Participate|Join|Enroll|Sign up|Sign-up)\b/gi,'<span class="highlight-saffron">$1</span>').replace(/\b(Sacred|Divine|Holy|Blessed|Spiritual|Religious|Traditional|Ancient|Historic|Famous|Popular|Important|Special|Unique|Rare|Exclusive)\b/gi,'<span class="highlight-saffron">$1</span>'),t.includes("<h1>")||t.includes("<h2>")||t.includes("<h3>")||(t=`<p>${t}</p>`),t.includes("<li>")&&(t=t.replace(/(<li>.*<\/li>)/gs,"<ul>$1</ul>")),t})(r);console.log("Original text:",r),console.log("Formatted text:",a);const o={id:Date.now()+1,text:a||"I'm sorry, I couldn't process your request. Please try again.",isUser:!1,timestamp:new Date};i((e=>[...e,o]))}catch(t){console.error("Error sending message:",t);const e={id:Date.now()+1,text:"I'm sorry, there was an error processing your request. Please try again later.",isUser:!1,timestamp:new Date};i((t=>[...t,e]))}finally{l(!1)}};return(0,pc.jsxs)(cm,{children:[(0,pc.jsx)(uc,{children:e&&(0,pc.jsxs)(um,{initial:{opacity:0,scale:.8,y:20},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.8,y:20},transition:{duration:.3},children:[(0,pc.jsxs)(pm,{children:[(0,pc.jsxs)("h3",{children:["\ud83d\udd49\ufe0f Bhakti Assistant",(0,pc.jsx)("div",{className:"online-indicator"})]}),(0,pc.jsxs)("div",{className:"header-buttons",children:[(0,pc.jsx)("button",{className:"header-btn",onClick:()=>{i([{id:Date.now(),text:"Namaste! \ud83d\ude4f I'm your temple assistant. How can I help you today?",isUser:!1,timestamp:new Date}])},"aria-label":"Clear chat",title:"Clear chat",children:"\ud83d\uddd1\ufe0f"}),(0,pc.jsx)("button",{className:"header-btn",onClick:()=>n(!1),"aria-label":"Close chat",title:"Close chat",children:"\xd7"})]})]}),(0,pc.jsxs)(hm,{children:[(0,pc.jsxs)(uc,{children:[r.map((e=>(0,pc.jsx)(fm,{isUser:e.isUser,initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{duration:.3},children:e.isUser?e.text:(0,pc.jsx)("div",{dangerouslySetInnerHTML:{__html:e.text}})},e.id))),s&&(0,pc.jsxs)(bm,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{duration:.3},children:[(0,pc.jsx)("div",{className:"dot"}),(0,pc.jsx)("div",{className:"dot"}),(0,pc.jsx)("div",{className:"dot"})]})]}),(0,pc.jsx)("div",{ref:c})]}),(0,pc.jsxs)(mm,{children:[(0,pc.jsx)(gm,{ref:d,type:"text",placeholder:"Type your message...",value:a,onChange:e=>o(e.target.value),onKeyPress:e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),u())},disabled:s}),(0,pc.jsx)(vm,{onClick:u,disabled:!a.trim()||s,"aria-label":"Send message",children:"\u27a4"})]})]})}),(0,pc.jsx)(dm,{onClick:()=>n(!e),whileHover:{scale:1.1},whileTap:{scale:.9},"aria-label":"Open chat",children:"\ud83d\udcac"})]})},ym=cn.div`
  min-height: 100vh;
  position: relative;
`,wm=()=>(0,pc.jsxs)(ym,{children:[(0,pc.jsx)(Eh,{}),(0,pc.jsx)(Hh,{}),(0,pc.jsx)(lm,{}),(0,pc.jsx)(Jf,{}),(0,pc.jsx)(vf,{}),(0,pc.jsx)(sf,{}),(0,pc.jsx)(zf,{}),(0,pc.jsx)(xm,{})]}),Sm=cn.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #fef7e0 0%, #fff8dc 50%, #f5f5dc 100%);
  font-family: 'Georgia', serif;
  padding-top: 80px;
`,km=cn.div`
  background: linear-gradient(45deg, #8b4513 0%, #a0522d 50%, #cd853f 100%);
  color: white;
  text-align: center;
  padding: 60px 20px 40px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="lotus" patternUnits="userSpaceOnUse" width="20" height="20"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23lotus)"/></svg>');
  }

  > * {
    position: relative;
    z-index: 1;
  }
`,jm=cn(ic.h1)`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  font-family: 'Cinzel', serif;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`,Em=cn(ic.p)`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  opacity: 0.9;
`,Pm=cn(ic.p)`
  font-size: 1.1rem;
  font-style: italic;
  opacity: 0.8;
`,Cm=cn.section`
  max-width: 1200px;
  margin: -20px auto 0;
  padding: 0 20px;
  position: relative;
  z-index: 2;
`,Am=cn(ic.div)`
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  border: 4px solid #daa520;
`,Tm=cn.img`
  width: 100%;
  height: 500px;
  object-fit: cover;
  display: block;

  @media (max-width: 768px) {
    height: 300px;
  }
`,_m=cn.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
`,Rm=cn.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.active?"#daa520":"#ccc"};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #daa520;
  }
`,zm=cn.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`,Mm=cn.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`,Dm=cn.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-self: start;
  position: sticky;
  top: 100px;
`,Fm=cn(ic.section)`
  background: white;
  padding: 30px;
  margin-top: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  border-left: 5px solid #daa520;
`,Im=cn.h2`
  font-size: 1.8rem;
  color: #8b4513;
  margin-bottom: 20px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '🕉️';
    font-size: 1.2rem;
  }
`,Nm=cn.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #444;
  text-align: justify;
`,Lm=cn(ic.div)`
  background: linear-gradient(135deg, #fff 0%, #fefefe 100%);
  padding: 25px;
  margin-top: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  border: 1px solid #e0e0e0;
`,Bm=cn.h3`
  font-size: 1.4rem;
  color: #8b4513;
  margin-bottom: 15px;
  font-weight: 600;
  text-align: center;
`,$m=cn.div`
  display: grid;
  gap: 12px;
`,Om=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  background: #faf0e6;
  border-radius: 8px;
  border-left: 3px solid #daa520;
`,Vm=cn.span`
  font-weight: 600;
  color: #8b4513;
`,Hm=cn.span`
  color: #444;
  font-family: monospace;
`,Um=cn.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
`,Wm=cn.span`
  background: linear-gradient(45deg, #daa520, #b8860b);
  color: white;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
`,Gm=cn(ic.button)`
  background: linear-gradient(45deg, #ff6b35 0%, #f7931e 100%);
  color: white;
  border: none;
  padding: 15px 40px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin: 30px auto 0;
  display: block;
  box-shadow: 0 6px 20px rgba(255, 107, 53, 0.3);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4);
  }
`,Ym=cn.div`
  background: linear-gradient(135deg, #8b4513 0%, #a0522d 100%);
  color: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
`,qm=cn.div`
  margin: 10px 0;

  strong {
    display: block;
    font-size: 0.9rem;
    opacity: 0.8;
    margin-bottom: 5px;
  }

  span {
    font-size: 1.1rem;
    font-weight: 600;
  }
`,Km={1:{name:"Jagannath Temple",location:"Puri, Odisha",deity:"Lord Jagannath",timingsText:"6AM-9PM",history:"The Jagannath Temple was built by King Anantavarman Chodaganga Deva of the Eastern Ganga dynasty in the 12th century. The temple is famous for its annual Rath Yatra, or chariot festival, in which the three principal deities are pulled on huge and elaborately decorated temple cars.",significance:"The Jagannath Temple is one of the Char Dham pilgrimage sites and is considered one of the most sacred temples in Hinduism. The temple is known for its unique architecture and the annual Rath Yatra festival.",architecture:"The temple is built in the Kalinga style of architecture, with the Pancharatha (Five chariots) type consisting of two anurathas, two konakas and one ratha. The temple has four distinct sectional structures, namely - Deula, Vimana or Garba griha where the triad deities are lodged on the ratnavedi (Throne of Pearls).",timings:[{title:"Morning Opening",time:"06:00 AM - 09:00 PM"},{title:"Morning Aarti",time:"06:00 AM - 06:30 AM"},{title:"Morning Darshan",time:"06:30 AM - 12:00 PM"},{title:"Afternoon Break",time:"12:00 PM - 03:00 PM"},{title:"Evening Darshan",time:"03:00 PM - 09:00 PM"},{title:"Evening Aarti",time:"08:30 PM - 09:00 PM"}],offerings:["Prasad","Flowers","Coconut","Banana","Sweets"],freeMeals:"The temple provides free meals (Mahaprasad) to all devotees. The main meal is served from 11:00 AM to 2:00 PM daily. The temple kitchen can serve up to 100,000 people daily during peak seasons.",images:["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s","https://static.toiimg.com/photo/61820954.cms","https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"]},2:{name:"Golden Temple",location:"Amritsar, Punjab",deity:"Guru Granth Sahib",timingsText:"Open 24 Hours",history:"The Golden Temple was built by Guru Arjan Dev, the fifth Sikh Guru, in 1604. The temple was designed to be built in the center of a holy pool, which was completed by Guru Ram Das in 1577. The temple has been destroyed and rebuilt several times throughout history.",significance:"The Golden Temple is the holiest Gurdwara of Sikhism and is considered the spiritual and cultural center of the Sikh religion. It is open to people of all faiths and backgrounds, symbolizing the Sikh principle of universal brotherhood.",architecture:"The temple is built in the center of a square tank, surrounded by a walkway. The temple itself is a two-story marble structure inlaid with mother-of-pearl and decorated with gold foil. The upper floor is covered with pure gold leaf, giving it its distinctive appearance.",timings:[{title:"24 Hours Open",time:"Open All Day"},{title:"Morning Aarti",time:"04:00 AM - 05:00 AM"},{title:"Evening Aarti",time:"07:00 PM - 08:00 PM"},{title:"Langar Service",time:"24 Hours"}],offerings:["Karah Parshad","Langar","Flowers","Donations"],freeMeals:"The Golden Temple is famous for its Langar (community kitchen) which serves free meals 24 hours a day to all visitors regardless of religion, caste, or creed. The Langar serves approximately 100,000 people daily.",images:["https://static.toiimg.com/photo/61820954.cms","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s","https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"]},3:{name:"Meenakshi Temple",location:"Madurai, Tamil Nadu",deity:"Goddess Meenakshi",timingsText:"5AM-12:30PM, 4PM-9:30PM",history:"The temple was originally built by the Pandya dynasty in the 6th century CE, but was largely rebuilt and expanded during the Nayak dynasty in the 16th and 17th centuries. The temple complex is one of the largest in India.",significance:"The Meenakshi Temple is one of the most important temples in Tamil Nadu and is considered a masterpiece of Dravidian architecture. The temple is famous for its colorful gopurams (temple towers) and intricate sculptures.",architecture:"The temple complex covers 14 acres and has 14 gopurams (towers), the tallest of which is 170 feet high. The temple is built in the Dravidian style of architecture with elaborate carvings and sculptures depicting various mythological stories.",timings:[{title:"Morning Opening",time:"05:00 AM - 12:30 PM"},{title:"Morning Aarti",time:"05:00 AM - 06:00 AM"},{title:"Morning Darshan",time:"06:00 AM - 12:30 PM"},{title:"Afternoon Break",time:"12:30 PM - 04:00 PM"},{title:"Evening Opening",time:"04:00 PM - 09:30 PM"},{title:"Evening Aarti",time:"06:30 PM - 07:30 PM"}],offerings:["Flowers","Coconut","Banana","Sweets","Kumkum"],freeMeals:"The temple provides free meals to devotees during special occasions and festivals. Regular prasad distribution takes place after morning and evening aartis. During major festivals, the temple serves meals to thousands of devotees.",images:["https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg","https://static.toiimg.com/photo/61820954.cms","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s"]},4:{name:"Kedarnath Temple",location:"Uttarakhand",deity:"Lord Shiva",timingsText:"6AM-3PM, 5PM-7PM",history:"The temple was built by Adi Shankaracharya and is one of the twelve Jyotirlingas, the holiest Hindu shrines of Shiva. The temple is believed to have been built by the Pandavas and revived by Adi Shankaracharya.",significance:"Kedarnath Temple is one of the four major sites in India's Chota Char Dham pilgrimage of Northern Himalayas and is the first of the Panch Kedar pilgrimage sites. The temple is at the height of 3,583 m (11,755 ft), 223 km from Rishikesh, on the shores of Mandakini river.",architecture:"The temple is built of extremely large, evenly cut grey slabs of stones. It is of unknown date. The structure is believed to have been constructed in the 8th century CE, when Adi Shankaracharya visited. The walls are 6 feet thick and built of area stones.",timings:[{title:"Morning Opening",time:"06:00 AM - 03:00 PM"},{title:"Morning Aarti",time:"06:00 AM - 07:00 AM"},{title:"Morning Darshan",time:"07:00 AM - 03:00 PM"},{title:"Afternoon Break",time:"03:00 PM - 05:00 PM"},{title:"Evening Opening",time:"05:00 PM - 07:00 PM"},{title:"Evening Aarti",time:"06:30 PM - 07:00 PM"}],offerings:["Bilva Patra","Flowers","Milk","Honey","Ghee"],freeMeals:"Due to the remote location and harsh weather conditions, the temple provides basic meals to pilgrims during the pilgrimage season (May to November). Meals are served from 8:00 AM to 10:00 AM and 6:00 PM to 8:00 PM.",images:["https://static.toiimg.com/photo/61820954.cms","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8-agvMxTV3rSTZCB9Npd1ueYqg-qbe0bxhQ&s","https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"]},5:{name:"Tirupati Balaji",location:"Andhra Pradesh",deity:"Lord Venkateswara",timingsText:"3AM-11:30PM",history:"The temple is believed to have been built by King Thondaiman, Tamil ruler of the ancient Thondaimandalam, after he had a dream of Lord Vishnu. The temple has been patronized by various dynasties including the Pallavas, Cholas, and Vijayanagara Empire.",significance:"Tirupati Balaji Temple is the most visited temple in the world and is considered one of the most sacred pilgrimage sites in Hinduism. The temple is famous for the tradition of hair offering by devotees.",architecture:"The temple is built in Dravidian architecture and is constructed in South Indian style. The temple complex has several mandapams, shrines, and other structures. The main temple is built on the top of the seven hills.",timings:[{title:"Early Morning",time:"03:00 AM - 11:30 PM"},{title:"Suprabhatam",time:"03:00 AM - 03:30 AM"},{title:"Morning Aarti",time:"04:00 AM - 04:30 AM"},{title:"Morning Darshan",time:"04:30 AM - 11:30 PM"},{title:"Evening Aarti",time:"06:30 PM - 07:00 PM"}],offerings:["Laddu","Hair Donation","Flowers","Coconut","Kumkum"],freeMeals:"Tirupati Balaji Temple serves free meals (Annadanam) to all devotees. The main meal is served from 11:00 AM to 3:00 PM and 7:00 PM to 9:00 PM daily. The temple serves over 50,000 devotees daily.",images:["https://imgs.search.brave.com/45u5nMGwZQRxHkFDlGaIEogjQe3M86of3p3a3-Q_rKA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudHJhdmVsdHJp/YW5nbGUuY29tL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MTkvMTIvVmVua2F0/ZXN3YXJhLVRlbXBs/ZS10aXJ1cGF0aS5q/cGc","https://static.toiimg.com/photo/61820954.cms","https://i.natgeofe.com/n/b9e9b8d1-fa08-4b90-96bb-310cace03847/meenakshi-amman-temple-india.jpg"]}},Qm=()=>{const{templeId:e}=function(){let{matches:e}=t.useContext(Y),n=e[e.length-1];return n?n.params:{}}(),n=J(),[r,i]=(0,t.useState)(0),[a,o]=(0,t.useState)(null);if((0,t.useEffect)((()=>{const t=Km[e];t?o(t):n("/temples")}),[e,n]),(0,t.useEffect)((()=>{if(a&&a.images.length>1){const e=setInterval((()=>{i((e=>(e+1)%a.images.length))}),5e3);return()=>clearInterval(e)}}),[a]),!a)return(0,pc.jsx)("div",{children:"Loading..."});const s={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.1}}},l={hidden:{y:30,opacity:0},visible:{y:0,opacity:1,transition:{duration:.5,ease:"easeOut"}}};return(0,pc.jsxs)(Sm,{children:[(0,pc.jsxs)(km,{children:[(0,pc.jsx)(jm,{variants:l,initial:"hidden",animate:"visible",children:a.name}),(0,pc.jsxs)(Em,{variants:l,initial:"hidden",animate:"visible",transition:{delay:.1},children:["\ud83d\udccd ",a.location]}),(0,pc.jsxs)(Pm,{variants:l,initial:"hidden",animate:"visible",transition:{delay:.2},children:["Dedicated to ",a.deity]})]}),(0,pc.jsxs)(Cm,{children:[(0,pc.jsx)(Am,{variants:l,initial:"hidden",animate:"visible",transition:{delay:.3},children:(0,pc.jsx)(Tm,{src:a.images[r],alt:`${a.name} Image ${r+1}`})}),a.images.length>1&&(0,pc.jsx)(_m,{children:a.images.map(((e,t)=>(0,pc.jsx)(Rm,{active:t===r,onClick:()=>i(t)},t)))})]}),(0,pc.jsxs)(zm,{children:[(0,pc.jsx)(Mm,{children:(0,pc.jsxs)(ic.div,{variants:s,initial:"hidden",animate:"visible",children:[(0,pc.jsxs)(Fm,{variants:l,children:[(0,pc.jsx)(Im,{children:"Sacred History"}),(0,pc.jsx)(Nm,{children:a.history})]}),(0,pc.jsxs)(Fm,{variants:l,children:[(0,pc.jsx)(Im,{children:"Spiritual Significance"}),(0,pc.jsx)(Nm,{children:a.significance})]}),(0,pc.jsxs)(Fm,{variants:l,children:[(0,pc.jsx)(Im,{children:"Divine Architecture"}),(0,pc.jsx)(Nm,{children:a.architecture})]}),(0,pc.jsxs)(Fm,{variants:l,children:[(0,pc.jsx)(Im,{children:"Free Meals"}),(0,pc.jsx)(Nm,{children:a.freeMeals})]}),(0,pc.jsx)(Gm,{whileHover:{scale:1.02},whileTap:{scale:.98},onClick:()=>n("/book-seva"),children:"\ud83d\ude4f Book Seva"})]})}),(0,pc.jsx)(Dm,{children:(0,pc.jsxs)(ic.div,{variants:s,initial:"hidden",animate:"visible",children:[(0,pc.jsx)(Lm,{variants:l,children:(0,pc.jsxs)(Ym,{children:[(0,pc.jsxs)(qm,{children:[(0,pc.jsx)("strong",{children:"Temple Timings"}),(0,pc.jsx)("span",{children:a.timingsText})]}),(0,pc.jsxs)(qm,{children:[(0,pc.jsx)("strong",{children:"Primary Deity"}),(0,pc.jsx)("span",{children:a.deity})]})]})}),(0,pc.jsxs)(Lm,{variants:l,children:[(0,pc.jsx)(Bm,{children:"\ud83d\udd50 Detailed Timings"}),(0,pc.jsx)($m,{children:a.timings.map(((e,t)=>(0,pc.jsxs)(Om,{children:[(0,pc.jsx)(Vm,{children:e.title}),(0,pc.jsx)(Hm,{children:e.time})]},t)))})]}),(0,pc.jsxs)(Lm,{variants:l,children:[(0,pc.jsx)(Bm,{children:"\ud83d\ude4f Sacred Offerings"}),(0,pc.jsx)(Um,{children:a.offerings.map(((e,t)=>(0,pc.jsx)(Wm,{children:e},t)))})]})]})})]})]})};var Xm={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Jm=t.createContext&&t.createContext(Xm),Zm=["attr","size","title"];function eg(e,t){if(null==e)return{};var n,r,i=function(e,t){if(null==e)return{};var n={};for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){if(t.indexOf(r)>=0)continue;n[r]=e[r]}return n}(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function tg(){return tg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},tg.apply(this,arguments)}function ng(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function rg(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?ng(Object(n),!0).forEach((function(t){ig(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ng(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function ig(e,t,n){return(t=function(e){var t=function(e,t){if("object"!=typeof e||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!=typeof r)return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:t+""}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ag(e){return e&&e.map(((e,n)=>t.createElement(e.tag,rg({key:n},e.attr),ag(e.child))))}function og(e){return n=>t.createElement(sg,tg({attr:rg({},e.attr)},n),ag(e.child))}function sg(e){var n=n=>{var r,{attr:i,size:a,title:o}=e,s=eg(e,Zm),l=a||n.size||"1em";return n.className&&(r=n.className),e.className&&(r=(r?r+" ":"")+e.className),t.createElement("svg",tg({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,i,s,{className:r,style:rg(rg({color:e.color||n.color},n.style),e.style),height:l,width:l,xmlns:"http://www.w3.org/2000/svg"}),o&&t.createElement("title",null,o),e.children)};return void 0!==Jm?t.createElement(Jm.Consumer,null,(e=>n(e))):n(Xm)}function lg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"},child:[]}]})(e)}function cg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"},child:[]}]})(e)}function dg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M4 18v3h3v-3h10v3h3v-6H4v3zm15-8h3v3h-3v-3zM2 10h3v3H2v-3zm15 3H7V5c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v8z"},child:[]}]})(e)}function ug(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"m17 7-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"},child:[]}]})(e)}function pg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"},child:[]}]})(e)}function hg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"},child:[]}]})(e)}function fg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M4 9h4v11H4zM16 13h4v7h-4zM10 4h4v16h-4z"},child:[]}]})(e)}function mg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M3 10h11v2H3v-2zm0-2h11V6H3v2zm0 8h7v-2H3v2zm15.01-3.13.71-.71a.996.996 0 0 1 1.41 0l.71.71c.39.39.39 1.02 0 1.41l-.71.71-2.12-2.12zm-.71.71-5.3 5.3V21h2.12l5.3-5.3-2.12-2.12z"},child:[]}]})(e)}function gg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"},child:[]}]})(e)}function vg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"},child:[]}]})(e)}function bg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"},child:[]}]})(e)}function xg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"},child:[]}]})(e)}function yg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"},child:[]}]})(e)}function wg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M16.53 11.06 15.47 10l-4.88 4.88-2.12-2.12-1.06 1.06L10.59 17l5.94-5.94zM19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"},child:[]}]})(e)}function Sg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M14 6v15H3v-2h2V3h9v1h5v15h2v2h-4V6h-3zm-4 5v2h2v-2h-2z"},child:[]}]})(e)}function kg(e){return og({tag:"svg",attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M21 9.02c0 1.09-.89 1.98-1.98 1.98H18V8.86c1.72-.44 3-1.99 3-3.84V5l-2 .02C19 6.11 18.11 7 17.02 7h-.52L12 1 7.5 7h-.52C5.89 7 5 6.11 5 5.02H3c0 1.86 1.28 3.4 3 3.84V11H4.98C3.89 11 3 10.11 3 9.02H1c0 1.86 1.28 3.4 3 3.84V22h7v-4c0-.55.45-1 1-1s1 .45 1 1v4h7v-9.14c1.72-.44 3-1.99 3-3.84V9l-2 .02zm-9-4.69L14 7h-4l2-2.67zM8 9h8v2H8V9zm10 11h-3v-2c0-1.65-1.35-3-3-3s-3 1.35-3 3v2H6v-7h12v7z"},child:[]}]})(e)}const jg="#800000",Eg="#fff",Pg="#fff",Cg=cn.aside`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  background: ${jg};
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  z-index: 100;
  width: ${260}px;
  box-shadow: 8px 0 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  ${e=>e.$collapsed&&Ut`
    width: ${80}px;
  `}
`,Ag=cn.div`
  position: relative;
  flex-shrink: 0;
`,Tg=cn.div`
  padding: 1.5rem 1.5rem 1rem 1.5rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  ${e=>e.$collapsed&&Ut`
    justify-content: center;
    padding: 1.5rem 0 1rem 0;
  `}
`,_g=cn.div`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 1.4rem;
  color: ${Eg};
  transition: opacity 0.3s ease;
  ${e=>e.$collapsed&&Ut`
    opacity: 0;
    width: 0;
  `}
`,Rg=cn.button`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fff7f7;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  color: ${jg};
  z-index: 101;
  &:hover {
    background: #ffeaea;
    transform: scale(1.05);
  }
`,zg=cn.div`
  margin-top: 0.75rem;
  padding: 0 1.5rem 0 1.5rem;
  transition: all 0.3s ease;
  flex-shrink: 0;
  ${e=>e.$collapsed&&Ut`
    opacity: 0;
    height: 0;
    padding: 0;
    margin-top: 0;
    overflow: hidden;
  `}
`,Mg=cn.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: none;
  background: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  color: ${jg};
  &:focus {
    outline: none;
    background: #fff;
    box-shadow: 0 0 0 2px #f3d6d6;
  }
`,Dg=cn.div`
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
`,Fg=cn.nav`
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1rem 0;
  overscroll-behavior: contain;
`,Ig=cn.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`,Ng=cn.li`
  margin: 0.25rem 0.75rem;
`,Lg=cn(Pe)`
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-family: 'Inter', sans-serif;
  font-weight: ${e=>{let{$isActive:t}=e;return t?"600":"500"}};
  font-size: 0.95rem;
  color: ${e=>{let{$isActive:t}=e;return t?"#800000":Eg}};
  background: ${e=>{let{$isActive:t}=e;return t?Pg:"transparent"}};
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;
  &:hover {
    background: ${e=>{let{$isActive:t}=e;return t?Pg:"rgba(128,0,0,0.08)"}};
  }
  ${e=>e.$collapsed&&Ut`
    justify-content: center;
    padding: 0.75rem 0;
  `}
`,Bg=cn.span`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: ${e=>e.$collapsed?"0":"0.75rem"};
  font-size: 1.2rem;
`,$g=cn.span`
  transition: opacity 0.3s ease;
  ${e=>e.$collapsed&&Ut`
    opacity: 0;
    width: 0;
  `}
`,Og=cn.div`
  padding: 1.5rem;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
  ${e=>e.$collapsed&&Ut`
    justify-content: center;
    padding: 1rem 0;
  `}
`,Vg=cn.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  color: #800000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  margin-right: ${e=>e.$collapsed?"0":"0.75rem"};
  border: 2px solid #800000;
`,Hg=cn.div`
  transition: opacity 0.3s ease;
  ${e=>e.$collapsed&&Ut`
    opacity: 0;
    width: 0;
  `}
`,Ug=cn.div`
  font-weight: 600;
  color: #fff;
  font-size: 0.95rem;
`,Wg=cn.div`
  color: #fff;
  opacity: 0.8;
  font-size: 0.8rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Gg=cn(Bg)`
  color: #fff !important;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  border-radius: 50%;
  padding: 4px;
  &:hover {
    background: rgba(255,255,255,0.12);
    color: #800000 !important;
  }
`,Yg=[{label:"Dashboard",icon:(0,pc.jsx)(cg,{}),to:"/admin"},{label:"Puja Master",icon:(0,pc.jsx)(kg,{}),to:"/admin/puja-master"},{label:"Hall Master",icon:(0,pc.jsx)(Sg,{}),to:"/admin/hall-master"},{label:"Puja Bookings",icon:(0,pc.jsx)(wg,{}),to:"/admin/puja-bookings"},{label:"Hall Bookings",icon:(0,pc.jsx)(dg,{}),to:"/admin/hall-bookings"},{label:"Calendar",icon:(0,pc.jsx)(lg,{}),to:"/admin/calendar"},{label:"Manual Booking",icon:(0,pc.jsx)(mg,{}),to:"/admin/manual-booking"},{label:"Reports",icon:(0,pc.jsx)(fg,{}),to:"/admin/reports"}];const qg=e=>{let{collapsed:n,setCollapsed:r}=e;const i=Q(),a=(0,t.useRef)(null);return(0,t.useEffect)((()=>{const e=a.current;if(e)return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t);function t(t){t.preventDefault(),t.stopPropagation(),e.scrollTop+=t.deltaY}}),[]),(0,pc.jsxs)(Cg,{$collapsed:n,children:[(0,pc.jsxs)(Ag,{children:[(0,pc.jsxs)(Tg,{$collapsed:n,children:[(0,pc.jsx)(_g,{$collapsed:n,children:"Temple Admin"}),(0,pc.jsx)(Rg,{$collapsed:n,onClick:()=>r(!n),"aria-label":n?"Expand sidebar":"Collapse sidebar",children:n?(0,pc.jsx)(vg,{}):(0,pc.jsx)(gg,{})})]}),(0,pc.jsx)(zg,{$collapsed:n,children:(0,pc.jsx)(Mg,{placeholder:"Search..."})})]}),(0,pc.jsx)(Dg,{children:(0,pc.jsx)(Fg,{ref:a,tabIndex:0,children:(0,pc.jsx)(Ig,{children:Yg.map((e=>(0,pc.jsx)(Ng,{children:(0,pc.jsxs)(Lg,{to:e.to,$isActive:i.pathname===e.to,$collapsed:n,children:[(0,pc.jsx)(Bg,{$collapsed:n,children:e.icon}),!n&&(0,pc.jsx)($g,{children:e.label})]})},e.to)))})})}),(0,pc.jsxs)(Og,{$collapsed:n,children:[(0,pc.jsx)(Vg,{$collapsed:n,children:"R"}),!n&&(0,pc.jsxs)(Hg,{children:[(0,pc.jsx)(Ug,{children:"Richard"}),(0,pc.jsx)(Wg,{children:"9394lay@gmail.com"})]}),!n&&(0,pc.jsx)(Gg,{style:{marginLeft:"auto"},children:(0,pc.jsx)(ug,{})})]})]})},Kg=e=>{let{children:n}=e;const[r,i]=(0,t.useState)(!1),a=r?80:260;return(0,pc.jsxs)(pc.Fragment,{children:[(0,pc.jsx)(qg,{collapsed:r,setCollapsed:i}),(0,pc.jsx)("main",{style:{marginLeft:a,minHeight:"100vh",padding:"2rem",background:"#f9f7f4",boxSizing:"border-box",transition:"margin-left 0.3s ease"},children:n})]})},Qg=e=>{let{onAddPuja:t,onAddHall:n}=e;return(0,pc.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"2rem"},children:[(0,pc.jsx)("h1",{style:{fontSize:"2rem",fontWeight:"bold"},children:"Dashboard"}),(0,pc.jsxs)("div",{style:{display:"flex",gap:"1rem"},children:[(0,pc.jsx)("button",{style:{background:"#f7931e",color:"#fff",border:"none",borderRadius:"6px",padding:"0.75rem 1.5rem",fontWeight:"bold"},onClick:t,children:"Add New Puja"}),(0,pc.jsx)("button",{style:{background:"#f7931e",color:"#fff",border:"none",borderRadius:"6px",padding:"0.75rem 1.5rem",fontWeight:"bold"},onClick:n,children:"Add New Hall"}),(0,pc.jsx)("button",{style:{background:"#f7931e",color:"#fff",border:"none",borderRadius:"6px",padding:"0.75rem 1.5rem",fontWeight:"bold"},children:"View Reports"}),(0,pc.jsx)("button",{style:{background:"#f7931e",color:"#fff",border:"none",borderRadius:"6px",padding:"0.75rem 1.5rem",fontWeight:"bold"},children:"Manual Booking"})]})]})},Xg=[{label:"Pujas Scheduled Today",value:12},{label:"Halls in Use Today",value:3},{label:"Priest Assignments Pending",value:2},{label:"Special Events This Week",value:1}],Jg=()=>(0,pc.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"1.5rem",marginBottom:"2rem"},children:Xg.map(((e,t)=>(0,pc.jsxs)("div",{style:{background:"#fff",borderRadius:"12px",padding:"1.5rem",boxShadow:"0 4px 6px rgba(0, 0, 0, 0.05)",borderLeft:"4px solid #f7931e"},children:[(0,pc.jsx)("div",{style:{fontSize:"0.875rem",color:"#64748b",marginBottom:"0.5rem",fontWeight:"500"},children:e.label}),(0,pc.jsx)("div",{style:{fontSize:"2rem",fontWeight:"700",color:"#1e293b"},children:e.value})]},t)))}),Zg=[{time:"9:00 AM",type:"Puja",devotee:"Arjun Patel",assigned:"Priest Sharma",status:"Confirmed"},{time:"10:30 AM",type:"Hall",devotee:"Priya Verma",assigned:"Hall 1",status:"Confirmed"},{time:"12:00 PM",type:"Puja",devotee:"Rohan Kapoor",assigned:"Priest Joshi",status:"Pending"},{time:"2:00 PM",type:"Puja",devotee:"Sneha Reddy",assigned:"Priest Sharma",status:"Confirmed"},{time:"4:00 PM",type:"Hall",devotee:"Vikram Singh",assigned:"Hall 2",status:"Confirmed"}],ev=()=>(0,pc.jsxs)("div",{style:{background:"#fff",borderRadius:"12px",padding:"1.5rem",boxShadow:"0 1px 3px rgba(0, 0, 0, 0.1)",overflow:"hidden"},children:[(0,pc.jsx)("h2",{style:{fontSize:"1.25rem",fontWeight:"600",marginBottom:"1.5rem",color:"#1e293b"},children:"Today's Bookings"}),(0,pc.jsx)("div",{style:{overflowX:"auto"},children:(0,pc.jsxs)("table",{style:{width:"100%",borderCollapse:"separate",borderSpacing:"0",minWidth:"600px"},children:[(0,pc.jsx)("thead",{children:(0,pc.jsxs)("tr",{style:{backgroundColor:"#f8fafc",color:"#64748b",fontSize:"0.875rem",fontWeight:"500",textAlign:"left"},children:[(0,pc.jsx)("th",{style:{padding:"0.75rem 1rem",borderBottom:"1px solid #e2e8f0"},children:"Time"}),(0,pc.jsx)("th",{style:{padding:"0.75rem 1rem",borderBottom:"1px solid #e2e8f0"},children:"Service"}),(0,pc.jsx)("th",{style:{padding:"0.75rem 1rem",borderBottom:"1px solid #e2e8f0"},children:"Devotee"}),(0,pc.jsx)("th",{style:{padding:"0.75rem 1rem",borderBottom:"1px solid #e2e8f0"},children:"Assignment"}),(0,pc.jsx)("th",{style:{padding:"0.75rem 1rem",borderBottom:"1px solid #e2e8f0"},children:"Status"})]})}),(0,pc.jsx)("tbody",{children:Zg.map(((e,t)=>(0,pc.jsxs)("tr",{style:{borderBottom:"1px solid #f1f5f9",transition:"background 0.2s",":hover":{backgroundColor:"#f8fafc"}},children:[(0,pc.jsx)("td",{style:{padding:"1rem",color:"#334155",fontWeight:"500"},children:e.time}),(0,pc.jsx)("td",{style:{padding:"1rem",color:"#475569"},children:e.type}),(0,pc.jsx)("td",{style:{padding:"1rem",color:"#475569"},children:e.devotee}),(0,pc.jsx)("td",{style:{padding:"1rem",color:"#475569"},children:e.assigned}),(0,pc.jsx)("td",{style:{padding:"1rem"},children:(0,pc.jsx)("span",{style:{display:"inline-block",padding:"0.35rem 0.75rem",borderRadius:"9999px",fontWeight:"500",fontSize:"0.8125rem",backgroundColor:"Confirmed"===e.status?"#f0fdf4":"#fffbeb",color:"Confirmed"===e.status?"#15803d":"#b45309",border:"Confirmed"===e.status?"1px solid #bbf7d0":"1px solid #fde68a"},children:e.status})})]},t)))})]})})]}),tv=["Minutes","Hours"],nv={modalOverlay:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0, 0, 0, 0.65)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,backdropFilter:"blur(8px)",padding:"2rem",animation:"fadeIn 0.3s ease-out",overflowY:"auto"},modalContainer:{background:"linear-gradient(145deg, #ffffff, #f8fafc)",borderRadius:"16px",width:"100%",maxWidth:"500px",boxShadow:"0 20px 40px rgba(0, 0, 0, 0.25)",overflowY:"auto",maxHeight:"calc(100vh - 4rem)",animation:"scaleIn 0.3s ease-out"},modalHeader:{background:"linear-gradient(to right, #FF6B00, #FF8F33)",padding:"1.5rem",position:"sticky",top:0,zIndex:10},modalTitle:{color:"#fff",fontSize:"1.6rem",fontWeight:"700",margin:0,textAlign:"center",letterSpacing:"0.5px"},closeButton:{position:"absolute",top:"14px",right:"14px",background:"rgba(255, 255, 255, 0.35)",border:"none",width:"40px",height:"40px",borderRadius:"50%",color:"#fff",fontSize:"1.5rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"background 0.2s, transform 0.2s"},modalBody:{padding:"2rem",background:"#fff"},formGroup:{marginBottom:"1.75rem"},label:{display:"block",fontSize:"0.9rem",fontWeight:"600",color:"#1f2937",marginBottom:"0.6rem"},input:{width:"100%",padding:"0.85rem",border:"1px solid #d1d5db",borderRadius:"12px",fontSize:"0.9rem",transition:"border-color 0.2s, box-shadow 0.2s",outline:"none",boxSizing:"border-box"},errorText:{color:"#dc2626",fontSize:"0.8rem",marginTop:"0.3rem",display:"block"},timeSlotContainer:{display:"flex",flexWrap:"wrap",gap:"0.6rem",marginTop:"0.6rem"},timeSlotButton:e=>({padding:"0.6rem 1.2rem",borderRadius:"12px",border:"1px solid "+(e?"#FF6B00":"#d1d5db"),background:e?"#FF6B00":"#fff",color:e?"#fff":"#1f2937",fontSize:"0.85rem",cursor:"pointer",transition:"all 0.2s"}),durationContainer:{display:"flex",gap:"0.85rem"},buttonGroup:{display:"flex",justifyContent:"flex-end",gap:"0.85rem",marginTop:"2rem",position:"sticky",bottom:0,background:"#fff",padding:"1rem 0"},secondaryButton:{padding:"0.85rem 1.5rem",borderRadius:"12px",border:"1px solid #d1d5db",background:"#fff",color:"#1f2937",fontSize:"0.9rem",fontWeight:"500",cursor:"pointer",transition:"background 0.2s"},primaryButton:{padding:"0.85rem 1.5rem",borderRadius:"12px",border:"none",background:"#FF6B00",color:"#fff",fontSize:"0.9rem",fontWeight:"500",cursor:"pointer",transition:"background 0.2s"}};const rv=function(e){let{open:n,onClose:r,onSave:i}=e;const[a,o]=(0,t.useState)({pujaName:"",price:"",timeSlots:[],duration:"",durationUnit:tv[0],maxAttendees:"",description:""}),[s,l]=(0,t.useState)({}),c=(0,t.useRef)();(0,t.useEffect)((()=>{if(!n)return;const e=e=>"Escape"===e.key&&r();return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)}),[n,r]),(0,t.useEffect)((()=>{n&&c.current&&c.current.focus()}),[n]);const d=(e,t)=>{o((n=>({...n,[e]:t}))),s[e]&&l((t=>({...t,[e]:""})))},u=e=>{e.preventDefault(),(()=>{const e={};return a.pujaName.trim()||(e.pujaName="Required field"),(!a.price||isNaN(a.price)||a.price<=0)&&(e.price="Enter a valid amount"),(!a.duration||isNaN(a.duration)||a.duration<=0)&&(e.duration="Enter a valid duration"),(!a.maxAttendees||isNaN(a.maxAttendees)||a.maxAttendees<=0)&&(e.maxAttendees="Enter a valid number"),l(e),0===Object.keys(e).length})()&&(i(a),r())};return n?(0,pc.jsxs)(pc.Fragment,{children:[(0,pc.jsx)("style",{children:"\n  @keyframes fadeIn {\n    from { opacity: 0; }\n    to { opacity: 1; }\n  }\n  @keyframes scaleIn {\n    from { transform: scale(0.9); opacity: 0; }\n    to { transform: scale(1); opacity: 1; }\n  }\n  .modal-close-button:hover {\n    background: rgba(255, 255, 255, 0.5);\n    transform: rotate(90deg);\n  }\n  .modal-input:focus {\n    border-color: #FF6B00;\n    box-shadow: 0 0 0 4px rgba(255, 107, 0, 0.25);\n  }\n  .modal-secondary-button:hover {\n    background: #f1f5f9;\n  }\n  .modal-primary-button:hover {\n    background: #e55a00;\n  }\n  @media (max-width: 640px) {\n    .modal-overlay {\n      padding: 1.5rem;\n    }\n    .modal-container {\n      max-height: calc(100vh - 3rem);\n    }\n    .modal-title {\n      font-size: 1.4rem;\n    }\n    .modal-body {\n      padding: 1.5rem;\n    }\n  }\n"}),(0,pc.jsx)("div",{style:nv.modalOverlay,className:"modal-overlay",children:(0,pc.jsxs)("div",{style:nv.modalContainer,ref:c,tabIndex:-1,className:"modal-container",children:[(0,pc.jsxs)("div",{style:nv.modalHeader,children:[(0,pc.jsx)("h2",{style:nv.modalTitle,children:"Add New Puja"}),(0,pc.jsx)("button",{style:nv.closeButton,onClick:r,className:"modal-close-button",children:"\xd7"})]}),(0,pc.jsx)("div",{style:nv.modalBody,children:(0,pc.jsxs)("div",{onSubmit:u,children:[(0,pc.jsxs)("div",{style:nv.formGroup,children:[(0,pc.jsx)("label",{style:nv.label,children:"Puja Name *"}),(0,pc.jsx)("input",{type:"text",placeholder:"Enter puja name",value:a.pujaName,onChange:e=>d("pujaName",e.target.value),style:nv.input,className:"modal-input",autoFocus:!0}),s.pujaName&&(0,pc.jsx)("span",{style:nv.errorText,children:s.pujaName})]}),(0,pc.jsxs)("div",{style:nv.formGroup,children:[(0,pc.jsx)("label",{style:nv.label,children:"Price (\u20b9) *"}),(0,pc.jsx)("input",{type:"number",placeholder:"Enter price",value:a.price,onChange:e=>d("price",e.target.value),style:nv.input,className:"modal-input",min:"1"}),s.price&&(0,pc.jsx)("span",{style:nv.errorText,children:s.price})]}),(0,pc.jsxs)("div",{style:nv.formGroup,children:[(0,pc.jsx)("label",{style:nv.label,children:"Time Slot(s) *"}),(0,pc.jsx)("div",{style:nv.timeSlotContainer,children:(0,pc.jsxs)("div",{style:{padding:"1rem",background:"#f8f9fa",borderRadius:"8px",border:"1px solid #e9ecef",color:"#6c757d",fontSize:"0.9rem",textAlign:"center"},children:["Time slots are now managed centrally in the Time Slot Manager.",(0,pc.jsx)("br",{}),"Please use the Puja Master to create pujas with time slot assignments."]})}),s.timeSlots&&(0,pc.jsx)("span",{style:nv.errorText,children:s.timeSlots})]}),(0,pc.jsxs)("div",{style:nv.formGroup,children:[(0,pc.jsx)("label",{style:nv.label,children:"Duration *"}),(0,pc.jsxs)("div",{style:nv.durationContainer,children:[(0,pc.jsx)("input",{type:"number",placeholder:"60",value:a.duration,onChange:e=>d("duration",e.target.value),style:{...nv.input,flex:1},className:"modal-input",min:"1"}),(0,pc.jsx)("select",{value:a.durationUnit,onChange:e=>d("durationUnit",e.target.value),style:{...nv.input,width:"130px"},className:"modal-input",children:tv.map((e=>(0,pc.jsx)("option",{value:e,children:e},e)))})]}),s.duration&&(0,pc.jsx)("span",{style:nv.errorText,children:s.duration})]}),(0,pc.jsxs)("div",{style:nv.formGroup,children:[(0,pc.jsx)("label",{style:nv.label,children:"Max Attendees *"}),(0,pc.jsx)("input",{type:"number",placeholder:"Maximum attendees",value:a.maxAttendees,onChange:e=>d("maxAttendees",e.target.value),style:nv.input,className:"modal-input",min:"1"}),s.maxAttendees&&(0,pc.jsx)("span",{style:nv.errorText,children:s.maxAttendees})]}),(0,pc.jsxs)("div",{style:nv.formGroup,children:[(0,pc.jsx)("label",{style:nv.label,children:"Description"}),(0,pc.jsx)("textarea",{placeholder:"Brief description (optional)",value:a.description,onChange:e=>d("description",e.target.value),style:{...nv.input,minHeight:"120px"},className:"modal-input",rows:"4"})]}),(0,pc.jsxs)("div",{style:nv.buttonGroup,children:[(0,pc.jsx)("button",{type:"button",style:nv.secondaryButton,onClick:r,className:"modal-secondary-button",children:"Cancel"}),(0,pc.jsx)("button",{type:"button",style:nv.primaryButton,onClick:u,className:"modal-primary-button",children:"Save Puja"})]})]})})]})})]}):null},iv=["Marriage Hall","Dining Hall","Seminar Hall","Open Ground"],av=["Air Conditioning","Sound System","Stage","Projector","Seating"],ov=["Hourly","Fixed"],sv={modalOverlay:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0, 0, 0, 0.65)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,backdropFilter:"blur(8px)",padding:"2rem",animation:"fadeIn 0.3s ease-out",overflowY:"auto"},modalContainer:{background:"linear-gradient(145deg, #ffffff, #f8fafc)",borderRadius:"16px",width:"100%",maxWidth:"680px",boxShadow:"0 20px 40px rgba(0, 0, 0, 0.25)",overflowY:"auto",maxHeight:"calc(100vh - 4rem)",animation:"scaleIn 0.3s ease-out"},modalHeader:{background:"linear-gradient(to right, #FF6B00, #FF8F33)",padding:"1.5rem",position:"sticky",top:0,zIndex:10},modalTitle:{color:"#fff",fontSize:"1.6rem",fontWeight:"700",margin:0,textAlign:"center",letterSpacing:"0.5px"},closeButton:{position:"absolute",top:"14px",right:"14px",background:"rgba(255, 255, 255, 0.35)",border:"none",width:"40px",height:"40px",borderRadius:"50%",color:"#fff",fontSize:"1.5rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"background 0.2s, transform 0.2s"},modalBody:{padding:"2rem",background:"#fff"},formGroup:{marginBottom:"1.75rem"},label:{display:"block",fontSize:"0.9rem",fontWeight:"600",color:"#1f2937",marginBottom:"0.6rem"},input:{width:"100%",padding:"0.85rem",border:"1px solid #d1d5db",borderRadius:"12px",fontSize:"0.9rem",transition:"border-color 0.2s, box-shadow 0.2s",outline:"none",boxSizing:"border-box"},errorText:{color:"#dc2626",fontSize:"0.8rem",marginTop:"0.3rem",display:"block"},chipStyle:e=>({padding:"0.6rem 1.2rem",borderRadius:"12px",border:"1px solid "+(e?"#FF6B00":"#d1d5db"),background:e?"#FF6B00":"#fff",color:e?"#fff":"#1f2937",fontSize:"0.85rem",cursor:"pointer",transition:"all 0.2s",marginRight:"0.6rem",marginBottom:"0.6rem"}),durationContainer:{display:"flex",gap:"0.85rem"},buttonGroup:{display:"flex",justifyContent:"flex-end",gap:"0.85rem",marginTop:"2rem",position:"sticky",bottom:0,background:"#fff",padding:"1rem 0"},secondaryButton:{padding:"0.85rem 1.5rem",borderRadius:"12px",border:"1px solid #d1d5db",background:"#fff",color:"#1f2937",fontSize:"0.9rem",fontWeight:"500",cursor:"pointer",transition:"background 0.2s"},primaryButton:{padding:"0.85rem 1.5rem",borderRadius:"12px",border:"none",background:"#FF6B00",color:"#fff",fontSize:"0.9rem",fontWeight:"500",cursor:"pointer",transition:"background 0.2s"},fileInputStyle:{width:"100%",padding:"0.85rem",border:"2px dashed #d1d5db",borderRadius:"12px",fontSize:"0.9rem",background:"#f9f9f9",cursor:"pointer",textAlign:"center",color:"#666",marginBottom:"0.6rem"},imagePreviewStyle:{width:"100px",height:"100px",objectFit:"cover",borderRadius:"8px",marginTop:"0.6rem"},flexContainer:{display:"flex",gap:"0.85rem",marginBottom:"1.75rem"},flexItem:{flex:1}},lv=`\n  @keyframes fadeIn {\n    from { opacity: 0; }\n    to { opacity: 1; }\n  }\n  @keyframes scaleIn {\n    from { transform: scale(0.9); opacity: 0; }\n    to { transform: scale(1); opacity: 1; }\n  }\n  .modal-close-button:hover {\n    background: rgba(255, 255, 255, 0.5);\n    transform: rotate(90deg);\n  }\n  .modal-input:focus {\n    border-color: #FF6B00;\n    box-shadow: 0 0 0 4px rgba(255, 107, 0, 0.25);\n  }\n  .modal-secondary-button:hover {\n    background: #f1f5f9;\n  }\n  .modal-primary-button:hover {\n    background: #e55a00;\n  }\n  .modal-chip:hover {\n    background: ${sv.chipStyle(!1).background};\n    color: ${sv.chipStyle(!1).color};\n  }\n  @media (max-width: 640px) {\n    .modal-overlay {\n      padding: 1.5rem;\n    }\n    .modal-container {\n      max-height: calc(100vh - 3rem);\n    }\n    .modal-title {\n      font-size: 1.4rem;\n    }\n    .modal-body {\n      padding: 1.5rem;\n    }\n    .modal-flex-container {\n      flex-direction: column;\n    }\n  }\n`;const cv=function(e){let{open:n,onClose:r,onSave:i}=e;const[a,o]=(0,t.useState)(""),[s,l]=(0,t.useState)(""),[c,d]=(0,t.useState)(iv[0]),[u,p]=(0,t.useState)(""),[h,f]=(0,t.useState)([]),[m,g]=(0,t.useState)(""),[v,b]=(0,t.useState)(ov[0]),[x,y]=(0,t.useState)(null),[w,S]=(0,t.useState)(null),[k,j]=(0,t.useState)(""),[E,P]=(0,t.useState)({}),C=(0,t.useRef)(),A=(0,t.useRef)();return(0,t.useEffect)((()=>{if(!n)return;const e=e=>"Escape"===e.key&&r();return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)}),[n,r]),(0,t.useEffect)((()=>{n&&C.current&&C.current.focus()}),[n]),n?(0,pc.jsxs)(pc.Fragment,{children:[(0,pc.jsx)("style",{children:lv}),(0,pc.jsx)("div",{style:sv.modalOverlay,className:"modal-overlay",children:(0,pc.jsxs)("div",{style:sv.modalContainer,ref:C,tabIndex:-1,className:"modal-container",children:[(0,pc.jsxs)("div",{style:sv.modalHeader,children:[(0,pc.jsx)("h2",{style:sv.modalTitle,children:"Add New Hall"}),(0,pc.jsx)("button",{style:sv.closeButton,onClick:r,className:"modal-close-button",children:"\xd7"})]}),(0,pc.jsx)("div",{style:sv.modalBody,children:(0,pc.jsxs)("form",{onSubmit:e=>{e.preventDefault(),(()=>{const e={};return a.trim()||(e.hallName="Required field"),s.trim()||(e.location="Required field"),(!u||isNaN(u)||u<=0)&&(e.capacity="Enter a valid number"),0===h.length&&(e.amenities="Select at least one amenity"),(!m||isNaN(m)||m<=0)&&(e.baseRate="Enter a valid amount"),P(e),0===Object.keys(e).length})()&&(i({hallName:a,location:s,hallType:c,capacity:u,amenities:h,baseRate:m,rateType:v,imageFile:x,description:k}),r())},children:[(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Hall Name *"}),(0,pc.jsx)("input",{type:"text",placeholder:"Enter hall name",value:a,onChange:e=>o(e.target.value),style:sv.input,className:"modal-input",autoFocus:!0}),E.hallName&&(0,pc.jsx)("span",{style:sv.errorText,children:E.hallName})]}),(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Location *"}),(0,pc.jsx)("input",{type:"text",placeholder:"Enter location or floor",value:s,onChange:e=>l(e.target.value),style:sv.input,className:"modal-input"}),E.location&&(0,pc.jsx)("span",{style:sv.errorText,children:E.location})]}),(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Hall Type *"}),(0,pc.jsx)("select",{value:c,onChange:e=>d(e.target.value),style:sv.input,className:"modal-input",children:iv.map((e=>(0,pc.jsx)("option",{value:e,children:e},e)))})]}),(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Capacity *"}),(0,pc.jsx)("input",{type:"number",placeholder:"Maximum seating capacity",value:u,onChange:e=>p(e.target.value),style:sv.input,className:"modal-input",min:"1"}),E.capacity&&(0,pc.jsx)("span",{style:sv.errorText,children:E.capacity})]}),(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Amenities *"}),(0,pc.jsx)("div",{style:{marginBottom:"0.6rem"},children:av.map((e=>(0,pc.jsx)("button",{type:"button",style:sv.chipStyle(h.includes(e)),onClick:()=>(e=>{f((t=>t.includes(e)?t.filter((t=>t!==e)):[...t,e])),E.amenities&&P((e=>({...e,amenities:""})))})(e),className:"modal-chip",children:e},e)))}),E.amenities&&(0,pc.jsx)("span",{style:sv.errorText,children:E.amenities})]}),(0,pc.jsxs)("div",{style:sv.flexContainer,className:"modal-flex-container",children:[(0,pc.jsxs)("div",{style:sv.flexItem,children:[(0,pc.jsx)("label",{style:sv.label,children:"Base Rate (\u20b9) *"}),(0,pc.jsx)("input",{type:"number",placeholder:"Enter base rate in \u20b9",value:m,onChange:e=>g(e.target.value),style:sv.input,className:"modal-input",min:"1"}),E.baseRate&&(0,pc.jsx)("span",{style:sv.errorText,children:E.baseRate})]}),(0,pc.jsxs)("div",{style:sv.flexItem,children:[(0,pc.jsx)("label",{style:sv.label,children:"Rate Type *"}),(0,pc.jsx)("select",{value:v,onChange:e=>b(e.target.value),style:sv.input,className:"modal-input",children:ov.map((e=>(0,pc.jsx)("option",{value:e,children:e},e)))})]})]}),(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Image Upload"}),(0,pc.jsx)("input",{ref:A,type:"file",accept:"image/jpeg,image/png",onChange:e=>{const t=e.target.files[0];if(t){if(t.size>5242880)return void alert("File size must be less than 5MB");y(t);const e=new FileReader;e.onload=e=>S(e.target.result),e.readAsDataURL(t)}},style:{display:"none"}}),(0,pc.jsx)("div",{style:sv.fileInputStyle,onClick:()=>{var e;null===(e=A.current)||void 0===e||e.click()},children:w?(0,pc.jsxs)("div",{children:[(0,pc.jsxs)("div",{children:["Image selected: ",null===x||void 0===x?void 0:x.name]}),(0,pc.jsx)("img",{src:w,alt:"Preview",style:sv.imagePreviewStyle})]}):(0,pc.jsx)("div",{children:"Click to upload JPG/PNG (Max size: 5MB)"})})]}),(0,pc.jsxs)("div",{style:sv.formGroup,children:[(0,pc.jsx)("label",{style:sv.label,children:"Description"}),(0,pc.jsx)("textarea",{placeholder:"Brief description of the hall",value:k,onChange:e=>j(e.target.value),style:{...sv.input,minHeight:"120px"},className:"modal-input",rows:"4"})]}),(0,pc.jsxs)("div",{style:sv.buttonGroup,children:[(0,pc.jsx)("button",{type:"button",style:sv.secondaryButton,onClick:r,className:"modal-secondary-button",children:"Cancel"}),(0,pc.jsx)("button",{type:"submit",style:sv.primaryButton,className:"modal-primary-button",children:"Save Hall"})]})]})})]})})]}):null},dv=()=>{const[e,n]=(0,t.useState)(!1),[r,i]=(0,t.useState)(!1);return(0,pc.jsxs)(Kg,{children:[(0,pc.jsx)(Qg,{onAddPuja:()=>n(!0),onAddHall:()=>i(!0)}),(0,pc.jsx)(Jg,{}),(0,pc.jsx)(ev,{}),(0,pc.jsx)(rv,{open:e,onClose:()=>n(!1),onSave:e=>{console.log("Saved Puja:",e),n(!1)}}),(0,pc.jsx)(cv,{open:r,onClose:()=>i(!1),onSave:e=>{console.log("Saved Hall:",e),i(!1)}})]})},uv=cn.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: ${e=>{const t={sm:"4px",md:"6px",lg:"8px"};return t[e.size]||t.md}};
  padding: ${e=>{const t={sm:"6px 12px",md:"8px 16px",lg:"12px 24px"};return t[e.size]||t.md}};
  font-size: ${e=>{const t={sm:"14px",md:"16px",lg:"18px"};return t[e.size]||t.md}};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  outline: none;
  position: relative;
  min-width: fit-content;
  
  background: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?"transparent":n}};
  
  color: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?n:"#ffffff"}};
  
  border: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?`2px solid ${n}`:"none"}};
  
  &:hover:not(:disabled) {
    background: ${e=>{const t={blue:"#1d4ed8",red:"#b91c1c",green:"#15803d",orange:"#ea580c",gray:"#4b5563",purple:"#6d28d9",teal:"#0f766e",yellow:"#a16207"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?"rgba(0, 0, 0, 0.05)":n}};
    transform: ${e=>"outline"===e.variant?"none":"translateY(-1px)"};
    box-shadow: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?"none":`0 4px 12px ${n}40`}};
  }
  
  &:focus {
    outline: none;
    box-shadow: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"};return`0 0 0 3px ${t[e.color]||e.color||t.blue}30`}};
  }
  
  &:active:not(:disabled) {
    transform: ${e=>"outline"===e.variant?"none":"translateY(0)"};
    box-shadow: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?"none":`0 2px 8px ${n}50`}};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
    
    &:hover {
      background: ${e=>{const t={blue:"#2563eb",red:"#dc2626",green:"#16a34a",orange:"#f7931e",gray:"#6b7280",purple:"#7c3aed",teal:"#0d9488",yellow:"#ca8a04"},n=t[e.color]||e.color||t.blue;return"outline"===e.variant?"transparent":n}};
      transform: none;
      box-shadow: none;
    }
  }
  
  ${e=>e.loading&&"\n    position: relative;\n    color: transparent;\n    \n    &::after {\n      content: '';\n      position: absolute;\n      width: 16px;\n      height: 16px;\n      border: 2px solid transparent;\n      border-top: 2px solid currentColor;\n      border-radius: 50%;\n      animation: spin 1s linear infinite;\n    }\n    \n    @keyframes spin {\n      0% { transform: rotate(0deg); }\n      100% { transform: rotate(360deg); }\n    }\n  "}
`,pv=e=>{let{children:t,variant:n="filled",color:r="blue",size:i="md",className:a,loading:o=!1,...s}=e;return(0,pc.jsx)(uv,{variant:n,color:r,size:i,className:a,loading:o,...s,children:t})};pv.defaultProps={variant:"filled",color:"blue",size:"md",loading:!1,type:"button"};const hv=pv,fv=cn.input`
  padding: ${e=>{const t={sm:"0.5rem 0.75rem",md:"0.75rem 1rem",lg:"1rem 1.25rem"};return t[e.size]||t.md}};
  border: 1px solid #e0e0e0;
  border-radius: ${e=>{const t={sm:"4px",md:"8px",lg:"12px"};return t[e.size]||t.md}};
  font-size: ${e=>{const t={sm:"14px",md:"16px",lg:"18px"};return t[e.size]||t.md}};
  background: #fff;
  color: #333;
  outline: none;
  transition: all 0.2s ease-in-out;
  min-width: ${e=>e.minWidth||"auto"};
  width: ${e=>e.width||"auto"};
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:focus {
    border-color: #f7931e;
    box-shadow: 0 0 0 3px rgba(247, 147, 30, 0.1);
  }
  
  &:hover {
    border-color: #d1d5db;
  }
  
  &:disabled {
    background: #f9fafb;
    color: #6b7280;
    cursor: not-allowed;
    opacity: 0.6;
  }
`,mv=e=>{let{value:t,onChange:n,placeholder:r="Search...",size:i="md",disabled:a=!1,width:o,minWidth:s,className:l,...c}=e;return(0,pc.jsx)(fv,{type:"text",value:t,onChange:n,placeholder:r,size:i,disabled:a,width:o,minWidth:s,className:l,...c})};mv.defaultProps={placeholder:"Search...",size:"md",disabled:!1};const gv=mv,vv=cn.select`
  padding: ${e=>{const t={sm:"0.5rem 0.75rem",md:"0.75rem 1rem",lg:"1rem 1.25rem"};return t[e.size]||t.md}};
  border: 1px solid #e0e0e0;
  border-radius: ${e=>{const t={sm:"4px",md:"8px",lg:"12px"};return t[e.size]||t.md}};
  font-size: ${e=>{const t={sm:"14px",md:"16px",lg:"18px"};return t[e.size]||t.md}};
  background: #fff;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  outline: none;
  min-width: ${e=>e.minWidth||"auto"};
  width: ${e=>e.width||"auto"};
  
  &:focus {
    border-color: #f7931e;
    box-shadow: 0 0 0 3px rgba(247, 147, 30, 0.1);
  }
  
  &:hover {
    border-color: #d1d5db;
  }
  
  &:disabled {
    background: #f9fafb;
    color: #6b7280;
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  option {
    padding: 0.5rem;
    background: #fff;
    color: #333;
  }
`,bv=e=>{let{options:t=[],value:n,onChange:r,placeholder:i,size:a="md",disabled:o=!1,width:s,minWidth:l,className:c,...d}=e;return(0,pc.jsxs)(vv,{value:n,onChange:r,size:a,disabled:o,width:s,minWidth:l,className:c,...d,children:[i&&(0,pc.jsx)("option",{value:"",disabled:!0,children:i}),t.map((e=>(0,pc.jsx)("option",{value:e.value,children:e.label},e.value)))]})};bv.defaultProps={options:[],size:"md",disabled:!1};const xv=bv,yv=cn.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.3s ease;
  cursor: pointer;
  line-height: 1.5;

  ${e=>{let{variant:t,color:n}=e;return"filled"===t?`\n    background-color: ${wv[n]||n};\n    color: white;\n    border: none;\n    &:hover:not(:disabled) {\n      background-color: ${kv(wv[n]||n)};\n    }\n  `:`\n    background-color: transparent;\n    border: 1px solid ${wv[n]||n};\n    color: ${wv[n]||n};\n    &:hover:not(:disabled) {\n      background-color: ${Sv(wv[n]||n,.1)};\n    }\n  `}}

  ${e=>{let{size:t}=e;switch(t){case"sm":return"padding: 6px 12px; font-size: 14px;";case"lg":return"padding: 12px 24px; font-size: 18px;";default:return"padding: 8px 16px; font-size: 16px;"}}}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${e=>Sv(wv[e.color]||e.color,.3)};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,wv={blue:"#3b82f6",red:"#ef4444",green:"#22c55e",orange:"#FFA500",saffron:"#FFA500",maroon:"#800000",gray:"#888"},Sv=(e,t)=>e.startsWith("#")?`rgba(${(e=>{const t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?`${parseInt(t[1],16)}, ${parseInt(t[2],16)}, ${parseInt(t[3],16)}`:"0, 0, 0"})(e)}, ${t})`:e,kv=e=>{if(e.startsWith("#")){const t=parseInt(e.replace("#",""),16);return`#${(Math.max(0,(t>>16)-30)<<16|Math.max(0,(t>>8&255)-30)<<8|Math.max(0,(255&t)-30)).toString(16).padStart(6,"0")}`}return e},jv=cn.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  background: #fff;
`,Ev=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1.5rem;
`,Pv=cn.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
`,Cv=cn.div`
  display: flex;
  gap: 1rem;
`,Av=cn.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,Tv=cn.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1.5px solid #F8D7DA;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  &:hover {
    box-shadow: 0 8px 24px #f5f5f5;
    border-color: #f5f5f5;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${e=>"Active"===e.$status?"#22c55e":"#ef4444"};
  }
`,_v=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`,Rv=cn.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  line-height: 1.4;
`,zv=cn.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: ${e=>"Active"===e.$status?"#e6f9ed":"#F8D7DA"};
  color: ${e=>"Active"===e.$status?"#22c55e":"rgb(172, 54, 73)"};
  border: 1px solid ${e=>"Active"===e.$status?"#22c55e":"rgb(172, 54, 73)"};
`,Mv=cn.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`,Dv=cn.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
`,Fv=cn.span`
  color: #6b7280;
  font-weight: 500;
  min-width: 80px;
`,Iv=cn.span`
  color: #374151;
  font-weight: 400;
`,Nv=cn.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`,Lv=cn.span`
  background: #fbeaec;
  color: rgb(172, 54, 73);
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 500;
`,Bv=cn.span`
  font-size: 0.85rem;
  color: #b36b7a;
`,$v=cn.span`
  font-weight: 700;
  color: rgb(172, 54, 73);
  font-size: 1rem;
`,Ov=cn.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`,Vv=cn.span`
  background: #fef3c7;
  color: #92400e;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.85rem;
  white-space: nowrap;
`,Hv=cn.span`
  color: #6b7280;
  font-size: 0.9rem;
  font-style: italic;
`,Uv=cn.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  background: #f5f5f5;
  color: rgb(172, 54, 73);
  padding: 0.25rem 0.85rem 0.25rem 0.6rem;
  border-radius: 9999px;
  font-size: 0.95em;
  font-weight: 500;
  box-shadow: 0 1px 4px #f8d7da33;
`,Wv=cn.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
`,Gv=cn.button`
  padding: 0.5rem 1.1rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  ${e=>{let{variant:t}=e;return"edit"===t&&"\n      background: #f5f5f5;\n      color: rgb(172, 54, 73);\n      border: 1.5px solid #f5f5f5;\n      &:hover {\n        background: #F8D7DA;\n        color: rgb(172, 54, 73);\n        border: 1.5px solid rgb(172, 54, 73);\n      }\n    "}}
  ${e=>{let{variant:t}=e;return"delete"===t&&"\n      background: #e74c3c;\n      color: #fff;\n      &:hover {\n        background: #fadbd8;\n        color: #e74c3c;\n        border: 1.5px solid #e74c3c;\n      }\n    "}}
  ${e=>{let{variant:t}=e;return"toggle"===t&&"\n      background: #fff;\n      color: rgb(172, 54, 73);\n      border: 1.5px solid rgb(172, 54, 73);\n      &:hover {\n        background: #f5f5f5;\n        color: rgb(172, 54, 73);\n      }\n    "}}
`,Yv=cn.div`
  text-align: center;
  padding: 3rem;
  color: #6b7280;
  font-size: 1.1rem;
  background: white;
  border-radius: 12px;
  margin-top: 1rem;
`,qv=cn.div`
  display: flex;
  justify-content: center;
  margin-bottom: 1.5rem;
`,Kv=cn.button`
  padding: 0.5rem 1rem;
  border: 1.5px solid rgb(172, 54, 73);
  background: ${e=>e.$active?"rgb(172, 54, 73)":"#fff"};
  color: ${e=>e.$active?"#fff":"rgb(172, 54, 73)"};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: none;
  &:first-child {
    border-radius: 8px 0 0 8px;
  }
  &:last-child {
    border-radius: 0 8px 8px 0;
  }
  &:hover {
    background: #F8D7DA;
    color: rgb(172, 54, 73);
    border: 1.5px solid rgb(172, 54, 73);
  }
`,Qv=e=>{let{children:t,variant:n="filled",color:r="blue",size:i="md",className:a,...o}=e;return(0,pc.jsx)(yv,{variant:n,color:r,size:i,className:a,...o,children:t})},Xv=e=>{let{pujas:n,onDeletePuja:r,onToggleStatus:i,onAddPuja:a,onEditPuja:o,timeSlots:s=[],categories:l=[]}=e;const[c,d]=(0,t.useState)(""),[u,p]=(0,t.useState)("All"),[h,f]=(0,t.useState)("All"),[m,g]=(0,t.useState)("All"),[v,b]=(0,t.useState)("cards"),x=l.find((e=>e.name===h)),y=(null===x||void 0===x?void 0:x.subcategories)||[],w=n.filter((e=>{const t=e.name.toLowerCase().includes(c.toLowerCase())||e.category.toLowerCase().includes(c.toLowerCase())||e.subcategory&&e.subcategory.toLowerCase().includes(c.toLowerCase()),n="All"===u||e.status===u,r="All"===h||e.category===h,i="All"===m||e.subcategory===m;return t&&n&&r&&i}));return(0,pc.jsxs)(jv,{children:[(0,pc.jsxs)(Ev,{children:[(0,pc.jsxs)(Pv,{children:[(0,pc.jsx)(gv,{value:c,onChange:e=>d(e.target.value),placeholder:"Search by Puja Name or Category",minWidth:"250px"}),(0,pc.jsx)(xv,{options:[{value:"All",label:"All Status"},{value:"Active",label:"Active"},{value:"Inactive",label:"Inactive"}],value:u,onChange:e=>p(e.target.value)}),(0,pc.jsx)(xv,{options:[{value:"All",label:"All Categories"},...l.map((e=>({value:e.name,label:e.name})))],value:h,onChange:e=>{f(e.target.value),g("All")}}),(null===x||void 0===x?void 0:x.hasSubcategories)&&(0,pc.jsx)(xv,{options:[{value:"All",label:"All Subcategories"},...y.map((e=>({value:e,label:e})))],value:m,onChange:e=>g(e.target.value)})]}),(0,pc.jsxs)(Cv,{children:[(0,pc.jsx)(Qv,{onClick:a,color:"rgb(172, 54, 73)",size:"md",children:"Add New Puja"}),(0,pc.jsx)(Qv,{variant:"outline",color:"gray",size:"md",children:"Export List"})]})]}),(0,pc.jsxs)(qv,{children:[(0,pc.jsx)(Kv,{$active:"cards"===v,onClick:()=>b("cards"),children:"Cards View"}),(0,pc.jsx)(Kv,{$active:"table"===v,onClick:()=>b("table"),children:"Table View"})]}),"cards"===v?(0,pc.jsx)(Av,{children:w.map((e=>(0,pc.jsxs)(Tv,{$status:e.status,children:[(0,pc.jsxs)(_v,{children:[(0,pc.jsx)(Rv,{children:e.name}),(0,pc.jsx)(zv,{$status:e.status,children:e.status})]}),(0,pc.jsxs)(Mv,{children:[(0,pc.jsxs)(Dv,{children:[(0,pc.jsx)(Fv,{children:"Category:"}),(0,pc.jsxs)(Nv,{children:[(0,pc.jsx)(Lv,{children:e.category}),e.subcategory&&(0,pc.jsxs)(Bv,{children:["\u2192 ",e.subcategory]})]})]}),(0,pc.jsxs)(Dv,{children:[(0,pc.jsx)(Fv,{children:"Price:"}),(0,pc.jsxs)($v,{children:["\u20b9",e.price]})]}),(0,pc.jsxs)(Dv,{children:[(0,pc.jsx)(Fv,{children:"Duration:"}),(0,pc.jsx)(Iv,{children:e.duration})]}),(0,pc.jsxs)(Dv,{children:[(0,pc.jsx)(Fv,{children:"Location:"}),(0,pc.jsxs)(Uv,{children:[(0,pc.jsx)(pg,{style:{color:"rgb(172, 54, 73)",fontSize:"1.1em",marginRight:2}}),e.location]})]}),(0,pc.jsxs)(Dv,{children:[(0,pc.jsx)(Fv,{children:"Time Slots:"}),(0,pc.jsx)(Ov,{children:e.timeSlots&&e.timeSlots.length>0?e.timeSlots.map(((e,t)=>{const n=s.find((t=>t.id===e));return n?(0,pc.jsxs)(Vv,{children:[n.name," (",n.start,"-",n.end,")"]},t):null})):(0,pc.jsx)(Hv,{children:"No slots assigned"})})]})]}),(0,pc.jsxs)(Wv,{children:[(0,pc.jsx)(Gv,{variant:"toggle",onClick:()=>i(e.id),style:{minWidth:90},children:"Toggle Status"}),(0,pc.jsx)(Gv,{variant:"edit",onClick:()=>o(e),style:{minWidth:70},children:"Edit"}),(0,pc.jsx)(Gv,{variant:"delete",onClick:()=>r(e.id),style:{minWidth:70},children:"Delete"})]})]},e.id)))}):(0,pc.jsx)("div",{style:{background:"white",borderRadius:"12px",overflow:"hidden",boxShadow:"0 4px 12px rgba(0, 0, 0, 0.05)"},children:(0,pc.jsx)("div",{style:{overflowX:"auto"},children:(0,pc.jsxs)("table",{style:{width:"100%",borderCollapse:"collapse"},children:[(0,pc.jsx)("thead",{children:(0,pc.jsxs)("tr",{style:{background:"#f9fafb"},children:[(0,pc.jsx)("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",fontSize:"0.9rem",color:"#1f2937"},children:"Puja Name"}),(0,pc.jsx)("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",fontSize:"0.9rem",color:"#1f2937"},children:"Category"}),(0,pc.jsx)("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",fontSize:"0.9rem",color:"#1f2937"},children:"Price"}),(0,pc.jsx)("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",fontSize:"0.9rem",color:"#1f2937"},children:"Status"}),(0,pc.jsx)("th",{style:{padding:"1rem",textAlign:"left",fontWeight:"600",fontSize:"0.9rem",color:"#1f2937"},children:"Actions"})]})}),(0,pc.jsx)("tbody",{children:w.map((e=>(0,pc.jsxs)("tr",{style:{borderBottom:"1px solid #f3f4f6"},children:[(0,pc.jsx)("td",{style:{padding:"1rem",fontWeight:"500"},children:e.name}),(0,pc.jsx)("td",{style:{padding:"1rem"},children:(0,pc.jsxs)(Nv,{children:[(0,pc.jsx)(Lv,{children:e.category}),e.subcategory&&(0,pc.jsxs)(Bv,{children:["\u2192 ",e.subcategory]})]})}),(0,pc.jsxs)("td",{style:{padding:"1rem",fontWeight:"600"},children:["\u20b9",e.price]}),(0,pc.jsx)("td",{style:{padding:"1rem"},children:(0,pc.jsx)(zv,{$status:e.status,children:e.status})}),(0,pc.jsx)("td",{style:{padding:"1rem"},children:(0,pc.jsxs)(Wv,{style:{margin:0,padding:0,border:"none"},children:[(0,pc.jsx)(Qv,{onClick:()=>i(e.id),variant:"outline",color:"Active"===e.status?"green":"red",size:"sm",children:"Toggle"}),(0,pc.jsx)(Qv,{onClick:()=>o(e),color:"blue",size:"sm",children:"Edit"}),(0,pc.jsx)(Qv,{onClick:()=>r(e.id),color:"red",size:"sm",children:"Delete"})]})})]},e.id)))})]})})}),0===w.length&&(0,pc.jsx)(Yv,{children:"No pujas found matching your criteria."})]})},Jv=["Temple","Devotee Home","Both"],Zv=["Flowers","Coconut","Lamp","Incense","Kumkum","Chandan"],eb=["Pandit Sharma","Pandit Rao","Pandit Patel","Pandit Singh"],tb=["Auto Assign","Manual Assign"],nb="rgb(172, 54, 73)",rb="#F8D7DA",ib="rgb(172, 54, 73)",ab="#fff",ob="rgb(172, 54, 73)",sb=cn.div`
  max-width: 800px;
  margin: 0 auto;
`,lb=cn.div`
  margin-bottom: 2rem;
`,cb=cn.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: #666;
`,db=cn.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,ub=cn.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${e=>e.active?ob:"#e0e0e0"};
  color: ${e=>e.active?"#fff":"#666"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
`,pb=cn.span`
  font-weight: ${e=>e.active?"600":"400"};
  color: ${e=>e.active?ob:"#666"};
`,hb=cn.div`
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  position: relative;
`,fb=cn.div`
  height: 100%;
  background: ${"rgb(172, 54, 73)"};
  border-radius: 2px;
  width: ${e=>e.progress}%;
  transition: width 0.3s ease;
`,mb=cn.div`
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`,gb=cn.h3`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #333;
`,vb=cn.div`
  display: grid;
  gap: 1.5rem;
`,bb=cn.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`,xb=cn.div``,yb=cn.label`
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
`,wb=cn.input`
  width: 100%;
  padding: 0.75rem;
  border: ${e=>e.error?"1px solid #dc3545":"1px solid #e0e0e0"};
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  &:focus {
    border-color: ${ib};
  }
`,Sb=cn.select`
  width: 100%;
  padding: 0.75rem;
  border: ${e=>e.error?"1px solid #dc3545":"1px solid #e0e0e0"};
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  &:focus {
    border-color: ${ib};
  }
`,kb=cn.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  outline: none;
  &:focus {
    border-color: ${ib};
  }
`,jb=cn.div`
  color: #dc3545;
  font-size: 0.9rem;
  margin-top: 0.25rem;
`,Eb=cn.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`,Pb=cn.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 20px;
  background: ${e=>e.selected?"rgb(172, 54, 73)":"#f5f5f5"};
  color: ${e=>e.selected?ab:"#333"};
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
  &:hover {
    background: ${e=>e.selected?ib:rb};
    color: ${e=>e.selected?ab:nb};
  }
`,Cb=cn.div`
  display: flex;
  gap: 1rem;
`,Ab=cn.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
`,Tb=cn.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  background: #f9f9f9;
  cursor: pointer;
  &:focus {
    border-color: ${ib};
  }
`,_b=cn.div`
  display: flex;
  justify-content: space-between;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e0e0e0;
`,Rb=cn.button`
  padding: 0.75rem 1.5rem;
  border: ${e=>"secondary"===e.variant?"1px solid #ccc":"none"};
  border-radius: 8px;
  background: ${e=>e.disabled?"#f5f5f5":"secondary"===e.variant?"#fff":nb};
  color: ${e=>e.disabled?"#ccc":"secondary"===e.variant?"#666":"#fff"};
  font-weight: 600;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.disabled?.5:1};
  transition: all 0.2s;
  &:hover:not(:disabled) {
    background: ${e=>(e.variant,rb)};
    color: ${e=>(e.variant,nb)};
    border: ${e=>"secondary"===e.variant?`1px solid ${nb}`:"none"};
  }
`,zb=cn.div`
  display: flex;
  gap: 1rem;
`,Mb=e=>{let{onSavePuja:n,onCancel:r,initialValues:i,timeSlots:a=[],categories:o=[]}=e;const[s,l]=(0,t.useState)((()=>i?{pujaName:i.name||"",category:i.category||(o.length>0?o[0].name:""),subcategory:i.subcategory||"",allowedLocations:i.allowedLocations&&i.allowedLocations.length>0?i.allowedLocations:i.location?[i.location]:[],maxAttendees:i.maxAttendees||"",description:i.description||"",imageFile:null,price:i.price||"",specialPrice:i.specialPrice||"",timeSlots:i.timeSlots||[],slotCapacity:i.slotCapacity||"",itemsRequired:i.itemsRequired||[],preparationTime:i.preparationTime||"",preparationUnit:i.preparationUnit||"Minutes",specialInstructions:i.specialInstructions||"",defaultPriest:i.defaultPriest||"",backupPriest:i.backupPriest||"",assignmentType:i.assignmentType||tb[0],status:i.status||"Active",effectiveFrom:i.effectiveFrom||"",effectiveTo:i.effectiveTo||"",reason:i.reason||""}:{pujaName:"",category:o.length>0?o[0].name:"",subcategory:"",allowedLocations:[],maxAttendees:"",description:"",imageFile:null,price:"",specialPrice:"",timeSlots:[],slotCapacity:"",itemsRequired:[],preparationTime:"",preparationUnit:"Minutes",specialInstructions:"",defaultPriest:"",backupPriest:"",assignmentType:tb[0],status:"Active",effectiveFrom:"",effectiveTo:"",reason:""})),c=o.find((e=>e.name===s.category)),d=(null===c||void 0===c?void 0:c.subcategories)||[],[u,p]=(0,t.useState)({}),[h,f]=(0,t.useState)("basic"),m=[{id:"basic",label:"Basic Information"},{id:"pricing",label:"Pricing & Time Slots"},{id:"ritual",label:"Ritual & Preparation"},{id:"priest",label:"Priest Assignment"},{id:"availability",label:"Availability"}],g=(e,t)=>{l((n=>({...n,[e]:t}))),u[e]&&p((t=>({...t,[e]:""})))},v=e=>{const t={};return"basic"===e&&(s.pujaName.trim()||(t.pujaName="Puja name is required"),s.allowedLocations.length||(t.allowedLocations="Select at least one location")),"pricing"===e&&((!s.price||isNaN(s.price)||Number(s.price)<=0)&&(t.price="Price must be a positive number"),s.timeSlots.length||(t.timeSlots="Select at least one time slot")),"priest"===e&&("Manual Assign"!==s.assignmentType||s.defaultPriest||(t.defaultPriest="Default priest is required for manual assignment")),p(t),0===Object.keys(t).length},b=()=>(0,pc.jsxs)("div",{children:[(0,pc.jsx)(gb,{children:"Basic Information"}),(0,pc.jsxs)(vb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Puja Name *"}),(0,pc.jsx)(wb,{type:"text",placeholder:"Morning Puja",value:s.pujaName,onChange:e=>g("pujaName",e.target.value),error:u.pujaName}),u.pujaName&&(0,pc.jsx)(jb,{children:u.pujaName})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Category *"}),(0,pc.jsx)(xv,{options:o.map((e=>({value:e.name,label:e.name}))),value:s.category,onChange:e=>{g("category",e.target.value),g("subcategory","")}})]}),(null===c||void 0===c?void 0:c.hasSubcategories)&&(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Subcategory"}),(0,pc.jsx)(xv,{options:[{value:"",label:"Select Subcategory (Optional)"},...d.map((e=>({value:e,label:e})))],value:s.subcategory,onChange:e=>g("subcategory",e.target.value)})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Allowed Locations"}),(0,pc.jsx)(xv,{options:Jv.map((e=>({value:e,label:e}))),value:s.allowedLocations[0]||"",onChange:e=>g("allowedLocations",[e.target.value]),placeholder:"Select Location",style:u.allowedLocations?{border:"1.5px solid #e74c3c"}:{}}),u.allowedLocations&&(0,pc.jsx)(jb,{children:u.allowedLocations})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Max Attendees"}),(0,pc.jsx)(wb,{type:"number",placeholder:"50",value:s.maxAttendees,onChange:e=>g("maxAttendees",e.target.value)})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Description"}),(0,pc.jsx)(kb,{placeholder:"Brief description of the puja",value:s.description,onChange:e=>g("description",e.target.value),rows:4})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Image Upload"}),(0,pc.jsx)(Tb,{type:"file",accept:"image/*",onChange:e=>g("imageFile",e.target.files[0])})]})]})]}),x=()=>(0,pc.jsxs)("div",{children:[(0,pc.jsx)(gb,{children:"Ritual & Preparation Details"}),(0,pc.jsxs)(vb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Items Required"}),(0,pc.jsx)(Eb,{children:Zv.map((e=>(0,pc.jsx)(Pb,{type:"button",onClick:()=>{return t="itemsRequired",n=e,void l((e=>({...e,[t]:e[t].includes(n)?e[t].filter((e=>e!==n)):[...e[t],n]})));var t,n},selected:s.itemsRequired.includes(e),children:e},e)))})]}),(0,pc.jsxs)(bb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Preparation Time"}),(0,pc.jsx)(wb,{type:"number",placeholder:"30",value:s.preparationTime,onChange:e=>g("preparationTime",e.target.value)})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Preparation Time Unit"}),(0,pc.jsx)(xv,{options:[{value:"Minutes",label:"Minutes"},{value:"Hours",label:"Hours"}],value:s.preparationUnit,onChange:e=>g("preparationUnit",e.target.value)})]})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Special Instructions"}),(0,pc.jsx)(kb,{placeholder:"Bring valid ID for temple entry",value:s.specialInstructions,onChange:e=>g("specialInstructions",e.target.value),rows:3})]})]})]}),y=(m.findIndex((e=>e.id===h))+1)/m.length*100;return(0,pc.jsxs)(sb,{children:[(0,pc.jsxs)(lb,{children:[(0,pc.jsx)(cb,{children:m.map(((e,t)=>(0,pc.jsxs)(db,{children:[(0,pc.jsx)(ub,{active:h===e.id,children:t+1}),(0,pc.jsx)(pb,{active:h===e.id,children:e.label})]},e.id)))}),(0,pc.jsx)(hb,{children:(0,pc.jsx)(fb,{progress:y})})]}),(0,pc.jsxs)(mb,{children:[(()=>{switch(h){case"basic":default:return b();case"pricing":return(0,pc.jsxs)("div",{children:[(0,pc.jsx)(gb,{children:"Pricing & Time Slots"}),(0,pc.jsxs)(vb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Price (\u20b9)"}),(0,pc.jsx)(wb,{type:"number",value:s.price,onChange:e=>g("price",e.target.value),min:"0"})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Special Price (Optional)"}),(0,pc.jsx)(wb,{type:"number",value:s.specialPrice,onChange:e=>g("specialPrice",e.target.value),min:"0"})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Assign Time Slots"}),(0,pc.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:8},children:0===a.filter((e=>"Active"===e.status)).length?(0,pc.jsx)("span",{style:{color:"#888"},children:"No active time slots available. Please add in Time Slot Manager."}):a.filter((e=>"Active"===e.status)).map((e=>(0,pc.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8},children:[(0,pc.jsx)("input",{type:"checkbox",checked:s.timeSlots.includes(e.id),onChange:t=>{const n=t.target.checked;l((t=>({...t,timeSlots:n?[...t.timeSlots,e.id]:t.timeSlots.filter((t=>t!==e.id))})))}}),e.name," (",e.start," - ",e.end,", Capacity: ",e.capacity,")"]},e.id)))})]})]})]});case"ritual":return x();case"priest":return(0,pc.jsxs)("div",{children:[(0,pc.jsx)(gb,{children:"Priest Assignment"}),(0,pc.jsxs)(vb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Assignment Type"}),(0,pc.jsx)(xv,{options:tb.map((e=>({value:e,label:e}))),value:s.assignmentType,onChange:e=>g("assignmentType",e.target.value)})]}),(0,pc.jsxs)(bb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Default Priest"}),(0,pc.jsxs)(Sb,{value:s.defaultPriest,onChange:e=>g("defaultPriest",e.target.value),error:u.defaultPriest,children:[(0,pc.jsx)("option",{value:"",children:"Select Priest"}),eb.map((e=>(0,pc.jsx)("option",{value:e,children:e},e)))]}),u.defaultPriest&&(0,pc.jsx)(jb,{children:u.defaultPriest})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Backup Priest"}),(0,pc.jsxs)(Sb,{value:s.backupPriest,onChange:e=>g("backupPriest",e.target.value),children:[(0,pc.jsx)("option",{value:"",children:"Select Backup Priest"}),eb.map((e=>(0,pc.jsx)("option",{value:e,children:e},e)))]})]})]})]})]});case"availability":return(0,pc.jsxs)("div",{children:[(0,pc.jsx)(gb,{children:"Availability"}),(0,pc.jsxs)(vb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Status *"}),(0,pc.jsxs)(Cb,{children:[(0,pc.jsxs)(Ab,{children:[(0,pc.jsx)("input",{type:"radio",name:"status",value:"Active",checked:"Active"===s.status,onChange:e=>g("status",e.target.value)}),"Active"]}),(0,pc.jsxs)(Ab,{children:[(0,pc.jsx)("input",{type:"radio",name:"status",value:"Inactive",checked:"Inactive"===s.status,onChange:e=>g("status",e.target.value)}),"Inactive"]})]})]}),(0,pc.jsxs)(bb,{children:[(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Effective From"}),(0,pc.jsx)(wb,{type:"date",value:s.effectiveFrom,onChange:e=>g("effectiveFrom",e.target.value)})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Effective To"}),(0,pc.jsx)(wb,{type:"date",value:s.effectiveTo,onChange:e=>g("effectiveTo",e.target.value)})]})]}),(0,pc.jsxs)(xb,{children:[(0,pc.jsx)(yb,{children:"Reason/Notes"}),(0,pc.jsx)(kb,{placeholder:"Priest on leave",value:s.reason,onChange:e=>g("reason",e.target.value),rows:3})]})]})]})}})(),(0,pc.jsxs)(_b,{children:[(0,pc.jsx)(Rb,{onClick:()=>{const e=m.findIndex((e=>e.id===h));e>0&&f(m[e-1].id)},disabled:"basic"===h,variant:"secondary",children:"Previous"}),(0,pc.jsx)(zb,{children:"availability"===h?(0,pc.jsx)(Rb,{onClick:()=>{if(v(h)){const e={name:s.pujaName,category:s.category,subcategory:s.subcategory,price:Number(s.price),specialPrice:s.specialPrice?Number(s.specialPrice):null,timeSlots:s.timeSlots,duration:`${s.preparationTime||0} ${s.preparationUnit}`,location:s.allowedLocations[0]||"Temple",status:s.status,maxAttendees:s.maxAttendees?Number(s.maxAttendees):null,description:s.description,itemsRequired:s.itemsRequired,preparationTime:s.preparationTime,preparationUnit:s.preparationUnit,specialInstructions:s.specialInstructions,defaultPriest:s.defaultPriest,backupPriest:s.backupPriest,assignmentType:s.assignmentType,effectiveFrom:s.effectiveFrom,effectiveTo:s.effectiveTo,reason:s.reason,imageFile:s.imageFile};n(e),r()}},children:"Save Puja"}):(0,pc.jsx)(Rb,{onClick:()=>{if(v(h)){const e=m.findIndex((e=>e.id===h));e<m.length-1&&f(m[e+1].id)}},children:"Next"})})]})]})]})},Db=cn.div`
  width: 100%;
  overflow-x: auto;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 16px rgba(255,215,0,0.07);
  margin-bottom: 2rem;
`,Fb=cn.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 700px;
`,Ib=cn.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2.5rem;
  gap: 1.5rem;
  flex-wrap: wrap;
`,Nb=cn.h2`
  font-size: 2rem;
  font-weight: 700;
  color: rgb(172, 54, 73);
  margin: 0;
  padding-bottom: 0.25rem;
  border-bottom: 3px solid rgb(172, 54, 73);
  letter-spacing: 0.5px;
`,Lb=cn(hv)`
  background: rgb(172, 54, 73) !important;
  color: #fff !important;
  border: none !important;
  font-size: 1.1rem !important;
  font-weight: 600 !important;
  padding: 0.85rem 2rem !important;
  border-radius: 10px !important;
  box-shadow: 0 2px 8px #f8d7da33;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: #F8D7DA !important;
    color: rgb(172, 54, 73) !important;
  }
`,Bb=cn.th`
  position: sticky;
  top: 0;
  background:rgb(184, 22, 22);
  color: #fff;
  font-weight: 600;
  padding: 1rem 0.75rem;
  text-align: left;
  z-index: 2;
  font-size: 1rem;
`,$b=cn.td`
  padding: 0.85rem 0.75rem;
  font-size: 0.98rem;
  color: #222;
  border-bottom: 1px solid #f3f4f6;
`,Ob=cn.tr`
  background: ${e=>e.$zebra?"#f5f5f5":"#fff"};
  transition: background 0.2s;
  &:hover {
    background: #F8D7DA;
  }
`,Vb=cn.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 500;
  background: ${e=>"Active"===e.$status?"#22c55e":"rgb(172, 54, 73)"};
  color: #fff;
  border: none;
`,Hb=cn.div`
  display: flex;
  gap: 0.5rem;
`,Ub=cn.div`
  text-align: center;
  color: #aaa;
  font-size: 1.1rem;
  padding: 3rem 0;
`,Wb=cn.div`
  position: fixed;
  top: 0; left: 0; width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,Gb=cn.form`
  background: #fff;
  border-radius: 20px;
  padding: 2.5rem 2.5rem 2rem 2.5rem;
  min-width: 340px;
  max-width: 95vw;
  box-shadow: 0 8px 32px rgba(172,54,73,0.13);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  position: relative;
`,Yb=cn.h3`
  margin-bottom: 0.5rem;
  font-size: 1.35rem;
  font-weight: 700;
  color: rgb(172, 54, 73);
  text-align: left;
`,qb=cn.button`
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  background: none;
  border: none;
  color: #888;
  font-size: 1.7rem;
  cursor: pointer;
  transition: color 0.2s;
  z-index: 10;
  &:hover {
    color: rgb(172, 54, 73);
  }
`,Kb=cn.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`,Qb=cn.label`
  font-size: 0.95rem;
  color: #444;
`,Xb=cn.input`
  padding: 0.6rem 0.9rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  font-size: 1rem;
  background: #faf9f7;
  &:focus {
    outline: none;
    border-color: #800000;
    background: #fff;
  }
`,Jb=cn.div`
  color: #e74c3c;
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
`,Zb=cn.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 0.5rem;
`,ex=cn.button`
  padding: 0.5rem 1.1rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  ${e=>{let{variant:t}=e;return"toggle"===t&&"\n      background: #fff;\n      color: rgb(172, 54, 73);\n      border: 1.5px solid rgb(172, 54, 73);\n      &:hover {\n        background: #F8D7DA;\n        color: rgb(172, 54, 73);\n      }\n    "}}
  ${e=>{let{variant:t}=e;return"edit"===t&&"\n      background: rgb(172, 54, 73);\n      color: #fff;\n      &:hover {\n        background: #F8D7DA;\n        color: rgb(172, 54, 73);\n      }\n    "}}
  ${e=>{let{variant:t}=e;return"delete"===t&&"\n      background: #e74c3c;\n      color: #fff;\n      &:hover {\n        background: #fadbd8;\n        color: #e74c3c;\n      }\n    "}}
`,tx=e=>{let{timeSlots:n,onAddTimeSlot:r,onEditTimeSlot:i,onDeleteTimeSlot:a,onToggleTimeSlotStatus:o}=e;const[s,l]=(0,t.useState)(!1),[c,d]=(0,t.useState)(null),[u,p]=(0,t.useState)({name:"",start:"",end:"",capacity:""}),[h,f]=(0,t.useState)(""),m=()=>{p({name:"",start:"",end:"",capacity:""}),d(null),f("")},g=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;e?(p({name:e.name,start:e.start,end:e.end,capacity:e.capacity}),d(e)):m(),l(!0)},v=()=>{l(!1),m()},b=e=>{const{name:t,value:n}=e.target;p((e=>({...e,[t]:n})))},x=e=>{e.preventDefault(),u.name.trim()&&u.start&&u.end&&u.capacity?u.start>=u.end?f("Start time must be before end time."):isNaN(u.capacity)||Number(u.capacity)<=0?f("Capacity must be a positive number."):(c?i(c.id,{...c,...u,capacity:Number(u.capacity)}):r({...u,capacity:Number(u.capacity)}),v()):f("All fields are required.")};return(0,pc.jsxs)("div",{style:{maxWidth:1e3,margin:"0 auto",padding:"2rem"},children:[(0,pc.jsxs)(Ib,{children:[(0,pc.jsx)(Nb,{children:"Time Slots Management"}),(0,pc.jsx)(Lb,{onClick:()=>g(),size:"md",children:"+ Add New Time Slot"})]}),(0,pc.jsx)(Db,{children:(0,pc.jsxs)(Fb,{children:[(0,pc.jsx)("thead",{children:(0,pc.jsxs)("tr",{children:[(0,pc.jsx)(Bb,{children:"Name"}),(0,pc.jsx)(Bb,{children:"Start Time"}),(0,pc.jsx)(Bb,{children:"End Time"}),(0,pc.jsx)(Bb,{children:"Capacity"}),(0,pc.jsx)(Bb,{children:"Status"}),(0,pc.jsx)(Bb,{children:"Actions"})]})}),(0,pc.jsx)("tbody",{children:0===n.length?(0,pc.jsx)("tr",{children:(0,pc.jsx)($b,{colSpan:6,children:(0,pc.jsx)(Ub,{children:"No time slots defined."})})}):n.map(((e,t)=>(0,pc.jsxs)(Ob,{$zebra:t%2===1,children:[(0,pc.jsx)($b,{children:e.name}),(0,pc.jsx)($b,{children:e.start}),(0,pc.jsx)($b,{children:e.end}),(0,pc.jsx)($b,{children:e.capacity}),(0,pc.jsx)($b,{children:(0,pc.jsx)(Vb,{$status:e.status,children:e.status})}),(0,pc.jsx)($b,{children:(0,pc.jsxs)(Hb,{children:[(0,pc.jsx)(ex,{variant:"toggle",onClick:()=>o(e.id),style:{minWidth:90},children:"Active"===e.status?"Deactivate":"Activate"}),(0,pc.jsx)(ex,{variant:"edit",onClick:()=>g(e),style:{minWidth:70},children:"Edit"}),(0,pc.jsx)(ex,{variant:"delete",onClick:()=>a(e.id),style:{minWidth:70},children:"Delete"})]})})]},e.id)))})]})}),s&&(0,pc.jsx)(Wb,{children:(0,pc.jsxs)(Gb,{onSubmit:x,children:[(0,pc.jsx)(qb,{type:"button",onClick:v,"aria-label":"Close",children:(0,pc.jsx)(bg,{})}),(0,pc.jsx)(Yb,{children:c?"Edit Time Slot":"Add New Time Slot"}),(0,pc.jsxs)(Kb,{children:[(0,pc.jsx)(Qb,{children:"Name"}),(0,pc.jsx)(Xb,{name:"name",value:u.name,onChange:b})]}),(0,pc.jsxs)(Kb,{style:{display:"flex",gap:12},children:[(0,pc.jsxs)("div",{style:{flex:1},children:[(0,pc.jsx)(Qb,{children:"Start Time"}),(0,pc.jsx)(Xb,{name:"start",type:"time",value:u.start,onChange:b})]}),(0,pc.jsxs)("div",{style:{flex:1},children:[(0,pc.jsx)(Qb,{children:"End Time"}),(0,pc.jsx)(Xb,{name:"end",type:"time",value:u.end,onChange:b})]})]}),(0,pc.jsxs)(Kb,{children:[(0,pc.jsx)(Qb,{children:"Capacity"}),(0,pc.jsx)(Xb,{name:"capacity",type:"number",min:"1",value:u.capacity,onChange:b})]}),h&&(0,pc.jsx)(Jb,{children:h}),(0,pc.jsxs)(Zb,{children:[(0,pc.jsx)(hv,{onClick:v,variant:"outline",color:"gray",size:"md",type:"button",children:"Cancel"}),(0,pc.jsx)(hv,{onClick:x,color:"#800000",size:"md",type:"submit",children:c?"Update":"Add"})]})]})})]})},nx="rgb(184, 22, 22)",rx="rgba(184, 22, 22, 0.1)",ix="rgba(184, 22, 22, 0.05)",ax="rgb(150, 18, 18)",ox=cn.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
`,sx=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1.5rem;
`,lx=cn.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 60px;
    height: 4px;
    background: ${nx};
    border-radius: 2px;
  }
`,cx=cn.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${nx};
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 2px 5px rgba(184, 22, 22, 0.3);
  
  &:hover {
    background: ${ax};
    transform: translateY(-1px);
  }
  
  svg {
    font-size: 1.2rem;
  }
`,dx=cn.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  margin-bottom: 1.5rem;
  overflow: hidden;
  transition: all 0.2s;
  
  &:hover {
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
  }
`,ux=cn.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  background: ${e=>e.$isActive?ix:"#f7fafc"};
  cursor: pointer;
  border-bottom: ${e=>e.$expanded?"1px solid #e2e8f0":"none"};
`,px=cn.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`,hx=cn.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,fx=cn.p`
  font-size: 0.9rem;
  color: #718096;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,mx=cn.span`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${e=>e.$active?"#c6f6d5":"#fed7d7"};
  color: ${e=>e.$active?"#22543d":"#742a2a"};
`,gx=cn.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`,vx=cn.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: none;
  border: 1px solid #e2e8f0;
  color: #718096;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: #f1f5f9;
    
    &.edit {
      color: ${nx};
      border-color: ${rx};
    }
    
    &.delete {
      color: #e53e3e;
      border-color: #fed7d7;
    }
  }
`,bx=cn.button`
  background: none;
  border: none;
  color: #718096;
  cursor: pointer;
  font-size: 1.2rem;
  transition: transform 0.2s;
  transform: ${e=>e.$expanded?"rotate(180deg)":"rotate(0deg)"};
`,xx=cn.div`
  padding: ${e=>e.$expanded?"1.25rem":"0"};
  background: #f7fafc;
  max-height: ${e=>e.$expanded?"1000px":"0"};
  overflow: hidden;
  transition: all 0.3s ease;
`,yx=cn.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: ${e=>e.$hasItems?"1rem":"0"};
`,wx=cn.div`
  display: flex;
  align-items: center;
  background: ${ix};
  color: ${nx};
  padding: 0.4rem 0.8rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 500;
`,Sx=cn.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: ${nx};
  cursor: pointer;
  margin-left: 0.25rem;
  font-size: 1rem;
  transition: color 0.2s;
  
  &:hover {
    color: #e53e3e;
  }
`,kx=cn.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: ${rx};
  color: ${nx};
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(184, 22, 22, 0.2);
  }
  
  svg {
    font-size: 1rem;
  }
`,jx=cn.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,Ex=cn.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  position: relative;
`,Px=cn.div`
  margin-bottom: 1.5rem;
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #2d3748;
    margin: 0;
  }
`,Cx=cn.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: #718096;
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.2s;
  
  &:hover {
    color: #e53e3e;
  }
`,Ax=cn.div`
  margin-bottom: 1.25rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #4a5568;
  }
  
  input, textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 1rem;
    transition: border-color 0.2s;
    
    &:focus {
      outline: none;
      border-color: ${nx};
      box-shadow: 0 0 0 3px rgba(184, 22, 22, 0.2);
    }
  }
  
  textarea {
    min-height: 100px;
    resize: vertical;
  }
`,Tx=cn.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
  
  input {
    width: auto;
  }
  
  label {
    margin: 0;
    font-weight: 400;
  }
`,_x=cn.div`
  color: #e53e3e;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`,Rx=cn.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
`,zx=cn.button`
  background: white;
  color: #4a5568;
  border: 1px solid #e2e8f0;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: #f7fafc;
  }
`,Mx=cn.button`
  background: ${nx};
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${ax};
  }
`,Dx=cn.div`
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  
  h3 {
    color: #4a5568;
    font-weight: 500;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #718096;
    margin-bottom: 1.5rem;
  }
`,Fx=e=>{let{categories:n,onAddCategory:r,onEditCategory:i,onDeleteCategory:a,onToggleCategoryStatus:o,onAddSubcategory:s,onRemoveSubcategory:l}=e;const[c,d]=(0,t.useState)(!1),[u,p]=(0,t.useState)(null),[h,f]=(0,t.useState)(!1),[m,g]=(0,t.useState)(null),[v,b]=(0,t.useState)({name:"",description:"",hasSubcategories:!1}),[x,y]=(0,t.useState)(""),[w,S]=(0,t.useState)(""),[k,j]=(0,t.useState)({}),E=e=>{j((t=>({...t,[e]:!t[e]})))},P=()=>{b({name:"",description:"",hasSubcategories:!1}),p(null),S("")},C=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;e?(b({name:e.name,description:e.description||"",hasSubcategories:e.hasSubcategories}),p(e)):P(),d(!0)},A=()=>{d(!1),P()},T=e=>{const{name:t,value:n,type:r,checked:i}=e.target;b((e=>({...e,[t]:"checkbox"===r?i:n})))},_=()=>{f(!1),g(null),y("")};return(0,pc.jsxs)(ox,{children:[(0,pc.jsxs)(sx,{children:[(0,pc.jsx)(lx,{children:"Category Management"}),(0,pc.jsxs)(cx,{onClick:()=>C(),children:[(0,pc.jsx)(hg,{})," Add Category"]})]}),0===n.length?(0,pc.jsxs)(Dx,{children:[(0,pc.jsx)("h3",{children:"No categories found"}),(0,pc.jsx)("p",{children:"Get started by adding your first category"}),(0,pc.jsxs)(cx,{onClick:()=>C(),children:[(0,pc.jsx)(hg,{})," Add Category"]})]}):n.map((e=>(0,pc.jsxs)(dx,{children:[(0,pc.jsxs)(ux,{$isActive:"Active"===e.status,$expanded:k[e.id],onClick:()=>E(e.id),children:[(0,pc.jsxs)(px,{children:[(0,pc.jsxs)(hx,{children:[e.name,e.hasSubcategories&&(0,pc.jsx)(bx,{$expanded:k[e.id],onClick:t=>{t.stopPropagation(),E(e.id)},children:k[e.id]?(0,pc.jsx)(xg,{}):(0,pc.jsx)(yg,{})})]}),(0,pc.jsx)(fx,{children:e.description})]}),(0,pc.jsxs)(gx,{children:[(0,pc.jsx)(mx,{$active:"Active"===e.status,children:e.status}),(0,pc.jsx)(vx,{className:"edit",onClick:t=>{t.stopPropagation(),C(e)},children:(0,pc.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,pc.jsx)("path",{d:"M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),(0,pc.jsx)("path",{d:"M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10217 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})}),(0,pc.jsx)(vx,{className:"delete",onClick:t=>{t.stopPropagation(),a(e.id)},children:(0,pc.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,pc.jsx)("path",{d:"M3 6H5H21",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),(0,pc.jsx)("path",{d:"M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),(0,pc.jsx)("path",{d:"M10 11V17",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),(0,pc.jsx)("path",{d:"M14 11V17",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})})]})]}),e.hasSubcategories&&(0,pc.jsxs)(xx,{$expanded:k[e.id],children:[(0,pc.jsx)(yx,{$hasItems:e.subcategories.length>0,children:e.subcategories.map(((t,n)=>(0,pc.jsxs)(wx,{children:[t,(0,pc.jsx)(Sx,{onClick:()=>l(e.id,t),children:"\xd7"})]},n)))}),(0,pc.jsxs)(kx,{onClick:()=>(e=>{g(e),y(""),f(!0)})(e),children:[(0,pc.jsx)(hg,{})," Add Subcategory"]})]})]},e.id))),c&&(0,pc.jsx)(jx,{children:(0,pc.jsxs)(Ex,{children:[(0,pc.jsx)(Cx,{onClick:A,children:(0,pc.jsx)(bg,{})}),(0,pc.jsx)(Px,{children:(0,pc.jsx)("h3",{children:u?"Edit Category":"Add New Category"})}),(0,pc.jsxs)("form",{onSubmit:e=>{e.preventDefault(),v.name.trim()&&v.description.trim()?(u?i(u.id,v):r(v),A()):S("Name and description are required.")},children:[(0,pc.jsxs)(Ax,{children:[(0,pc.jsx)("label",{children:"Category Name"}),(0,pc.jsx)("input",{type:"text",name:"name",value:v.name,onChange:T,placeholder:"Enter category name"})]}),(0,pc.jsxs)(Ax,{children:[(0,pc.jsx)("label",{children:"Description"}),(0,pc.jsx)("textarea",{name:"description",value:v.description,onChange:T,placeholder:"Enter category description"})]}),(0,pc.jsxs)(Tx,{children:[(0,pc.jsx)("input",{type:"checkbox",id:"hasSubcategories",name:"hasSubcategories",checked:v.hasSubcategories,onChange:T}),(0,pc.jsx)("label",{htmlFor:"hasSubcategories",children:"Allow subcategories"})]}),w&&(0,pc.jsx)(_x,{children:w}),(0,pc.jsxs)(Rx,{children:[(0,pc.jsx)(zx,{type:"button",onClick:A,children:"Cancel"}),(0,pc.jsx)(Mx,{type:"submit",children:u?"Update Category":"Add Category"})]})]})]})}),h&&m&&(0,pc.jsx)(jx,{children:(0,pc.jsxs)(Ex,{children:[(0,pc.jsx)(Cx,{onClick:_,children:(0,pc.jsx)(bg,{})}),(0,pc.jsx)(Px,{children:(0,pc.jsxs)("h3",{children:["Add Subcategory to ",m.name]})}),(0,pc.jsxs)("form",{onSubmit:e=>{e.preventDefault(),x.trim()?m.subcategories.includes(x.trim())?S("Subcategory already exists."):(s(m.id,x.trim()),_()):S("Subcategory name is required.")},children:[(0,pc.jsxs)(Ax,{children:[(0,pc.jsx)("label",{children:"Subcategory Name"}),(0,pc.jsx)("input",{type:"text",value:x,onChange:e=>y(e.target.value),placeholder:"Enter subcategory name"})]}),w&&(0,pc.jsx)(_x,{children:w}),(0,pc.jsxs)(Rx,{children:[(0,pc.jsx)(zx,{type:"button",onClick:_,children:"Cancel"}),(0,pc.jsx)(Mx,{type:"submit",children:"Add Subcategory"})]})]})]})})]})},Ix=()=>(0,pc.jsxs)("div",{style:{textAlign:"center",padding:"3rem"},children:[(0,pc.jsx)("h2",{style:{fontSize:"1.5rem",fontWeight:"600",marginBottom:"1rem",color:"#333"},children:"Priest Assignment Rules"}),(0,pc.jsxs)("p",{style:{color:"#666",fontSize:"1rem",lineHeight:"1.6",maxWidth:"600px",margin:"0 auto"},children:["Automate allocation of priests for pujas with assignment rules and preferences.",(0,pc.jsx)("br",{}),(0,pc.jsx)("br",{}),"Features: Set default priests, backup priests, max pujas per day, and manual override options."]})]}),Nx=()=>(0,pc.jsxs)("div",{style:{textAlign:"center",padding:"3rem"},children:[(0,pc.jsx)("h2",{style:{fontSize:"1.5rem",fontWeight:"600",marginBottom:"1rem",color:"#333"},children:"Archive - Inactive Pujas"}),(0,pc.jsxs)("p",{style:{color:"#666",fontSize:"1rem",lineHeight:"1.6",maxWidth:"600px",margin:"0 auto"},children:["View and manage inactive puja records without cluttering the active list.",(0,pc.jsx)("br",{}),(0,pc.jsx)("br",{}),"Features: View archived pujas, restore them to active status, and maintain historical records."]})]}),Lx=cn.div`
  padding: 2rem;
  width: 100%;
  max-width: 1800px;
  margin: 0 auto;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`,Bx=cn.div`
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }
`,$x=cn.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #1e293b;
  font-family: 'Inter', sans-serif;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`,Ox=cn.p`
  color: #64748b;
  font-size: 1rem;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
`,Vx=cn.div`
  border-bottom: 2px solid #f0f0f0;
  margin-bottom: 2rem;
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }
`,Hx=cn.button`
  padding: 0.75rem 1.5rem;
  border: none;
  background: ${e=>e.$isActive?"rgb(184, 22, 22)":"transparent"};
  color: ${e=>e.$isActive?"#fff":"#800000"};
  font-weight: ${e=>e.$isActive?"600":"500"};
  border-radius: 8px 8px 0 0;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.95rem;
  white-space: nowrap;
  border-bottom: ${e=>e.$isActive?"2px solid rgb(184, 22, 22)":"none"};
  &:hover {
    background: #F8D7DA;
    color: rgb(184, 22, 22);
    border-bottom: 2px solid rgb(184, 22, 22);
  }
  @media (max-width: 768px) {
    font-size: 0.875rem;
    padding: 0.5rem 1rem;
  }
`,Ux=cn.div`
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(255,215,0,0.08);
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
  @media (max-width: 480px) {
    padding: 1rem;
  }
`,Wx=[{id:1,name:"Morning Puja",category:"Daily Pujas",subcategory:"Morning",price:1200,timeSlots:[1],duration:"1 hr",location:"Temple",status:"Active",description:"Traditional morning worship ceremony"},{id:2,name:"Evening Aarti",category:"Daily Pujas",subcategory:"Evening",price:800,timeSlots:[2],duration:"45 mins",location:"Temple",status:"Active",description:"Evening lamp ceremony with devotional songs"},{id:3,name:"Ganesh Puja",category:"Festival Pujas",subcategory:"Ganesh Chaturthi",price:2500,timeSlots:[1,2],duration:"2 hrs",location:"Temple",status:"Active",description:"Special worship of Lord Ganesha"},{id:4,name:"Satyanarayan Katha",category:"Special Occasion Pujas",subcategory:"Housewarming",price:5e3,timeSlots:[],duration:"3 hrs",location:"Both",status:"Inactive",description:"Religious ceremony for new beginnings"}],Gx=[{id:"all-pujas",label:"All Pujas",component:Xv},{id:"add-puja",label:"Add New Puja",component:Mb},{id:"time-slots",label:"Time Slots",component:tx},{id:"categories",label:"Categories",component:Fx},{id:"priest-assignment",label:"Priest Assignment",component:Ix},{id:"archive",label:"Archive",component:Nx}],Yx=()=>{const[e,n]=(0,t.useState)("all-pujas"),[r,i]=(0,t.useState)(Wx),[a,o]=(0,t.useState)(null),[s,l]=(0,t.useState)([{id:1,name:"Morning Slot",start:"06:00",end:"07:00",capacity:10,status:"Active"},{id:2,name:"Evening Slot",start:"18:00",end:"19:00",capacity:15,status:"Active"}]),[c,d]=(0,t.useState)([{id:1,name:"Daily Pujas",description:"Regular temple rituals performed every day.",hasSubcategories:!0,subcategories:["Morning","Afternoon","Evening"],status:"Active"},{id:2,name:"Weekly Pujas",description:"Performed on specific days of the week.",hasSubcategories:!1,subcategories:[],status:"Active"},{id:3,name:"Monthly / Periodic Pujas",description:"Performed on specific lunar dates or monthly occasions.",hasSubcategories:!1,subcategories:[],status:"Active"},{id:4,name:"Festival Pujas",description:"Seasonal rituals linked to major festivals.",hasSubcategories:!0,subcategories:["Diwali","Ganesh Chaturthi","Navratri","Holi"],status:"Active"},{id:5,name:"Special Occasion Pujas",description:"For life events or special ceremonies.",hasSubcategories:!0,subcategories:["Wedding","Housewarming","Naming Ceremony"],status:"Active"}]),u=e=>{const t={...e,id:Date.now(),status:e.status||"Active",timeSlots:e.timeSlots||[]};i((e=>[...e,t])),n("all-pujas")},p=e=>{i((t=>t.filter((t=>t.id!==e))))},h=e=>{i((t=>t.map((t=>t.id===e?{...t,status:"Active"===t.status?"Inactive":"Active"}:t))))},f=e=>{o(e),n("add-puja")},m=e=>{((e,t)=>{i((n=>n.map((n=>n.id===e?{...n,...t}:n))))})(a.id,e),o(null),n("all-pujas")},g=e=>{l((t=>[...t,{...e,id:Date.now(),status:e.status||"Active"}]))},v=(e,t)=>{l((n=>n.map((n=>n.id===e?{...n,...t}:n))))},b=e=>{l((t=>t.filter((t=>t.id!==e))))},x=e=>{l((t=>t.map((t=>t.id===e?{...t,status:"Active"===t.status?"Inactive":"Active"}:t))))},y=e=>{d((t=>[...t,{...e,id:Date.now(),status:e.status||"Active",subcategories:(e.hasSubcategories,[])}]))},w=(e,t)=>{d((n=>n.map((n=>n.id===e?{...n,...t}:n))))},S=e=>{d((t=>t.filter((t=>t.id!==e))))},k=e=>{d((t=>t.map((t=>t.id===e?{...t,status:"Active"===t.status?"Inactive":"Active"}:t))))},j=(e,t)=>{d((n=>n.map((n=>n.id===e?{...n,subcategories:[...n.subcategories,t]}:n))))},E=(e,t)=>{d((n=>n.map((n=>n.id===e?{...n,subcategories:n.subcategories.filter((e=>e!==t))}:n))))};return(0,pc.jsx)(Kg,{children:(0,pc.jsxs)(Lx,{children:[(0,pc.jsxs)(Bx,{children:[(0,pc.jsx)($x,{children:"Puja Master"}),(0,pc.jsx)(Ox,{children:"Manage all puja configurations, time slots, categories, and priest assignments"})]}),(0,pc.jsx)(Vx,{children:Gx.map((t=>(0,pc.jsx)(Hx,{onClick:()=>{"add-puja"===t.id&&o(null),n(t.id)},$isActive:e===t.id,children:t.label},t.id)))}),(0,pc.jsx)(Ux,{children:(()=>{switch(e){case"all-pujas":default:return(0,pc.jsx)(Xv,{pujas:r,onDeletePuja:p,onToggleStatus:h,onAddPuja:()=>n("add-puja"),onEditPuja:f,timeSlots:s,categories:c});case"add-puja":return(0,pc.jsx)(Mb,{initialValues:a||void 0,onSavePuja:a?m:u,onCancel:()=>{o(null),n("all-pujas")},timeSlots:s,categories:c});case"time-slots":return(0,pc.jsx)(tx,{timeSlots:s,onAddTimeSlot:g,onEditTimeSlot:v,onDeleteTimeSlot:b,onToggleTimeSlotStatus:x});case"categories":return(0,pc.jsx)(Fx,{categories:c,onAddCategory:y,onEditCategory:w,onDeleteCategory:S,onToggleCategoryStatus:k,onAddSubcategory:j,onRemoveSubcategory:E})}})()})]})})},qx=()=>(0,pc.jsx)("div",{style:{padding:"2rem"},children:"Hall Master Page (Coming Soon)"}),Kx=()=>(0,pc.jsx)("div",{style:{padding:"2rem"},children:"Puja Bookings Page (Coming Soon)"}),Qx=()=>(0,pc.jsx)("div",{style:{padding:"2rem"},children:"Hall Bookings Page (Coming Soon)"}),Xx=()=>(0,pc.jsx)("div",{style:{padding:"2rem"},children:"Calendar Page (Coming Soon)"}),Jx=()=>(0,pc.jsx)("div",{style:{padding:"2rem"},children:"Manual Booking Page (Coming Soon)"}),Zx=()=>(0,pc.jsx)("div",{style:{padding:"2rem"},children:"Reports Page (Coming Soon)"});function ey(){const e=Q().pathname.startsWith("/admin");return(0,pc.jsxs)(pc.Fragment,{children:[!e&&(0,pc.jsx)(Sc,{}),(0,pc.jsxs)(me,{children:[(0,pc.jsx)(he,{path:"/",element:(0,pc.jsx)(wm,{})}),(0,pc.jsx)(he,{path:"/temples",element:(0,pc.jsx)(td,{})}),(0,pc.jsx)(he,{path:"/templeDetails/:templeId",element:(0,pc.jsx)(Qm,{})}),(0,pc.jsx)(he,{path:"/book-puja",element:(0,pc.jsx)(gd,{})}),(0,pc.jsx)(he,{path:"/book-seva",element:(0,pc.jsx)(Ju,{})}),(0,pc.jsx)(he,{path:"/live-darshan",element:(0,pc.jsx)(kp,{})}),(0,pc.jsx)(he,{path:"/admin",element:(0,pc.jsx)(dv,{})}),(0,pc.jsx)(he,{path:"/admin/puja-master",element:(0,pc.jsx)(Yx,{})}),(0,pc.jsx)(he,{path:"/admin/hall-master",element:(0,pc.jsx)(qx,{})}),(0,pc.jsx)(he,{path:"/admin/puja-bookings",element:(0,pc.jsx)(Kx,{})}),(0,pc.jsx)(he,{path:"/admin/hall-bookings",element:(0,pc.jsx)(Qx,{})}),(0,pc.jsx)(he,{path:"/admin/calendar",element:(0,pc.jsx)(Xx,{})}),(0,pc.jsx)(he,{path:"/admin/manual-booking",element:(0,pc.jsx)(Jx,{})}),(0,pc.jsx)(he,{path:"/admin/reports",element:(0,pc.jsx)(Zx,{})})]}),!e&&(0,pc.jsx)(Gp,{})]})}const ty=function(){return(0,pc.jsxs)(nn,{theme:un,children:[(0,pc.jsx)(dn,{}),(0,pc.jsx)(ke,{children:(0,pc.jsx)(ey,{})})]})};i.createRoot(document.getElementById("root")).render((0,pc.jsx)(t.StrictMode,{children:(0,pc.jsx)(ty,{})}))})()})();
//# sourceMappingURL=main.8b264fcd.js.map