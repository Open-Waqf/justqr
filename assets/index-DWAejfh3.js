var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l=globalThis,u=l.ShadowRoot&&(l.ShadyCSS===void 0||l.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,d=Symbol(),f=new WeakMap,p=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==d)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(u&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=f.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&f.set(t,e))}return e}toString(){return this.cssText}},m=e=>new p(typeof e==`string`?e:e+``,void 0,d),h=(e,...t)=>new p(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,d),g=(e,t)=>{if(u)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=l.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},_=u?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return m(t)})(e):e,{is:v,defineProperty:ee,getOwnPropertyDescriptor:y,getOwnPropertyNames:te,getOwnPropertySymbols:b,getPrototypeOf:x}=Object,ne=globalThis,re=ne.trustedTypes,ie=re?re.emptyScript:``,ae=ne.reactiveElementPolyfillSupport,S=(e,t)=>e,oe={toAttribute(e,t){switch(t){case Boolean:e=e?ie:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},se=(e,t)=>!v(e,t),ce={attribute:!0,type:String,converter:oe,reflect:!1,useDefault:!1,hasChanged:se};Symbol.metadata??=Symbol(`metadata`),ne.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ce){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ee(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=y(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ce}static _$Ei(){if(this.hasOwnProperty(S(`elementProperties`)))return;let e=x(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(S(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(S(`properties`))){let e=this.properties,t=[...te(e),...b(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(_(e))}else e!==void 0&&t.push(_(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return g(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?oe:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?oe:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??se)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:`open`},C[S(`elementProperties`)]=new Map,C[S(`finalized`)]=new Map,ae?.({ReactiveElement:C}),(ne.reactiveElementVersions??=[]).push(`2.1.2`);var le=globalThis,ue=e=>e,de=le.trustedTypes,et=de?de.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,tt=`$lit$`,w=`lit$${Math.random().toFixed(9).slice(2)}$`,nt=`?`+w,rt=`<${nt}>`,T=document,it=()=>T.createComment(``),at=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ot=Array.isArray,st=e=>ot(e)||typeof e?.[Symbol.iterator]==`function`,ct=`[ 	
\f\r]`,lt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ut=/-->/g,dt=/>/g,E=RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),en=/'/g,tn=/"/g,nn=/^(?:script|style|textarea|title)$/i,D=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),O=Symbol.for(`lit-noChange`),k=Symbol.for(`lit-nothing`),rn=new WeakMap,A=T.createTreeWalker(T,129);function an(e,t){if(!ot(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return et===void 0?t:et.createHTML(t)}var on=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=lt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===lt?c[1]===`!--`?o=ut:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=E):(nn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=E):o=dt:o===E?c[0]===`>`?(o=i??lt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?E:c[3]===`"`?tn:en):o===tn||o===en?o=E:o===ut||o===dt?o=lt:(o=E,i=void 0);let d=o===E&&e[t+1].startsWith(`/>`)?` `:``;a+=o===lt?n+rt:l>=0?(r.push(s),n.slice(0,l)+tt+n.slice(l)+w+d):n+w+(l===-2?t:d)}return[an(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},sn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=on(t,n);if(this.el=e.createElement(l,r),A.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=A.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(tt)){let t=u[o++],n=i.getAttribute(e).split(w),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?dn:r[1]===`?`?er:r[1]===`@`?tr:un}),i.removeAttribute(e)}else e.startsWith(w)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(nn.test(i.tagName)){let e=i.textContent.split(w),t=e.length-1;if(t>0){i.textContent=de?de.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],it()),A.nextNode(),c.push({type:2,index:++a});i.append(e[t],it())}}}else if(i.nodeType===8){if(i.data===nt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(w,e+1))!==-1;)c.push({type:7,index:a}),e+=w.length-1}}a++}}static createElement(e,t){let n=T.createElement(`template`);return n.innerHTML=e,n}};function j(e,t,n=e,r){if(t===O)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=at(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=j(e,i._$AS(e,t.values),i,r)),t}var cn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??T).importNode(t,!0);A.currentNode=r;let i=A.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ln(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new nr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=A.nextNode(),a++)}return A.currentNode=T,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ln=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=j(this,e,t),at(e)?e===k||e==null||e===``?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==O&&this._(e):e._$litType$===void 0?e.nodeType===void 0?st(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&at(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=sn.createElement(an(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new cn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=rn.get(e.strings);return t===void 0&&rn.set(e.strings,t=new sn(e)),t}k(t){ot(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(it()),this.O(it()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ue(e).nextSibling;ue(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},un=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=k}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=j(this,e,t,0),(a=!at(e)||e!==this._$AH&&e!==O)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=j(this,r[n+o],t,o))===O&&(s=this._$AH[o]),a||=!at(s)||s!==this._$AH[o],s===k?e=k:e!==k&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},dn=class extends un{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}},er=class extends un{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}},tr=class extends un{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=j(this,e,t,0)??k)===O)return;let n=this._$AH,r=e===k&&n!==k||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==k&&(n===k||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},nr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){j(this,e)}};(0,le.litHtmlPolyfillSupport)?.(sn,ln),(le.litHtmlVersions??=[]).push(`3.3.3`);var rr=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ln(t.insertBefore(it(),e),e,void 0,n??{})}return i._$AI(e),i},ir=globalThis,M=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=rr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};M._$litElement$=!0,M.finalized=!0,ir.litElementHydrateSupport?.({LitElement:M}),(0,ir.litElementPolyfillSupport)?.({LitElement:M}),(ir.litElementVersions??=[]).push(`4.2.2`);var N=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},ar={attribute:!0,type:String,converter:oe,reflect:!1,hasChanged:se},or=(e=ar,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function sr(e){return(t,n)=>typeof n==`object`?or(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function P(e){return sr({...e,state:!0,attribute:!1})}var cr=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n),lr=[`en`,`ar`,`fr`,`es`,`it`],ur={en:`English`,ar:`العربية`,fr:`Français`,es:`Español`,it:`Italiano`},dr=`justqr.locale`,ei={"make.types":`Type of code`,"make.type.link":`Link`,"make.type.text":`Text`,"make.type.wifi":`Wi-Fi`,"make.type.contact":`Contact`,"make.type.phone":`Phone`,"make.type.sms":`SMS`,"make.type.email":`Email`,"field.url":`Link`,"field.text":`Text`,"field.ssid":`Network name`,"field.password":`Password`,"field.security":`Security`,"field.security_wpa":`WPA/WPA2/WPA3`,"field.security_wep":`WEP (old)`,"field.security_none":`None (open network)`,"field.hidden":`Hidden network`,"field.first_name":`First name`,"field.last_name":`Last name`,"field.phone":`Phone`,"field.email":`Email`,"field.org":`Organisation`,"field.job_title":`Job title`,"field.website":`Website`,"field.number":`Phone number`,"field.message":`Message`,"field.to":`To`,"field.subject":`Subject`,"make.empty":`Your code appears here as you type.`,"make.preview_alt":`QR code`,"make.too_long":`Too long for one QR code. Make it shorter.`,"make.almost_full":`This code is almost full. Long codes are dense and harder to scan.`,"make.honest.link":`This code holds your link directly.`,"make.honest.text":`This code holds your text directly.`,"make.honest.wifi":`This code holds your Wi-Fi details directly.`,"make.honest.contact":`This code holds your contact card directly.`,"make.honest.phone":`This code holds your phone number directly.`,"make.honest.sms":`This code holds your message directly.`,"make.honest.email":`This code holds your email directly.`,"make.honest_end":`It works forever, and nobody can track who scans it.`,"hint.link_not_web":`Phones will show this as text, not open it as a link. Check for spaces, or start with https://`,"hint.wifi_no_password":`Phones cannot join without the password. Add it, or choose “None” if the network is open.`,"hint.wifi_name_spaces":`The network name starts or ends with a space. Phones only join if the name matches exactly.`,"make.type.whatsapp":`WhatsApp`,"field.wa_number":`Phone number, with the country code`,"make.honest.whatsapp":`This code holds a WhatsApp link directly.`,"hint.whatsapp_no_country":`Use the full number with the country code, for example +44 7700 900123. WhatsApp cannot find a number without it.`,"field.caption":`Text under the code (optional)`,"field.caption_add":`Add text under the code`,"field.caption_help":`Printed under the code in the saved image. Phones do not read it. Two lines at most.`,"action.save":`Save`,"action.share":`Share`,"action.more":`More options`,"action.save_svg":`Save as SVG`,"action.copy":`Copy`,"action.print":`Print`,"toast.saved":`Saved`,"toast.copied":`Copied`,"toast.copied_text":`Copied as text`,"toast.failed":`That did not work. Please try again.`,"toast.save_denied":`To save, allow storage access. Or use Share.`,"style.title":`Style`,"style.default":`Default`,"style.custom":`Custom`,"style.colours":`Colours`,"style.fg":`Code`,"style.bg":`Background`,"style.size":`Image size`,"style.size_help":`The size of the saved image. The code itself is the same.`,"style.ec":`Error correction`,"style.ec_help":`How much of the code can be dirty or covered and still scan: L 7%, M 15%, Q 25%, H 30%. Higher makes a denser code.`,"style.margin":`Margin`,"style.margin_help":`White space around the code, in squares. Scanners need it: 4 is the standard.`,"style.reset":`Back to default`,"warn.low_contrast":`The colours are too close. Some phones may not scan this code. Use a darker code or a lighter background.`,"warn.inverted":`The code is lighter than its background. Many phones only scan dark codes on a light background.`,"warn.no_margin":`No margin: leave white space around the code wherever you print it.`,"style.logo":`Logo`,"style.logo_add":`Add a logo`,"style.logo_help":`A picture from your phone in the middle of the code. It stays on your phone.`,"style.logo_change":`Change`,"style.logo_remove":`Remove`,"style.logo_size":`Logo size`,"style.ec_logo":`With a logo, H is always used, so the code still scans.`,"warn.logo_large":`The logo is large. Some phones may not scan this code. Try a smaller logo.`,"toast.logo_failed":`This picture could not be opened. Try another one.`,"field.more":`More fields`,"nav.back":`Back`,"history.title":`History`,"history.empty":`Codes you save, share, copy or print are kept here, on this device only.`,"history.delete":`Delete`,"history.deleted":`Deleted`,"history.undo":`Undo`,"history.clear":`Clear all`,"history.clear_confirm":`Delete every saved code?`,"history.clear_yes":`Delete all`,"history.cancel":`Cancel`,"history.unreadable":`{{count}} saved code(s) come from a newer version of the app and cannot be shown.`,"draft.restored":`Back where you left off.`,"draft.fresh":`Start fresh`,"settings.title":`Settings`,"settings.language":`Language`,"settings.theme":`Theme`,"settings.theme_system":`Phone`,"settings.theme_light":`Light`,"settings.theme_dark":`Dark`,"settings.theme_oled":`OLED black`,"settings.privacy":`Privacy`,"settings.privacy_text":`Nothing is collected. No account, no ads, no tracking, no server. Your codes, your logos and your history stay on this device. The codes you make hold your text directly, so nobody can see who scans them.`,"settings.about":`About`,"settings.about_text":`Just QR makes plain QR codes that never expire. Free, as a waqf: an Open Waqf app.`,"settings.version":`Version {{version}}`,"settings.source":`Source code`,"settings.get_on_play":`Get it on Google Play`,"seo.title":`Just QR: free QR code generator, no expiry, no account`,"seo.description":`Free QR code generator. Your codes never expire. No account, no ads, no tracking. Link, Wi-Fi, contact, WhatsApp and more. Works offline.`,"settings.licences":`Open-source licences`,"settings.licences_text":`Just QR is built with these free libraries:`,"update.ready":`A new version is ready.`,"update.apply":`Update`,"toast.saved_android":`Saved in Documents/Just QR`},ti={en:ei,ar:{"make.types":`نوع الرمز`,"make.type.link":`رابط`,"make.type.text":`نص`,"make.type.wifi":`واي فاي`,"make.type.contact":`جهة اتصال`,"make.type.phone":`هاتف`,"make.type.sms":`رسالة`,"make.type.email":`بريد`,"field.url":`الرابط`,"field.text":`النص`,"field.ssid":`اسم الشبكة`,"field.password":`كلمة المرور`,"field.security":`الحماية`,"field.security_wpa":`WPA/WPA2/WPA3`,"field.security_wep":`WEP (قديم)`,"field.security_none":`بدون (شبكة مفتوحة)`,"field.hidden":`شبكة مخفية`,"field.first_name":`الاسم`,"field.last_name":`اسم العائلة`,"field.phone":`الهاتف`,"field.email":`البريد الإلكتروني`,"field.org":`المؤسسة`,"field.job_title":`المسمى الوظيفي`,"field.website":`الموقع`,"field.number":`رقم الهاتف`,"field.message":`الرسالة`,"field.to":`إلى`,"field.subject":`الموضوع`,"make.empty":`يظهر رمزك هنا أثناء الكتابة.`,"make.preview_alt":`رمز QR`,"make.too_long":`النص طويل جدًا على رمز QR واحد. اجعله أقصر.`,"make.almost_full":`هذا الرمز ممتلئ تقريبًا. الرموز الطويلة كثيفة ويصعب مسحها.`,"make.honest.link":`هذا الرمز يحمل رابطك مباشرة.`,"make.honest.text":`هذا الرمز يحمل نصك مباشرة.`,"make.honest.wifi":`هذا الرمز يحمل بيانات الواي فاي مباشرة.`,"make.honest.contact":`هذا الرمز يحمل بطاقة الاتصال مباشرة.`,"make.honest.phone":`هذا الرمز يحمل رقم هاتفك مباشرة.`,"make.honest.sms":`هذا الرمز يحمل رسالتك مباشرة.`,"make.honest.email":`هذا الرمز يحمل بريدك مباشرة.`,"make.honest_end":`يعمل إلى الأبد، ولا يمكن لأحد تتبع من يمسحه.`,"hint.link_not_web":`ستعرض الهواتف هذا كنص، ولن تفتحه كرابط. تحقق من المسافات، أو ابدأ بـ ⁦https://⁩`,"hint.wifi_no_password":`لا يمكن للهواتف الاتصال بدون كلمة المرور. أضفها، أو اختر «بدون» إذا كانت الشبكة مفتوحة.`,"hint.wifi_name_spaces":`اسم الشبكة يبدأ أو ينتهي بمسافة. لا تتصل الهواتف إلا إذا تطابق الاسم تمامًا.`,"make.type.whatsapp":`WhatsApp`,"field.wa_number":`رقم الهاتف مع رمز الدولة`,"make.honest.whatsapp":`هذا الرمز يحمل رابط واتساب مباشرة.`,"hint.whatsapp_no_country":`اكتب الرقم كاملًا مع رمز الدولة، مثل ⁦+966 50 123 4567⁩. لا يجد واتساب الرقم بدونه.`,"field.caption":`نص تحت الرمز (اختياري)`,"field.caption_add":`إضافة نص تحت الرمز`,"field.caption_help":`يُطبع تحت الرمز في الصورة المحفوظة. لا تقرؤه الهواتف. سطران على الأكثر.`,"action.save":`حفظ`,"action.share":`مشاركة`,"action.more":`خيارات أخرى`,"action.save_svg":`حفظ بصيغة SVG`,"action.copy":`نسخ`,"action.print":`طباعة`,"toast.saved":`تم الحفظ`,"toast.copied":`تم النسخ`,"toast.copied_text":`تم النسخ كنص`,"toast.failed":`لم ينجح ذلك. حاول مرة أخرى.`,"toast.save_denied":`للحفظ، اسمح بالوصول إلى التخزين. أو استخدم المشاركة.`,"style.title":`التنسيق`,"style.default":`افتراضي`,"style.custom":`مخصص`,"style.colours":`الألوان`,"style.fg":`الرمز`,"style.bg":`الخلفية`,"style.size":`حجم الصورة`,"style.size_help":`حجم الصورة المحفوظة. الرمز نفسه لا يتغير.`,"style.ec":`تصحيح الأخطاء`,"style.ec_help":`كم يمكن أن يتسخ الرمز أو يُغطى ويبقى قابلًا للمسح: L ‏7%، M ‏15%، Q ‏25%، H ‏30%. القيمة الأعلى تجعل الرمز أكثف.`,"style.margin":`الهامش`,"style.margin_help":`مساحة بيضاء حول الرمز، بعدد المربعات. الماسحات تحتاجها: 4 هو المعيار.`,"style.reset":`العودة إلى الافتراضي`,"warn.low_contrast":`اللونان متقاربان جدًا. قد لا تتمكن بعض الهواتف من مسح هذا الرمز. استخدم رمزًا أغمق أو خلفية أفتح.`,"warn.inverted":`الرمز أفتح من خلفيته. كثير من الهواتف لا تمسح إلا الرموز الداكنة على خلفية فاتحة.`,"warn.no_margin":`بلا هامش: اترك مساحة بيضاء حول الرمز أينما طبعته.`,"style.logo":`الشعار`,"style.logo_add":`إضافة شعار`,"style.logo_help":`صورة من هاتفك في وسط الرمز. تبقى على هاتفك.`,"style.logo_change":`تغيير`,"style.logo_remove":`إزالة`,"style.logo_size":`حجم الشعار`,"style.ec_logo":`مع الشعار يُستخدم المستوى H دائمًا، ليبقى الرمز قابلًا للمسح.`,"warn.logo_large":`الشعار كبير. قد لا تتمكن بعض الهواتف من مسح هذا الرمز. جرّب شعارًا أصغر.`,"toast.logo_failed":`تعذّر فتح هذه الصورة. جرّب صورة أخرى.`,"field.more":`حقول أخرى`,"nav.back":`رجوع`,"history.title":`السجل`,"history.empty":`الرموز التي تحفظها أو تشاركها أو تنسخها أو تطبعها تبقى هنا، على هذا الجهاز فقط.`,"history.delete":`حذف`,"history.deleted":`تم الحذف`,"history.undo":`تراجع`,"history.clear":`مسح الكل`,"history.clear_confirm":`حذف كل الرموز المحفوظة؟`,"history.clear_yes":`حذف الكل`,"history.cancel":`إلغاء`,"history.unreadable":`{{count}} من الرموز المحفوظة من إصدار أحدث من التطبيق ولا يمكن عرضها.`,"draft.restored":`عدت إلى حيث توقفت.`,"draft.fresh":`ابدأ من جديد`,"settings.title":`الإعدادات`,"settings.language":`اللغة`,"settings.theme":`المظهر`,"settings.theme_system":`الهاتف`,"settings.theme_light":`فاتح`,"settings.theme_dark":`داكن`,"settings.theme_oled":`أسود OLED`,"settings.privacy":`الخصوصية`,"settings.privacy_text":`لا يُجمع أي شيء. لا حساب، ولا إعلانات، ولا تتبع، ولا خادم. رموزك وشعاراتك وسجلك تبقى على هذا الجهاز. الرموز التي تنشئها تحمل نصك مباشرة، فلا يمكن لأحد أن يعرف من يمسحها.`,"settings.about":`حول التطبيق`,"settings.about_text":`‏Just QR ينشئ رموز QR بسيطة لا تنتهي صلاحيتها أبدًا. مجاني، وقفًا: تطبيق من Open Waqf.`,"settings.version":`الإصدار {{version}}`,"settings.source":`الشيفرة المصدرية`,"settings.get_on_play":`احصل عليه من Google Play`,"seo.title":`‏Just QR: إنشاء رمز QR (باركود) مجاني مدى الحياة، بلا حساب`,"seo.description":`إنشاء رمز QR (باركود) مجانًا. رموزك لا تنتهي صلاحيتها أبدًا. بلا حساب، بلا إعلانات، بلا تتبع. رابط، واي فاي، جهة اتصال، واتساب وغيرها. يعمل بلا إنترنت.`,"settings.licences":`تراخيص المصادر المفتوحة`,"settings.licences_text":`بُني Just QR بهذه المكتبات المجانية:`,"update.ready":`إصدار جديد جاهز.`,"update.apply":`تحديث`,"toast.saved_android":`تم الحفظ في Documents/Just QR`},fr:{"make.types":`Type de code`,"make.type.link":`Lien`,"make.type.text":`Texte`,"make.type.wifi":`Wi-Fi`,"make.type.contact":`Contact`,"make.type.phone":`Téléphone`,"make.type.sms":`SMS`,"make.type.email":`E-mail`,"field.url":`Lien`,"field.text":`Texte`,"field.ssid":`Nom du réseau`,"field.password":`Mot de passe`,"field.security":`Sécurité`,"field.security_wpa":`WPA/WPA2/WPA3`,"field.security_wep":`WEP (ancien)`,"field.security_none":`Aucune (réseau ouvert)`,"field.hidden":`Réseau masqué`,"field.first_name":`Prénom`,"field.last_name":`Nom`,"field.phone":`Téléphone`,"field.email":`E-mail`,"field.org":`Organisation`,"field.job_title":`Fonction`,"field.website":`Site web`,"field.number":`Numéro de téléphone`,"field.message":`Message`,"field.to":`À`,"field.subject":`Objet`,"make.empty":`Votre code apparaît ici pendant que vous écrivez.`,"make.preview_alt":`Code QR`,"make.too_long":`Trop long pour un seul code QR. Raccourcissez-le.`,"make.almost_full":`Ce code est presque plein. Les codes longs sont denses et plus difficiles à scanner.`,"make.honest.link":`Ce code contient votre lien directement.`,"make.honest.text":`Ce code contient votre texte directement.`,"make.honest.wifi":`Ce code contient vos informations Wi-Fi directement.`,"make.honest.contact":`Ce code contient votre fiche contact directement.`,"make.honest.phone":`Ce code contient votre numéro directement.`,"make.honest.sms":`Ce code contient votre message directement.`,"make.honest.email":`Ce code contient votre e-mail directement.`,"make.honest_end":`Il fonctionne pour toujours, et personne ne peut savoir qui le scanne.`,"hint.link_not_web":`Les téléphones afficheront ceci comme du texte, sans l’ouvrir comme un lien. Vérifiez les espaces, ou commencez par https://`,"hint.wifi_no_password":`Sans le mot de passe, les téléphones ne peuvent pas se connecter. Ajoutez-le, ou choisissez « Aucune » si le réseau est ouvert.`,"hint.wifi_name_spaces":`Le nom du réseau commence ou finit par une espace. Les téléphones ne se connectent que si le nom est exactement le même.`,"make.type.whatsapp":`WhatsApp`,"field.wa_number":`Numéro de téléphone, avec l’indicatif du pays`,"make.honest.whatsapp":`Ce code contient directement un lien WhatsApp.`,"hint.whatsapp_no_country":`Saisissez le numéro complet avec l’indicatif du pays, par exemple +33 6 12 34 56 78. Sans lui, WhatsApp ne trouve pas le numéro.`,"field.caption":`Texte sous le code (facultatif)`,"field.caption_add":`Ajouter un texte sous le code`,"field.caption_help":`Imprimé sous le code dans l’image enregistrée. Les téléphones ne le lisent pas. Deux lignes au maximum.`,"action.save":`Enregistrer`,"action.share":`Partager`,"action.more":`Plus d’options`,"action.save_svg":`Enregistrer en SVG`,"action.copy":`Copier`,"action.print":`Imprimer`,"toast.saved":`Enregistré`,"toast.copied":`Copié`,"toast.copied_text":`Copié en texte`,"toast.failed":`Cela n’a pas marché. Réessayez.`,"toast.save_denied":`Pour enregistrer, autorisez l’accès au stockage. Ou utilisez Partager.`,"style.title":`Style`,"style.default":`Par défaut`,"style.custom":`Personnalisé`,"style.colours":`Couleurs`,"style.fg":`Code`,"style.bg":`Fond`,"style.size":`Taille de l’image`,"style.size_help":`La taille de l’image enregistrée. Le code lui-même ne change pas.`,"style.ec":`Correction d’erreurs`,"style.ec_help":`La part du code qui peut être salie ou cachée sans gêner le scan : L 7 %, M 15 %, Q 25 %, H 30 %. Plus c’est haut, plus le code est dense.`,"style.margin":`Marge`,"style.margin_help":`L’espace blanc autour du code, en carrés. Les scanners en ont besoin : 4 est la norme.`,"style.reset":`Revenir au style par défaut`,"warn.low_contrast":`Les couleurs sont trop proches. Certains téléphones risquent de ne pas scanner ce code. Prenez un code plus foncé ou un fond plus clair.`,"warn.inverted":`Le code est plus clair que son fond. Beaucoup de téléphones ne scannent que des codes foncés sur fond clair.`,"warn.no_margin":`Pas de marge : laissez un espace blanc autour du code là où vous l’imprimez.`,"style.logo":`Logo`,"style.logo_add":`Ajouter un logo`,"style.logo_help":`Une image de votre téléphone au milieu du code. Elle reste sur votre téléphone.`,"style.logo_change":`Changer`,"style.logo_remove":`Retirer`,"style.logo_size":`Taille du logo`,"style.ec_logo":`Avec un logo, H est toujours utilisé, pour que le code reste lisible.`,"warn.logo_large":`Le logo est grand. Certains téléphones risquent de ne pas scanner ce code. Essayez un logo plus petit.`,"toast.logo_failed":`Impossible d’ouvrir cette image. Essayez-en une autre.`,"field.more":`Plus de champs`,"nav.back":`Retour`,"history.title":`Historique`,"history.empty":`Les codes que vous enregistrez, partagez, copiez ou imprimez restent ici, sur cet appareil seulement.`,"history.delete":`Supprimer`,"history.deleted":`Supprimé`,"history.undo":`Annuler`,"history.clear":`Tout effacer`,"history.clear_confirm":`Supprimer tous les codes enregistrés ?`,"history.clear_yes":`Tout supprimer`,"history.cancel":`Annuler`,"history.unreadable":`{{count}} code(s) enregistré(s) viennent d’une version plus récente de l’application et ne peuvent pas être affichés.`,"draft.restored":`Vous reprenez où vous en étiez.`,"draft.fresh":`Repartir à zéro`,"settings.title":`Réglages`,"settings.language":`Langue`,"settings.theme":`Thème`,"settings.theme_system":`Téléphone`,"settings.theme_light":`Clair`,"settings.theme_dark":`Sombre`,"settings.theme_oled":`Noir OLED`,"settings.privacy":`Confidentialité`,"settings.privacy_text":`Rien n’est collecté. Pas de compte, pas de pub, pas de suivi, pas de serveur. Vos codes, vos logos et votre historique restent sur cet appareil. Les codes que vous créez contiennent votre texte directement : personne ne peut savoir qui les scanne.`,"settings.about":`À propos`,"settings.about_text":`Just QR crée des codes QR simples qui n’expirent jamais. Gratuit, en waqf : une application Open Waqf.`,"settings.version":`Version {{version}}`,"settings.source":`Code source`,"settings.get_on_play":`Disponible sur Google Play`,"seo.title":`Just QR : générateur de QR code gratuit, sans inscription, sans expiration`,"seo.description":`Générateur de QR code gratuit. Vos codes n’expirent jamais. Sans compte, sans publicité, sans suivi. Lien, Wi-Fi, contact, WhatsApp et plus. Fonctionne hors ligne.`,"settings.licences":`Licences open source`,"settings.licences_text":`Just QR est construit avec ces bibliothèques libres :`,"update.ready":`Une nouvelle version est prête.`,"update.apply":`Mettre à jour`,"toast.saved_android":`Enregistré dans Documents/Just QR`},es:{"make.types":`Tipo de código`,"make.type.link":`Enlace`,"make.type.text":`Texto`,"make.type.wifi":`Wi-Fi`,"make.type.contact":`Contacto`,"make.type.phone":`Teléfono`,"make.type.sms":`SMS`,"make.type.email":`Correo`,"field.url":`Enlace`,"field.text":`Texto`,"field.ssid":`Nombre de la red`,"field.password":`Contraseña`,"field.security":`Seguridad`,"field.security_wpa":`WPA/WPA2/WPA3`,"field.security_wep":`WEP (antiguo)`,"field.security_none":`Ninguna (red abierta)`,"field.hidden":`Red oculta`,"field.first_name":`Nombre`,"field.last_name":`Apellidos`,"field.phone":`Teléfono`,"field.email":`Correo`,"field.org":`Organización`,"field.job_title":`Cargo`,"field.website":`Sitio web`,"field.number":`Número de teléfono`,"field.message":`Mensaje`,"field.to":`Para`,"field.subject":`Asunto`,"make.empty":`Tu código aparece aquí mientras escribes.`,"make.preview_alt":`Código QR`,"make.too_long":`Demasiado largo para un solo código QR. Acórtalo.`,"make.almost_full":`Este código está casi lleno. Los códigos largos son densos y más difíciles de escanear.`,"make.honest.link":`Este código contiene tu enlace directamente.`,"make.honest.text":`Este código contiene tu texto directamente.`,"make.honest.wifi":`Este código contiene los datos de tu Wi-Fi directamente.`,"make.honest.contact":`Este código contiene tu tarjeta de contacto directamente.`,"make.honest.phone":`Este código contiene tu número directamente.`,"make.honest.sms":`Este código contiene tu mensaje directamente.`,"make.honest.email":`Este código contiene tu correo directamente.`,"make.honest_end":`Funciona para siempre y nadie puede rastrear quién lo escanea.`,"hint.link_not_web":`Los teléfonos mostrarán esto como texto, no lo abrirán como enlace. Revisa los espacios o empieza por https://`,"hint.wifi_no_password":`Sin la contraseña, los teléfonos no pueden conectarse. Añádela o elige «Ninguna» si la red es abierta.`,"hint.wifi_name_spaces":`El nombre de la red empieza o termina con un espacio. Los teléfonos solo se conectan si el nombre coincide exactamente.`,"make.type.whatsapp":`WhatsApp`,"field.wa_number":`Número de teléfono, con el prefijo del país`,"make.honest.whatsapp":`Este código contiene directamente un enlace de WhatsApp.`,"hint.whatsapp_no_country":`Escribe el número completo con el prefijo del país, por ejemplo +34 612 34 56 78. Sin él, WhatsApp no encuentra el número.`,"field.caption":`Texto bajo el código (opcional)`,"field.caption_add":`Añadir texto bajo el código`,"field.caption_help":`Se imprime bajo el código en la imagen guardada. Los teléfonos no lo leen. Dos líneas como máximo.`,"action.save":`Guardar`,"action.share":`Compartir`,"action.more":`Más opciones`,"action.save_svg":`Guardar como SVG`,"action.copy":`Copiar`,"action.print":`Imprimir`,"toast.saved":`Guardado`,"toast.copied":`Copiado`,"toast.copied_text":`Copiado como texto`,"toast.failed":`No ha funcionado. Inténtalo de nuevo.`,"toast.save_denied":`Para guardar, permite el acceso al almacenamiento. O usa Compartir.`,"style.title":`Estilo`,"style.default":`Predeterminado`,"style.custom":`Personalizado`,"style.colours":`Colores`,"style.fg":`Código`,"style.bg":`Fondo`,"style.size":`Tamaño de la imagen`,"style.size_help":`El tamaño de la imagen guardada. El código en sí no cambia.`,"style.ec":`Corrección de errores`,"style.ec_help":`Cuánto del código puede estar sucio o tapado y aún escanearse: L 7 %, M 15 %, Q 25 %, H 30 %. Cuanto más alto, más denso es el código.`,"style.margin":`Margen`,"style.margin_help":`Espacio blanco alrededor del código, en cuadros. Los escáneres lo necesitan: 4 es el estándar.`,"style.reset":`Volver al predeterminado`,"warn.low_contrast":`Los colores están demasiado cerca. Algunos teléfonos quizá no escaneen este código. Usa un código más oscuro o un fondo más claro.`,"warn.inverted":`El código es más claro que su fondo. Muchos teléfonos solo escanean códigos oscuros sobre fondo claro.`,"warn.no_margin":`Sin margen: deja espacio blanco alrededor del código donde lo imprimas.`,"style.logo":`Logo`,"style.logo_add":`Añadir un logo`,"style.logo_help":`Una imagen de tu teléfono en el centro del código. Se queda en tu teléfono.`,"style.logo_change":`Cambiar`,"style.logo_remove":`Quitar`,"style.logo_size":`Tamaño del logo`,"style.ec_logo":`Con un logo siempre se usa H, para que el código se siga escaneando.`,"warn.logo_large":`El logo es grande. Algunos teléfonos quizá no escaneen este código. Prueba con un logo más pequeño.`,"toast.logo_failed":`No se ha podido abrir esta imagen. Prueba con otra.`,"field.more":`Más campos`,"nav.back":`Atrás`,"history.title":`Historial`,"history.empty":`Los códigos que guardas, compartes, copias o imprimes se quedan aquí, solo en este dispositivo.`,"history.delete":`Eliminar`,"history.deleted":`Eliminado`,"history.undo":`Deshacer`,"history.clear":`Borrar todo`,"history.clear_confirm":`¿Eliminar todos los códigos guardados?`,"history.clear_yes":`Eliminar todo`,"history.cancel":`Cancelar`,"history.unreadable":`{{count}} código(s) guardado(s) vienen de una versión más reciente de la aplicación y no se pueden mostrar.`,"draft.restored":`Sigues donde lo dejaste.`,"draft.fresh":`Empezar de cero`,"settings.title":`Ajustes`,"settings.language":`Idioma`,"settings.theme":`Tema`,"settings.theme_system":`Teléfono`,"settings.theme_light":`Claro`,"settings.theme_dark":`Oscuro`,"settings.theme_oled":`Negro OLED`,"settings.privacy":`Privacidad`,"settings.privacy_text":`No se recoge nada. Sin cuenta, sin anuncios, sin rastreo, sin servidor. Tus códigos, tus logos y tu historial se quedan en este dispositivo. Los códigos que creas contienen tu texto directamente, así que nadie puede saber quién los escanea.`,"settings.about":`Acerca de`,"settings.about_text":`Just QR crea códigos QR sencillos que nunca caducan. Gratis, como waqf: una app de Open Waqf.`,"settings.version":`Versión {{version}}`,"settings.source":`Código fuente`,"settings.get_on_play":`Disponible en Google Play`,"seo.title":`Just QR: generador de QR gratis, sin caducidad, sin registro`,"seo.description":`Generador de códigos QR gratis. Tus códigos nunca caducan. Sin cuenta, sin anuncios, sin rastreo. Enlace, Wi-Fi, contacto, WhatsApp y más. Funciona sin conexión.`,"settings.licences":`Licencias de código abierto`,"settings.licences_text":`Just QR está hecho con estas bibliotecas libres:`,"update.ready":`Hay una versión nueva lista.`,"update.apply":`Actualizar`,"toast.saved_android":`Guardado en Documents/Just QR`},it:{"make.types":`Tipo di codice`,"make.type.link":`Link`,"make.type.text":`Testo`,"make.type.wifi":`Wi-Fi`,"make.type.contact":`Contatto`,"make.type.phone":`Telefono`,"make.type.sms":`SMS`,"make.type.email":`Email`,"field.url":`Link`,"field.text":`Testo`,"field.ssid":`Nome della rete`,"field.password":`Password`,"field.security":`Sicurezza`,"field.security_wpa":`WPA/WPA2/WPA3`,"field.security_wep":`WEP (vecchio)`,"field.security_none":`Nessuna (rete aperta)`,"field.hidden":`Rete nascosta`,"field.first_name":`Nome`,"field.last_name":`Cognome`,"field.phone":`Telefono`,"field.email":`Email`,"field.org":`Organizzazione`,"field.job_title":`Ruolo`,"field.website":`Sito web`,"field.number":`Numero di telefono`,"field.message":`Messaggio`,"field.to":`A`,"field.subject":`Oggetto`,"make.empty":`Il tuo codice appare qui mentre scrivi.`,"make.preview_alt":`Codice QR`,"make.too_long":`Troppo lungo per un solo codice QR. Accorcialo.`,"make.almost_full":`Questo codice è quasi pieno. I codici lunghi sono fitti e più difficili da scansionare.`,"make.honest.link":`Questo codice contiene direttamente il tuo link.`,"make.honest.text":`Questo codice contiene direttamente il tuo testo.`,"make.honest.wifi":`Questo codice contiene direttamente i dati del tuo Wi-Fi.`,"make.honest.contact":`Questo codice contiene direttamente il tuo biglietto da visita.`,"make.honest.phone":`Questo codice contiene direttamente il tuo numero.`,"make.honest.sms":`Questo codice contiene direttamente il tuo messaggio.`,"make.honest.email":`Questo codice contiene direttamente la tua email.`,"make.honest_end":`Funziona per sempre e nessuno può sapere chi lo scansiona.`,"hint.link_not_web":`I telefoni mostreranno questo come testo, senza aprirlo come link. Controlla gli spazi, o inizia con https://`,"hint.wifi_no_password":`Senza la password i telefoni non possono collegarsi. Aggiungila, o scegli «Nessuna» se la rete è aperta.`,"hint.wifi_name_spaces":`Il nome della rete inizia o finisce con uno spazio. I telefoni si collegano solo se il nome è identico.`,"make.type.whatsapp":`WhatsApp`,"field.wa_number":`Numero di telefono, con il prefisso del paese`,"make.honest.whatsapp":`Questo codice contiene direttamente un link WhatsApp.`,"hint.whatsapp_no_country":`Scrivi il numero completo con il prefisso del paese, per esempio +39 312 345 6789. Senza, WhatsApp non trova il numero.`,"field.caption":`Testo sotto il codice (facoltativo)`,"field.caption_add":`Aggiungi un testo sotto il codice`,"field.caption_help":`Stampato sotto il codice nell’immagine salvata. I telefoni non lo leggono. Al massimo due righe.`,"action.save":`Salva`,"action.share":`Condividi`,"action.more":`Altre opzioni`,"action.save_svg":`Salva come SVG`,"action.copy":`Copia`,"action.print":`Stampa`,"toast.saved":`Salvato`,"toast.copied":`Copiato`,"toast.copied_text":`Copiato come testo`,"toast.failed":`Non ha funzionato. Riprova.`,"toast.save_denied":`Per salvare, consenti l’accesso alla memoria. Oppure usa Condividi.`,"style.title":`Stile`,"style.default":`Predefinito`,"style.custom":`Personalizzato`,"style.colours":`Colori`,"style.fg":`Codice`,"style.bg":`Sfondo`,"style.size":`Dimensione dell’immagine`,"style.size_help":`La dimensione dell’immagine salvata. Il codice in sé non cambia.`,"style.ec":`Correzione degli errori`,"style.ec_help":`Quanto del codice può essere sporco o coperto e funzionare ancora: L 7%, M 15%, Q 25%, H 30%. Più è alto, più il codice è fitto.`,"style.margin":`Margine`,"style.margin_help":`Spazio bianco intorno al codice, in quadretti. Gli scanner ne hanno bisogno: 4 è lo standard.`,"style.reset":`Torna al predefinito`,"warn.low_contrast":`I colori sono troppo vicini. Alcuni telefoni potrebbero non leggere questo codice. Usa un codice più scuro o uno sfondo più chiaro.`,"warn.inverted":`Il codice è più chiaro del suo sfondo. Molti telefoni leggono solo codici scuri su sfondo chiaro.`,"warn.no_margin":`Nessun margine: lascia spazio bianco intorno al codice dove lo stampi.`,"style.logo":`Logo`,"style.logo_add":`Aggiungi un logo`,"style.logo_help":`Un’immagine dal tuo telefono al centro del codice. Resta sul tuo telefono.`,"style.logo_change":`Cambia`,"style.logo_remove":`Rimuovi`,"style.logo_size":`Dimensione del logo`,"style.ec_logo":`Con un logo si usa sempre H, così il codice resta leggibile.`,"warn.logo_large":`Il logo è grande. Alcuni telefoni potrebbero non leggere questo codice. Prova un logo più piccolo.`,"toast.logo_failed":`Impossibile aprire questa immagine. Prova con un’altra.`,"field.more":`Altri campi`,"nav.back":`Indietro`,"history.title":`Cronologia`,"history.empty":`I codici che salvi, condividi, copi o stampi restano qui, solo su questo dispositivo.`,"history.delete":`Elimina`,"history.deleted":`Eliminato`,"history.undo":`Annulla`,"history.clear":`Cancella tutto`,"history.clear_confirm":`Eliminare tutti i codici salvati?`,"history.clear_yes":`Elimina tutto`,"history.cancel":`Annulla`,"history.unreadable":`{{count}} codice/i salvato/i provengono da una versione più recente dell’app e non possono essere mostrati.`,"draft.restored":`Riprendi da dove avevi lasciato.`,"draft.fresh":`Ricomincia da capo`,"settings.title":`Impostazioni`,"settings.language":`Lingua`,"settings.theme":`Tema`,"settings.theme_system":`Telefono`,"settings.theme_light":`Chiaro`,"settings.theme_dark":`Scuro`,"settings.theme_oled":`Nero OLED`,"settings.privacy":`Privacy`,"settings.privacy_text":`Non si raccoglie nulla. Niente account, niente pubblicità, niente tracciamento, niente server. I tuoi codici, i tuoi logo e la tua cronologia restano su questo dispositivo. I codici che crei contengono direttamente il tuo testo, quindi nessuno può sapere chi li scansiona.`,"settings.about":`Informazioni`,"settings.about_text":`Just QR crea codici QR semplici che non scadono mai. Gratis, come waqf: un’app Open Waqf.`,"settings.version":`Versione {{version}}`,"settings.source":`Codice sorgente`,"settings.get_on_play":`Disponibile su Google Play`,"seo.title":`Just QR: generatore di QR code gratis, senza scadenza, senza registrazione`,"seo.description":`Generatore di codici QR gratis. I tuoi codici non scadono mai. Senza account, senza pubblicità, senza tracciamento. Link, Wi-Fi, contatto, WhatsApp e altro. Funziona offline.`,"settings.licences":`Licenze open source`,"settings.licences_text":`Just QR è fatto con queste librerie libere:`,"update.ready":`È pronta una nuova versione.`,"update.apply":`Aggiorna`,"toast.saved_android":`Salvato in Documents/Just QR`}},ni=`en`;function F(e,t={}){return(ti[ni][e]??ei[e]).replace(/\{\{(\w+)\}\}/g,(e,n)=>String(t[n]??``))}var ri=()=>ni,ii=e=>e===`ar`?`rtl`:`ltr`;function ai(e,t){let n=e=>lr.find(t=>t===e.toLowerCase().split(`-`)[0]);if(e&&n(e))return n(e);for(let e of t){let t=n(e);if(t)return t}return`en`}function oi(e,t=!1){if(ni=e,document.documentElement.lang=e,document.documentElement.dir=ii(e),t)try{localStorage.setItem(dr,e)}catch{}window.dispatchEvent(new CustomEvent(`jq-locale`))}var si=48,I=e=>{let t=e.replace(/\s+/g,` `).trim();return t.length>si?`${t.slice(0,47)}…`:t};function ci(e,t,n){switch(e){case`link`:return I(t.url.trim().replace(/^https?:\/\//i,``).replace(/\/$/,``)||n);case`text`:return I(t.text);case`wifi`:return I(t.ssid);case`contact`:{let e=t;return I([e.firstName,e.lastName].filter(Boolean).join(` `)||e.org||e.phone||e.email)}case`whatsapp`:case`phone`:case`sms`:return I(t.number);case`email`:return I(t.to);default:return I(n)}}function L(e){let t=e.trim().replace(/^#/,``);return/^[0-9a-f]{3}$/i.test(t)&&(t=[...t].map(e=>e+e).join(``)),/^[0-9a-f]{6}$/i.test(t)?[0,2,4].map(e=>Number.parseInt(t.slice(e,e+2),16)):[0,0,0]}function li([e,t,n]){let r=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}function ui(e){return/^[^\p{L}]*[֐-ࣿיִ-﷿ﹰ-﻿]/u.test(e)}var di=.07,ea=.9;function ta(e,t,n,r){let i=e.split(/\r\n|\r|\n/).map(e=>e.replace(/\s+/g,` `).trim()).filter(Boolean).slice(0,2);if(!i.length)return null;let a=t+2*n,o=Math.max(...i.map(e=>r(e))),s=Math.min(a*di,o>0?a*ea/o:a*di),c=s*1.25,l=Math.max(a,n+t+2);return{lines:i,fontSize:s,firstBaseline:l+s*.95,lineHeight:c,height:l+i.length*c+Math.max(1,s*.6)}}var na=`system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Arabic", sans-serif`,ra=o(((e,t)=>{t.exports=function(){return typeof Promise==`function`&&Promise.prototype&&Promise.prototype.then}})),R=o((e=>{var t,n=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];e.getSymbolSize=function(e){if(!e)throw Error(`"version" cannot be null or undefined`);if(e<1||e>40)throw Error(`"version" should be in range from 1 to 40`);return e*4+17},e.getSymbolTotalCodewords=function(e){return n[e]},e.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t},e.setToSJISFunction=function(e){if(typeof e!=`function`)throw Error(`"toSJISFunc" is not a valid function.`);t=e},e.isKanjiModeEnabled=function(){return t!==void 0},e.toSJIS=function(e){return t(e)}})),ia=o((e=>{e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`l`:case`low`:return e.L;case`m`:case`medium`:return e.M;case`q`:case`quartile`:return e.Q;case`h`:case`high`:return e.H;default:throw Error(`Unknown EC Level: `+t)}}e.isValid=function(e){return e&&e.bit!==void 0&&e.bit>=0&&e.bit<4},e.from=function(n,r){if(e.isValid(n))return n;try{return t(n)}catch{return r}}})),aa=o(((e,t)=>{function n(){this.buffer=[],this.length=0}n.prototype={get:function(e){let t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)==1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(e){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},t.exports=n})),oa=o(((e,t)=>{function n(e){if(!e||e<1)throw Error(`BitMatrix size must be defined and greater than 0`);this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}n.prototype.set=function(e,t,n,r){let i=e*this.size+t;this.data[i]=n,r&&(this.reservedBit[i]=!0)},n.prototype.get=function(e,t){return this.data[e*this.size+t]},n.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n},n.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},t.exports=n})),sa=o((e=>{var t=R().getSymbolSize;e.getRowColCoords=function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=t(e),i=r===145?26:Math.ceil((r-13)/(2*n-2))*2,a=[r-7];for(let e=1;e<n-1;e++)a[e]=a[e-1]-i;return a.push(6),a.reverse()},e.getPositions=function(t){let n=[],r=e.getRowColCoords(t),i=r.length;for(let e=0;e<i;e++)for(let t=0;t<i;t++)e===0&&t===0||e===0&&t===i-1||e===i-1&&t===0||n.push([r[e],r[t]]);return n}})),ca=o((e=>{var t=R().getSymbolSize,n=7;e.getPositions=function(e){let r=t(e);return[[0,0],[r-n,0],[0,r-n]]}})),la=o((e=>{e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(e){return e!=null&&e!==``&&!isNaN(e)&&e>=0&&e<=7},e.from=function(t){return e.isValid(t)?parseInt(t,10):void 0},e.getPenaltyN1=function(e){let n=e.size,r=0,i=0,a=0,o=null,s=null;for(let c=0;c<n;c++){i=a=0,o=s=null;for(let l=0;l<n;l++){let n=e.get(c,l);n===o?i++:(i>=5&&(r+=t.N1+(i-5)),o=n,i=1),(n=e.get(l,c))===s?a++:(a>=5&&(r+=t.N1+(a-5)),s=n,a=1)}i>=5&&(r+=t.N1+(i-5)),a>=5&&(r+=t.N1+(a-5))}return r},e.getPenaltyN2=function(e){let n=e.size,r=0;for(let t=0;t<n-1;t++)for(let i=0;i<n-1;i++){let n=e.get(t,i)+e.get(t,i+1)+e.get(t+1,i)+e.get(t+1,i+1);(n===4||n===0)&&r++}return r*t.N2},e.getPenaltyN3=function(e){let n=e.size,r=0,i=0,a=0;for(let t=0;t<n;t++){i=a=0;for(let o=0;o<n;o++)i=i<<1&2047|e.get(t,o),o>=10&&(i===1488||i===93)&&r++,a=a<<1&2047|e.get(o,t),o>=10&&(a===1488||a===93)&&r++}return r*t.N3},e.getPenaltyN4=function(e){let n=0,r=e.data.length;for(let t=0;t<r;t++)n+=e.data[t];return Math.abs(Math.ceil(n*100/r/5)-10)*t.N4};function n(t,n,r){switch(t){case e.Patterns.PATTERN000:return(n+r)%2==0;case e.Patterns.PATTERN001:return n%2==0;case e.Patterns.PATTERN010:return r%3==0;case e.Patterns.PATTERN011:return(n+r)%3==0;case e.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(r/3))%2==0;case e.Patterns.PATTERN101:return n*r%2+n*r%3==0;case e.Patterns.PATTERN110:return(n*r%2+n*r%3)%2==0;case e.Patterns.PATTERN111:return(n*r%3+(n+r)%2)%2==0;default:throw Error(`bad maskPattern:`+t)}}e.applyMask=function(e,t){let r=t.size;for(let i=0;i<r;i++)for(let a=0;a<r;a++)t.isReserved(a,i)||t.xor(a,i,n(e,a,i))},e.getBestMask=function(t,n){let r=Object.keys(e.Patterns).length,i=0,a=1/0;for(let o=0;o<r;o++){n(o),e.applyMask(o,t);let r=e.getPenaltyN1(t)+e.getPenaltyN2(t)+e.getPenaltyN3(t)+e.getPenaltyN4(t);e.applyMask(o,t),r<a&&(a=r,i=o)}return i}})),ua=o((e=>{var t=ia(),n=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],r=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];e.getBlocksCount=function(e,r){switch(r){case t.L:return n[(e-1)*4+0];case t.M:return n[(e-1)*4+1];case t.Q:return n[(e-1)*4+2];case t.H:return n[(e-1)*4+3]}},e.getTotalCodewordsCount=function(e,n){switch(n){case t.L:return r[(e-1)*4+0];case t.M:return r[(e-1)*4+1];case t.Q:return r[(e-1)*4+2];case t.H:return r[(e-1)*4+3]}}})),da=o((e=>{var t=new Uint8Array(512),n=new Uint8Array(256);{let e=1;for(let r=0;r<255;r++)t[r]=e,n[e]=r,(e<<=1)&256&&(e^=285);for(let e=255;e<512;e++)t[e]=t[e-255]}e.log=function(e){if(e<1)throw Error(`log(`+e+`)`);return n[e]},e.exp=function(e){return t[e]},e.mul=function(e,r){return e===0||r===0?0:t[n[e]+n[r]]}})),eo=o((e=>{var t=da();e.mul=function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let i=0;i<e.length;i++)for(let a=0;a<n.length;a++)r[i+a]^=t.mul(e[i],n[a]);return r},e.mod=function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let e=r[0];for(let i=0;i<n.length;i++)r[i]^=t.mul(n[i],e);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},e.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let i=0;i<n;i++)r=e.mul(r,new Uint8Array([1,t.exp(i)]));return r}})),to=o(((e,t)=>{var n=eo();function r(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}r.prototype.initialize=function(e){this.degree=e,this.genPoly=n.generateECPolynomial(this.degree)},r.prototype.encode=function(e){if(!this.genPoly)throw Error(`Encoder not initialized`);let t=new Uint8Array(e.length+this.degree);t.set(e);let r=n.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let e=new Uint8Array(this.degree);return e.set(r,i),e}return r},t.exports=r})),no=o((e=>{e.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}})),ro=o((e=>{var t=`(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+`;t=t.replace(/u/g,`\\u`);var n=`(?:(?![A-Z0-9 $%*+\\-./:]|`+t+`)(?:.|[\r
]))+`;e.KANJI=new RegExp(t,`g`),e.BYTE_KANJI=RegExp(`[^A-Z0-9 $%*+\\-./:]+`,`g`),e.BYTE=new RegExp(n,`g`),e.NUMERIC=RegExp(`[0-9]+`,`g`),e.ALPHANUMERIC=RegExp(`[A-Z $%*+\\-./:]+`,`g`);var r=RegExp(`^`+t+`$`),i=RegExp(`^[0-9]+$`),a=RegExp(`^[A-Z0-9 $%*+\\-./:]+$`);e.testKanji=function(e){return r.test(e)},e.testNumeric=function(e){return i.test(e)},e.testAlphanumeric=function(e){return a.test(e)}})),z=o((e=>{var t=no(),n=ro();e.NUMERIC={id:`Numeric`,bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:`Alphanumeric`,bit:2,ccBits:[9,11,13]},e.BYTE={id:`Byte`,bit:4,ccBits:[8,16,16]},e.KANJI={id:`Kanji`,bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(e,n){if(!e.ccBits)throw Error(`Invalid mode: `+e);if(!t.isValid(n))throw Error(`Invalid version: `+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},e.getBestModeForData=function(t){return n.testNumeric(t)?e.NUMERIC:n.testAlphanumeric(t)?e.ALPHANUMERIC:n.testKanji(t)?e.KANJI:e.BYTE},e.toString=function(e){if(e&&e.id)return e.id;throw Error(`Invalid mode`)},e.isValid=function(e){return e&&e.bit&&e.ccBits};function r(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`numeric`:return e.NUMERIC;case`alphanumeric`:return e.ALPHANUMERIC;case`kanji`:return e.KANJI;case`byte`:return e.BYTE;default:throw Error(`Unknown mode: `+t)}}e.from=function(t,n){if(e.isValid(t))return t;try{return r(t)}catch{return n}}})),io=o((e=>{var t=R(),n=ua(),r=ia(),i=z(),a=no(),o=7973,s=t.getBCHDigit(o);function c(e,t){return i.getCharCountIndicator(e,t)+4}function l(e,t){let n=0;return e.forEach(function(e){let r=c(e.mode,t);n+=r+e.getBitsLength()}),n}e.from=function(e,t){return a.isValid(e)?parseInt(e,10):t},e.getCapacity=function(e,r,o){if(!a.isValid(e))throw Error(`Invalid QR Code version`);o===void 0&&(o=i.BYTE);let s=(t.getSymbolTotalCodewords(e)-n.getTotalCodewordsCount(e,r))*8;if(o===i.MIXED)return s;let l=s-c(o,e);switch(o){case i.NUMERIC:return Math.floor(l/10*3);case i.ALPHANUMERIC:return Math.floor(l/11*2);case i.KANJI:return Math.floor(l/13);case i.BYTE:default:return Math.floor(l/8)}},e.getBestVersionForData=function(t,n){let a,o=r.from(n,r.M);if(Array.isArray(t)){if(t.length>1)return function(t,n){for(let r=1;r<=40;r++)if(l(t,r)<=e.getCapacity(r,n,i.MIXED))return r}(t,o);if(t.length===0)return 1;a=t[0]}else a=t;return function(t,n,r){for(let i=1;i<=40;i++)if(n<=e.getCapacity(i,r,t))return i}(a.mode,a.getLength(),o)},e.getEncodedBits=function(e){if(!a.isValid(e)||e<7)throw Error(`Invalid QR Code version`);let n=e<<12;for(;t.getBCHDigit(n)-s>=0;)n^=o<<t.getBCHDigit(n)-s;return e<<12|n}})),ao=o((e=>{var t=R(),n=1335,r=21522,i=t.getBCHDigit(n);e.getEncodedBits=function(e,a){let o=e.bit<<3|a,s=o<<10;for(;t.getBCHDigit(s)-i>=0;)s^=n<<t.getBCHDigit(s)-i;return(o<<10|s)^r}})),oo=o(((e,t)=>{var n=z();function r(e){this.mode=n.NUMERIC,this.data=e.toString()}r.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);let i=this.data.length-t;i>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,i*3+1))},t.exports=r})),so=o(((e,t)=>{var n=z(),r=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);function i(e){this.mode=n.ALPHANUMERIC,this.data=e}i.getBitsLength=function(e){return 11*Math.floor(e/2)+e%2*6},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t+2<=this.data.length;t+=2){let n=r.indexOf(this.data[t])*45;n+=r.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(r.indexOf(this.data[t]),6)},t.exports=i})),co=o(((e,t)=>{var n=z();function r(e){this.mode=n.BYTE,this.data=typeof e==`string`?new TextEncoder().encode(e):new Uint8Array(e)}r.getBitsLength=function(e){return e*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)},t.exports=r})),lo=o(((e,t)=>{var n=z(),r=R();function i(e){this.mode=n.KANJI,this.data=e}i.getBitsLength=function(e){return e*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t<this.data.length;t++){let n=r.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw Error(`Invalid SJIS character: `+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},t.exports=i})),uo=o(((e,t)=>{var n={single_source_shortest_paths:function(e,t,r){var i={},a={};a[t]=0;var o=n.PriorityQueue.make();o.push(t,0);for(var s,c,l,u,d,f,p,m;!o.empty();)for(l in s=o.pop(),c=s.value,u=s.cost,d=e[c]||{})d.hasOwnProperty(l)&&(f=d[l],p=u+f,m=a[l],a[l]===void 0||m>p)&&(a[l]=p,o.push(l,p),i[l]=c);if(r!==void 0&&a[r]===void 0){var h=[`Could not find a path from `,t,` to `,r,`.`].join(``);throw Error(h)}return i},extract_shortest_path_from_predecessor_list:function(e,t){for(var n=[],r=t;r;)n.push(r),e[r],r=e[r];return n.reverse(),n},find_path:function(e,t,r){var i=n.single_source_shortest_paths(e,t,r);return n.extract_shortest_path_from_predecessor_list(i,r)},PriorityQueue:{make:function(e){var t=n.PriorityQueue,r={},i;for(i in e||={},t)t.hasOwnProperty(i)&&(r[i]=t[i]);return r.queue=[],r.sorter=e.sorter||t.default_sorter,r},default_sorter:function(e,t){return e.cost-t.cost},push:function(e,t){var n={value:e,cost:t};this.queue.push(n),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t!==void 0&&(t.exports=n)})),es=o((e=>{var t=z(),n=oo(),r=so(),i=co(),a=lo(),o=ro(),s=R(),c=uo();function l(e){return unescape(encodeURIComponent(e)).length}function u(e,t,n){let r=[],i;for(;(i=e.exec(n))!==null;)r.push({data:i[0],index:i.index,mode:t,length:i[0].length});return r}function d(e){let n=u(o.NUMERIC,t.NUMERIC,e),r=u(o.ALPHANUMERIC,t.ALPHANUMERIC,e),i,a;return s.isKanjiModeEnabled()?(i=u(o.BYTE,t.BYTE,e),a=u(o.KANJI,t.KANJI,e)):(i=u(o.BYTE_KANJI,t.BYTE,e),a=[]),n.concat(r,i,a).sort(function(e,t){return e.index-t.index}).map(function(e){return{data:e.data,mode:e.mode,length:e.length}})}function f(e,o){switch(o){case t.NUMERIC:return n.getBitsLength(e);case t.ALPHANUMERIC:return r.getBitsLength(e);case t.KANJI:return a.getBitsLength(e);case t.BYTE:return i.getBitsLength(e)}}function p(e){let n=[];for(let r=0;r<e.length;r++){let i=e[r];switch(i.mode){case t.NUMERIC:n.push([i,{data:i.data,mode:t.ALPHANUMERIC,length:i.length},{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.ALPHANUMERIC:n.push([i,{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.KANJI:n.push([i,{data:i.data,mode:t.BYTE,length:l(i.data)}]);break;case t.BYTE:n.push([{data:i.data,mode:t.BYTE,length:l(i.data)}])}}return n}function m(e,n){let r={},i={start:{}},a=[`start`];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let e=0;e<s.length;e++){let l=s[e],u=``+o+e;c.push(u),r[u]={node:l,lastCount:0},i[u]={};for(let e=0;e<a.length;e++){let o=a[e];r[o]&&r[o].node.mode===l.mode?(i[o][u]=f(r[o].lastCount+l.length,l.mode)-f(r[o].lastCount,l.mode),r[o].lastCount+=l.length):(r[o]&&(r[o].lastCount=l.length),i[o][u]=f(l.length,l.mode)+4+t.getCharCountIndicator(l.mode,n))}}a=c}for(let e=0;e<a.length;e++)i[a[e]].end=0;return{map:i,table:r}}function h(e,o){let c,l=t.getBestModeForData(e);if((c=t.from(o,l))!==t.BYTE&&c.bit<l.bit)throw Error(`"`+e+`" cannot be encoded with mode `+t.toString(c)+`.
 Suggested mode is: `+t.toString(l));switch(c===t.KANJI&&!s.isKanjiModeEnabled()&&(c=t.BYTE),c){case t.NUMERIC:return new n(e);case t.ALPHANUMERIC:return new r(e);case t.KANJI:return new a(e);case t.BYTE:return new i(e)}}e.fromArray=function(e){return e.reduce(function(e,t){return typeof t==`string`?e.push(h(t,null)):t.data&&e.push(h(t.data,t.mode)),e},[])},e.fromString=function(t,n){let r=m(p(d(t,s.isKanjiModeEnabled())),n),i=c.find_path(r.map,`start`,`end`),a=[];for(let e=1;e<i.length-1;e++)a.push(r.table[i[e]].node);return e.fromArray(a.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[]))},e.rawSplit=function(t){return e.fromArray(d(t,s.isKanjiModeEnabled()))}})),ts=o((e=>{var t=R(),n=ia(),r=aa(),i=oa(),a=sa(),o=ca(),s=la(),c=ua(),l=to(),u=io(),d=ao(),f=z(),p=es();function m(e,t){let n=e.size,r=o.getPositions(t);for(let t=0;t<r.length;t++){let i=r[t][0],a=r[t][1];for(let t=-1;t<=7;t++)if(!(i+t<=-1||n<=i+t))for(let r=-1;r<=7;r++)a+r<=-1||n<=a+r||(t>=0&&t<=6&&(r===0||r===6)||r>=0&&r<=6&&(t===0||t===6)||t>=2&&t<=4&&r>=2&&r<=4?e.set(i+t,a+r,!0,!0):e.set(i+t,a+r,!1,!0))}}function h(e){let t=e.size;for(let n=8;n<t-8;n++){let t=n%2==0;e.set(n,6,t,!0),e.set(6,n,t,!0)}}function g(e,t){let n=a.getPositions(t);for(let t=0;t<n.length;t++){let r=n[t][0],i=n[t][1];for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t===-2||t===2||n===-2||n===2||t===0&&n===0?e.set(r+t,i+n,!0,!0):e.set(r+t,i+n,!1,!0)}}function _(e,t){let n=e.size,r=u.getEncodedBits(t),i,a,o;for(let t=0;t<18;t++)i=Math.floor(t/3),a=t%3+n-8-3,o=(r>>t&1)==1,e.set(i,a,o,!0),e.set(a,i,o,!0)}function v(e,t,n){let r=e.size,i=d.getEncodedBits(t,n),a,o;for(a=0;a<15;a++)o=(i>>a&1)==1,a<6?e.set(a,8,o,!0):a<8?e.set(a+1,8,o,!0):e.set(r-15+a,8,o,!0),a<8?e.set(8,r-a-1,o,!0):a<9?e.set(8,15-a-1+1,o,!0):e.set(8,15-a-1,o,!0);e.set(r-8,8,1,!0)}function ee(e,t){let n=e.size,r=-1,i=n-1,a=7,o=0;for(let s=n-1;s>0;s-=2)for(s===6&&s--;;){for(let n=0;n<2;n++)if(!e.isReserved(i,s-n)){let r=!1;o<t.length&&(r=(t[o]>>>a&1)==1),e.set(i,s-n,r),--a===-1&&(o++,a=7)}if((i+=r)<0||n<=i){i-=r,r=-r;break}}}function y(e,n,i){let a=new r;i.forEach(function(t){a.put(t.mode.bit,4),a.put(t.getLength(),f.getCharCountIndicator(t.mode,e)),t.write(a)});let o=(t.getSymbolTotalCodewords(e)-c.getTotalCodewordsCount(e,n))*8;for(a.getLengthInBits()+4<=o&&a.put(0,4);a.getLengthInBits()%8!=0;)a.putBit(0);let s=(o-a.getLengthInBits())/8;for(let e=0;e<s;e++)a.put(e%2?17:236,8);return te(a,e,n)}function te(e,n,r){let i=t.getSymbolTotalCodewords(n),a=i-c.getTotalCodewordsCount(n,r),o=c.getBlocksCount(n,r),s=o-i%o,u=Math.floor(i/o),d=Math.floor(a/o),f=d+1,p=u-d,m=new l(p),h=0,g=Array(o),_=Array(o),v=0,ee=new Uint8Array(e.buffer);for(let e=0;e<o;e++){let t=e<s?d:f;g[e]=ee.slice(h,h+t),_[e]=m.encode(g[e]),h+=t,v=Math.max(v,t)}let y=new Uint8Array(i),te=0,b,x;for(b=0;b<v;b++)for(x=0;x<o;x++)b<g[x].length&&(y[te++]=g[x][b]);for(b=0;b<p;b++)for(x=0;x<o;x++)y[te++]=_[x][b];return y}function b(e,n,r,a){let o;if(Array.isArray(e))o=p.fromArray(e);else if(typeof e==`string`){let t=n;if(!t){let n=p.rawSplit(e);t=u.getBestVersionForData(n,r)}o=p.fromString(e,t||40)}else throw Error(`Invalid data`);let c=u.getBestVersionForData(o,r);if(!c)throw Error(`The amount of data is too big to be stored in a QR Code`);if(!n)n=c;else if(n<c)throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+c+`.
`);let l=y(n,r,o),d=new i(t.getSymbolSize(n));return m(d,n),h(d),g(d,n),v(d,r,0),n>=7&&_(d,n),ee(d,l),isNaN(a)&&(a=s.getBestMask(d,v.bind(null,d,r))),s.applyMask(a,d),v(d,r,a),{modules:d,version:n,errorCorrectionLevel:r,maskPattern:a,segments:o}}e.create=function(e,r){if(e===void 0||e===``)throw Error(`No input text`);let i=n.M,a,o;return r!==void 0&&(i=n.from(r.errorCorrectionLevel,n.M),a=u.from(r.version),o=s.from(r.maskPattern),r.toSJISFunc&&t.setToSJISFunction(r.toSJISFunc)),b(e,a,i,o)}})),ns=o((e=>{function t(e){if(typeof e==`number`&&(e=e.toString()),typeof e!=`string`)throw Error(`Color should be defined as hex string`);let t=e.slice().replace(`#`,``).split(``);if(t.length<3||t.length===5||t.length>8)throw Error(`Invalid hex color: `+e);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(e){return[e,e]}))),t.length===6&&t.push(`F`,`F`);let n=parseInt(t.join(``),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:`#`+t.slice(0,6).join(``)}}e.getOptions=function(e){(e||={}).color||(e.color={});let n=e.margin===void 0||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:r,scale:r?4:i,margin:n,color:{dark:t(e.color.dark||`#000000ff`),light:t(e.color.light||`#ffffffff`)},type:e.type,rendererOpts:e.rendererOpts||{}}},e.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},e.getImageWidth=function(t,n){let r=e.getScale(t,n);return Math.floor((t+n.margin*2)*r)},e.qrToImageData=function(t,n,r){let i=n.modules.size,a=n.modules.data,o=e.getScale(i,r),s=Math.floor((i+r.margin*2)*o),c=r.margin*o,l=[r.color.light,r.color.dark];for(let e=0;e<s;e++)for(let n=0;n<s;n++){let u=(e*s+n)*4,d=r.color.light;if(e>=c&&n>=c&&e<s-c&&n<s-c){let t=Math.floor((e-c)/o),r=Math.floor((n-c)/o);d=l[+!!a[t*i+r]]}t[u++]=d.r,t[u++]=d.g,t[u++]=d.b,t[u]=d.a}}})),rs=o((e=>{var t=ns();e.render=function(e,n,r){let i=r,a=n;i!==void 0||n&&n.getContext||(i=n,n=void 0),n||(a=function(){try{return document.createElement(`canvas`)}catch{throw Error(`You need to specify a canvas element`)}}()),i=t.getOptions(i);let o=t.getImageWidth(e.modules.size,i),s=a.getContext(`2d`),c=s.createImageData(o,o);return t.qrToImageData(c.data,e,i),function(e,t,n){e.clearRect(0,0,t.width,t.height),t.style||={},t.height=n,t.width=n,t.style.height=n+`px`,t.style.width=n+`px`}(s,a,o),s.putImageData(c,0,0),a},e.renderToDataURL=function(t,n,r){let i=r;i!==void 0||n&&n.getContext||(i=n,n=void 0),i||={};let a=e.render(t,n,i),o=i.type||`image/png`,s=i.rendererOpts||{};return a.toDataURL(o,s.quality)}})),is=o((e=>{var t=ns();function n(e,t){let n=e.a/255,r=t+`="`+e.hex+`"`;return n<1?r+` `+t+`-opacity="`+n.toFixed(2).slice(1)+`"`:r}function r(e,t,n){let r=e+t;return n!==void 0&&(r+=` `+n),r}function i(e,t,n){let i=``,a=0,o=!1,s=0;for(let c=0;c<e.length;c++){let l=Math.floor(c%t),u=Math.floor(c/t);!l&&!o&&(o=!0),e[c]?(s++,c>0&&l>0&&e[c-1]||(i+=o?r(`M`,l+n,.5+u+n):r(`m`,a,0),a=0,o=!1),l+1<t&&e[c+1]||(i+=r(`h`,s),s=0)):a++}return i}e.render=function(e,r,a){let o=t.getOptions(r),s=e.modules.size,c=e.modules.data,l=s+o.margin*2,u=o.color.light.a?`<path `+n(o.color.light,`fill`)+` d="M0 0h`+l+`v`+l+`H0z"/>`:``,d=`<path `+n(o.color.dark,`stroke`)+` d="`+i(c,s,o.margin)+`"/>`,f=`viewBox="0 0 `+l+` `+l+`"`,p=`<svg xmlns="http://www.w3.org/2000/svg" `+(o.width?`width="`+o.width+`" height="`+o.width+`" `:``)+f+` shape-rendering="crispEdges">`+u+d+`</svg>
`;return typeof a==`function`&&a(null,p),p}})),as=c(o((e=>{var t=ra(),n=ts(),r=rs(),i=is();function a(e,r,i,a,o){let s=[].slice.call(arguments,1),c=s.length,l=typeof s[c-1]==`function`;if(!l&&!t())throw Error(`Callback required as last argument`);if(l){if(c<2)throw Error(`Too few arguments provided`);c===2?(o=i,i=r,r=a=void 0):c===3&&(r.getContext&&o===void 0?(o=a,a=void 0):(o=a,a=i,i=r,r=void 0))}else{if(c<1)throw Error(`Too few arguments provided`);return c===1?(i=r,r=a=void 0):c===2&&!r.getContext&&(a=i,i=r,r=void 0),new Promise(function(t,o){try{t(e(n.create(i,a),r,a))}catch(e){o(e)}})}try{let t=n.create(i,a);o(null,e(t,r,a))}catch(e){o(e)}}e.create=n.create,e.toCanvas=a.bind(null,r.render),e.toDataURL=a.bind(null,r.renderToDataURL),e.toString=a.bind(null,function(e,t,n){return i.render(e,n)})}))(),1),os=[`L`,`M`,`Q`,`H`],ss={L:2953,M:2331,Q:1663,H:1273},cs=class extends Error{constructor(){super(`Too much text for one QR code`),this.name=`TooLongError`}};function ls(e){return new TextEncoder().encode(e).length}function us(e,t){if(!e)throw Error(`Nothing to encode`);let n;try{n=as.create(e,{errorCorrectionLevel:t})}catch(e){throw/too big|amount of data/i.test(String(e?.message))?new cs:e}let r=n.modules.size,i=new Uint8Array(r*r);for(let e=0;e<i.length;e++)i[e]=+!!n.modules.data[e];return{size:r,version:n.version,data:i}}var ds=(e,t,n)=>e.data[n*e.size+t]===1,ec={fg:`#000000`,bg:`#ffffff`,margin:4},tc=.1,nc=.3;function rc(e,t){let n=Math.min(Math.max(t,tc),nc),r=Math.floor(e.size*nc+1e-9),i=Math.min(Math.round(e.size*n),r);(e.size-i)%2!=0&&(i+=i+1<=r?1:-1);let a=(e.size-i)/2;return{x:a,y:a,size:i}}function ic(e,t,n){let r=(e,t)=>!!n&&e>=n.x&&e<n.x+n.size&&t>=n.y&&t<n.y+n.size,i=``;for(let n=0;n<e.size;n++){let a=0;for(;a<e.size;){if(!ds(e,a,n)||r(a,n)){a++;continue}let o=a;for(;a<e.size&&ds(e,a,n)&&!r(a,n);)a++;i+=`M${o+t} ${n+t}h${a-o}v1h${o-a}z`}}return i}var ac=e=>e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`),oc=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),B=e=>String(Math.round(e*1e3)/1e3);function sc(e,t,n,r,i){let a=e.size+2*t.margin,o=i?i.height:a,s=r?rc(e,r.ratio):void 0,c=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${B(o)}" width="${n}" height="${Math.round(n*o/a)}" shape-rendering="crispEdges">`,`<rect width="${a}" height="${B(o)}" fill="${t.bg}"/>`,`<path fill="${t.fg}" d="${ic(e,t.margin,s)}"/>`];if(r&&s){let e=.5;c.push(`<image href="${ac(r.href)}" x="${s.x+t.margin+e}" y="${s.y+t.margin+e}" width="${s.size-2*e}" height="${s.size-2*e}" preserveAspectRatio="xMidYMid meet"/>`)}return i&&i.lines.forEach((e,n)=>{c.push(`<text x="${B(a/2)}" y="${B(i.firstBaseline+n*i.lineHeight)}" text-anchor="middle"${ui(e)?` direction="rtl"`:``} font-family="${ac(na)}" font-weight="600" font-size="${B(i.fontSize)}" fill="${t.fg}">${oc(e)}</text>`)}),c.push(`</svg>`),c.join(``)}function cc(e,t,n,r){let i=(e.size+2*t.margin)*n,a=new Uint8ClampedArray(i*i*4),[o,s,c]=L(t.bg),[l,u,d]=L(t.fg);for(let e=0;e<a.length;e+=4)a[e]=o,a[e+1]=s,a[e+2]=c,a[e+3]=255;let f=r?rc(e,r):void 0;for(let r=0;r<e.size;r++)for(let o=0;o<e.size;o++)if(ds(e,o,r)&&!(f&&o>=f.x&&o<f.x+f.size&&r>=f.y&&r<f.y+f.size))for(let e=0;e<n;e++){let s=(((r+t.margin)*n+e)*i+(o+t.margin)*n)*4;for(let e=0;e<n;e++,s+=4)a[s]=l,a[s+1]=u,a[s+2]=d}return{data:a,width:i,height:i}}var V={...ec,ec:`M`,px:1024,logo:null},lc=[512,1024,2048],uc=[0,2,4];function dc(e){return e.logo?`H`:e.ec}function el(e){let t=[],n=function(e,t){return function(e,t){let n=li(L(e)),r=li(L(t));return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}(e,t)<4.5?`low-contrast`:li(L(e))>li(L(t))?`inverted`:null}(e.fg,e.bg);return n&&t.push(n),e.margin===0&&t.push(`no-margin`),e.logo&&e.logo.ratio>.25+1e-9&&t.push(`logo-large`),t}function tl(e){return e.fg.toLowerCase()===V.fg&&e.bg.toLowerCase()===V.bg&&e.margin===V.margin&&e.ec===V.ec&&e.px===V.px&&!e.logo}var nl=(e,t)=>t.some(t=>e instanceof t),rl,il,al=new WeakMap,ol=new WeakMap,sl=new WeakMap;function cl(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(H(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return sl.set(t,e),t}function ll(e){if(al.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});al.set(e,t)}var ul={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return al.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return H(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function dl(e){ul=e(ul)}function H(e){if(e instanceof IDBRequest)return cl(e);if(ol.has(e))return ol.get(e);let t=typeof e==`function`?function(e){return(il||=[`advance`,`continue`,`continuePrimaryKey`].map(e=>IDBCursor.prototype[e])).includes(e)?function(...t){return e.apply(eu(this),t),H(this.request)}:function(...t){return H(e.apply(eu(this),t))}}(e):(e instanceof IDBTransaction&&ll(e),nl(e,rl||=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])?new Proxy(e,ul):e);return Object.is(t,e)||(ol.set(e,t),sl.set(t,e)),t}var eu=e=>sl.get(e);function tu(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=H(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(H(o.result),e.oldVersion,e.newVersion,H(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var nu=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],ru=[`put`,`add`,`delete`,`clear`],iu={};function au(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(iu[t])return iu[t];let n=t.replace(/FromIndex$/,``),r=t!==n,i=ru.includes(n);return!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||nu.includes(n))?void 0:iu[t]=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]}}dl(e=>({...e,get:(t,n,r)=>au(t,n)||e.get(t,n,r),has:(t,n)=>!!au(t,n)||e.has(t,n)}));var ou=[`advance`,`continue`,`continuePrimaryKey`],su={},cu=new WeakMap,lu=new WeakMap,uu={get(e,t){if(!ou.includes(t))return e[t];let n=su[t];return n||=su[t]=function(...e){cu.set(this,lu.get(this)[t](...e))}}};async function*du(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,uu);for(lu.set(n,t),sl.set(n,eu(t));t;)yield n,t=await(cu.get(n)||t.continue()),cu.delete(n)}function ed(e,t){return t===Symbol.asyncIterator&&nl(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&nl(e,[IDBIndex,IDBObjectStore])}dl(e=>({...e,get(t,n,r){return ed(t,n)?du:e.get(t,n,r)},has(t,n){return ed(t,n)||e.has(t,n)}}));var U=[`link`,`text`,`wifi`,`contact`,`whatsapp`,`phone`,`sms`,`email`];function td(e){return{link:{url:``},text:{text:``},wifi:{ssid:``,password:``,security:`WPA`,hidden:!1},contact:{firstName:``,lastName:``,phone:``,email:``,org:``,title:``,url:``},whatsapp:{number:``,message:``},phone:{number:``},sms:{number:``,message:``},email:{to:``,subject:``,body:``}}[e]}function nd(e){let t=e.trim();return t?/^[^\s/:]+\.(\p{L}{2,}|xn--[a-z\d-]+)(:\d+)?([/?#]\S*)?$/iu.test(t)?`https://${t}`:t:``}function rd(e,t){let n=[];if(e===`link`){let e=cd(`link`,t);e&&!function(e){return/^[a-z][a-z\d+.-]*:\S+$/i.test(e)}(e)&&n.push(`link-not-web`)}if(e===`wifi`){let e=t;e.ssid&&e.security!==`nopass`&&!e.password&&n.push(`wifi-no-password`),e.ssid&&e.ssid!==e.ssid.trim()&&n.push(`wifi-name-spaces`)}if(e===`whatsapp`){let e=t;od(e.number)&&!sd(e.number)&&n.push(`whatsapp-no-country`)}return n}function id(e){return e.replace(/([\\;,:"])/g,`\\$1`)}function W(e){return e.replace(/\\/g,`\\\\`).replace(/([,;])/g,`\\$1`).replace(/\r\n|\r|\n/g,`\\n`)}function ad(e){return e.replace(/[^\d+*#]/g,``)}function od(e){return e.replace(/\D/g,``).replace(/^00/,``)}var sd=e=>/^\s*(\+|00)/.test(e),G=e=>e.replace(/[\r\n]+/g,` `).trim();function cd(e,t){switch(e){case`link`:return nd(t.url);case`text`:return t.text;case`wifi`:return ld(t);case`contact`:return ud(t);case`whatsapp`:{let e=t,n=od(e.number);return n?`https://wa.me/${n}${e.message?`?text=${encodeURIComponent(e.message)}`:``}`:``}case`phone`:{let e=ad(t.number);return e?`tel:${e}`:``}case`sms`:{let e=t,n=ad(e.number);return n?e.message?`SMSTO:${n}:${e.message}`:`SMSTO:${n}`:``}case`email`:return dd(t);default:return``}}function ld(e){if(!e.ssid)return``;let t=[`T:${e.security}`,`S:${id(e.ssid)}`];return e.security!==`nopass`&&e.password&&t.push(`P:${id(e.password)}`),e.hidden&&t.push(`H:true`),`WIFI:${t.join(`;`)};;`}function ud(e){let t=G(e.firstName),n=G(e.lastName),r=G(e.org),i=ad(e.phone),a=G(e.email),o=[t,n].filter(Boolean).join(` `)||r||a||i;if(!o)return``;let s=[`BEGIN:VCARD`,`VERSION:3.0`,`N:${W(n)};${W(t)};;;`];s.push(`FN:${W(o)}`),r&&s.push(`ORG:${W(r)}`),e.title.trim()&&s.push(`TITLE:${W(G(e.title))}`),i&&s.push(`TEL;TYPE=CELL:${i}`),a&&s.push(`EMAIL:${a}`);let c=nd(G(e.url));return c&&s.push(`URL:${c}`),s.push(`END:VCARD`),s.join(`\r
`)}function dd(e){let t=G(e.to);if(!t)return``;let n=[e.subject?`subject=${encodeURIComponent(e.subject)}`:``,e.body?`body=${encodeURIComponent(e.body)}`:``].filter(Boolean);return`mailto:${t}${n.length?`?${n.join(`&`)}`:``}`}var ef=`justqr`,K=`codes`,tf=`justqr.draft`,nf=null;async function rf(){let e=nf;nf=null,e&&(await e).close()}function af(){return nf??=tu(ef,1,{upgrade(e,t){t<1&&e.createObjectStore(K,{keyPath:`id`}).createIndex(`updatedAt`,`updatedAt`)},blocking(){rf()}})}var of=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e),sf=new Set([`L`,`M`,`Q`,`H`]),cf=e=>typeof e==`string`&&U.includes(e);function lf(e){if(!e||typeof e!=`object`)return null;let t=e;if(!of(t.fg)||!of(t.bg)||typeof t.margin!=`number`||typeof t.px!=`number`||typeof t.ec!=`string`||!sf.has(t.ec))return null;let n=null;if(t.logo!=null){let e=t.logo;if(typeof e.href!=`string`||!e.href.startsWith(`data:image/`)||typeof e.ratio!=`number`||e.ratio<.1-1e-9||e.ratio>.3+1e-9)return null;n={href:e.href,ratio:e.ratio}}return{fg:t.fg,bg:t.bg,margin:t.margin,px:t.px,ec:t.ec,logo:n}}var uf=new Set([`WPA`,`WEP`,`nopass`]);function df(e,t){let n={...td(e)},r=t&&typeof t==`object`?t:{};for(let e of Object.keys(n)){let t=r[e];typeof t==typeof n[e]&&(e!==`security`||uf.has(t))&&(n[e]=t)}return n}function ep(e){if(!e||typeof e!=`object`)return null;let t=e;if(t.schema!==1||typeof t.id!=`string`||!t.id||typeof t.createdAt!=`number`||typeof t.updatedAt!=`number`||!cf(t.type)||!t.fields||typeof t.fields!=`object`||typeof t.payload!=`string`||!t.payload)return null;let n=lf(t.look);return n?{id:t.id,schema:1,createdAt:t.createdAt,updatedAt:t.updatedAt,type:t.type,fields:df(t.type,t.fields),look:n,payload:t.payload,caption:typeof t.caption==`string`?t.caption:``}:null}function tp(e){if(!e||typeof e!=`object`)return null;let t=e;if(t.schema!==1||typeof t.savedAt!=`number`||!cf(t.type))return null;let n=t.fields;if(!n||typeof n!=`object`)return null;let r=lf(t.look);if(!r)return null;let i=Object.fromEntries(U.map(e=>[e,df(e,n[e])])),a=typeof t.caption==`string`?t.caption:``;return{schema:1,savedAt:t.savedAt,type:t.type,fields:i,look:r,caption:a}}function np(e){localStorage.setItem(tf,JSON.stringify(e))}function rp(){try{let e=localStorage.getItem(tf);return e?tp(JSON.parse(e)):null}catch{return null}}function ip(){try{localStorage.removeItem(tf)}catch{}}async function ap(){let e=await(await af()).getAll(K),t=[],n=0;for(let r of e){let e=ep(r);e?t.push(e):n++}return t.sort((e,t)=>t.updatedAt-e.updatedAt),{codes:t,unreadable:n}}async function op(e){await(await af()).put(K,e)}async function sp(e){await(await af()).delete(K,e)}async function cp(){await(await af()).clear(K)}function lp(e,t){return e.payload===t.payload&&(e.caption??``)===(t.caption??``)&&e.look.fg.toLowerCase()===t.look.fg.toLowerCase()&&e.look.bg.toLowerCase()===t.look.bg.toLowerCase()&&e.look.margin===t.look.margin&&e.look.ec===t.look.ec&&e.look.px===t.look.px&&(e.look.logo?.href??null)===(t.look.logo?.href??null)&&(e.look.logo?.ratio??null)===(t.look.logo?.ratio??null)}async function up(e){let t=Date.now(),n={...e,caption:e.caption??``},{codes:r}=await ap(),i=r.find(e=>lp(e,n)),a=i?{...i,fields:n.fields,type:n.type,updatedAt:t}:{id:crypto.randomUUID(),schema:1,createdAt:t,updatedAt:t,...n};return await op(a),a}async function dp(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}var em={link:`make.type.link`,text:`make.type.text`,wifi:`make.type.wifi`,contact:`make.type.contact`,whatsapp:`make.type.whatsapp`,phone:`make.type.phone`,sms:`make.type.sms`,email:`make.type.email`},tm=e=>em[e],q=class extends M{constructor(...e){super(...e),this.onLocale=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),window.addEventListener(`jq-locale`,this.onLocale)}disconnectedCallback(){window.removeEventListener(`jq-locale`,this.onLocale),super.disconnectedCallback()}};function nm(e,t){let n=getComputedStyle(t).direction===`rtl`,r={ArrowRight:n?-1:1,ArrowLeft:n?1:-1,ArrowDown:1,ArrowUp:-1}[e.key]??0;return r&&e.preventDefault(),r}function rm(e,t,n){return e[(e.indexOf(t)+n+e.length)%e.length]}var im=h`
    [hidden] {
        /* biome-ignore lint/complexity/noImportantStyles: on purpose, see above */
        display: none !important;
    }
`,am=h`
    [hidden] {
        /* biome-ignore lint/complexity/noImportantStyles: on purpose, see hiddenStyles */
        display: none !important;
    }
    label {
        display: block;
        font-size: 13px;
        color: var(--muted);
        margin: 10px 0 4px;
    }
    input,
    select,
    textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: var(--bg);
        color: var(--text);
        font: inherit;
        font-size: 16px;
    }
    /* A field you type in shows focus on its own border. Browsers count every tap on a
       text field as "focus-visible", so an outline ring there drew a second box around
       the field on phones. */
    input:focus,
    select:focus,
    textarea:focus {
        outline: none;
        border-color: var(--accent);
        box-shadow: inset 0 0 0 1px var(--accent);
    }
    /* Buttons and the like: a ring only for keyboard users. */
    button:focus-visible,
    input[type='color']:focus-visible,
    input[type='file']:focus-visible,
    input[type='checkbox']:focus-visible,
    input[type='range']:focus-visible,
    summary:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
    }
    .notice {
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 14px;
        line-height: 1.4;
        margin: 8px 0;
        background: var(--warn-bg);
        color: var(--warn-text);
        border: 1px solid var(--warn-line);
    }
    .seg {
        display: flex;
        border: 1px solid var(--line);
        border-radius: 10px;
        overflow: hidden;
    }
    .seg button {
        flex: 1;
        min-height: 44px;
        border: 0;
        background: none;
        color: var(--text);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
    }
    .seg button + button {
        border-inline-start: 1px solid var(--line);
    }
    .seg button[aria-checked='true'] {
        background: var(--accent);
        color: var(--on-accent);
        font-weight: 600;
    }
    .help {
        font-size: 13px;
        color: var(--muted);
        margin: 4px 0 0;
        line-height: 1.4;
    }
`;function J(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var om=6e3,Y=class extends q{constructor(...e){super(...e),this.codes=[],this.unreadable=0,this.loaded=!1,this.confirmClear=!1,this.removed=null,this.undoTimer=0,this.onChanged=()=>void this.refresh()}static{this.styles=[am,h`
            :host {
                display: block;
                position: relative;
                padding-bottom: 80px;
            }
            .item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 8px 0;
                border-bottom: 1px solid var(--divider);
            }
            .open {
                flex: 1;
                min-width: 0;
                display: flex;
                align-items: center;
                gap: 12px;
                min-height: 64px;
                padding: 0;
                border: 0;
                background: none;
                color: var(--text);
                font: inherit;
                text-align: start;
                cursor: pointer;
                border-radius: 8px;
            }
            .thumb {
                width: 56px;
                height: 56px;
                flex: none;
                border-radius: 8px;
                border: 1px solid var(--divider);
                background: #ffffff;
                image-rendering: pixelated;
            }
            .text {
                min-width: 0;
            }
            .label {
                display: block;
                font-size: 15px;
                font-weight: 600;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .meta {
                display: block;
                font-size: 13px;
                color: var(--muted);
                margin-top: 2px;
            }
            .delete {
                width: 44px;
                height: 44px;
                flex: none;
                border: 0;
                border-radius: 22px;
                background: none;
                color: var(--muted);
                cursor: pointer;
                display: grid;
                place-items: center;
            }
            .delete svg {
                width: 22px;
                height: 22px;
                fill: none;
                stroke: currentColor;
                stroke-width: 1.8;
                stroke-linecap: round;
                stroke-linejoin: round;
            }
            .empty {
                text-align: center;
                color: var(--muted);
                padding: 48px 20px;
                font-size: 15px;
                line-height: 1.5;
            }
            .foot {
                text-align: center;
                padding: 20px 0;
            }
            .link {
                min-height: 44px;
                padding: 0 12px;
                border: 0;
                background: none;
                color: var(--accent);
                font: inherit;
                font-size: 15px;
                font-weight: 600;
                cursor: pointer;
                border-radius: 8px;
            }
            .confirm {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                align-items: center;
                justify-content: center;
                padding: 12px;
                border-radius: 10px;
                border: 1px solid var(--line);
            }
            .confirm .danger {
                min-height: 44px;
                padding: 0 16px;
                border-radius: 10px;
                border: 0;
                background: #b3261e;
                color: #ffffff;
                font: inherit;
                font-weight: 600;
                cursor: pointer;
            }
            .confirm .plain {
                min-height: 44px;
                padding: 0 16px;
                border-radius: 10px;
                border: 1px solid var(--line);
                background: var(--surface);
                color: var(--text);
                font: inherit;
                cursor: pointer;
            }
            .toast {
                position: fixed;
                left: 50%;
                bottom: calc(24px + var(--inset-bottom));
                transform: translateX(-50%);
                display: flex;
                align-items: center;
                gap: 12px;
                margin: 0;
                padding: 8px 8px 8px 16px;
                border-radius: 999px;
                background: var(--text);
                color: var(--bg);
                font-size: 14px;
                white-space: nowrap;
            }
            .toast button {
                min-height: 36px;
                padding: 0 12px;
                border: 0;
                border-radius: 999px;
                background: var(--bg);
                color: var(--text);
                font: inherit;
                font-weight: 600;
                cursor: pointer;
            }
        `]}connectedCallback(){super.connectedCallback(),window.addEventListener(`jq-history-changed`,this.onChanged),this.refresh()}disconnectedCallback(){window.removeEventListener(`jq-history-changed`,this.onChanged),super.disconnectedCallback()}async refresh(){let{codes:e,unreadable:t}=await ap();this.codes=e,this.unreadable=t,this.loaded=!0}async removeCode(e){await sp(e.id),this.removed=e,clearTimeout(this.undoTimer),this.undoTimer=window.setTimeout(()=>{this.removed=null},om),await this.refresh()}async undo(){let e=this.removed;e&&(clearTimeout(this.undoTimer),this.removed=null,await op(e),await this.refresh())}async clearAll(){this.confirmClear=!1,this.removed=null,await cp(),await this.refresh()}thumb(e){try{let t=sc(us(e.payload,dc(e.look)),e.look,112,e.look.logo??void 0);return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`}catch{return``}}when(e){return new Intl.DateTimeFormat(ri(),{dateStyle:`medium`,timeStyle:`short`}).format(e)}renderItem(e){let t=ci(e.type,e.fields,e.payload);return D`<li class="item" data-testid="history-item">
            <button
                class="open"
                data-testid="history-open"
                @click=${()=>this.dispatchEvent(new CustomEvent(`open-code`,{detail:e,bubbles:!0,composed:!0}))}
            >
                <img class="thumb" src=${this.thumb(e)} alt="" />
                <span class="text">
                    <span class="label" data-testid="history-label">${t}</span>
                    <span class="meta">${F(tm(e.type))} · ${this.when(e.updatedAt)}</span>
                </span>
            </button>
            <button
                class="delete"
                data-testid="history-delete"
                aria-label=${`${F(`history.delete`)}: ${t}`}
                @click=${()=>this.removeCode(e)}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
                </svg>
            </button>
        </li>`}render(){return this.loaded?D`
            ${this.codes.length===0?D`<p class="empty" id="history-empty" data-testid="history-empty">${F(`history.empty`)}</p>`:D`<ul style="list-style:none;margin:0;padding:0" id="history-list" data-testid="history-list">
                          ${this.codes.map(e=>this.renderItem(e))}
                      </ul>`}
            ${this.unreadable?D`<p class="help" data-testid="history-unreadable">
                          ${F(`history.unreadable`,{count:this.unreadable})}
                      </p>`:k}
            ${this.codes.length||this.unreadable?D`<div class="foot">
                          ${this.confirmClear?D`<div class="confirm" role="group" aria-label=${F(`history.clear`)}>
                                        <span>${F(`history.clear_confirm`)}</span>
                                        <button class="danger" data-testid="history-clear-yes" @click=${this.clearAll}>
                                            ${F(`history.clear_yes`)}
                                        </button>
                                        <button
                                            class="plain"
                                            data-testid="history-clear-no"
                                            @click=${()=>{this.confirmClear=!1}}
                                        >
                                            ${F(`history.cancel`)}
                                        </button>
                                    </div>`:D`<button
                                        class="link"
                                        id="history-clear" data-testid="history-clear"
                                        @click=${()=>{this.confirmClear=!0}}
                                    >
                                        ${F(`history.clear`)}
                                    </button>`}
                      </div>`:k}
            ${this.removed?D`<p class="toast" role="status" data-testid="history-undo-toast">
                          ${F(`history.deleted`)}
                          <button data-testid="history-undo" @click=${this.undo}>${F(`history.undo`)}</button>
                      </p>`:k}
        `:k}};J([P()],Y.prototype,`codes`,void 0),J([P()],Y.prototype,`unreadable`,void 0),J([P()],Y.prototype,`loaded`,void 0),J([P()],Y.prototype,`confirmClear`,void 0),J([P()],Y.prototype,`removed`,void 0),Y=J([N(`jq-history`)],Y);var sm=256,cm=class extends Error{};async function lm(e){let t=URL.createObjectURL(e);try{let e=new Image;e.src=t;try{await e.decode()}catch{throw new cm(`Not an image`)}let n=e.naturalWidth||sm,r=e.naturalHeight||sm,i=Math.min(1,sm/Math.max(n,r)),a=document.createElement(`canvas`);return a.width=Math.max(1,Math.round(n*i)),a.height=Math.max(1,Math.round(r*i)),a.getContext(`2d`)?.drawImage(e,0,0,a.width,a.height),a.toDataURL(`image/png`)}finally{URL.revokeObjectURL(t)}}async function um(e){let t=new Image;return t.src=e,await t.decode(),t}var X;{let e=X||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var dm=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},eh=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,th=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?eh(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new dm(`"${e}" plugin is not implemented on ${c}`,X.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new dm(`"${e}.${t}()" is not implemented on ${c}`,X.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=dm,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},nh=(e=>e.Capacitor=th(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),Z=nh.registerPlugin,rh=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new nh.Exception(e,X.Unimplemented)}unavailable(e=`not available`){return new nh.Exception(e,X.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},ih=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ah=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),oh=class extends rh{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=ah(n).trim(),r=ah(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=ih(e.key),n=ih(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};Z(`CapacitorCookies`,{web:()=>new oh});var sh=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),ch=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},lh=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,uh=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=ch(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},dh=class extends rh{async request(e){let t=uh(e,e.webFetchExtra),n=lh(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await sh(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};Z(`CapacitorHttp`,{web:()=>new dh});var eg;{let e=eg||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var tg;{let e=tg||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var ng=class extends rh{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}},rg=Z(`SystemBars`,{web:()=>new ng}),ig=`modulepreload`,ag=function(e,t){return new URL(e,t).href},og={},sg={},cg=function(e){return e.pathname.endsWith(`.css`)},lg=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ug=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ag(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=cg(i);return lg(og,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?sg[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ig,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete sg[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(sg[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},dg=Z(`App`,{web:()=>ug(()=>import(`./web-CGcltPG5.js`).then(e=>new e.AppWeb),[],import.meta.url)});function e_(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return new Proxy({},{get(t,r){return(t,i,a)=>{let o=e.Capacitor.Plugins[n];o===void 0?a(Error(`Capacitor plugin ${n} not found`)):typeof o[r]==`function`?(async()=>{try{i(await o[r](t))}catch(e){a(e)}})():a(Error(`Method ${r} not found in Capacitor plugin ${n}`))}}})}})}var t_;{let e=t_||={};e.Documents=`DOCUMENTS`,e.Data=`DATA`,e.Library=`LIBRARY`,e.Cache=`CACHE`,e.External=`EXTERNAL`,e.ExternalStorage=`EXTERNAL_STORAGE`,e.ExternalCache=`EXTERNAL_CACHE`,e.LibraryNoCloud=`LIBRARY_NO_CLOUD`,e.Temporary=`TEMPORARY`}var n_;{let e=n_||={};e.UTF8=`utf8`,e.ASCII=`ascii`,e.UTF16=`utf16`}var r_=Z(`Filesystem`,{web:()=>ug(()=>import(`./web-DKv4DNpR.js`).then(e=>new e.FilesystemWeb),[],import.meta.url)});(function(e=!1){typeof window>`u`||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!e?e_(window):window.cordova!==void 0&&function(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return e.cordova.plugins[n]}})}(window))})();var i_=Z(`Share`,{web:()=>ug(()=>import(`./web-DOafePsv.js`).then(e=>new e.ShareWeb),[],import.meta.url)}),a_=`Just QR`,Q=()=>nh.isNativePlatform();async function o_(e){let t=new Uint8Array(await e.arrayBuffer()),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}function s_(e,t){if(t<2)return e;let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)}-${t}${e.slice(n)}`:`${e}-${t}`}var c_=class extends Error{constructor(){super(`Storage access denied`),this.name=`StorageDeniedError`}};async function l_(e,t){let{publicStorage:n}=await r_.requestPermissions();if(n!==`granted`)throw new c_;let r=await o_(t),i;for(let t=1;t<=20;t++){let n=`${a_}/${s_(e,t)}`;if(!await r_.stat({path:n,directory:t_.Documents}).then(()=>!0,()=>!1))try{return await r_.writeFile({path:n,data:r,directory:t_.Documents,recursive:!0}),`Documents/${n}`}catch(e){i=e}}throw i??Error(`No free file name`)}async function u_(e,t){let{uri:n}=await r_.writeFile({path:e,data:await o_(t),directory:t_.Cache});try{return await i_.share({files:[n]}),!0}catch(e){if(/cancel/i.test(String(e?.message??e)))return!1;throw e}}function d_(e){if(!Q())return;let t=e===`light`?eg.Light:e===`system`?eg.Default:eg.Dark;rg.setStyle({style:t}).catch(()=>{})}function e1(e){Q()&&dg.addListener(`backButton`,()=>{e()||dg.minimizeApp()})}function t1(e,t=new Date){let n=e=>String(e).padStart(2,`0`);return`just-qr-${e}-${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}${n(t.getSeconds())}`}function n1(e){return`<?xml version="1.0" encoding="UTF-8"?>
${sc(e.matrix,e.style,e.px,e.logo??void 0,e.caption)}
`}async function r1(e){let t=function(e,t,n){return Math.max(1,Math.round(n/(e.size+2*t)))}(e.matrix,e.style.margin,e.px),n=cc(e.matrix,e.style,t,e.logo?.ratio),r=document.createElement(`canvas`);r.width=n.width,r.height=e.caption?Math.round(e.caption.height*t):n.height;let i=r.getContext(`2d`);if(!i)throw Error(`No canvas`);if(i.putImageData(new ImageData(new Uint8ClampedArray(n.data),n.width,n.height),0,0),e.caption){let a=e.caption;i.fillStyle=e.style.bg,i.fillRect(0,n.height,r.width,r.height-n.height),i.fillStyle=e.style.fg,i.font=`600 ${a.fontSize*t}px ${na}`,i.textAlign=`center`,a.lines.forEach((e,n)=>{i.direction=ui(e)?`rtl`:`ltr`,i.fillText(e,r.width/2,(a.firstBaseline+n*a.lineHeight)*t)})}if(e.logo){let n=await um(e.logo.href),r=function(e,t,n,r){let i=rc(e,r),a=Math.round(n/2);return{x:(i.x+t.margin)*n+a,y:(i.y+t.margin)*n+a,size:i.size*n-2*a}}(e.matrix,e.style,t,e.logo.ratio),a=Math.min(r.size/n.naturalWidth,r.size/n.naturalHeight),o=n.naturalWidth*a,s=n.naturalHeight*a;i.imageSmoothingQuality=`high`,i.drawImage(n,r.x+(r.size-o)/2,r.y+(r.size-s)/2,o,s)}return new Promise((e,t)=>r.toBlob(n=>n?e(n):t(Error(`PNG failed`)),`image/png`))}async function i1(e,t){return Q()?(await l_(t,e),`android`):(function(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}(e,t),`download`)}async function a1(e){return i1(await r1(e),`${t1(e.type)}.png`)}function o1(e){return i1(new Blob([n1(e)],{type:`image/svg+xml`}),`${t1(e.type)}.svg`)}var s1=()=>!Q();function c1(){if(Q())return!0;try{let e=new File([new Uint8Array(1)],`probe.png`,{type:`image/png`});return typeof navigator.share==`function`&&!!navigator.canShare?.({files:[e]})}catch{return!1}}async function l1(e){if(Q())return u_(`${t1(e.type)}.png`,await r1(e));let t=new File([await r1(e)],`${t1(e.type)}.png`,{type:`image/png`});try{return await navigator.share({files:[t]}),!0}catch(e){if(e?.name===`AbortError`)return!1;throw e}}async function u1(e){if(Q())return await navigator.clipboard.writeText(e.payload),`text`;try{if(typeof ClipboardItem>`u`)throw Error(`No ClipboardItem`);return await navigator.clipboard.write([new ClipboardItem({"image/png":r1(e)})]),`image`}catch{return await navigator.clipboard.writeText(e.payload),`text`}}function d1(e){let t=document.getElementById(`print-area`);t||(t=document.createElement(`div`),t.id=`print-area`,document.body.append(t));let n=document.createElement(`img`);n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n1(e))}`,n.alt=``,t.replaceChildren(n),n.decode().finally(()=>window.print())}var e0;function t0(e){return(e0??=document.createElement(`canvas`).getContext(`2d`))?(e0.font=`600 100px ${na}`,e0.measureText(e).width/100):e.length*.65}function n0(e,t,n){return ta(n,e.size,t,t0)}var r0=class extends q{constructor(...e){super(...e),this.look=V}static{this.styles=[am,h`
            :host {
                display: block;
                border-top: 1px solid var(--divider);
            }
            summary {
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-height: 48px;
                font-size: 15px;
                cursor: pointer;
                list-style: none;
            }
            summary::-webkit-details-marker {
                display: none;
            }
            summary .state {
                color: var(--muted);
                font-size: 14px;
            }
            summary .state::after {
                content: '▾';
                margin-inline-start: 8px;
            }
            details[open] summary .state::after {
                content: '▴';
            }
            .colours {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
            }
            .colour {
                display: flex;
                align-items: center;
                gap: 10px;
                min-height: 44px;
                padding: 0 10px;
                border: 1px solid var(--line);
                border-radius: 10px;
            }
            .colour input {
                width: 32px;
                min-height: 32px;
                height: 32px;
                padding: 0;
                border: 1px solid var(--line);
                border-radius: 6px;
                cursor: pointer;
            }
            .colour span {
                font-size: 14px;
                font-family: ui-monospace, monospace;
                direction: ltr;
            }
            .action {
                min-height: 44px;
                padding: 0 16px;
                border-radius: 10px;
                border: 1px solid var(--line);
                background: var(--surface);
                color: var(--text);
                font: inherit;
                cursor: pointer;
            }
            .logo-row {
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
            }
            .logo-thumb {
                width: 44px;
                height: 44px;
                object-fit: contain;
                border-radius: 8px;
                border: 1px solid var(--divider);
                background: #ffffff;
            }
            input[type='range'] {
                padding: 0;
                min-height: 32px;
                border: 0;
                background: none;
                accent-color: var(--accent);
            }
            .seg button:disabled {
                cursor: default;
            }
            .seg button:disabled:not([aria-checked='true']) {
                color: var(--muted);
            }
            .reset {
                margin: 16px 0 8px;
                min-height: 44px;
                padding: 0 16px;
                border-radius: 10px;
                border: 1px solid var(--line);
                background: var(--surface);
                color: var(--text);
                font: inherit;
                cursor: pointer;
            }
        `]}change(e){this.dispatchEvent(new CustomEvent(`look-change`,{detail:{...this.look,...e}}))}segment(e,t,n,r,i,a,o=!1){return D`<label id=${`${e}-label`}>${F(t)}</label>
            <div class="seg" role="radiogroup" aria-labelledby=${`${e}-label`} @keydown=${t=>{let i=nm(t,this);if(!i)return;let o=rm(n,r,i);a(o),this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-testid="${e}-${o}"]`)?.focus())}}>
                ${n.map(t=>D`<button
                            role="radio"
                            data-testid=${`${e}-${t}`}
                            aria-checked=${t===r?`true`:`false`}
                            tabindex=${t===r?0:-1}
                            ?disabled=${o}
                            @click=${()=>a(t)}
                        >
                            ${i(t)}
                        </button>`)}
            </div>`}colour(e,t,n,r){return D`<div>
            <label for=${e}>${F(t)}</label>
            <div class="colour">
                <input
                    id=${e}
                    data-testid=${e}
                    type="color"
                    .value=${n}
                    @input=${e=>this.change({[r]:e.target.value})}
                />
                <span>${n.toUpperCase()}</span>
            </div>
        </div>`}async pick(e){let t=e.target,n=t.files?.[0];if(t.value=``,n)try{let e=await lm(n);this.change({logo:{href:e,ratio:this.look.logo?.ratio??.2}})}catch(e){if(!(e instanceof cm))throw e;this.dispatchEvent(new CustomEvent(`logo-error`,{bubbles:!0,composed:!0}))}}renderLogo(){let e=this.look.logo,t=D`<input
            id="logo-file"
            data-testid="logo-file"
            type="file"
            accept="image/*"
            hidden
            @change=${this.pick}
        />`;if(!e)return D`<label>${F(`style.logo`)}</label>${t}
                <button
                    class="action"
                    data-testid="logo-add"
                    @click=${()=>this.renderRoot.querySelector(`#logo-file`)?.click()}
                >
                    ${F(`style.logo_add`)}
                </button>
                <p class="help">${F(`style.logo_help`)}</p>`;let n=Math.round(e.ratio*100);return D`<label>${F(`style.logo`)}</label>${t}
            <div class="logo-row">
                <img class="logo-thumb" data-testid="logo-thumb" src=${e.href} alt="" />
                <button
                    class="action"
                    data-testid="logo-change"
                    @click=${()=>this.renderRoot.querySelector(`#logo-file`)?.click()}
                >
                    ${F(`style.logo_change`)}
                </button>
                <button class="action" data-testid="logo-remove" @click=${()=>this.change({logo:null})}>
                    ${F(`style.logo_remove`)}
                </button>
            </div>
            <label for="logo-size">${F(`style.logo_size`)}: ${n}%</label>
            <input
                id="logo-size"
                data-testid="logo-size"
                type="range"
                min=${tc}
                max=${nc}
                step="0.025"
                .value=${String(e.ratio)}
                aria-valuetext=${`${n}%`}
                @input=${t=>this.change({logo:{...e,ratio:Number(t.target.value)}})}
            />`}render(){let e=this.look,t=tl(e);return D`<details data-testid="style">
            <summary data-testid="style-toggle">
                <span>${F(`style.title`)}</span>
                <span class="state">${F(t?`style.default`:`style.custom`)}</span>
            </summary>
            <label>${F(`style.colours`)}</label>
            <div class="colours">
                ${this.colour(`style-fg`,`style.fg`,e.fg,`fg`)} ${this.colour(`style-bg`,`style.bg`,e.bg,`bg`)}
            </div>
            ${this.renderLogo()}
            ${this.segment(`style-size`,`style.size`,lc,e.px,e=>`${e} px`,e=>this.change({px:e}))}
            <p class="help">${F(`style.size_help`)}</p>
            ${this.segment(`style-ec`,`style.ec`,os,dc(e),e=>e,e=>this.change({ec:e}),!!e.logo)}
            <p class="help">${e.logo?F(`style.ec_logo`):F(`style.ec_help`)}</p>
            ${this.segment(`style-margin`,`style.margin`,uc,e.margin,e=>String(e),e=>this.change({margin:e}))}
            <p class="help">${F(`style.margin_help`)}</p>
            ${t?k:D`<button class="reset" data-testid="style-reset" @click=${()=>this.change(V)}>
                          ${F(`style.reset`)}
                      </button>`}
        </details>`}};J([sr({attribute:!1})],r0.prototype,`look`,void 0),r0=J([N(`jq-style`)],r0);var i0={link:`make.honest.link`,text:`make.honest.text`,wifi:`make.honest.wifi`,contact:`make.honest.contact`,whatsapp:`make.honest.whatsapp`,phone:`make.honest.phone`,sms:`make.honest.sms`,email:`make.honest.email`},a0={"low-contrast":`warn.low_contrast`,inverted:`warn.inverted`,"no-margin":`warn.no_margin`,"logo-large":`warn.logo_large`},o0={"link-not-web":`hint.link_not_web`,"wifi-no-password":`hint.wifi_no_password`,"wifi-name-spaces":`hint.wifi_name_spaces`,"whatsapp-no-country":`hint.whatsapp_no_country`},s0=e=>e===`android`?`toast.saved_android`:`toast.saved`,c0=.8;function l0(e,t,n=``){if(!e)return{kind:`empty`};try{let r=dc(t),i=us(e,r),a=n0(i,t.margin,n);return{kind:`code`,caption:a,svg:sc(i,t,512,t.logo??void 0,a),almostFull:ls(e)>ss[r]*c0,payload:e,matrix:i}}catch(e){if(e instanceof cs)return{kind:`too-long`};throw e}}var $=class extends q{constructor(...e){super(...e),this.type=`link`,this.fields=Object.fromEntries(U.map(e=>[e,td(e)])),this.look=V,this.caption=``,this.showCaption=!1,this.moreContact=!1,this.menuOpen=!1,this.toast=``,this.toastTimer=0,this.canShare=c1(),this.onOutside=e=>{this.menuOpen&&!e.composedPath().includes(this.renderRoot.querySelector(`.bar`))&&(this.menuOpen=!1)},this.restored=!1,this.draftTimer=0,this.draftReady=!1,this.onHidden=()=>{document.visibilityState===`hidden`&&this.saveDraft()},this.onLeave=()=>this.saveDraft(),this.persisted=!1}static{this.styles=[am,h`
        :host {
            display: block;
            /* Room for the bottom bar. */
            padding-bottom: calc(96px + var(--inset-bottom));
        }
        .bar {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            max-width: 560px;
            margin: 0 auto;
            box-sizing: border-box;
            display: flex;
            gap: 8px;
            padding: 10px 12px calc(10px + var(--inset-bottom));
            background: var(--bg);
            border-top: 1px solid var(--divider);
        }
        .btn {
            flex: 1;
            min-height: 48px;
            border-radius: 12px;
            border: 1px solid var(--line);
            background: var(--surface);
            color: var(--text);
            font: inherit;
            font-size: 15px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            cursor: pointer;
        }
        .btn.primary {
            background: var(--accent);
            color: var(--on-accent);
            border-color: var(--accent);
        }
        .btn.more {
            flex: 0 0 56px;
        }
        .btn:disabled {
            opacity: 0.45;
            cursor: default;
        }
        .btn:focus-visible,
        .menu button:focus-visible {
            outline: 2px solid var(--accent);
            outline-offset: 2px;
        }
        .btn svg {
            width: 20px;
            height: 20px;
            fill: none;
            stroke: currentColor;
            stroke-width: 2;
            stroke-linecap: round;
            stroke-linejoin: round;
        }
        .menu {
            position: absolute;
            bottom: calc(100% + 6px);
            inset-inline-end: 12px;
            min-width: 200px;
            padding: 6px;
            border-radius: 12px;
            border: 1px solid var(--divider);
            background: var(--bg);
            box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
        }
        .menu button {
            display: block;
            width: 100%;
            min-height: 44px;
            padding: 0 12px;
            border: 0;
            border-radius: 8px;
            background: none;
            color: var(--text);
            font: inherit;
            font-size: 15px;
            text-align: start;
            cursor: pointer;
        }
        .menu button:hover {
            background: var(--surface);
        }
        .toast {
            position: absolute;
            bottom: calc(100% + 8px);
            left: 50%;
            transform: translateX(-50%);
            margin: 0;
            padding: 8px 14px;
            border-radius: 999px;
            background: var(--text);
            color: var(--bg);
            font-size: 14px;
            white-space: nowrap;
        }
        .chips {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding: 4px 0 8px;
        }
        .chip {
            font: inherit;
            font-size: 14px;
            min-height: 40px;
            padding: 8px 14px;
            border-radius: 999px;
            border: 1px solid transparent;
            background: var(--chip);
            color: var(--text);
            cursor: pointer;
        }
        .chip[aria-checked='true'] {
            background: var(--accent);
            color: var(--on-accent);
            font-weight: 600;
        }
        textarea {
            min-height: 96px;
            resize: vertical;
        }
        textarea.caption {
            min-height: 0;
        }
        .restored {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin: 4px 0 8px;
            padding: 6px 6px 6px 12px;
            border-radius: 10px;
            background: var(--surface);
            color: var(--muted);
            font-size: 14px;
        }
        .restored button {
            min-height: 36px;
            padding: 0 12px;
            border: 0;
            border-radius: 8px;
            background: var(--bg);
            color: var(--accent);
            font: inherit;
            font-weight: 600;
            cursor: pointer;
            white-space: nowrap;
        }
        .more-fields {
            margin-top: 10px;
            min-height: 44px;
            padding: 0 4px;
            border: 0;
            background: none;
            color: var(--accent);
            font: inherit;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
        }
        .row2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }
        .check {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 12px;
            color: var(--text);
            font-size: 15px;
        }
        .check input {
            width: 22px;
            min-height: 22px;
            height: 22px;
            margin: 0;
            accent-color: var(--accent);
        }
        .preview {
            margin: 16px auto 8px;
            width: min(240px, 70vw);
            aspect-ratio: 1;
            border-radius: 12px;
            border: 1px solid var(--divider);
            /* The code draws its own background; this only shows behind the empty state. */
            background: #ffffff;
            display: grid;
            place-items: center;
            overflow: hidden;
        }
        /* With a caption the code is taller than wide: the box follows the image. */
        .preview:has(img) {
            aspect-ratio: auto;
        }
        .preview img {
            width: 100%;
            height: auto;
            display: block;
            image-rendering: pixelated;
        }
        .preview .placeholder {
            padding: 20px;
            text-align: center;
            font-size: 14px;
            line-height: 1.4;
            color: #5b6470;
        }
        .honest {
            text-align: center;
            font-size: 14px;
            line-height: 1.45;
            color: var(--muted);
            margin: 8px 0 12px;
        }
    `]}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.onOutside),document.addEventListener(`visibilitychange`,this.onHidden),window.addEventListener(`pagehide`,this.onLeave),this.restoreDraft()}disconnectedCallback(){document.removeEventListener(`pointerdown`,this.onOutside),document.removeEventListener(`visibilitychange`,this.onHidden),window.removeEventListener(`pagehide`,this.onLeave),super.disconnectedCallback()}updated(e){this.draftReady&&(e.has(`type`)||e.has(`fields`)||e.has(`look`)||e.has(`caption`))&&(clearTimeout(this.draftTimer),this.draftTimer=window.setTimeout(()=>this.saveDraft(),800))}draft(){return{schema:1,savedAt:Date.now(),type:this.type,fields:this.fields,look:this.look,caption:this.caption}}saveDraft(){if(this.draftReady){clearTimeout(this.draftTimer);try{np(this.draft())}catch{}}}restoreDraft(){let e=rp();e&&cd(e.type,e.fields[e.type])&&(this.type=e.type,this.fields={...this.fields,...e.fields},this.look=e.look,this.caption=e.caption,this.restored=!0),this.draftReady=!0}startFresh(){this.restored=!1,this.type=`link`,this.fields=Object.fromEntries(U.map(e=>[e,td(e)])),this.look=V,this.caption=``,this.showCaption=!1,this.moreContact=!1,clearTimeout(this.draftTimer),ip()}closeMenu(){return this.menuOpen?(this.menuOpen=!1,!0):!1}load(e){this.restored=!1,this.type=e.type,this.fields={...this.fields,[e.type]:{...e.fields}},this.look=e.look,this.caption=e.caption,this.showCaption=!1,this.moreContact=!1,this.menuOpen=!1}async remember(){let e=this.payload;e&&(await up({type:this.type,fields:this.fields[this.type],look:this.look,payload:e,caption:this.caption}),window.dispatchEvent(new CustomEvent(`jq-history-changed`)),this.persisted||(this.persisted=!0,dp()))}get payload(){return cd(this.type,this.fields[this.type])}set(e,t,n){this.fields={...this.fields,[e]:{...this.fields[e],[t]:n}}}input(e,t,n,r={}){let i=`f-${t}`,a=String(this.fields[e][t]??``),o=n=>this.set(e,t,n.target.value),s=r.ltr?`ltr`:`auto`,c=r.ltr||r.exact;return D`<label for=${i}>${F(n)}</label>
            ${r.multiline?D`<textarea id=${i} data-testid=${i} dir=${s} .value=${a} @input=${o}></textarea>`:D`<input
                          id=${i}
                          data-testid=${i}
                          type=${r.kind??`text`}
                          dir=${s}
                          autocomplete="off"
                          autocapitalize=${c?`off`:`sentences`}
                          autocorrect=${c?`off`:`on`}
                          spellcheck=${c?`false`:`true`}
                          .value=${a}
                          @input=${o}
                      />`}`}renderMoreContact(){let e=this.fields.contact;return this.moreContact||e.org||e.title||e.url?D`${this.input(`contact`,`org`,`field.org`)} ${this.input(`contact`,`title`,`field.job_title`)}
            ${this.input(`contact`,`url`,`field.website`,{kind:`url`,ltr:!0})}`:D`<button
            class="more-fields"
            data-testid="contact-more"
            @click=${()=>{this.moreContact=!0,this.updateComplete.then(()=>this.renderRoot.querySelector(`#f-org`)?.focus())}}
        >
            ${F(`field.more`)}
        </button>`}renderCaption(){return!this.caption&&!this.showCaption?D`<button
                class="more-fields"
                data-testid="caption-add"
                @click=${()=>{this.showCaption=!0,this.updateComplete.then(()=>this.renderRoot.querySelector(`#f-caption`)?.focus())}}
            >
                ${F(`field.caption_add`)}
            </button>`:D`<label for="f-caption">${F(`field.caption`)}</label>
            <textarea
                id="f-caption"
                data-testid="f-caption"
                class="caption"
                rows="2"
                dir="auto"
                maxlength=${80}
                aria-describedby="caption-help"
                .value=${this.caption}
                @input=${e=>{this.caption=e.target.value}}
            ></textarea>
            <p class="help" id="caption-help">${F(`field.caption_help`)}</p>`}renderFields(){switch(this.type){case`link`:return this.input(`link`,`url`,`field.url`,{kind:`url`,ltr:!0});case`text`:return this.input(`text`,`text`,`field.text`,{multiline:!0});case`wifi`:{let e=this.fields.wifi;return D`${this.input(`wifi`,`ssid`,`field.ssid`,{exact:!0})}
                    ${this.input(`wifi`,`password`,`field.password`,{ltr:!0})}
                    <label for="f-security">${F(`field.security`)}</label>
                    <select
                        id="f-security"
                        data-testid="f-security"
                        .value=${e.security}
                        @change=${e=>this.set(`wifi`,`security`,e.target.value)}
                    >
                        <option value="WPA">${F(`field.security_wpa`)}</option>
                        <option value="WEP">${F(`field.security_wep`)}</option>
                        <option value="nopass">${F(`field.security_none`)}</option>
                    </select>
                    <label class="check"
                        ><input
                            type="checkbox"
                            data-testid="f-hidden"
                            .checked=${e.hidden}
                            @change=${e=>this.set(`wifi`,`hidden`,e.target.checked)}
                        />${F(`field.hidden`)}</label
                    >`}case`contact`:return D`<div class="row2">
                        <div>${this.input(`contact`,`firstName`,`field.first_name`)}</div>
                        <div>${this.input(`contact`,`lastName`,`field.last_name`)}</div>
                    </div>
                    ${this.input(`contact`,`phone`,`field.phone`,{kind:`tel`,ltr:!0})}
                    ${this.input(`contact`,`email`,`field.email`,{kind:`email`,ltr:!0})}
                    ${this.renderMoreContact()}`;case`whatsapp`:return D`${this.input(`whatsapp`,`number`,`field.wa_number`,{kind:`tel`,ltr:!0})}
                ${this.input(`whatsapp`,`message`,`field.message`,{multiline:!0})}`;case`phone`:return this.input(`phone`,`number`,`field.number`,{kind:`tel`,ltr:!0});case`sms`:return D`${this.input(`sms`,`number`,`field.number`,{kind:`tel`,ltr:!0})}
                ${this.input(`sms`,`message`,`field.message`,{multiline:!0})}`;case`email`:return D`${this.input(`email`,`to`,`field.to`,{kind:`email`,ltr:!0})}
                ${this.input(`email`,`subject`,`field.subject`)}
                ${this.input(`email`,`body`,`field.message`,{multiline:!0})}`}}onTypeKey(e){let t=nm(e,this);if(!t)return;let n=rm(U,this.type,t);this.type=n,this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-testid="type-${n}"]`)?.focus())}exportCode(e){if(e.kind!==`code`)return null;let{look:t}=this;return{matrix:e.matrix,style:t,type:this.type,payload:e.payload,px:t.px,logo:t.logo,caption:e.caption}}say(e){this.toast=F(e),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toast=``},2500)}async run(e){this.menuOpen=!1;try{let t=await e();if(t===!1)return;await this.remember(),t&&this.say(t)}catch(e){this.say(e instanceof c_?`toast.save_denied`:`toast.failed`)}}renderBar(e){let t=!e,n=(e,t,n)=>D`<button role="menuitem" id=${e} data-testid=${e} @click=${()=>this.run(n)}>${F(t)}</button>`;return D`<div
            class="bar"
            @keydown=${e=>{e.key===`Escape`&&this.menuOpen&&(this.menuOpen=!1,this.renderRoot.querySelector(`#btn-more`)?.focus())}}
        >
            ${this.toast?D`<p class="toast" role="status" id="toast" data-testid="toast">${this.toast}</p>`:k}
            <button
                class="btn primary"
                id="btn-save" data-testid="btn-save"
                ?disabled=${t}
                @click=${()=>e&&this.run(async()=>s0(await a1(e)))}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 10l6 6 6-6M4 20h16" /></svg>
                ${F(`action.save`)}
            </button>
            ${this.canShare?D`<button
                          class="btn"
                          id="btn-share" data-testid="btn-share"
                          ?disabled=${t}
                          @click=${()=>e&&this.run(async()=>await l1(e)?null:!1)}
                      >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="18" cy="5" r="3" />
                              <circle cx="6" cy="12" r="3" />
                              <circle cx="18" cy="19" r="3" />
                              <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                          </svg>
                          ${F(`action.share`)}
                      </button>`:k}
            <button
                class="btn more"
                id="btn-more" data-testid="btn-more"
                aria-label=${F(`action.more`)}
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen?`true`:`false`}
                ?disabled=${t}
                @click=${()=>{this.menuOpen=!this.menuOpen,this.menuOpen&&this.updateComplete.then(()=>this.renderRoot.querySelector(`.menu button`)?.focus())}}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="5" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="19" cy="12" r="1.5" />
                </svg>
            </button>
            ${this.menuOpen&&e?D`<div class="menu" role="menu" data-testid="menu">
                          ${n(`menu-svg`,`action.save_svg`,async()=>s0(await o1(e)))}
                          ${n(`menu-copy`,`action.copy`,async()=>await u1(e)===`image`?`toast.copied`:`toast.copied_text`)}
                          ${s1()?n(`menu-print`,`action.print`,()=>(d1(e),null)):k}
                      </div>`:k}
        </div>`}renderPreview(e){return e.kind===`code`?D`<img id="preview-img" data-testid="preview-img" src=${`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e.svg)}`} alt=${F(`make.preview_alt`)} />`:D`<p class="placeholder">${F(`make.empty`)}</p>`}render(){let e=l0(this.payload,this.look,this.caption),t=e.kind===`code`?el(this.look):[];return D`
            <div class="chips" role="radiogroup" aria-label=${F(`make.types`)} @keydown=${this.onTypeKey}>
                ${U.map(e=>D`<button
                            class="chip"
                            role="radio"
                            id=${`type-${e}`} data-testid=${`type-${e}`}
                            aria-checked=${e===this.type?`true`:`false`}
                            tabindex=${e===this.type?0:-1}
                            @click=${()=>{this.type=e}}
                        >
                            ${F(tm(e))}
                        </button>`)}
            </div>
            ${this.restored?D`<p class="restored" role="status" id="draft-restored" data-testid="draft-restored">
                          <span>${F(`draft.restored`)}</span>
                          <button id="draft-fresh" data-testid="draft-fresh" @click=${this.startFresh}>${F(`draft.fresh`)}</button>
                      </p>`:k}
            <div data-testid="fields">${this.renderFields()}</div>
            ${rd(this.type,this.fields[this.type]).map(e=>D`<p class="notice" data-testid=${`hint-${e}`}>${F(o0[e])}</p>`)}

            <div class="preview" data-testid="preview">${this.renderPreview(e)}</div>
            ${e.kind===`too-long`?D`<p class="notice" role="alert" data-testid="too-long">${F(`make.too_long`)}</p>`:k}
            ${e.kind===`code`&&e.almostFull?D`<p class="notice" data-testid="almost-full">${F(`make.almost_full`)}</p>`:k}
            ${t.map(e=>D`<p class="notice" data-testid=${`warn-${e}`}>${F(a0[e])}</p>`)}
            <p class="honest" data-testid="honest-line">
                ${F(i0[this.type])} ${F(`make.honest_end`)}
            </p>
            ${this.renderCaption()}
            <jq-style
                .look=${this.look}
                @logo-error=${()=>this.say(`toast.logo_failed`)}
                @look-change=${e=>{this.look=e.detail}}
            ></jq-style>
            ${this.renderBar(this.exportCode(e))}
        `}};J([P()],$.prototype,`type`,void 0),J([P()],$.prototype,`fields`,void 0),J([P()],$.prototype,`look`,void 0),J([P()],$.prototype,`caption`,void 0),J([P()],$.prototype,`showCaption`,void 0),J([P()],$.prototype,`moreContact`,void 0),J([P()],$.prototype,`menuOpen`,void 0),J([P()],$.prototype,`toast`,void 0),J([P()],$.prototype,`restored`,void 0),$=J([N(`jq-make`)],$);var u0=`https://play.google.com/store/apps/details?id=org.openwaqf.justqr`;function d0(e=navigator,t=nh.isNativePlatform()){return t||/iPhone|iPad|iPod/.test(e.userAgent)?!1:!(/Macintosh/.test(e.userAgent)&&e.maxTouchPoints>1)}var ev=[`system`,`light`,`dark`,`oled`],tv=`justqr.theme`;function nv(e){return ev.includes(e)?e:`system`}function rv(){try{return nv(localStorage.getItem(tv))}catch{return`system`}}function iv(e,t=!1){let n=document.documentElement;if(e===`system`?n.removeAttribute(`data-theme`):n.setAttribute(`data-theme`,e),t)try{localStorage.setItem(tv,e)}catch{}}var av={system:`settings.theme_system`,light:`settings.theme_light`,dark:`settings.theme_dark`,oled:`settings.theme_oled`},ov=[[`Lit`,`BSD-3-Clause`],[`qrcode`,`MIT`],[`idb`,`ISC`],[`Workbox`,`MIT`]],sv=class extends q{constructor(...e){super(...e),this.theme=rv()}static{this.styles=[am,h`
            :host {
                display: block;
                padding-bottom: 24px;
            }
            section {
                padding: 12px 0;
                border-bottom: 1px solid var(--divider);
            }
            h2 {
                font-size: 15px;
                font-weight: 600;
                margin: 4px 0 8px;
            }
            p {
                font-size: 15px;
                line-height: 1.5;
                margin: 6px 0;
            }
            .muted {
                color: var(--muted);
                font-size: 14px;
            }
            ul {
                margin: 6px 0;
                padding-inline-start: 20px;
                font-size: 14px;
                line-height: 1.7;
                color: var(--muted);
            }
            a {
                color: var(--accent);
            }
            .seg {
                flex-wrap: wrap;
            }
        `]}setTheme(e){this.theme=e,iv(e,!0),d_(e)}renderThemes(){return D`<div class="seg" role="radiogroup" aria-labelledby="theme-label" @keydown=${e=>{let t=nm(e,this);if(!t)return;let n=rm(ev,this.theme,t);this.setTheme(n),this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-testid="theme-${n}"]`)?.focus())}}>
            ${ev.map(e=>D`<button
                        role="radio"
                        data-testid=${`theme-${e}`}
                        aria-checked=${e===this.theme?`true`:`false`}
                        tabindex=${e===this.theme?0:-1}
                        @click=${()=>this.setTheme(e)}
                    >
                        ${F(av[e])}
                    </button>`)}
        </div>`}render(){return D`
            <section>
                <label for="language">${F(`settings.language`)}</label>
                <select
                    id="language"
                    data-testid="language"
                    .value=${ri()}
                    @change=${e=>oi(e.target.value,!0)}
                >
                    ${lr.map(e=>D`<option value=${e} lang=${e} ?selected=${e===ri()}>${ur[e]}</option>`)}
                </select>
                <label id="theme-label">${F(`settings.theme`)}</label>
                ${this.renderThemes()}
            </section>
            <section data-testid="privacy">
                <h2>${F(`settings.privacy`)}</h2>
                <p>${F(`settings.privacy_text`)}</p>
            </section>
            <section>
                <h2>${F(`settings.about`)}</h2>
                <p>${F(`settings.about_text`)}</p>
                <p class="muted" data-testid="version">${F(`settings.version`,{version:`0.4.2`})}</p>
                <p class="muted">
                    <a href="https://github.com/Open-Waqf/justqr" target="_blank" rel="noopener noreferrer"
                        >${F(`settings.source`)}</a
                    >
                </p>
                ${d0()?D`<p class="muted">
                          <a href=${u0} target="_blank" rel="noopener noreferrer" data-testid="play-link"
                              >${F(`settings.get_on_play`)}</a
                          >
                      </p>`:null}
            </section>
            <section>
                <h2>${F(`settings.licences`)}</h2>
                <p class="muted">${F(`settings.licences_text`)}</p>
                <ul data-testid="licences">
                    ${ov.map(([e,t])=>D`<li>${e}: ${t}</li>`)}
                </ul>
            </section>
        `}};J([P()],sv.prototype,`theme`,void 0),sv=J([N(`jq-settings`)],sv);function cv(){return location.hash===`#history`?`history`:location.hash===`#settings`?`settings`:`make`}var lv=class extends q{constructor(...e){super(...e),this.route=cv(),this.applyUpdate=null,this.onUpdate=e=>{this.applyUpdate=e.detail.apply},this.onHash=()=>{this.route=cv()}}static{this.styles=[im,h`
        :host {
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
            min-height: 100%;
            padding-top: var(--inset-top);
            max-width: 560px;
            margin: 0 auto;
        }
        header {
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 6px 8px 6px 16px;
        }
        header.sub {
            padding-inline-start: 4px;
        }
        h1 {
            flex: 1;
            font-size: 20px;
            font-weight: 650;
            margin: 0;
        }
        .icon {
            width: 44px;
            height: 44px;
            border: 0;
            border-radius: 22px;
            background: none;
            color: var(--text);
            display: grid;
            place-items: center;
            cursor: pointer;
        }
        .icon:focus-visible {
            outline: 2px solid var(--accent);
            outline-offset: 2px;
        }
        .icon svg {
            width: 24px;
            height: 24px;
            fill: none;
            stroke: currentColor;
            stroke-width: 1.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }
        [dir='rtl'] .back svg {
            transform: scaleX(-1);
        }
        main {
            flex: 1;
            padding: 0 16px 16px;
        }
        .update {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin: 0 16px 8px;
            padding: 6px 6px 6px 12px;
            border-radius: 10px;
            background: var(--surface);
            font-size: 14px;
        }
        .update button {
            min-height: 36px;
            padding: 0 12px;
            border: 0;
            border-radius: 8px;
            background: var(--accent);
            color: var(--on-accent);
            font: inherit;
            font-weight: 600;
            cursor: pointer;
        }
    `]}connectedCallback(){super.connectedCallback(),window.addEventListener(`hashchange`,this.onHash),window.addEventListener(`jq-update-ready`,this.onUpdate)}disconnectedCallback(){window.removeEventListener(`hashchange`,this.onHash),window.removeEventListener(`jq-update-ready`,this.onUpdate),super.disconnectedCallback()}firstUpdated(){performance.mark(`jq-ready`),e1(()=>this.make.closeMenu()?!0:this.route!==`make`&&(this.goBack(),!0))}goBack(){history.length>1&&history.state?.jq?history.back():location.hash=``}open(e){history.pushState({jq:e},``,`#${e}`),this.onHash()}openCode(e){this.make.load(e.detail),this.goBack()}render(){let e=document.documentElement.dir,t=this.route!==`make`;return D`
            <header class=${t?`sub`:``} dir=${e}>
                ${t?D`<button class="icon back" id="btn-back" data-testid="btn-back" aria-label=${F(`nav.back`)} @click=${this.goBack}>
                                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                              </button>
                              <h1>${this.route===`history`?F(`history.title`):F(`settings.title`)}</h1>`:D`<h1>Just QR</h1>
                              <button class="icon" id="btn-history" data-testid="btn-history" aria-label=${F(`history.title`)} @click=${()=>this.open(`history`)}>
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2" />
                                  </svg>
                              </button>
                              <button class="icon" id="btn-settings" data-testid="btn-settings" aria-label=${F(`settings.title`)} @click=${()=>this.open(`settings`)}>
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <circle cx="12" cy="12" r="3" />
                                      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
                                  </svg>
                              </button>`}
            </header>
            ${this.applyUpdate?D`<p class="update" role="status" data-testid="update-ready">
                          <span>${F(`update.ready`)}</span>
                          <button id="update-apply" data-testid="update-apply" @click=${()=>this.applyUpdate?.()}>${F(`update.apply`)}</button>
                      </p>`:k}
            <main data-testid="app">
                <jq-make ?hidden=${t}></jq-make>
                ${this.route===`history`?D`<jq-history @open-code=${this.openCode}></jq-history>`:k}
                ${this.route===`settings`?D`<jq-settings></jq-settings>`:k}
            </main>
        `}};J([P()],lv.prototype,`route`,void 0),J([P()],lv.prototype,`applyUpdate`,void 0),J([function(e,t){return(t,n,r)=>{let i=t=>t.renderRoot?.querySelector(e)??null;return cr(t,n,{get(){return i(this)}})}}(`jq-make`)],lv.prototype,`make`,void 0),lv=J([N(`jq-app`)],lv);var uv=`https://qr.open-waqf.org/`,dv=rv();if(iv(dv),d_(dv),window.addEventListener(`jq-locale`,function(){let e=F(`seo.title`),t=F(`seo.description`),n=new URLSearchParams(location.search).get(`lang`),r=n===ri()&&n!==`en`?`${uv}?lang=${n}`:uv;document.title=e;let i=(e,t,n)=>document.head.querySelector(e)?.setAttribute(t,n);i(`meta[name="description"]`,`content`,t),i(`link[rel="canonical"]`,`href`,r),i(`meta[property="og:title"]`,`content`,e),i(`meta[property="og:description"]`,`content`,t),i(`meta[property="og:url"]`,`content`,r)}),oi(function(){let e=null;try{e=localStorage.getItem(dr)}catch{}let t=new URLSearchParams(location.search).get(`lang`),n=navigator.languages??[navigator.language];return ai(t,e?[e,...n]:n)}()),!Q()&&`serviceWorker`in navigator){let e=function(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await ug(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}({immediate:!0,onNeedRefresh(){window.dispatchEvent(new CustomEvent(`jq-update-ready`,{detail:{apply:()=>e(!0)}}))}})}export{rh as n,uh as r,n_ as t};