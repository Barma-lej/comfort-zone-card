function t(t,e,o,i){var s,r=arguments.length,n=r<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,o,i);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(n=(r<3?s(n):r>3?s(e,o,n):s(e,o))||n);return r>3&&n&&Object.defineProperty(e,o,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,o=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(o&&void 0===t){const o=void 0!==e&&1===e.length;o&&(t=s.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&s.set(e,t))}return t}toString(){return this.cssText}};const n=o?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:c,getPrototypeOf:u}=Object,p=globalThis,m=p.trustedTypes,_=m?m.emptyScript:"",f=p.reactiveElementPolyfillSupport,g=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=null!==t;break;case Number:o=null===t?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch(t){o=null}}return o}},v=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,o){const{get:i,set:s}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const r=i?.call(this);s?.call(this,e),this.requestUpdate(t,r,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...c(t)];for(const o of e)this.createProperty(o,t[o])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const o=this._$Eu(t,e);void 0!==o&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const t of o)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const o=e.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(o)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const o of i){const i=document.createElement("style"),s=e.litNonce;void 0!==s&&i.setAttribute("nonce",s),i.textContent=o.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(void 0!==i&&!0===o.reflect){const s=(void 0!==o.converter?.toAttribute?o.converter:y).toAttribute(e,o.type);this._$Em=t,null==s?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(t,e){const o=this.constructor,i=o._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=o.getPropertyOptions(i),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=i;const r=s.fromAttribute(e,t.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,o,i=!1,s){if(void 0!==t){const r=this.constructor;if(!1===i&&(s=this[t]),o??=r.getPropertyOptions(t),!((o.hasChanged??v)(s,e)||o.useDefault&&o.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,o))))return;this.C(t,e,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:i,wrapped:s},r){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==s||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,o]of t){const{wrapped:t}=o,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,o,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[g("elementProperties")]=new Map,w[g("finalized")]=new Map,f?.({ReactiveElement:w}),(p.reactiveElementVersions??=[]).push("2.1.2");const b=globalThis,x=t=>t,A=b.trustedTypes,k=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,z=`<${C}>`,R=document,T=()=>R.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,M="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,I=/>/g,N=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,L=/"/g,j=/^(?:script|style|textarea|title)$/i,B=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),q=B(1),W=B(2),K=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),F=new WeakMap,G=R.createTreeWalker(R,129);function Z(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const J=(t,e)=>{const o=t.length-1,i=[];let s,r=2===e?"<svg>":3===e?"<math>":"",n=H;for(let e=0;e<o;e++){const o=t[e];let a,l,d=-1,h=0;for(;h<o.length&&(n.lastIndex=h,l=n.exec(o),null!==l);)h=n.lastIndex,n===H?"!--"===l[1]?n=P:void 0!==l[1]?n=I:void 0!==l[2]?(j.test(l[2])&&(s=RegExp("</"+l[2],"g")),n=N):void 0!==l[3]&&(n=N):n===N?">"===l[0]?(n=s??H,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?N:'"'===l[3]?L:D):n===L||n===D?n=N:n===P||n===I?n=H:(n=N,s=void 0);const c=n===N&&t[e+1].startsWith("/>")?" ":"";r+=n===H?o+z:d>=0?(i.push(a),o.slice(0,d)+S+o.slice(d)+E+c):o+E+(-2===d?e:c)}return[Z(t,r+(t[o]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Y{constructor({strings:t,_$litType$:e},o){let i;this.parts=[];let s=0,r=0;const n=t.length-1,a=this.parts,[l,d]=J(t,e);if(this.el=Y.createElement(l,o),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=G.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=d[r++],o=i.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:s,name:n[2],strings:o,ctor:"."===n[1]?ot:"?"===n[1]?it:"@"===n[1]?st:et}),i.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:s}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(E),e=t.length-1;if(e>0){i.textContent=A?A.emptyScript:"";for(let o=0;o<e;o++)i.append(t[o],T()),G.nextNode(),a.push({type:2,index:++s});i.append(t[e],T())}}}else if(8===i.nodeType)if(i.data===C)a.push({type:2,index:s});else{let t=-1;for(;-1!==(t=i.data.indexOf(E,t+1));)a.push({type:7,index:s}),t+=E.length-1}s++}}static createElement(t,e){const o=R.createElement("template");return o.innerHTML=t,o}}function Q(t,e,o=t,i){if(e===K)return e;let s=void 0!==i?o._$Co?.[i]:o._$Cl;const r=O(e)?void 0:e._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),void 0===r?s=void 0:(s=new r(t),s._$AT(t,o,i)),void 0!==i?(o._$Co??=[])[i]=s:o._$Cl=s),void 0!==s&&(e=Q(t,s._$AS(t,e.values),s,i)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,i=(t?.creationScope??R).importNode(e,!0);G.currentNode=i;let s=G.nextNode(),r=0,n=0,a=o[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new tt(s,s.nextSibling,this,t):1===a.type?e=new a.ctor(s,a.name,a.strings,this,t):6===a.type&&(e=new rt(s,this,t)),this._$AV.push(e),a=o[++n]}r!==a?.index&&(s=G.nextNode(),r++)}return G.currentNode=R,i}p(t){let e=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,i){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),O(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==K&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(R.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:o}=t,i="number"==typeof o?this._$AC(t):(void 0===o.el&&(o.el=Y.createElement(Z(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new X(i,this),o=t.u(this.options);t.p(e),this.T(o),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,i=0;for(const s of t)i===e.length?e.push(o=new tt(this.O(T()),this.O(T()),this,this.options)):o=e[i],o._$AI(s),i++;i<e.length&&(this._$AR(o&&o._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,i,s){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=s,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=V}_$AI(t,e=this,o,i){const s=this.strings;let r=!1;if(void 0===s)t=Q(this,t,e,0),r=!O(t)||t!==this._$AH&&t!==K,r&&(this._$AH=t);else{const i=t;let n,a;for(t=s[0],n=0;n<s.length-1;n++)a=Q(this,i[o+n],e,n),a===K&&(a=this._$AH[n]),r||=!O(a)||a!==this._$AH[n],a===V?t=V:t!==V&&(t+=(a??"")+s[n+1]),this._$AH[n]=a}r&&!i&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ot extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class it extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class st extends et{constructor(t,e,o,i,s){super(t,e,o,i,s),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??V)===K)return;const o=this._$AH,i=t===V&&o!==V||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,s=t!==V&&(o===V||i);i&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const nt=b.litHtmlPolyfillSupport;nt?.(Y,tt),(b.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class lt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,o)=>{const i=o?.renderBefore??e;let s=i._$litPart$;if(void 0===s){const t=o?.renderBefore??null;i._$litPart$=s=new tt(e.insertBefore(T(),t),t,void 0,o??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}}lt._$litElement$=!0,lt.finalized=!0,at.litElementHydrateSupport?.({LitElement:lt});const dt=at.litElementPolyfillSupport;dt?.({LitElement:lt}),(at.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ct={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:v},ut=(t=ct,e,o)=>{const{kind:i,metadata:s}=o;let r=globalThis.litPropertyMetadata.get(s);if(void 0===r&&globalThis.litPropertyMetadata.set(s,r=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),r.set(o.name,t),"accessor"===i){const{name:i}=o;return{set(o){const s=e.get.call(this);e.set.call(this,o),this.requestUpdate(i,s,t,!0,o)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=o;return function(o){const s=this[i];e.call(this,o),this.requestUpdate(i,s,t,!0,o)}}throw Error("Unsupported decorator location: "+i)};function pt(t){return(e,o)=>"object"==typeof o?ut(t,e,o):((t,e,o)=>{const i=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),i?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}function mt(t){return pt({...t,state:!0,attribute:!1})}const _t={de:{id:"de",reference:"DIN EN 16798-1 (Kat. II) / UBA",temperature:{winter:{optimal:[20,23],acceptable:[18,25]},summer:{optimal:[22,26],acceptable:[20,27]}},humidity:{winter:{optimal:[40,60],acceptable:[30,65]},summer:{optimal:[40,60],acceptable:[30,70]}}},eu:{id:"eu",reference:"EN 16798-1 (Cat. II)",temperature:{winter:{optimal:[20,24],acceptable:[19,25]},summer:{optimal:[23,26],acceptable:[22,27]}},humidity:{winter:{optimal:[30,60],acceptable:[25,70]},summer:{optimal:[30,60],acceptable:[25,70]}}},ru:{id:"ru",reference:"ГОСТ 30494-2011",temperature:{winter:{optimal:[20,22],acceptable:[18,24]},summer:{optimal:[22,25],acceptable:[20,28]}},humidity:{winter:{optimal:[30,45],acceptable:[25,60]},summer:{optimal:[30,60],acceptable:[25,65]}}},us:{id:"us",reference:"ASHRAE 55 / EPA",temperature:{winter:{optimal:[20,23.5],acceptable:[19,24.5]},summer:{optimal:[23,26],acceptable:[22,27]}},humidity:{winter:{optimal:[30,50],acceptable:[25,60]},summer:{optimal:[30,60],acceptable:[25,65]}}},uk:{id:"uk",reference:"CIBSE Guide A / WHO",temperature:{winter:{optimal:[20,23],acceptable:[18,25]},summer:{optimal:[23,25],acceptable:[20,28]}},humidity:{winter:{optimal:[40,60],acceptable:[30,70]},summer:{optimal:[40,60],acceptable:[30,70]}}}},ft={optimal:[18,24],acceptable:[10,28]},gt={optimal:[30,70],acceptable:[20,85]},yt={DE:"de",AT:"de",CH:"de",LI:"de",LU:"de",RU:"ru",BY:"ru",KZ:"ru",KG:"ru",AM:"ru",UZ:"ru",TJ:"ru",MD:"ru",AZ:"ru",UA:"ru",US:"us",CA:"us",PR:"us",GB:"uk",IE:"uk"};const vt=new Set("BE BG CZ DK EE ES FI FR GR HR HU IT LT LV MT NL NO PL PT RO SE SI SK CY IS".split(" "));function $t(t,e){return t<e.acceptable[0]?-2:t<e.optimal[0]?-1:t>e.acceptable[1]?2:t>e.optimal[1]?1:0}function wt(t,e){const o=Math.max(Math.abs(t),Math.abs(e));return 0===o?"comfortable":1===o?"acceptable":"uncomfortable"}const bt=.45,xt=.8;function At(t,e){const[o,i]=e.optimal,[s,r]=e.acceptable;return t>=o&&t<=i?(t-(o+i)/2)/((i-o)/2||1)*bt:t>i?t<=r?bt+(t-i)/(r-i||1)*(xt-bt):Math.min(1,xt+(t-r)/(r-i||1)*(xt-bt)):t>=s?-.45-(o-t)/(o-s||1)*(xt-bt):Math.max(-1,-.8-(s-t)/(o-s||1)*(xt-bt))}function kt(t,e,o,i){const s=At(e,i),r=At(t,o),n=Math.hypot(s,r);if(0===n)return{x:0,y:0};const a=Math.min(.95,Math.max(Math.abs(s),Math.abs(r)));return{x:s/n*a,y:r/n*a}}function St(t,e){const o=243.12,i=Math.log(Math.max(e,.1)/100)+17.62*t/(o+t);return o*i/(17.62-i)}function Et(t,e){return 6.112*Math.exp(17.67*t/(t+243.5))*e*2.1674/(273.15+t)}function Ct(t,e,o){return t<=10&&void 0!==o&&o>4.8?function(t,e){const o=Math.pow(e,.16);return 13.12+.6215*t-11.37*o+.3965*t*o}(t,o):t>=26.7?Math.max(t,function(t,e){const o=9*t/5+32;let i=.5*(o+61+1.2*(o-68)+.094*e);return(i+o)/2>=80&&(i=2.04901523*o-42.379+10.14333127*e-.22475541*o*e-.00683783*o*o-.05481717*e*e+.00122874*o*o*e+85282e-8*o*e*e-199e-8*o*o*e*e,e<13&&o>=80&&o<=112?i-=(13-e)/4*Math.sqrt((17-Math.abs(o-95))/17):e>85&&o>=80&&o<=87&&(i+=(e-85)/10*((87-o)/5))),5*(i-32)/9}(t,e)):t}function zt(t,e,o){const i=[],s=$t(t.temperature,e.t),r=$t(t.humidity,e.h),n=void 0!==o?.temperature&&void 0!==o?.humidity,a=Et(t.temperature,t.humidity),l=n?Et(o.temperature,o.humidity):void 0,d=n&&o.temperature<10;return s>0&&d&&r<=0?i.push("heat_down"):s>0?n&&o.temperature<t.temperature-2&&(l??99)<=a+1?i.push("cool_ventilate"):n&&o.temperature>=t.temperature?i.push("close_windows_day","cool_down"):i.push("cool_down"):s<0&&i.push("heat_up"),r>0?void 0!==l&&l<a-1&&(s>=0||o.temperature>=t.temperature-10)?i.push("ventilate"):i.push("dehumidify"):r<0&&i.push("humidify"),(t.humidity>=70||St(t.temperature,t.humidity)>=t.temperature-3)&&(i.includes("mold_risk")||i.push("mold_risk")),i.length?[...new Set(i)]:["all_good"]}const Rt=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]);function Tt(t){const e=[],o=t.feelsLike??t.temperature;void 0!==o&&(o<=0?e.push("out_hat"):o<10&&e.push("out_warm_clothes"),o>=28&&e.push("out_drink"));const i=t.uvIndex;return void 0!==i?((i>=6||void 0!==o&&o>=30)&&e.push("out_shade"),i>=3&&e.push("out_sunscreen")):void 0!==o&&o>=30&&e.push("out_shade"),t.condition&&Rt.has(t.condition)&&e.push("out_umbrella"),void 0!==t.windSpeed&&t.windSpeed>=40&&e.push("out_wind"),e}const Ot={en:{language:"English",card:{title:"Comfort",hot:"Hot",cold:"Cold",dry:"Dry",humid:"Humid",indoor:"Indoor",outdoor:"Outdoor",temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",feels_like:"Feels like",uv_index:"UV",comfortable:"Comfortable",not_everywhere:"Not comfortable everywhere",acceptable:"Acceptable",uncomfortable:"Uncomfortable",show_history:"Show history",hide_history:"Hide history",unavailable:"Unavailable"},recommendations:{all_good:"All good, nothing to do",heat_up:"Turn up the heating",heat_down:"Turn the heating down",cool_down:"Cool the room down",cool_ventilate:"Air the room, it's cooler outside",close_windows_day:"Keep windows and blinds closed during the day",humidify:"Turn on the humidifier",dehumidify:"Turn on the dehumidifier",ventilate:"Air the room",mold_risk:"Mould risk: air the room and check cold walls",out_hat:"Wear a hat and gloves",out_warm_clothes:"Dress warmly",out_shade:"Stay in the shade",out_sunscreen:"Use sunscreen",out_drink:"Drink plenty of water",out_umbrella:"Take an umbrella",out_wind:"Strong wind, take care"},status:{temperature:{"-2":"Cold","-1":"Cool",0:"Comfortable",1:"Warm",2:"Hot"},humidity:{"-2":"very dry","-1":"dry",1:"humid",2:"very humid"},and:"and"},editor:{name:"Title (e.g. room name)",indoor:"Indoor",outdoor:"Outdoor",rooms:"Rooms (several rooms on one card; replaces Indoor)",temperature:"Temperature sensor",humidity:"Humidity sensor",weather:"Weather entity",uv_index:"UV index sensor",wind_speed:"Wind speed sensor",region:"Comfort standard",season:"Season",layout:"Layout",display:"Display",show_target:"Show target",show_readings:"Show readings",show_outdoor_readings:"Show outdoor readings",show_recommendations:"Show recommendations",show_dew_point:"Show dew point",show_feels_like:"Show feels-like temperature",show_status:"Show comfort status",history:"History",show_history:"Show history",history_expanded:"Expanded by default",hours_to_show:"Hours to show",entities:"Sensors in history (default: all configured sensors)"},options:{auto:"Automatic",de:"Germany (DIN EN 16798-1 / UBA)",eu:"EU (EN 16798-1)",ru:"Russia / CIS (GOST 30494)",us:"USA / Canada (ASHRAE 55)",uk:"UK / Ireland (CIBSE)",winter:"Heating season",summer:"Cooling season",stacked:"Target above readings","target-left":"Target left","target-right":"Target right"}},de:{language:"Deutsch",card:{title:"Komfort",hot:"Warm",cold:"Kalt",dry:"Trocken",humid:"Feucht",indoor:"Innen",outdoor:"Außen",temperature:"Temperatur",humidity:"Luftfeuchte",dew_point:"Taupunkt",feels_like:"Gefühlt",uv_index:"UV",comfortable:"Behaglich",not_everywhere:"Nicht überall behaglich",acceptable:"Akzeptabel",uncomfortable:"Unbehaglich",show_history:"Verlauf anzeigen",hide_history:"Verlauf ausblenden",unavailable:"Nicht verfügbar"},recommendations:{all_good:"Alles im grünen Bereich",heat_up:"Heizung höher stellen",heat_down:"Heizung herunterdrehen",cool_down:"Raum abkühlen",cool_ventilate:"Lüften, draußen ist es kühler",close_windows_day:"Tagsüber Fenster und Rollläden geschlossen halten",humidify:"Luftbefeuchter einschalten",dehumidify:"Luftentfeuchter einschalten",ventilate:"Raum lüften",mold_risk:"Schimmelgefahr: lüften und kalte Wände prüfen",out_hat:"Mütze und Handschuhe anziehen",out_warm_clothes:"Warm anziehen",out_shade:"Im Schatten bleiben",out_sunscreen:"Sonnencreme benutzen",out_drink:"Viel trinken",out_umbrella:"Regenschirm mitnehmen",out_wind:"Starker Wind, Vorsicht"},status:{temperature:{"-2":"Kalt","-1":"Kühl",0:"Behaglich",1:"Warm",2:"Heiß"},humidity:{"-2":"sehr trocken","-1":"trocken",1:"feucht",2:"sehr feucht"},and:"und"},editor:{name:"Titel (z. B. Raumname)",indoor:"Innen",outdoor:"Außen",rooms:"Räume (mehrere Räume auf einer Karte; ersetzt Innen)",temperature:"Temperatursensor",humidity:"Feuchtesensor",weather:"Wetter-Entität",uv_index:"UV-Index-Sensor",wind_speed:"Windgeschwindigkeit-Sensor",region:"Komfort-Norm",season:"Jahreszeit",layout:"Layout",display:"Anzeige",show_target:"Zielscheibe anzeigen",show_readings:"Messwerte anzeigen",show_outdoor_readings:"Außenwerte anzeigen",show_recommendations:"Empfehlungen anzeigen",show_dew_point:"Taupunkt anzeigen",show_feels_like:"Gefühlte Temperatur anzeigen",show_status:"Komfortstatus anzeigen",history:"Verlauf",show_history:"Verlauf anzeigen",history_expanded:"Standardmäßig ausgeklappt",hours_to_show:"Stunden",entities:"Sensoren im Verlauf (Standard: alle konfigurierten Sensoren)"},options:{auto:"Automatisch",de:"Deutschland (DIN EN 16798-1 / UBA)",eu:"EU (EN 16798-1)",ru:"Russland / GUS (GOST 30494)",us:"USA / Kanada (ASHRAE 55)",uk:"UK / Irland (CIBSE)",winter:"Heizperiode",summer:"Kühlperiode",stacked:"Zielscheibe über Messwerten","target-left":"Zielscheibe links","target-right":"Zielscheibe rechts"}},ru:{language:"Русский",card:{title:"Комфорт",hot:"Жарко",cold:"Холодно",dry:"Сухо",humid:"Влажно",indoor:"Дома",outdoor:"Улица",temperature:"Температура",humidity:"Влажность",dew_point:"Точка росы",feels_like:"Ощущается",uv_index:"УФ",comfortable:"Комфортно",not_everywhere:"Не везде комфортно",acceptable:"Допустимо",uncomfortable:"Некомфортно",show_history:"Показать историю",hide_history:"Скрыть историю",unavailable:"Недоступно"},recommendations:{all_good:"Всё в норме",heat_up:"Включите отопление",heat_down:"Убавьте отопление",cool_down:"Охладите помещение",cool_ventilate:"Проветрите, на улице прохладнее",close_windows_day:"Днём держите окна и шторы закрытыми",humidify:"Включите увлажнитель",dehumidify:"Включите осушитель",ventilate:"Проветрите помещение",mold_risk:"Риск плесени: проветрите и проверьте холодные стены",out_hat:"Наденьте шапку и перчатки",out_warm_clothes:"Оденьтесь потеплее",out_shade:"Держитесь в тени",out_sunscreen:"Используйте солнцезащитный крем",out_drink:"Пейте больше воды",out_umbrella:"Возьмите зонт",out_wind:"Сильный ветер, будьте осторожны"},status:{temperature:{"-2":"Холодно","-1":"Прохладно",0:"Комфортно",1:"Тепло",2:"Жарко"},humidity:{"-2":"очень сухо","-1":"сухо",1:"влажно",2:"очень влажно"},and:"и"},editor:{name:"Заголовок (например, комната)",indoor:"Помещение",outdoor:"Улица",rooms:"Комнаты (несколько на одной карточке, вместо «Помещение»)",temperature:"Датчик температуры",humidity:"Датчик влажности",weather:"Сущность погоды",uv_index:"Датчик УФ-индекса",wind_speed:"Датчик скорости ветра",region:"Стандарт комфорта",season:"Сезон",layout:"Расположение",display:"Отображение",show_target:"Показывать мишень",show_readings:"Показывать показания",show_outdoor_readings:"Показывать показания улицы",show_recommendations:"Показывать рекомендации",show_dew_point:"Показывать точку росы",show_feels_like:"Показывать «ощущается как»",show_status:"Показывать статус комфорта",history:"История",show_history:"Показывать историю",history_expanded:"Развёрнута по умолчанию",hours_to_show:"Часов",entities:"Сенсоры в истории (по умолчанию все добавленные датчики)"},options:{auto:"Автоматически",de:"Германия (DIN EN 16798-1 / UBA)",eu:"ЕС (EN 16798-1)",ru:"Россия / СНГ (ГОСТ 30494)",us:"США / Канада (ASHRAE 55)",uk:"Великобритания / Ирландия (CIBSE)",winter:"Отопительный период",summer:"Тёплый период",stacked:"Мишень над показаниями","target-left":"Мишень слева","target-right":"Мишень справа"}}},Ut=Ot.en;function Mt(t){const e=(t??"en").toLowerCase();return Ot[e]??Ot[e.slice(0,2)]??Ut}const Ht=(t,e,o)=>t[e][o]??Ut[e][o];function Pt(t,e){const o=Mt(t);return Ht(o,"card",e)??Ht(o,"recommendations",e)??e}function It(t,[e,o]){const i=Mt(t).status,s=i.temperature[String(e)];return 0===o?s:`${s} ${i.and} ${i.humidity[String(o)]}`}const Nt=((t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,o,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[i+1],t[0]);return new r(o,t,i)})`
  :host {
    display: block;
    /* In a sections view with a fixed row count the grid cell has a fixed height:
       fill it and scroll inside instead of spilling over the card below. */
    height: 100%;
    --czc-ok: var(--success-color, #4caf50);
    --czc-warn: var(--warning-color, #ff9800);
    --czc-bad: var(--error-color, #f44336);
    --czc-out: var(--info-color, #039be5);
  }
  ha-card {
    display: block;
    /* Everything below is sized relative to the card's own width. */
    container-type: inline-size;
    padding: clamp(12px, 4cqi, 20px);
    box-sizing: border-box;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--scrollbar-thumb-color, rgba(127, 127, 127, 0.4)) transparent;
  }
  .header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }
  .name {
    font-size: clamp(1.1rem, 5.5cqi, 1.6rem);
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .status {
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: clamp(0.7rem, 3.2cqi, 1rem);
    text-align: right;
    flex-shrink: 0;
    max-width: 60%;
  }
  .status.comfortable { color: var(--czc-ok); }
  .status.acceptable { color: var(--czc-warn); }
  .status.uncomfortable { color: var(--czc-bad); }
  .warning { color: var(--secondary-text-color); margin-top: 8px; }

  /* ---------- layout ---------- */
  .body {
    display: grid;
    gap: clamp(8px, 3cqi, 20px);
    align-items: center;
    margin-top: clamp(4px, 2cqi, 12px);
  }
  .layout-stacked { grid-template-columns: 1fr; }
  .layout-stacked .target { width: min(100%, 85cqi, 420px); justify-self: center; }
  .layout-target-left { grid-template-columns: 1.25fr 1fr; }
  .layout-target-right { grid-template-columns: 1fr 1.25fr; }
  .layout-target-right .target { order: 2; }
  @container (max-width: 340px) {
    .layout-target-left, .layout-target-right { grid-template-columns: 1fr; }
    .layout-target-right .target { order: 0; }
  }

  /* ---------- target ---------- */
  .target svg { display: block; width: 100%; height: auto; overflow: visible; }
  .ring { fill: none; stroke-width: 1.2; }
  .ring.outer { stroke: var(--divider-color, rgba(127, 127, 127, 0.35)); }
  .ring.acceptable {
    stroke: color-mix(in srgb, var(--czc-warn) 45%, transparent);
    fill: color-mix(in srgb, var(--czc-warn) 6%, transparent);
  }
  .ring.optimal {
    stroke: color-mix(in srgb, var(--czc-ok) 70%, transparent);
    fill: color-mix(in srgb, var(--czc-ok) 18%, transparent);
  }
  .axis { stroke: var(--divider-color, rgba(127, 127, 127, 0.25)); stroke-width: 0.6; stroke-dasharray: 2 3; }
  .label {
    fill: var(--primary-text-color);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .dot { transition: transform 0.8s ease; }
  .dot.indoor circle {
    fill: var(--primary-text-color);
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5));
  }
  .dot.outdoor circle { fill: none; stroke: var(--czc-out); stroke-width: 2.4; }
  .dot.outdoor circle.core { fill: var(--czc-out); stroke: none; }
  .legend {
    display: flex;
    justify-content: center;
    gap: 14px;
    font-size: clamp(0.7rem, 3cqi, 0.85rem);
    color: var(--secondary-text-color);
  }
  .lg { display: inline-block; width: 0.7em; height: 0.7em; border-radius: 50%; margin-right: 5px; vertical-align: -0.05em; }
  .lg.indoor { background: var(--primary-text-color); }
  .lg.outdoor { border: 2px solid var(--czc-out); box-sizing: border-box; }

  /* ---------- readings ---------- */
  .readings { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }
  .main { display: flex; justify-content: center; gap: clamp(12px, 7cqi, 40px); flex-wrap: wrap; }
  .reading { cursor: pointer; text-align: center; }
  .value { font-size: clamp(1.8rem, 11cqi, 3.2rem); line-height: 1.1; font-weight: 300; white-space: nowrap; }
  .layout-target-left .value, .layout-target-right .value { font-size: clamp(1.5rem, 8cqi, 2.6rem); }
  .unit { font-size: 0.45em; margin-left: 0.15em; color: var(--secondary-text-color); vertical-align: 0.9em; }
  .extras, .outdoor-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    font-size: clamp(0.75rem, 3.2cqi, 0.95rem);
  }
  .outdoor-row { margin-top: 4px; align-items: center; }
  .outdoor-row .v { cursor: pointer; }
  .k { color: var(--secondary-text-color); }
  .chip {
    padding: 1px 8px;
    border-radius: 10px;
    font-size: 0.85em;
    background: color-mix(in srgb, currentColor 14%, transparent);
  }
  .chip.comfortable { color: var(--czc-ok); }
  .chip.acceptable { color: var(--czc-warn); }
  .chip.uncomfortable { color: var(--czc-bad); }

  /* ---------- rooms ---------- */
  .dot.room-dot circle { filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5)); }
  .dot.room-dot text, .badge { font-size: 9px; font-weight: 700; fill: #111; color: #111; }
  .rooms {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 6px 10px;
    width: 100%;
    font-size: clamp(0.85rem, 3.6cqi, 1.05rem);
  }
  .room { display: contents; }
  .room .v { cursor: pointer; white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
  .room .u { color: var(--secondary-text-color); font-size: 0.8em; margin-left: 1px; }
  .room-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .room .chip { grid-column: 2 / -1; justify-self: start; margin-top: -4px; }
  .room.outdoor::before {
    content: "";
    grid-column: 1 / -1;
    border-top: 1px solid var(--divider-color);
    margin: 2px 0;
  }
  .outdoor-badge {
    border: 2.5px solid var(--czc-out);
    box-sizing: border-box;
    background: radial-gradient(circle, var(--czc-out) 0 28%, transparent 30%);
  }
  .room-extras {
    grid-column: 2 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    margin-top: -2px;
    font-size: 0.85em;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5em;
    height: 1.5em;
    border-radius: 50%;
    font-size: 0.7em;
  }

  /* ---------- recommendations ---------- */
  .recs {
    list-style: none;
    margin: clamp(8px, 3cqi, 16px) 0 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
  }
  .recs li {
    font-size: clamp(0.75rem, 3.2cqi, 0.9rem);
    padding: 4px 10px;
    border-radius: 14px;
    max-width: 100%;
    box-sizing: border-box;
    text-align: center;
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }
  .recs li.ok { background: color-mix(in srgb, var(--czc-ok) 18%, transparent); }
  .recs li.out { background: color-mix(in srgb, var(--czc-out) 16%, transparent); }
  .recs li.warn { background: color-mix(in srgb, var(--czc-bad) 18%, transparent); }

  /* ---------- history ---------- */
  .history { margin-top: clamp(8px, 3cqi, 16px); border-top: 1px solid var(--divider-color); }
  .toggle {
    all: unset;
    box-sizing: border-box;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0 4px;
    cursor: pointer;
    color: var(--primary-text-color);
    font-size: clamp(0.85rem, 3.4cqi, 1rem);
  }
  .graph { --ha-card-box-shadow: none; --ha-card-border-width: 0; --ha-card-background: transparent; margin: 0 -8px; }
`,Dt=(t,e)=>({select:{mode:"dropdown",options:e.map(e=>{return{value:e,label:(o=t,i=e,Ht(Mt(o),"options",i)??i)};var o,i})}}),Lt=t=>({entity:{domain:"sensor",...t?{device_class:t}:{}}});const jt={show_target:!0,show_readings:!0,show_outdoor_readings:!0,show_recommendations:!0,show_dew_point:!0,show_feels_like:!0,show_status:!0};let Bt=class extends lt{setConfig(t){this._config=t}get _lang(){return this.hass?.locale?.language??this.hass?.language}render(){if(!this.hass||!this._config)return V;const t={region:"auto",season:"auto",layout:"stacked",...this._config,display:{...jt,...this._config.display},history:{show_history:!0,hours_to_show:24,...this._config.history}};return q`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${e=this._lang,[{name:"name",selector:{text:{}}},{name:"indoor",type:"expandable",expanded:!0,icon:"mdi:home-thermometer",schema:[{name:"temperature",selector:Lt("temperature")},{name:"humidity",selector:Lt("humidity")}]},{name:"rooms",selector:{object:{multiple:!0,label_field:"name",fields:{name:{selector:{text:{}}},temperature:{required:!0,selector:Lt("temperature")},humidity:{required:!0,selector:Lt("humidity")}}}}},{name:"outdoor",type:"expandable",icon:"mdi:weather-partly-cloudy",schema:[{name:"weather",selector:{entity:{domain:"weather"}}},{name:"temperature",selector:Lt("temperature")},{name:"humidity",selector:Lt("humidity")},{name:"uv_index",selector:Lt()},{name:"wind_speed",selector:Lt("wind_speed")}]},{type:"grid",name:"",schema:[{name:"region",selector:Dt(e,["auto","de","eu","ru","us","uk"])},{name:"season",selector:Dt(e,["auto","winter","summer"])}]},{name:"layout",selector:Dt(e,["stacked","target-left","target-right"])},{name:"display",type:"expandable",icon:"mdi:eye",schema:[{type:"grid",name:"",schema:["show_target","show_readings","show_outdoor_readings","show_recommendations","show_dew_point","show_feels_like","show_status"].map(t=>({name:t,default:!0,selector:{boolean:{}}}))}]},{name:"history",type:"expandable",icon:"mdi:chart-line",schema:[{type:"grid",name:"",schema:[{name:"show_history",default:!0,selector:{boolean:{}}},{name:"history_expanded",selector:{boolean:{}}}]},{name:"hours_to_show",selector:{number:{min:1,max:168,mode:"box"}}},{name:"entities",selector:{entity:{multiple:!0}}}]}]}
        .computeLabel=${t=>{return e=this._lang,o=t.name,Ht(Mt(e),"editor",o)??o;var e,o}}
        @value-changed=${this._changed}
      ></ha-form>
    `;var e}_changed(t){t.stopPropagation();const e={...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};t([pt({attribute:!1})],Bt.prototype,"hass",void 0),t([mt()],Bt.prototype,"_config",void 0),Bt=t([ht("comfort-zone-card-editor")],Bt);console.info("%c COMFORT-ZONE-CARD %c 0.2.2 ","color:#fff;background:#4caf50;font-weight:700","color:#4caf50;background:#fff"),window.customCards=window.customCards??[],window.customCards.push({type:"comfort-zone-card",name:"Comfort Zone Card",description:"Temperature & humidity comfort zone with target, readings, recommendations and history",preview:!0,documentationURL:"https://github.com/Barma-lej/comfort-zone-card"});const qt=["#ffffff","#ce93d8","#ffd54f","#f48fb1","#80cbc4","#bcaaa4","#9fa8da","#e6ee9c"],Wt=t=>{if(null==t||""===t)return;const e="number"==typeof t?t:parseFloat(t);return Number.isFinite(e)?e:void 0},Kt=(t,e)=>e&&/F/i.test(e)?5*(t-32)/9:t;function Vt(t,e){switch((e??"km/h").toLowerCase()){case"m/s":return 3.6*t;case"mph":return 1.609344*t;case"kn":case"kt":return 1.852*t;case"ft/s":return 1.09728*t;default:return t}}let Ft=class extends lt{constructor(){super(...arguments),this._historyOpen=!1}static getConfigElement(){return document.createElement("comfort-zone-card-editor")}static getStubConfig(t){const e=Object.keys(t?.states??{}),o=o=>e.find(e=>e.startsWith("sensor.")&&t.states[e].attributes.device_class===o);return{indoor:{temperature:o("temperature"),humidity:o("humidity")},outdoor:{weather:e.find(t=>t.startsWith("weather."))}}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={layout:"stacked",region:"auto",season:"auto",...t},this._historyOpen=!!t.history?.history_expanded,this._historyCard=void 0}getCardSize(){return this._historyOpen?10:6}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}get _lang(){return this.hass?.locale?.language??this.hass?.language}_display(t,e=!0){return this._config?.display?.[t]??e}_entity(t){return t?this.hass?.states[t]:void 0}_snapshot(){const t=this.hass,e=this._config,o=this._entity(e.indoor?.temperature),i=this._entity(e.indoor?.humidity),s=this._entity(e.outdoor?.weather),r=this._entity(e.outdoor?.temperature),n=this._entity(e.outdoor?.humidity),a=this._entity(e.outdoor?.uv_index),l=this._entity(e.outdoor?.wind_speed),d=t.config.unit_system?.temperature,h=this._entity(e.rooms?.[0]?.temperature),c=/F/i.test(o?.attributes.unit_of_measurement??h?.attributes.unit_of_measurement??r?.attributes.unit_of_measurement??d??"°C")?"°F":"°C",u=void 0!==Wt(r?.state)?Kt(Wt(r.state),r.attributes.unit_of_measurement):void 0!==Wt(s?.attributes.temperature)?Kt(Wt(s.attributes.temperature),s.attributes.temperature_unit??d):void 0,p=Wt(n?.state)??Wt(s?.attributes.humidity),m=void 0!==Wt(l?.state)?Vt(Wt(l.state),l.attributes.unit_of_measurement):void 0!==Wt(s?.attributes.wind_speed)?Vt(Wt(s.attributes.wind_speed),s.attributes.wind_speed_unit):void 0,_=Wt(a?.state)??Wt(s?.attributes.uv_index),f=r?void 0:Wt(s?.attributes.apparent_temperature),g=void 0===u?void 0:void 0!==f?Kt(f,s.attributes.temperature_unit??d):Ct(u,p??50,m),y=e.region&&"auto"!==e.region?e.region:function(t){if(!t)return"de";const e=t.toUpperCase();return yt[e]?yt[e]:vt.has(e)?"eu":"de"}(t.config.country),v=e.season&&"auto"!==e.season?e.season:function(t,e,o){if(void 0!==o&&Number.isFinite(o)){if(o>=18)return"summer";if(o<=12)return"winter"}const i=t.getMonth(),s=i>=4&&i<=8;return(e??52)<0?s?"winter":"summer":s?"summer":"winter"}(new Date,t.config.latitude,u),$=_t[y],w={t:$.temperature[v],h:$.humidity[v]},b={unit:c,region:y,season:v,zones:w,recs:[],rooms:[]},x=Wt(o?.state),A=Wt(i?.state);if(void 0!==x&&void 0!==A){const t=Kt(x,o.attributes.unit_of_measurement);b.indoor={t:{value:t,entity:o.entity_id},h:{value:A,entity:i.entity_id},status:wt($t(t,w.t),$t(A,w.h)),levels:[$t(t,w.t),$t(A,w.h)],dew:St(t,A)}}const k={temperature:u,humidity:p,feelsLike:g,uvIndex:_,windSpeed:m,condition:s?.state};if(void 0===u&&void 0===p||(b.outdoor={t:void 0!==u?{value:u,entity:r?.entity_id??s?.entity_id}:void 0,h:void 0!==p?{value:p,entity:n?.entity_id??s?.entity_id}:void 0,feels:g,uv:_,wind:m,condition:s?.state,status:void 0!==g&&void 0!==p?wt($t(g,ft),$t(p,gt)):void 0,levels:void 0!==g&&void 0!==p?[$t(g,ft),$t(p,gt)]:void 0}),this._multiRoom)for(const[t,o]of(e.rooms??[]).entries()){const e=this._entity(o.temperature),i=this._entity(o.humidity),s=Wt(e?.state),r=Wt(i?.state);if(void 0===s||void 0===r)continue;const n=Kt(s,e.attributes.unit_of_measurement),a=[$t(n,w.t),$t(r,w.h)];b.rooms.push({name:o.name||e.attributes.friendly_name||`#${t+1}`,t:{value:n,entity:e.entity_id},h:{value:r,entity:i.entity_id},status:wt(...a),levels:a,dew:St(n,r),recs:zt({temperature:n,humidity:r},w,k).filter(t=>"all_good"!==t)})}return b.indoor&&!this._multiRoom&&b.recs.push(...zt({temperature:b.indoor.t.value,humidity:b.indoor.h.value},w,k)),b.outdoor&&b.recs.push(...Tt(k)),b}get _multiRoom(){return!!this._config?.rooms?.length}get _outdoorOnly(){return!this._multiRoom&&!this._config?.indoor?.temperature&&!this._config?.indoor?.humidity}render(){if(!this._config||!this.hass)return V;const t=this._snapshot(),e=this._lang,o=this._display("show_target"),i=this._display("show_readings"),s=o&&i?this._config.layout??"stacked":"stacked",r=this._outdoorOnly?t.outdoor:t.indoor,n=this._multiRoom,a=t.rooms.length?t.rooms.some(t=>"uncomfortable"===t.status)?"uncomfortable":t.rooms.some(t=>"acceptable"===t.status)?"acceptable":"comfortable":void 0;return q`
      <ha-card>
        <div class="header">
          <div class="name">${this._config.name??Pt(e,"title")}</div>
          ${n?this._display("show_status")&&a?q`<div class="status ${a}">${Pt(e,"comfortable"===a?"comfortable":"not_everywhere")}</div>`:V:this._display("show_status")&&r?.levels?q`<div class="status ${r.status}">${It(e,r.levels)}</div>`:V}
        </div>
        ${(n?t.rooms.length:r?.levels)?V:q`<div class="warning">${Pt(e,"unavailable")}</div>`}
        <div class="body layout-${s}">
          ${o?q`<div class="target">${this._renderTarget(t)}</div>`:V}
          ${i?q`<div class="readings">${n?this._renderRooms(t):this._renderReadings(t)}</div>`:V}
        </div>
        ${this._display("show_recommendations")?this._renderRecs(t):V}
        ${this._renderHistory()}
      </ha-card>
    `}_renderTarget(t){const e=this._lang,o=145,i=100,s=78,r=t=>({cx:o+t.x*s,cy:i-t.y*s}),n=t.indoor&&!this._multiRoom?r(kt(t.indoor.t.value,t.indoor.h.value,t.zones.t,t.zones.h)):void 0,a=t.outdoor,l=void 0!==a?.feels&&a.h?r(kt(a.feels,a.h.value,ft,gt)):void 0;return q`
      <svg viewBox="0 0 290 200" role="img" aria-label=${(this._outdoorOnly?a?.levels:t.indoor?.levels)?It(e,this._outdoorOnly?a.levels:t.indoor.levels):Pt(e,"unavailable")}>
        <circle class="ring outer" cx=${o} cy=${i} r=${s} />
        <circle class="ring acceptable" cx=${o} cy=${i} r=${s*xt} />
        <circle class="ring optimal" cx=${o} cy=${i} r=${35.1} />
        <line class="axis" x1=${67} y1=${i} x2=${223} y2=${i} />
        <line class="axis" x1=${o} y1=${22} x2=${o} y2=${178} />
        <text class="label" x=${o} y=${14} text-anchor="middle">${Pt(e,"hot")}</text>
        <text class="label" x=${o} y=${196} text-anchor="middle">${Pt(e,"cold")}</text>
        <text class="label" x=${61} y=${104.5} text-anchor="end">${Pt(e,"dry")}</text>
        <text class="label" x=${229} y=${104.5} text-anchor="start">${Pt(e,"humid")}</text>
        ${l?W`<g class="dot outdoor ${a?.status??""}" style="transform: translate(${l.cx}px, ${l.cy}px)">
                  <title>${Pt(e,"outdoor")}</title>
                  <circle r="7" />
                  <circle class="core" r="2.5" />
                </g>`:V}
        ${t.rooms.map((e,o)=>{const i=r(kt(e.t.value,e.h.value,t.zones.t,t.zones.h));return W`<g class="dot room-dot" style="transform: translate(${i.cx}px, ${i.cy}px)">
                  <title>${e.name}</title>
                  <circle r="7.5" style="fill: ${qt[o%qt.length]}" />
                  <text text-anchor="middle" y="3.3">${o+1}</text>
                </g>`})}
        ${n&&!this._multiRoom?W`<g class="dot indoor" style="transform: translate(${n.cx}px, ${n.cy}px)">
                  <title>${Pt(e,"indoor")}</title>
                  <circle r="8" />
                </g>`:V}
      </svg>
      ${l&&n&&!this._multiRoom?q`<div class="legend">
            <span><i class="lg indoor"></i>${Pt(e,"indoor")}</span>
            <span><i class="lg outdoor"></i>${Pt(e,"outdoor")}</span>
          </div>`:V}
    `}_fmtT(t,e){return((t,e)=>"°F"===e?9*t/5+32:t)(t,e).toFixed(1)}_renderReadings(t){const e=this._lang,o=t.unit,i=t.indoor,s=t.outdoor,r=t=>{const o=t.filter(([,t])=>void 0!==t);return o.length?q`<div class="extras">${o.map(([t,o])=>q`<span><span class="k">${Pt(e,t)}</span> ${o}</span>`)}</div>`:V};return this._outdoorOnly?s?q`
        <div class="main">
          ${s.t?q`<div class="reading" title=${Pt(e,"temperature")} @click=${()=>this._moreInfo(s.t.entity)}>
                <div class="value">${this._fmtT(s.t.value,o)}<span class="unit">${o}</span></div>
              </div>`:V}
          ${s.h?q`<div class="reading" title=${Pt(e,"humidity")} @click=${()=>this._moreInfo(s.h.entity)}>
                <div class="value">${Math.round(s.h.value)}<span class="unit">%</span></div>
              </div>`:V}
        </div>
        ${r([["feels_like",this._display("show_feels_like")&&void 0!==s.feels?`${this._fmtT(s.feels,o)} ${o}`:void 0],["dew_point",this._display("show_dew_point")&&s.t&&s.h?`${this._fmtT(St(s.t.value,s.h.value),o)} ${o}`:void 0],["uv_index",void 0!==s.uv?String(Math.round(s.uv)):void 0]])}
      `:q``:q`
      ${i?q`<div class="main">
              <div class="reading" title=${Pt(e,"temperature")} @click=${()=>this._moreInfo(i.t.entity)}>
                <div class="value">${this._fmtT(i.t.value,o)}<span class="unit">${o}</span></div>
              </div>
              <div class="reading" title=${Pt(e,"humidity")} @click=${()=>this._moreInfo(i.h.entity)}>
                <div class="value">${Math.round(i.h.value)}<span class="unit">%</span></div>
              </div>
            </div>
            ${r([["dew_point",this._display("show_dew_point")?`${this._fmtT(i.dew,o)} ${o}`:void 0]])}`:V}
      ${s&&this._display("show_outdoor_readings")?q`<div class="outdoor-row">
            <span class="k">${Pt(e,"outdoor")}</span>
            ${s.t?q`<span class="v" @click=${()=>this._moreInfo(s.t.entity)}>${this._fmtT(s.t.value,o)} ${o}</span>`:V}
            ${s.h?q`<span class="v" @click=${()=>this._moreInfo(s.h.entity)}>${Math.round(s.h.value)} %</span>`:V}
            ${s.status?q`<span class="chip ${s.status}">${It(e,s.levels)}</span>`:V}
          </div>
          ${r([["feels_like",this._display("show_feels_like")&&void 0!==s.feels?`${this._fmtT(s.feels,o)} ${o}`:void 0],["dew_point",this._display("show_dew_point")&&s.t&&s.h?`${this._fmtT(St(s.t.value,s.h.value),o)} ${o}`:void 0],["uv_index",void 0!==s.uv?String(Math.round(s.uv)):void 0]])}`:V}
    `}_renderRooms(t){const e=this._lang,o=t.unit;return q`
      <div class="rooms">
        ${t.rooms.map((t,i)=>q`<div class="room">
            <span class="badge" style="background: ${qt[i%qt.length]}">${i+1}</span>
            <span class="room-name">${t.name}</span>
            <span class="v" @click=${()=>this._moreInfo(t.t.entity)}>${this._fmtT(t.t.value,o)}<span class="u">${o}</span></span>
            <span class="v" @click=${()=>this._moreInfo(t.h.entity)}>${Math.round(t.h.value)}<span class="u">%</span></span>
            ${this._display("show_status")?q`<span class="chip ${t.status}">${It(e,t.levels)}</span>`:V}
          </div>`)}
        ${this._renderOutdoorRoomRow(t)}
      </div>
    `}_renderOutdoorRoomRow(t){const e=t.outdoor;if(!e||!this._display("show_outdoor_readings"))return V;const o=this._lang,i=t.unit,s=[["feels_like",this._display("show_feels_like")&&void 0!==e.feels?`${this._fmtT(e.feels,i)} ${i}`:void 0],["dew_point",this._display("show_dew_point")&&e.t&&e.h?`${this._fmtT(St(e.t.value,e.h.value),i)} ${i}`:void 0],["uv_index",void 0!==e.uv?String(Math.round(e.uv)):void 0]].filter(([,t])=>void 0!==t);return q`<div class="room outdoor">
      <span class="badge outdoor-badge" title=${Pt(o,"outdoor")}></span>
      <span class="room-name">${Pt(o,"outdoor")}</span>
      ${e.t?q`<span class="v" @click=${()=>this._moreInfo(e.t.entity)}>${this._fmtT(e.t.value,i)}<span class="u">${i}</span></span>`:q`<span></span>`}
      ${e.h?q`<span class="v" @click=${()=>this._moreInfo(e.h.entity)}>${Math.round(e.h.value)}<span class="u">%</span></span>`:q`<span></span>`}
      ${this._display("show_status")&&e.status?q`<span class="chip ${e.status}">${It(o,e.levels)}</span>`:V}
      ${s.length?q`<span class="room-extras">${s.map(([t,e])=>q`<span><span class="k">${Pt(o,t)}</span> ${e}</span>`)}</span>`:V}
    </div>`}_renderRecs(t){if(this._multiRoom)return this._renderRoomRecs(t);if(!t.recs.length)return V;const e=this._lang;return q`<ul class="recs">
      ${t.recs.map(t=>{const o=t.startsWith("out_");return q`<li class=${o?"out":"all_good"===t?"ok":"mold_risk"===t?"warn":""}>${o&&!this._outdoorOnly?q`<b>${Pt(e,"outdoor")}:</b> `:V}${Pt(e,t)}</li>`})}
    </ul>`}_renderRoomRecs(t){const e=this._lang,o=[];for(const i of t.rooms)for(const t of i.recs)o.push(q`<li class=${"mold_risk"===t?"warn":""}><b>${i.name}:</b> ${Pt(e,t)}</li>`);if(!o.length&&t.rooms.length&&o.push(q`<li class="ok">${Pt(e,"all_good")}</li>`),t.outdoor){const i=t.outdoor;for(const t of Tt({temperature:i.t?.value,humidity:i.h?.value,feelsLike:i.feels,uvIndex:i.uv,windSpeed:i.wind,condition:i.condition}))o.push(q`<li class="out"><b>${Pt(e,"outdoor")}:</b> ${Pt(e,t)}</li>`)}return o.length?q`<ul class="recs">${o}</ul>`:V}_historyEntities(){const t=this._config;if(t.history?.entities?.length)return t.history.entities;const e=[...this._multiRoom?(t.rooms??[]).map(t=>t.temperature):[],t.indoor?.temperature,t.outdoor?.temperature,...this._multiRoom?(t.rooms??[]).map(t=>t.humidity):[],t.indoor?.humidity,t.outdoor?.humidity,t.outdoor?.uv_index,t.outdoor?.wind_speed];return[...new Set(e.filter(t=>!!t))]}_renderHistory(){if(!1===this._config?.history?.show_history||!this._historyEntities().length)return V;const t=this._lang;return q`
      <div class="history">
        <button class="toggle" @click=${this._toggleHistory} aria-expanded=${this._historyOpen}>
          <span>${Pt(t,this._historyOpen?"hide_history":"show_history")}</span>
          <ha-icon icon=${this._historyOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${this._historyOpen?q`<div class="graph">${this._historyCard??V}</div>`:V}
      </div>
    `}_toggleHistory(){this._historyOpen=!this._historyOpen}async _ensureHistoryCard(){if(this._historyCard||!window.loadCardHelpers)return;const t=(await window.loadCardHelpers()).createCardElement({type:"history-graph",entities:this._historyEntities(),hours_to_show:this._config?.history?.hours_to_show??24});t.hass=this.hass,this._historyCard=t,this.requestUpdate()}updated(t){this._historyOpen&&(this._historyCard?t.has("hass")&&(this._historyCard.hass=this.hass):this._ensureHistoryCard())}_moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};Ft.styles=Nt,t([pt({attribute:!1})],Ft.prototype,"hass",void 0),t([mt()],Ft.prototype,"_config",void 0),t([mt()],Ft.prototype,"_historyOpen",void 0),Ft=t([ht("comfort-zone-card")],Ft);export{Ft as ComfortZoneCard};
