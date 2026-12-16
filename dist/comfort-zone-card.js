function t(t,e,i,s){var o,r=arguments.length,n=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(n=(r<3?o(n):r>3?o(e,i,n):o(e,i))||n);return r>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const n=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:c,getPrototypeOf:u}=Object,p=globalThis,m=p.trustedTypes,_=m?m.emptyScript:"",f=p.reactiveElementPolyfillSupport,g=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...c(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const r=o.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const r=this.constructor;if(!1===s&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[g("elementProperties")]=new Map,w[g("finalized")]=new Map,f?.({ReactiveElement:w}),(p.reactiveElementVersions??=[]).push("2.1.2");const b=globalThis,x=t=>t,A=b.trustedTypes,k=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,z=`<${C}>`,R=document,T=()=>R.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,M="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,P=/>/g,N=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,L=/"/g,B=/^(?:script|style|textarea|title)$/i,j=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),q=j(1),W=j(2),F=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),V=new WeakMap,G=R.createTreeWalker(R,129);function Z(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,s=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=H;for(let e=0;e<i;e++){const i=t[e];let a,l,d=-1,h=0;for(;h<i.length&&(n.lastIndex=h,l=n.exec(i),null!==l);)h=n.lastIndex,n===H?"!--"===l[1]?n=I:void 0!==l[1]?n=P:void 0!==l[2]?(B.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=N):void 0!==l[3]&&(n=N):n===N?">"===l[0]?(n=o??H,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?N:'"'===l[3]?L:D):n===L||n===D?n=N:n===I||n===P?n=H:(n=N,o=void 0);const c=n===N&&t[e+1].startsWith("/>")?" ":"";r+=n===H?i+z:d>=0?(s.push(a),i.slice(0,d)+S+i.slice(d)+E+c):i+E+(-2===d?e:c)}return[Z(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Y{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[l,d]=J(t,e);if(this.el=Y.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=d[r++],i=s.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?it:"?"===n[1]?st:"@"===n[1]?ot:et}),s.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(B.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],T()),G.nextNode(),a.push({type:2,index:++o});s.append(t[e],T())}}}else if(8===s.nodeType)if(s.data===C)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=R.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,s){if(e===F)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const r=O(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Q(t,o._$AS(t,e.values),o,s)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??R).importNode(e,!0);G.currentNode=s;let o=G.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new tt(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new rt(o,this,t)),this._$AV.push(e),a=i[++n]}r!==a?.index&&(o=G.nextNode(),r++)}return G.currentNode=R,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),O(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(R.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new X(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new Y(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new tt(this.O(T()),this.O(T()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(t,e=this,i,s){const o=this.strings;let r=!1;if(void 0===o)t=Q(this,t,e,0),r=!O(t)||t!==this._$AH&&t!==F,r&&(this._$AH=t);else{const s=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=Q(this,s[i+n],e,n),a===F&&(a=this._$AH[n]),r||=!O(a)||a!==this._$AH[n],a===K?t=K:t!==K&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!s&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class ot extends et{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??K)===F)return;const i=this._$AH,s=t===K&&i!==K||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==K&&(i===K||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const nt=b.litHtmlPolyfillSupport;nt?.(Y,tt),(b.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class lt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new tt(e.insertBefore(T(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}lt._$litElement$=!0,lt.finalized=!0,at.litElementHydrateSupport?.({LitElement:lt});const dt=at.litElementPolyfillSupport;dt?.({LitElement:lt}),(at.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ct={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:v},ut=(t=ct,e,i)=>{const{kind:s,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,o,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];e.call(this,i),this.requestUpdate(s,o,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function pt(t){return(e,i)=>"object"==typeof i?ut(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function mt(t){return pt({...t,state:!0,attribute:!1})}const _t={de:{id:"de",reference:"DIN EN 16798-1 (Kat. II) / UBA",temperature:{winter:{optimal:[20,23],acceptable:[18,25]},summer:{optimal:[22,26],acceptable:[20,27]}},humidity:{winter:{optimal:[40,60],acceptable:[30,65]},summer:{optimal:[40,60],acceptable:[30,70]}}},eu:{id:"eu",reference:"EN 16798-1 (Cat. II)",temperature:{winter:{optimal:[20,24],acceptable:[19,25]},summer:{optimal:[23,26],acceptable:[22,27]}},humidity:{winter:{optimal:[30,60],acceptable:[25,70]},summer:{optimal:[30,60],acceptable:[25,70]}}},ru:{id:"ru",reference:"ГОСТ 30494-2011",temperature:{winter:{optimal:[20,22],acceptable:[18,24]},summer:{optimal:[22,25],acceptable:[20,28]}},humidity:{winter:{optimal:[30,45],acceptable:[25,60]},summer:{optimal:[30,60],acceptable:[25,65]}}},us:{id:"us",reference:"ASHRAE 55 / EPA",temperature:{winter:{optimal:[20,23.5],acceptable:[19,24.5]},summer:{optimal:[23,26],acceptable:[22,27]}},humidity:{winter:{optimal:[30,50],acceptable:[25,60]},summer:{optimal:[30,60],acceptable:[25,65]}}},uk:{id:"uk",reference:"CIBSE Guide A / WHO",temperature:{winter:{optimal:[20,23],acceptable:[18,25]},summer:{optimal:[23,25],acceptable:[20,28]}},humidity:{winter:{optimal:[40,60],acceptable:[30,70]},summer:{optimal:[40,60],acceptable:[30,70]}}}},ft={optimal:[18,24],acceptable:[10,28]},gt={optimal:[30,70],acceptable:[20,85]},yt={DE:"de",AT:"de",CH:"de",LI:"de",LU:"de",RU:"ru",BY:"ru",KZ:"ru",KG:"ru",AM:"ru",UZ:"ru",TJ:"ru",MD:"ru",AZ:"ru",UA:"ru",US:"us",CA:"us",PR:"us",GB:"uk",IE:"uk"};const vt=new Set("BE BG CZ DK EE ES FI FR GR HR HU IT LT LV MT NL NO PL PT RO SE SI SK CY IS".split(" "));function $t(t,e){return t<e.acceptable[0]?-2:t<e.optimal[0]?-1:t>e.acceptable[1]?2:t>e.optimal[1]?1:0}function wt(t,e){const i=Math.max(Math.abs(t),Math.abs(e));return 0===i?"comfortable":1===i?"acceptable":"uncomfortable"}const bt=.45,xt=.8;function At(t,e){const[i,s]=e.optimal,[o,r]=e.acceptable;return t>=i&&t<=s?(t-(i+s)/2)/((s-i)/2||1)*bt:t>s?t<=r?bt+(t-s)/(r-s||1)*(xt-bt):Math.min(1,xt+(t-r)/(r-s||1)*(xt-bt)):t>=o?-.45-(i-t)/(i-o||1)*(xt-bt):Math.max(-1,-.8-(o-t)/(i-o||1)*(xt-bt))}function kt(t,e,i,s){const o=At(e,s),r=At(t,i),n=Math.hypot(o,r);if(0===n)return{x:0,y:0};const a=Math.min(.95,Math.max(Math.abs(o),Math.abs(r)));return{x:o/n*a,y:r/n*a}}function St(t,e){const i=243.12,s=Math.log(Math.max(e,.1)/100)+17.62*t/(i+t);return i*s/(17.62-s)}function Et(t,e){return 6.112*Math.exp(17.67*t/(t+243.5))*e*2.1674/(273.15+t)}function Ct(t,e,i){return t<=10&&void 0!==i&&i>4.8?function(t,e){const i=Math.pow(e,.16);return 13.12+.6215*t-11.37*i+.3965*t*i}(t,i):t>=26.7?Math.max(t,function(t,e){const i=9*t/5+32;let s=.5*(i+61+1.2*(i-68)+.094*e);return(s+i)/2>=80&&(s=2.04901523*i-42.379+10.14333127*e-.22475541*i*e-.00683783*i*i-.05481717*e*e+.00122874*i*i*e+85282e-8*i*e*e-199e-8*i*i*e*e,e<13&&i>=80&&i<=112?s-=(13-e)/4*Math.sqrt((17-Math.abs(i-95))/17):e>85&&i>=80&&i<=87&&(s+=(e-85)/10*((87-i)/5))),5*(s-32)/9}(t,e)):t}function zt(t,e,i){const s=[],o=$t(t.temperature,e.t),r=$t(t.humidity,e.h),n=void 0!==i?.temperature&&void 0!==i?.humidity,a=Et(t.temperature,t.humidity),l=n?Et(i.temperature,i.humidity):void 0,d=n&&i.temperature<10;return o>0&&d&&r<=0?s.push("heat_down"):o>0?n&&i.temperature<t.temperature-2&&(l??99)<=a+1?s.push("cool_ventilate"):n&&i.temperature>=t.temperature?s.push("close_windows_day","cool_down"):s.push("cool_down"):o<0&&s.push("heat_up"),r>0?void 0!==l&&l<a-1&&(o>=0||i.temperature>=t.temperature-10)?s.push("ventilate"):s.push("dehumidify"):r<0&&s.push("humidify"),(t.humidity>=70||St(t.temperature,t.humidity)>=t.temperature-3)&&(s.includes("mold_risk")||s.push("mold_risk")),s.length?[...new Set(s)]:["all_good"]}const Rt=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]);function Tt(t){const e=[],i=t.feelsLike??t.temperature;void 0!==i&&(i<=0?e.push("out_hat"):i<10&&e.push("out_warm_clothes"),i>=28&&e.push("out_drink"));const s=t.uvIndex;return void 0!==s?((s>=6||void 0!==i&&i>=30)&&e.push("out_shade"),s>=3&&e.push("out_sunscreen")):void 0!==i&&i>=30&&e.push("out_shade"),t.condition&&Rt.has(t.condition)&&e.push("out_umbrella"),void 0!==t.windSpeed&&t.windSpeed>=40&&e.push("out_wind"),e}const Ot={en:{language:"English",card:{title:"Comfort",hot:"Hot",cold:"Cold",dry:"Dry",humid:"Humid",indoor:"Indoor",outdoor:"Outdoor",temperature:"Temperature",humidity:"Humidity",dew_point:"Dew point",feels_like:"Feels like",uv_index:"UV",comfortable:"Comfortable",not_everywhere:"Not comfortable everywhere",acceptable:"Acceptable",uncomfortable:"Uncomfortable",show_history:"Show history",hide_history:"Hide history",unavailable:"Unavailable"},recommendations:{all_good:"All good, nothing to do",heat_up:"Turn up the heating",heat_down:"Turn the heating down",cool_down:"Cool the room down",cool_ventilate:"Air the room, it's cooler outside",close_windows_day:"Keep windows and blinds closed during the day",humidify:"Turn on the humidifier",dehumidify:"Turn on the dehumidifier",ventilate:"Air the room",mold_risk:"Mould risk: air the room and check cold walls",out_hat:"Wear a hat and gloves",out_warm_clothes:"Dress warmly",out_shade:"Stay in the shade",out_sunscreen:"Use sunscreen",out_drink:"Drink plenty of water",out_umbrella:"Take an umbrella",out_wind:"Strong wind, take care"},status:{temperature:{"-2":"Cold","-1":"Cool",0:"Comfortable",1:"Warm",2:"Hot"},humidity:{"-2":"very dry","-1":"dry",1:"humid",2:"very humid"},and:"and"},editor:{name:"Title (e.g. room name)",indoor:"Indoor",outdoor:"Outdoor",rooms:"Rooms (several rooms on one card; replaces Indoor)",temperature:"Temperature sensor",humidity:"Humidity sensor",weather:"Weather entity",uv_index:"UV index sensor",wind_speed:"Wind speed sensor",region:"Comfort standard",season:"Season",layout:"Layout",display:"Display",show_target:"Show target",show_readings:"Show readings",show_outdoor_readings:"Show outdoor readings",show_recommendations:"Show recommendations",show_dew_point:"Show dew point",show_feels_like:"Show feels-like temperature",show_status:"Show comfort status",show_trend:"Show trend arrows (change over the last hour)",area:"Area (opens when the room name is clicked)",navigation_path:"Navigation path (instead of the area)",history:"History",show_history:"Show history",history_expanded:"Expanded by default",hours_to_show:"Hours to show",entities:"Sensors in history (default: all configured sensors)"},options:{auto:"Automatic",de:"Germany (DIN EN 16798-1 / UBA)",eu:"EU (EN 16798-1)",ru:"Russia / CIS (GOST 30494)",us:"USA / Canada (ASHRAE 55)",uk:"UK / Ireland (CIBSE)",winter:"Heating season",summer:"Cooling season",stacked:"Target above readings","target-left":"Target left","target-right":"Target right"}},de:{language:"Deutsch",card:{title:"Komfort",hot:"Warm",cold:"Kalt",dry:"Trocken",humid:"Feucht",indoor:"Innen",outdoor:"Außen",temperature:"Temperatur",humidity:"Luftfeuchte",dew_point:"Taupunkt",feels_like:"Gefühlt",uv_index:"UV",comfortable:"Behaglich",not_everywhere:"Nicht überall behaglich",acceptable:"Akzeptabel",uncomfortable:"Unbehaglich",show_history:"Verlauf anzeigen",hide_history:"Verlauf ausblenden",unavailable:"Nicht verfügbar"},recommendations:{all_good:"Alles im grünen Bereich",heat_up:"Heizung höher stellen",heat_down:"Heizung herunterdrehen",cool_down:"Raum abkühlen",cool_ventilate:"Lüften, draußen ist es kühler",close_windows_day:"Tagsüber Fenster und Rollläden geschlossen halten",humidify:"Luftbefeuchter einschalten",dehumidify:"Luftentfeuchter einschalten",ventilate:"Raum lüften",mold_risk:"Schimmelgefahr: lüften und kalte Wände prüfen",out_hat:"Mütze und Handschuhe anziehen",out_warm_clothes:"Warm anziehen",out_shade:"Im Schatten bleiben",out_sunscreen:"Sonnencreme benutzen",out_drink:"Viel trinken",out_umbrella:"Regenschirm mitnehmen",out_wind:"Starker Wind, Vorsicht"},status:{temperature:{"-2":"Kalt","-1":"Kühl",0:"Behaglich",1:"Warm",2:"Heiß"},humidity:{"-2":"sehr trocken","-1":"trocken",1:"feucht",2:"sehr feucht"},and:"und"},editor:{name:"Titel (z. B. Raumname)",indoor:"Innen",outdoor:"Außen",rooms:"Räume (mehrere Räume auf einer Karte; ersetzt Innen)",temperature:"Temperatursensor",humidity:"Feuchtesensor",weather:"Wetter-Entität",uv_index:"UV-Index-Sensor",wind_speed:"Windgeschwindigkeit-Sensor",region:"Komfort-Norm",season:"Jahreszeit",layout:"Layout",display:"Anzeige",show_target:"Zielscheibe anzeigen",show_readings:"Messwerte anzeigen",show_outdoor_readings:"Außenwerte anzeigen",show_recommendations:"Empfehlungen anzeigen",show_dew_point:"Taupunkt anzeigen",show_feels_like:"Gefühlte Temperatur anzeigen",show_status:"Komfortstatus anzeigen",show_trend:"Trendpfeile anzeigen (Änderung in der letzten Stunde)",area:"Bereich (öffnet sich beim Klick auf den Raumnamen)",navigation_path:"Navigationspfad (statt des Bereichs)",history:"Verlauf",show_history:"Verlauf anzeigen",history_expanded:"Standardmäßig ausgeklappt",hours_to_show:"Stunden",entities:"Sensoren im Verlauf (Standard: alle konfigurierten Sensoren)"},options:{auto:"Automatisch",de:"Deutschland (DIN EN 16798-1 / UBA)",eu:"EU (EN 16798-1)",ru:"Russland / GUS (GOST 30494)",us:"USA / Kanada (ASHRAE 55)",uk:"UK / Irland (CIBSE)",winter:"Heizperiode",summer:"Kühlperiode",stacked:"Zielscheibe über Messwerten","target-left":"Zielscheibe links","target-right":"Zielscheibe rechts"}},ru:{language:"Русский",card:{title:"Комфорт",hot:"Жарко",cold:"Холодно",dry:"Сухо",humid:"Влажно",indoor:"Дома",outdoor:"Улица",temperature:"Температура",humidity:"Влажность",dew_point:"Точка росы",feels_like:"Ощущается",uv_index:"УФ",comfortable:"Комфортно",not_everywhere:"Не везде комфортно",acceptable:"Допустимо",uncomfortable:"Некомфортно",show_history:"Показать историю",hide_history:"Скрыть историю",unavailable:"Недоступно"},recommendations:{all_good:"Всё в норме",heat_up:"Включите отопление",heat_down:"Убавьте отопление",cool_down:"Охладите помещение",cool_ventilate:"Проветрите, на улице прохладнее",close_windows_day:"Днём держите окна и шторы закрытыми",humidify:"Включите увлажнитель",dehumidify:"Включите осушитель",ventilate:"Проветрите помещение",mold_risk:"Риск плесени: проветрите и проверьте холодные стены",out_hat:"Наденьте шапку и перчатки",out_warm_clothes:"Оденьтесь потеплее",out_shade:"Держитесь в тени",out_sunscreen:"Используйте солнцезащитный крем",out_drink:"Пейте больше воды",out_umbrella:"Возьмите зонт",out_wind:"Сильный ветер, будьте осторожны"},status:{temperature:{"-2":"Холодно","-1":"Прохладно",0:"Комфортно",1:"Тепло",2:"Жарко"},humidity:{"-2":"очень сухо","-1":"сухо",1:"влажно",2:"очень влажно"},and:"и"},editor:{name:"Заголовок (например, комната)",indoor:"Помещение",outdoor:"Улица",rooms:"Комнаты (несколько на одной карточке, вместо «Помещение»)",temperature:"Датчик температуры",humidity:"Датчик влажности",weather:"Сущность погоды",uv_index:"Датчик УФ-индекса",wind_speed:"Датчик скорости ветра",region:"Стандарт комфорта",season:"Сезон",layout:"Расположение",display:"Отображение",show_target:"Показывать мишень",show_readings:"Показывать показания",show_outdoor_readings:"Показывать показания улицы",show_recommendations:"Показывать рекомендации",show_dew_point:"Показывать точку росы",show_feels_like:"Показывать «ощущается как»",show_status:"Показывать статус комфорта",show_trend:"Показывать стрелки тренда (изменение за последний час)",area:"Область (открывается по нажатию на название комнаты)",navigation_path:"Путь навигации (вместо области)",history:"История",show_history:"Показывать историю",history_expanded:"Развёрнута по умолчанию",hours_to_show:"Часов",entities:"Сенсоры в истории (по умолчанию все добавленные датчики)"},options:{auto:"Автоматически",de:"Германия (DIN EN 16798-1 / UBA)",eu:"ЕС (EN 16798-1)",ru:"Россия / СНГ (ГОСТ 30494)",us:"США / Канада (ASHRAE 55)",uk:"Великобритания / Ирландия (CIBSE)",winter:"Отопительный период",summer:"Тёплый период",stacked:"Мишень над показаниями","target-left":"Мишень слева","target-right":"Мишень справа"}}},Ut=Ot.en;function Mt(t){const e=(t??"en").toLowerCase();return Ot[e]??Ot[e.slice(0,2)]??Ut}const Ht=(t,e,i)=>t[e][i]??Ut[e][i];function It(t,e){const i=Mt(t);return Ht(i,"card",e)??Ht(i,"recommendations",e)??e}function Pt(t,e){return Ht(Mt(t),"editor",e)??e}function Nt(t,[e,i]){const s=Mt(t).status,o=s.temperature[String(e)];return 0===i?o:`${o} ${s.and} ${s.humidity[String(i)]}`}const Dt=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(i,t,s)})`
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
  .room-name.link { cursor: pointer; }
  .room-name.link:hover { text-decoration: underline; text-underline-offset: 3px; }
  .room.missing > * { opacity: 0.45; }
  .room.missing .chip { opacity: 1; color: var(--secondary-text-color); }
  .trend {
    font-size: 0.75em;
    margin-left: 2px;
    color: var(--secondary-text-color);
    vertical-align: 0.1em;
  }
  .value .trend { font-size: 0.4em; vertical-align: 0.9em; margin-left: 4px; }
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
`,Lt=(t,e)=>({select:{mode:"dropdown",options:e.map(e=>{return{value:e,label:(i=t,s=e,Ht(Mt(i),"options",s)??s)};var i,s})}}),Bt=t=>({entity:{domain:"sensor",...t?{device_class:t}:{}}});const jt={show_target:!0,show_readings:!0,show_outdoor_readings:!0,show_recommendations:!0,show_dew_point:!0,show_feels_like:!0,show_status:!0,show_trend:!0};let qt=class extends lt{setConfig(t){this._config=t}get _lang(){return this.hass?.locale?.language??this.hass?.language}render(){if(!this.hass||!this._config)return K;const t={region:"auto",season:"auto",layout:"stacked",...this._config,display:{...jt,...this._config.display},history:{show_history:!0,hours_to_show:24,...this._config.history}};return q`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${e=this._lang,[{name:"name",selector:{text:{}}},{name:"indoor",type:"expandable",expanded:!0,icon:"mdi:home-thermometer",schema:[{name:"temperature",selector:Bt("temperature")},{name:"humidity",selector:Bt("humidity")}]},{name:"rooms",selector:{object:{multiple:!0,label_field:"name",fields:{name:{label:Pt(e,"name"),selector:{text:{}}},temperature:{label:Pt(e,"temperature"),required:!0,selector:Bt("temperature")},humidity:{label:Pt(e,"humidity"),required:!0,selector:Bt("humidity")},area:{label:Pt(e,"area"),selector:{area:{}}},navigation_path:{label:Pt(e,"navigation_path"),selector:{navigation:{}}}}}}},{name:"outdoor",type:"expandable",icon:"mdi:weather-partly-cloudy",schema:[{name:"weather",selector:{entity:{domain:"weather"}}},{name:"temperature",selector:Bt("temperature")},{name:"humidity",selector:Bt("humidity")},{name:"uv_index",selector:Bt()},{name:"wind_speed",selector:Bt("wind_speed")}]},{type:"grid",name:"",schema:[{name:"region",selector:Lt(e,["auto","de","eu","ru","us","uk"])},{name:"season",selector:Lt(e,["auto","winter","summer"])}]},{name:"layout",selector:Lt(e,["stacked","target-left","target-right"])},{name:"display",type:"expandable",icon:"mdi:eye",schema:[{type:"grid",name:"",schema:["show_target","show_readings","show_outdoor_readings","show_recommendations","show_dew_point","show_feels_like","show_status","show_trend"].map(t=>({name:t,default:!0,selector:{boolean:{}}}))}]},{name:"history",type:"expandable",icon:"mdi:chart-line",schema:[{type:"grid",name:"",schema:[{name:"show_history",default:!0,selector:{boolean:{}}},{name:"history_expanded",selector:{boolean:{}}}]},{name:"hours_to_show",selector:{number:{min:1,max:168,mode:"box"}}},{name:"entities",selector:{entity:{multiple:!0}}}]}]}
        .computeLabel=${t=>Pt(this._lang,t.name)}
        @value-changed=${this._changed}
      ></ha-form>
    `;var e}_changed(t){t.stopPropagation();const e={...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};t([pt({attribute:!1})],qt.prototype,"hass",void 0),t([mt()],qt.prototype,"_config",void 0),qt=t([ht("comfort-zone-card-editor")],qt);console.info("%c COMFORT-ZONE-CARD %c 0.3.0 ","color:#fff;background:#4caf50;font-weight:700","color:#4caf50;background:#fff"),window.customCards=window.customCards??[],window.customCards.push({type:"comfort-zone-card",name:"Comfort Zone Card",description:"Temperature & humidity comfort zone with target, readings, recommendations and history",preview:!0,documentationURL:"https://github.com/Barma-lej/comfort-zone-card"});const Wt=["#ffffff","#ce93d8","#ffd54f","#f48fb1","#80cbc4","#bcaaa4","#9fa8da","#e6ee9c"],Ft={temperature:.5,humidity:3},Kt=t=>{if(null==t||""===t)return;const e="number"==typeof t?t:parseFloat(t);return Number.isFinite(e)?e:void 0},Vt=(t,e)=>e&&/F/i.test(e)?5*(t-32)/9:t;function Gt(t,e){switch((e??"km/h").toLowerCase()){case"m/s":return 3.6*t;case"mph":return 1.609344*t;case"kn":case"kt":return 1.852*t;case"ft/s":return 1.09728*t;default:return t}}let Zt=class extends lt{constructor(){super(...arguments),this._historyOpen=!1,this._trendBase={},this._trendFetchedAt=0,this._trendLoading=!1}static getConfigElement(){return document.createElement("comfort-zone-card-editor")}static getStubConfig(t){const e=Object.keys(t?.states??{}),i=i=>e.find(e=>e.startsWith("sensor.")&&t.states[e].attributes.device_class===i);return{indoor:{temperature:i("temperature"),humidity:i("humidity")},outdoor:{weather:e.find(t=>t.startsWith("weather."))}}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={layout:"stacked",region:"auto",season:"auto",...t},this._historyOpen=!!t.history?.history_expanded,this._historyCard=void 0,this._trendFetchedAt=0}getCardSize(){return this._historyOpen?10:6}getGridOptions(){return{columns:6,min_columns:4,rows:"auto"}}get _lang(){return this.hass?.locale?.language??this.hass?.language}_display(t,e=!0){return this._config?.display?.[t]??e}_entity(t){return t?this.hass?.states[t]:void 0}_snapshot(){const t=this.hass,e=this._config,i=this._entity(e.indoor?.temperature),s=this._entity(e.indoor?.humidity),o=this._entity(e.outdoor?.weather),r=this._entity(e.outdoor?.temperature),n=this._entity(e.outdoor?.humidity),a=this._entity(e.outdoor?.uv_index),l=this._entity(e.outdoor?.wind_speed),d=t.config.unit_system?.temperature,h=this._entity(e.rooms?.[0]?.temperature),c=/F/i.test(i?.attributes.unit_of_measurement??h?.attributes.unit_of_measurement??r?.attributes.unit_of_measurement??d??"°C")?"°F":"°C",u=void 0!==Kt(r?.state)?Vt(Kt(r.state),r.attributes.unit_of_measurement):void 0!==Kt(o?.attributes.temperature)?Vt(Kt(o.attributes.temperature),o.attributes.temperature_unit??d):void 0,p=Kt(n?.state)??Kt(o?.attributes.humidity),m=void 0!==Kt(l?.state)?Gt(Kt(l.state),l.attributes.unit_of_measurement):void 0!==Kt(o?.attributes.wind_speed)?Gt(Kt(o.attributes.wind_speed),o.attributes.wind_speed_unit):void 0,_=Kt(a?.state)??Kt(o?.attributes.uv_index),f=r?void 0:Kt(o?.attributes.apparent_temperature),g=void 0===u?void 0:void 0!==f?Vt(f,o.attributes.temperature_unit??d):Ct(u,p??50,m),y=e.region&&"auto"!==e.region?e.region:function(t){if(!t)return"de";const e=t.toUpperCase();return yt[e]?yt[e]:vt.has(e)?"eu":"de"}(t.config.country),v=e.season&&"auto"!==e.season?e.season:function(t,e,i){if(void 0!==i&&Number.isFinite(i)){if(i>=18)return"summer";if(i<=12)return"winter"}const s=t.getMonth(),o=s>=4&&s<=8;return(e??52)<0?o?"winter":"summer":o?"summer":"winter"}(new Date,t.config.latitude,u),$=_t[y],w={t:$.temperature[v],h:$.humidity[v]},b={unit:c,region:y,season:v,zones:w,recs:[],rooms:[],missingRooms:[]},x=Kt(i?.state),A=Kt(s?.state);if(void 0!==x&&void 0!==A){const t=Vt(x,i.attributes.unit_of_measurement);b.indoor={t:{value:t,entity:i.entity_id},h:{value:A,entity:s.entity_id},status:wt($t(t,w.t),$t(A,w.h)),levels:[$t(t,w.t),$t(A,w.h)],dew:St(t,A)}}const k={temperature:u,humidity:p,feelsLike:g,uvIndex:_,windSpeed:m,condition:o?.state};if(void 0===u&&void 0===p||(b.outdoor={t:void 0!==u?{value:u,entity:r?.entity_id??o?.entity_id}:void 0,h:void 0!==p?{value:p,entity:n?.entity_id??o?.entity_id}:void 0,feels:g,uv:_,wind:m,condition:o?.state,status:void 0!==g&&void 0!==p?wt($t(g,ft),$t(p,gt)):void 0,levels:void 0!==g&&void 0!==p?[$t(g,ft),$t(p,gt)]:void 0}),this._multiRoom)for(const[t,i]of(e.rooms??[]).entries()){const e=this._entity(i.temperature),s=this._entity(i.humidity),o=Kt(e?.state),r=Kt(s?.state),n=i.name||e?.attributes.friendly_name||s?.attributes.friendly_name||`#${t+1}`;if(void 0===o||void 0===r){b.missingRooms.push({index:t,name:n,entity:void 0===o?i.temperature:i.humidity});continue}const a=Vt(o,e.attributes.unit_of_measurement),l=[$t(a,w.t),$t(r,w.h)];b.rooms.push({index:t,name:n,t:{value:a,entity:e.entity_id},h:{value:r,entity:s.entity_id},status:wt(...l),levels:l,dew:St(a,r),recs:zt({temperature:a,humidity:r},w,k).filter(t=>"all_good"!==t)})}return b.indoor&&!this._multiRoom&&b.recs.push(...zt({temperature:b.indoor.t.value,humidity:b.indoor.h.value},w,k)),b.outdoor&&b.recs.push(...Tt(k)),b}get _multiRoom(){return!!this._config?.rooms?.length}get _outdoorOnly(){return!this._multiRoom&&!this._config?.indoor?.temperature&&!this._config?.indoor?.humidity}render(){if(!this._config||!this.hass)return K;const t=this._snapshot(),e=this._lang,i=this._display("show_target"),s=this._display("show_readings"),o=i&&s?this._config.layout??"stacked":"stacked",r=this._outdoorOnly?t.outdoor:t.indoor,n=this._multiRoom,a=t.rooms.length?t.rooms.some(t=>"uncomfortable"===t.status)?"uncomfortable":t.rooms.some(t=>"acceptable"===t.status)?"acceptable":"comfortable":void 0;return q`
      <ha-card>
        <div class="header">
          <div class="name">${this._config.name??It(e,"title")}</div>
          ${n?this._display("show_status")&&a?q`<div class="status ${a}">${It(e,"comfortable"===a?"comfortable":"not_everywhere")}</div>`:K:this._display("show_status")&&r?.levels?q`<div class="status ${r.status}">${Nt(e,r.levels)}</div>`:K}
        </div>
        ${(n?t.rooms.length:r?.levels)?K:q`<div class="warning">${It(e,"unavailable")}</div>`}
        <div class="body layout-${o}">
          ${i?q`<div class="target">${this._renderTarget(t)}</div>`:K}
          ${s?q`<div class="readings">${n?this._renderRooms(t):this._renderReadings(t)}</div>`:K}
        </div>
        ${this._display("show_recommendations")?this._renderRecs(t):K}
        ${this._renderHistory()}
      </ha-card>
    `}_renderTarget(t){const e=this._lang,i=145,s=100,o=78,r=t=>({cx:i+t.x*o,cy:s-t.y*o}),n=t.indoor&&!this._multiRoom?r(kt(t.indoor.t.value,t.indoor.h.value,t.zones.t,t.zones.h)):void 0,a=t.outdoor,l=void 0!==a?.feels&&a.h?r(kt(a.feels,a.h.value,ft,gt)):void 0;return q`
      <svg viewBox="0 0 290 200" role="img" aria-label=${(this._outdoorOnly?a?.levels:t.indoor?.levels)?Nt(e,this._outdoorOnly?a.levels:t.indoor.levels):It(e,"unavailable")}>
        <circle class="ring outer" cx=${i} cy=${s} r=${o} />
        <circle class="ring acceptable" cx=${i} cy=${s} r=${o*xt} />
        <circle class="ring optimal" cx=${i} cy=${s} r=${35.1} />
        <line class="axis" x1=${67} y1=${s} x2=${223} y2=${s} />
        <line class="axis" x1=${i} y1=${22} x2=${i} y2=${178} />
        <text class="label" x=${i} y=${14} text-anchor="middle">${It(e,"hot")}</text>
        <text class="label" x=${i} y=${196} text-anchor="middle">${It(e,"cold")}</text>
        <text class="label" x=${61} y=${104.5} text-anchor="end">${It(e,"dry")}</text>
        <text class="label" x=${229} y=${104.5} text-anchor="start">${It(e,"humid")}</text>
        ${l?W`<g class="dot outdoor ${a?.status??""}" style="transform: translate(${l.cx}px, ${l.cy}px)">
                  <title>${It(e,"outdoor")}</title>
                  <circle r="7" />
                  <circle class="core" r="2.5" />
                </g>`:K}
        ${t.rooms.map(e=>{const i=e.index,s=r(kt(e.t.value,e.h.value,t.zones.t,t.zones.h));return W`<g class="dot room-dot" style="transform: translate(${s.cx}px, ${s.cy}px)">
                  <title>${e.name}</title>
                  <circle r="7.5" style="fill: ${Wt[i%Wt.length]}" />
                  <text text-anchor="middle" y="3.3">${i+1}</text>
                </g>`})}
        ${n&&!this._multiRoom?W`<g class="dot indoor" style="transform: translate(${n.cx}px, ${n.cy}px)">
                  <title>${It(e,"indoor")}</title>
                  <circle r="8" />
                </g>`:K}
      </svg>
      ${l&&n&&!this._multiRoom?q`<div class="legend">
            <span><i class="lg indoor"></i>${It(e,"indoor")}</span>
            <span><i class="lg outdoor"></i>${It(e,"outdoor")}</span>
          </div>`:K}
    `}_fmtT(t,e){return((t,e)=>"°F"===e?9*t/5+32:t)(t,e).toFixed(1)}_renderReadings(t){const e=this._lang,i=t.unit,s=t.indoor,o=t.outdoor,r=t=>{const i=t.filter(([,t])=>void 0!==t);return i.length?q`<div class="extras">${i.map(([t,i])=>q`<span><span class="k">${It(e,t)}</span> ${i}</span>`)}</div>`:K};return this._outdoorOnly?o?q`
        <div class="main">
          ${o.t?q`<div class="reading" title=${It(e,"temperature")} @click=${()=>this._moreInfo(o.t.entity)}>
                <div class="value">${this._fmtT(o.t.value,i)}<span class="unit">${i}</span>${this._trend(o.t.entity,o.t.value,"temperature")}</div>
              </div>`:K}
          ${o.h?q`<div class="reading" title=${It(e,"humidity")} @click=${()=>this._moreInfo(o.h.entity)}>
                <div class="value">${Math.round(o.h.value)}<span class="unit">%</span>${this._trend(o.h.entity,o.h.value,"humidity")}</div>
              </div>`:K}
        </div>
        ${r([["feels_like",this._display("show_feels_like")&&void 0!==o.feels?`${this._fmtT(o.feels,i)} ${i}`:void 0],["dew_point",this._display("show_dew_point")&&o.t&&o.h?`${this._fmtT(St(o.t.value,o.h.value),i)} ${i}`:void 0],["uv_index",void 0!==o.uv?String(Math.round(o.uv)):void 0]])}
      `:q``:q`
      ${s?q`<div class="main">
              <div class="reading" title=${It(e,"temperature")} @click=${()=>this._moreInfo(s.t.entity)}>
                <div class="value">${this._fmtT(s.t.value,i)}<span class="unit">${i}</span>${this._trend(s.t.entity,s.t.value,"temperature")}</div>
              </div>
              <div class="reading" title=${It(e,"humidity")} @click=${()=>this._moreInfo(s.h.entity)}>
                <div class="value">${Math.round(s.h.value)}<span class="unit">%</span>${this._trend(s.h.entity,s.h.value,"humidity")}</div>
              </div>
            </div>
            ${r([["dew_point",this._display("show_dew_point")?`${this._fmtT(s.dew,i)} ${i}`:void 0]])}`:K}
      ${o&&this._display("show_outdoor_readings")?q`<div class="outdoor-row">
            <span class="k">${It(e,"outdoor")}</span>
            ${o.t?q`<span class="v" @click=${()=>this._moreInfo(o.t.entity)}>${this._fmtT(o.t.value,i)} ${i}</span>`:K}
            ${o.h?q`<span class="v" @click=${()=>this._moreInfo(o.h.entity)}>${Math.round(o.h.value)} %</span>`:K}
            ${o.status?q`<span class="chip ${o.status}">${Nt(e,o.levels)}</span>`:K}
          </div>
          ${r([["feels_like",this._display("show_feels_like")&&void 0!==o.feels?`${this._fmtT(o.feels,i)} ${i}`:void 0],["dew_point",this._display("show_dew_point")&&o.t&&o.h?`${this._fmtT(St(o.t.value,o.h.value),i)} ${i}`:void 0],["uv_index",void 0!==o.uv?String(Math.round(o.uv)):void 0]])}`:K}
    `}_renderRooms(t){const e=this._lang,i=t.unit;return q`
      <div class="rooms">
        ${[...t.rooms,...t.missingRooms].sort((t,e)=>t.index-e.index).map(t=>{const s=t.index,o=q`<span class="badge" style="background: ${Wt[s%Wt.length]}">${s+1}</span>`,r=q`<span class="room-name link" title=${t.name} @click=${()=>this._openRoom(s)}>${t.name}</span>`;return"t"in t?q`<div class="room">
              ${o}${r}
              <span class="v" @click=${()=>this._moreInfo(t.t.entity)}>${this._fmtT(t.t.value,i)}<span class="u">${i}</span>${this._trend(t.t.entity,t.t.value,"temperature")}</span>
              <span class="v" @click=${()=>this._moreInfo(t.h.entity)}>${Math.round(t.h.value)}<span class="u">%</span>${this._trend(t.h.entity,t.h.value,"humidity")}</span>
              ${this._display("show_status")?q`<span class="chip ${t.status}">${Nt(e,t.levels)}</span>`:K}
            </div>`:q`<div class="room missing">
                ${o}${r}
                <span class="v" @click=${()=>this._moreInfo(t.entity)}>—</span><span class="v">—</span>
                <span class="chip unavailable">${It(e,"unavailable")}</span>
              </div>`})}
        ${this._renderOutdoorRoomRow(t)}
      </div>
    `}_renderOutdoorRoomRow(t){const e=t.outdoor;if(!e||!this._display("show_outdoor_readings"))return K;const i=this._lang,s=t.unit,o=[["feels_like",this._display("show_feels_like")&&void 0!==e.feels?`${this._fmtT(e.feels,s)} ${s}`:void 0],["dew_point",this._display("show_dew_point")&&e.t&&e.h?`${this._fmtT(St(e.t.value,e.h.value),s)} ${s}`:void 0],["uv_index",void 0!==e.uv?String(Math.round(e.uv)):void 0]].filter(([,t])=>void 0!==t);return q`<div class="room outdoor">
      <span class="badge outdoor-badge" title=${It(i,"outdoor")}></span>
      <span class="room-name">${It(i,"outdoor")}</span>
      ${e.t?q`<span class="v" @click=${()=>this._moreInfo(e.t.entity)}>${this._fmtT(e.t.value,s)}<span class="u">${s}</span>${this._trend(e.t.entity,e.t.value,"temperature")}</span>`:q`<span></span>`}
      ${e.h?q`<span class="v" @click=${()=>this._moreInfo(e.h.entity)}>${Math.round(e.h.value)}<span class="u">%</span>${this._trend(e.h.entity,e.h.value,"humidity")}</span>`:q`<span></span>`}
      ${this._display("show_status")&&e.status?q`<span class="chip ${e.status}">${Nt(i,e.levels)}</span>`:K}
      ${o.length?q`<span class="room-extras">${o.map(([t,e])=>q`<span><span class="k">${It(i,t)}</span> ${e}</span>`)}</span>`:K}
    </div>`}_renderRecs(t){if(this._multiRoom)return this._renderRoomRecs(t);if(!t.recs.length)return K;const e=this._lang;return q`<ul class="recs">
      ${t.recs.map(t=>{const i=t.startsWith("out_");return q`<li class=${i?"out":"all_good"===t?"ok":"mold_risk"===t?"warn":""}>${i&&!this._outdoorOnly?q`<b>${It(e,"outdoor")}:</b> `:K}${It(e,t)}</li>`})}
    </ul>`}_renderRoomRecs(t){const e=this._lang,i=[];for(const s of t.rooms)for(const t of s.recs)i.push(q`<li class=${"mold_risk"===t?"warn":""}><b>${s.name}:</b> ${It(e,t)}</li>`);if(!i.length&&t.rooms.length&&i.push(q`<li class="ok">${It(e,"all_good")}</li>`),t.outdoor){const s=t.outdoor;for(const t of Tt({temperature:s.t?.value,humidity:s.h?.value,feelsLike:s.feels,uvIndex:s.uv,windSpeed:s.wind,condition:s.condition}))i.push(q`<li class="out"><b>${It(e,"outdoor")}:</b> ${It(e,t)}</li>`)}return i.length?q`<ul class="recs">${i}</ul>`:K}_historyEntities(){const t=this._config;if(t.history?.entities?.length)return t.history.entities;const e=[...this._multiRoom?(t.rooms??[]).map(t=>t.temperature):[],t.indoor?.temperature,t.outdoor?.temperature,...this._multiRoom?(t.rooms??[]).map(t=>t.humidity):[],t.indoor?.humidity,t.outdoor?.humidity,t.outdoor?.uv_index,t.outdoor?.wind_speed];return[...new Set(e.filter(t=>!!t))]}_renderHistory(){if(!1===this._config?.history?.show_history||!this._historyEntities().length)return K;const t=this._lang;return q`
      <div class="history">
        <button class="toggle" @click=${this._toggleHistory} aria-expanded=${this._historyOpen}>
          <span>${It(t,this._historyOpen?"hide_history":"show_history")}</span>
          <ha-icon icon=${this._historyOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${this._historyOpen?q`<div class="graph">${this._historyCard??K}</div>`:K}
      </div>
    `}_toggleHistory(){this._historyOpen=!this._historyOpen}async _ensureHistoryCard(){if(this._historyCard||!window.loadCardHelpers)return;const t=(await window.loadCardHelpers()).createCardElement({type:"history-graph",entities:this._historyEntities(),hours_to_show:this._config?.history?.hours_to_show??24});t.hass=this.hass,this._historyCard=t,this.requestUpdate()}updated(t){t.has("hass")&&this._display("show_trend")&&Date.now()-this._trendFetchedAt>6e5&&this._loadTrends(),this._historyOpen&&(this._historyCard?t.has("hass")&&(this._historyCard.hass=this.hass):this._ensureHistoryCard())}_trendEntities(){const t=this._config,e=[t.indoor?.temperature,t.indoor?.humidity,...(t.rooms??[]).flatMap(t=>[t.temperature,t.humidity]),t.outdoor?.temperature,t.outdoor?.humidity];return[...new Set(e.filter(t=>!!t&&t.startsWith("sensor.")))]}async _loadTrends(){if(!this.hass?.callWS||this._trendLoading)return;const t=this._trendEntities();if(t.length){this._trendLoading=!0;try{const e=new Date(Date.now()-36e5).toISOString(),i=await this.hass.callWS({type:"history/history_during_period",start_time:e,entity_ids:t,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),s={};for(const e of t){const t=Kt(i?.[e]?.find(t=>void 0!==Kt(t.s))?.s);void 0!==t&&(s[e]=Vt(t,this.hass.states[e]?.attributes.unit_of_measurement))}this._trendBase=s,this._trendFetchedAt=Date.now(),this.requestUpdate()}catch{this._trendFetchedAt=Date.now()}finally{this._trendLoading=!1}}}_trend(t,e,i){if(!t||!this._display("show_trend"))return K;const s=this._trendBase[t];if(void 0===s)return K;const o=e-s;if(Math.abs(o)<Ft[i])return K;const r="humidity"===i?"%":/F/i.test(this.hass?.states[t]?.attributes.unit_of_measurement??"")?"°F":"°C",n="humidity"===i?Math.round(o):("°F"===r?1.8*o:o).toFixed(1);return q`<span class="trend ${o>0?"up":"down"}" title=${`${o>0?"+":""}${n} ${r} / 1 h`}>${o>0?"↑":"↓"}</span>`}_openRoom(t){const e=this._config?.rooms?.[t];if(!e)return;const i=e.navigation_path??(this._roomArea(e)?`/config/areas/area/${this._roomArea(e)}`:void 0);i?(history.pushState(null,"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))):this._moreInfo(e.temperature)}_roomArea(t){if(t.area)return t.area;for(const e of[t.temperature,t.humidity]){const t=this.hass?.entities?.[e],i=t?.area_id??(t?.device_id?this.hass?.devices?.[t.device_id]?.area_id:void 0);if(i)return i}}_moreInfo(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};Zt.styles=Dt,t([pt({attribute:!1})],Zt.prototype,"hass",void 0),t([mt()],Zt.prototype,"_config",void 0),t([mt()],Zt.prototype,"_historyOpen",void 0),Zt=t([ht("comfort-zone-card")],Zt);export{Zt as ComfortZoneCard};
