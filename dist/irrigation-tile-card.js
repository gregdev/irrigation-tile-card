var Re=Object.defineProperty;var Ue=(s,e,t)=>e in s?Re(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var he=(s,e,t)=>Ue(s,typeof e!="symbol"?e+"":e,t);var D=globalThis,L=D.ShadowRoot&&(D.ShadyCSS===void 0||D.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,W=Symbol(),pe=new WeakMap,O=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==W)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(L&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=pe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&pe.set(t,e))}return e}toString(){return this.cssText}},de=s=>new O(typeof s=="string"?s:s+"",void 0,W),Z=(s,...e)=>{let t=s.length===1?s[0]:e.reduce((n,i,r)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new O(t,s,W)},ue=(s,e)=>{if(L)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),i=D.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=t.cssText,s.appendChild(n)}},F=L?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return de(t)})(s):s;var{is:qe,defineProperty:He,getOwnPropertyDescriptor:Te,getOwnPropertyNames:Ne,getOwnPropertySymbols:De,getPrototypeOf:Le}=Object,I=globalThis,ge=I.trustedTypes,Ie=ge?ge.emptyScript:"",je=I.reactiveElementPolyfillSupport,M=(s,e)=>s,G={toAttribute(s,e){switch(e){case Boolean:s=s?Ie:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},fe=(s,e)=>!qe(s,e),me={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:fe};Symbol.metadata??=Symbol("metadata"),I.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=me){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,t);i!==void 0&&He(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){let{get:i,set:r}=Te(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){let h=i?.call(this);r?.call(this,o),this.requestUpdate(e,h,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??me}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;let e=Le(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){let t=this.properties,n=[...Ne(t),...De(t)];for(let i of n)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,i]of t)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let i=this._$Eu(t,n);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)t.unshift(F(i))}else e!==void 0&&t.push(F(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ue(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:G).toAttribute(t,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:G;this._$Em=i;let h=o.fromAttribute(t,r.type);this[i]=h??this._$Ej?.get(i)??h,this._$Em=null}}requestUpdate(e,t,n,i=!1,r){if(e!==void 0){let o=this.constructor;if(i===!1&&(r=this[e]),n??=o.getPropertyOptions(e),!((n.hasChanged??fe)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:r},o){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),r!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:o}=r,h=this[i];o!==!0||this._$AL.has(i)||h===void 0||this.C(i,void 0,r,h)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[M("elementProperties")]=new Map,v[M("finalized")]=new Map,je?.({ReactiveElement:v}),(I.reactiveElementVersions??=[]).push("2.1.2");var ie=globalThis,_e=s=>s,j=ie.trustedTypes,ve=j?j.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ae="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Se="?"+$,Be=`<${Se}>`,A=document,R=()=>A.createComment(""),U=s=>s===null||typeof s!="object"&&typeof s!="function",se=Array.isArray,Ke=s=>se(s)||typeof s?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xe=/-->/g,$e=/>/g,y=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),be=/'/g,ye=/"/g,Ee=/^(?:script|style|textarea|title)$/i,re=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),p=re(1),tt=re(2),nt=re(3),S=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),we=new WeakMap,w=A.createTreeWalker(A,129);function ke(s,e){if(!se(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return ve!==void 0?ve.createHTML(e):e}var Ve=(s,e)=>{let t=s.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",o=P;for(let h=0;h<t;h++){let a=s[h],l,d,c=-1,f=0;for(;f<a.length&&(o.lastIndex=f,d=o.exec(a),d!==null);)f=o.lastIndex,o===P?d[1]==="!--"?o=xe:d[1]!==void 0?o=$e:d[2]!==void 0?(Ee.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=y):d[3]!==void 0&&(o=y):o===y?d[0]===">"?(o=i??P,c=-1):d[1]===void 0?c=-2:(c=o.lastIndex-d[2].length,l=d[1],o=d[3]===void 0?y:d[3]==='"'?ye:be):o===ye||o===be?o=y:o===xe||o===$e?o=P:(o=y,i=void 0);let _=o===y&&s[h+1].startsWith("/>")?" ":"";r+=o===P?a+Be:c>=0?(n.push(l),a.slice(0,c)+Ae+a.slice(c)+$+_):a+$+(c===-2?h:_)}return[ke(s,r+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},q=class s{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let r=0,o=0,h=e.length-1,a=this.parts,[l,d]=Ve(e,t);if(this.el=s.createElement(l,n),w.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=w.nextNode())!==null&&a.length<h;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(Ae)){let f=d[o++],_=i.getAttribute(c).split($),E=/([.?@])?(.*)/.exec(f);a.push({type:1,index:r,name:E[2],strings:_,ctor:E[1]==="."?Y:E[1]==="?"?ee:E[1]==="@"?te:C}),i.removeAttribute(c)}else c.startsWith($)&&(a.push({type:6,index:r}),i.removeAttribute(c));if(Ee.test(i.tagName)){let c=i.textContent.split($),f=c.length-1;if(f>0){i.textContent=j?j.emptyScript:"";for(let _=0;_<f;_++)i.append(c[_],R()),w.nextNode(),a.push({type:2,index:++r});i.append(c[f],R())}}}else if(i.nodeType===8)if(i.data===Se)a.push({type:2,index:r});else{let c=-1;for(;(c=i.data.indexOf($,c+1))!==-1;)a.push({type:7,index:r}),c+=$.length-1}r++}}static createElement(e,t){let n=A.createElement("template");return n.innerHTML=e,n}};function k(s,e,t=s,n){if(e===S)return e;let i=n!==void 0?t._$Co?.[n]:t._$Cl,r=U(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,t,n)),n!==void 0?(t._$Co??=[])[n]=i:t._$Cl=i),i!==void 0&&(e=k(s,i._$AS(s,e.values),i,n)),e}var X=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??A).importNode(t,!0);w.currentNode=i;let r=w.nextNode(),o=0,h=0,a=n[0];for(;a!==void 0;){if(o===a.index){let l;a.type===2?l=new H(r,r.nextSibling,this,e):a.type===1?l=new a.ctor(r,a.name,a.strings,this,e):a.type===6&&(l=new ne(r,this,e)),this._$AV.push(l),a=n[++h]}o!==a?.index&&(r=w.nextNode(),o++)}return w.currentNode=A,i}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},H=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),U(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==S&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ke(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=q.createElement(ke(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new X(i,this),o=r.u(this.options);r.p(t),this.T(o),this._$AH=r}}_$AC(e){let t=we.get(e.strings);return t===void 0&&we.set(e.strings,t=new q(e)),t}k(e){se(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,i=0;for(let r of e)i===t.length?t.push(n=new s(this.O(R()),this.O(R()),this,this.options)):n=t[i],n._$AI(r),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=_e(e).nextSibling;_e(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=u}_$AI(e,t=this,n,i){let r=this.strings,o=!1;if(r===void 0)e=k(this,e,t,0),o=!U(e)||e!==this._$AH&&e!==S,o&&(this._$AH=e);else{let h=e,a,l;for(e=r[0],a=0;a<r.length-1;a++)l=k(this,h[n+a],t,a),l===S&&(l=this._$AH[a]),o||=!U(l)||l!==this._$AH[a],l===u?e=u:e!==u&&(e+=(l??"")+r[a+1]),this._$AH[a]=l}o&&!i&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Y=class extends C{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},ee=class extends C{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},te=class extends C{constructor(e,t,n,i,r){super(e,t,n,i,r),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??u)===S)return;let n=this._$AH,i=e===u&&n!==u||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==u&&(n===u||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ne=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var Qe=ie.litHtmlPolyfillSupport;Qe?.(q,H),(ie.litHtmlVersions??=[]).push("3.3.3");var Ce=(s,e,t)=>{let n=t?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=t?.renderBefore??null;n._$litPart$=i=new H(e.insertBefore(R(),r),r,void 0,t??{})}return i._$AI(s),i};var oe=globalThis,b=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ce(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};b._$litElement$=!0,b.finalized=!0,oe.litElementHydrateSupport?.({LitElement:b});var We=oe.litElementPolyfillSupport;We?.({LitElement:b});(oe.litElementVersions??=[]).push("4.2.2");var ae=52,ze=2*Math.PI*ae,T=(s,e,t)=>Math.min(t,Math.max(e,s));function Oe(s){let e=Math.max(0,Math.round(s)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60,r=o=>String(o).padStart(2,"0");return t>0?`${t}:${r(n)}:${r(i)}`:`${n}:${r(i)}`}function B(s){let e=Math.max(0,Math.round(s));if(e<60)return`${e} s`;let t=Math.floor(e/3600),n=Math.round(e%3600/60);return t&&n?`${t} h ${n} min`:t?`${t} h`:`${n} min`}function Ze(s){return s.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function Fe(s){let e=["th","st","nd","rd"],t=s%100;return s+(e[(t-20)%10]||e[t]||e[0])}var K=class extends b{constructor(){super(),this._config=null,this._hass=null,this._now=Date.now(),this._done=new Set,this._prevRunningKey=null,this._lastSignature=null,this._tick=null}connectedCallback(){super.connectedCallback(),this._tick||(this._tick=window.setInterval(()=>{this._now=Date.now(),this._model()?.running&&this.requestUpdate()},1e3))}disconnectedCallback(){super.disconnectedCallback(),this._tick&&(clearInterval(this._tick),this._tick=null)}set hass(e){let t=this._hass;this._hass=e,this._now=Date.now();let n=this._signature(e);n!==this._lastSignature?(this._lastSignature=n,this.requestUpdate()):t||this.requestUpdate()}get hass(){return this._hass}_entities(){let e=this._config;return e?[e.main,e.autoAdvance,e.reverse,e.queueEnable,e.multiplier,e.repeat,e.skip,...e.zones.flatMap(t=>[t.valve,t.duration,t.enabled])].filter(Boolean):[]}_signature(e){return e?this._entities().map(t=>{let n=e.states[t];return n?`${t}:${n.state}:${n.last_changed}`:`${t}:-`}).join("|"):""}setConfig(e){if(!e||!Array.isArray(e.zones)||e.zones.length===0)throw new Error("irrigation-tile-card: `zones` must be a non-empty list.");let t=e.zones.map((n,i)=>{let r=n.valve||n.entity;if(!r)throw new Error(`irrigation-tile-card: zones[${i}] is missing \`valve\`.`);return{name:n.name||r.replace(/^switch\./,"").replace(/_/g," "),valve:r,duration:n.duration||r.replace(/^switch\./,"number.")+"_run_duration",enabled:n.enabled||null,icon:n.icon||"mdi:water"}});this._config={name:e.name||"Irrigation",icon:e.icon||"mdi:sprinkler-variant",main:e.main||null,autoAdvance:e.auto_advance||null,reverse:e.reverse||null,queueEnable:e.queue_enable||null,multiplier:e.multiplier||null,repeat:e.repeat||null,skip:e.skip||null,showModes:e.show_modes!==!1,showQueue:e.show_queue!==!1,zones:t},this._done=new Set,this._prevRunningKey=null,this._lastSignature=null,this.requestUpdate()}getCardSize(){return this._config?.showQueue===!1?4:6}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_state(e){return e?this._hass?.states?.[e]:void 0}_isOn(e){return this._state(e)?.state==="on"}_num(e,{duration:t=!1}={}){let n=this._state(e);if(!n)return null;let i=Number(n.state);return Number.isFinite(i)?t&&n.attributes?.unit_of_measurement==="min"?i*60:i:null}_model(){let e=this._config;if(!e||!this._hass)return null;let t=this._num(e.multiplier)??1,n=this._num(e.repeat)??0,i=this._isOn(e.reverse),r=this._isOn(e.autoAdvance),o=this._isOn(e.queueEnable),h=this._isOn(e.main),a=e.zones.map(g=>{let m=this._state(g.valve),x=this._num(g.duration,{duration:!0})??0,V=g.enabled?this._isOn(g.enabled):!0,z=m?.state==="on",Me=!!m&&m.state!=="unavailable",ce=0,Q=0,N=0;if(z&&m?.last_changed){N=T(x*t,0,1/0);let Pe=new Date(m.last_changed).getTime();Q=T((this._now-Pe)/1e3,0,1/0),ce=T(N-Q,0,N)}return{...g,state:m,enabled:V,running:z,available:Me,rawDuration:x,total:z?N:x*t,elapsed:z?Q:0,remaining:z?ce:x*t}}),l=a.find(g=>g.running)||null;h?l?(this._prevRunningKey&&this._prevRunningKey!==l.valve&&this._done.add(this._prevRunningKey),this._prevRunningKey=l.valve):this._prevRunningKey&&this._done.add(this._prevRunningKey):(this._done.size&&(this._done=new Set),this._prevRunningKey=null);let d=a.filter(g=>g.enabled),c=i?[...d].reverse():d,f=[],_=0;if(l){let g=c.findIndex(m=>m.valve===l.valve);if(r&&g>=0&&(f=c.slice(g+1),_=f.reduce((m,x)=>m+x.total,0),n>0)){let m=c.reduce((x,V)=>x+V.total,0);_+=m*n}}let E=l?l.remaining:0,le=c.reduce((g,m)=>g+m.total,0);return{zones:a,running:l,queue:f,autoAdvance:r,reverse:i,queueEnabled:o,mainOn:h,multiplier:t,repeat:n,enabledTotal:le,remainingTotal:E+_,cycleTotal:le,done:this._done}}_call(e,t,n,i={}){n&&this._hass.callService(e,t,{entity_id:n,...i})}_toggle(e,t){this._call(e,this._isOn(t)?"turn_off":"turn_on",t)}_onMaster(){this._toggle("switch",this._config.main)}_onZone(e){e.running?this._call("switch","turn_off",e.valve):this._call("switch","turn_on",e.valve)}_stop(){if(this._config.main)this._call("switch","turn_off",this._config.main);else for(let e of this._model()?.zones??[])e.running&&this._call("switch","turn_off",e.valve)}_skip(){this._call("button","press",this._config.skip)}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}render(){if(!this._config)return p``;if(!this._hass)return p`<ha-card><div class="pad">Loading…</div></ha-card>`;let e=this._model();if(!e)return p``;let t=!e.running&&this._config.main&&!this._state(this._config.main);return p`
      <ha-card class="card">
        <div class="pad">
          ${t?this._renderOffline():""}
          ${this._renderHeader(e)}
          ${this._renderHero(e)}
          ${this._config.showQueue?this._renderQueue(e):""}
          ${this._config.showModes?this._renderModes(e):""}
        </div>
      </ha-card>
    `}_renderOffline(){return p`
      <div class="offline">
        <ha-icon icon="mdi:lan-disconnect"></ha-icon>
        <span>Controller unavailable</span>
      </div>
    `}_renderHeader(e){let t=e.running?e.autoAdvance?"Cycle running":"Single zone":e.mainOn?"Starting\u2026":"Idle";return p`
      <header class="head">
        <div class="brand">
          <span class="brand-icon ${e.running?"is-active":""}">
            <ha-icon icon=${this._config.icon}></ha-icon>
          </span>
          <div class="brand-text">
            <span class="title">${this._config.name}</span>
            <span class="subtitle">
              <span class="dot ${e.running?"on":""}"></span>
              ${t}
            </span>
          </div>
        </div>

        ${this._config.main?p`
              <button
                class="master ${e.mainOn?"is-on":""}"
                @click=${this._onMaster}
                aria-pressed=${e.mainOn?"true":"false"}
                aria-label=${e.mainOn?"Stop irrigation":"Start irrigation"}
              >
                <ha-icon icon=${e.mainOn?"mdi:stop":"mdi:play"}></ha-icon>
                <span>${e.mainOn?"Stop":"Start"}</span>
              </button>
            `:""}
      </header>
    `}_renderHero(e){if(e.running){let t=e.running,n=t.total>0?t.remaining/t.total:0,i=ze*(1-T(n,0,1)),r=new Date(this._now+t.remaining*1e3);return p`
        <section class="hero">
          <div class="ring-wrap">
            <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
              <circle class="ring-track" cx="60" cy="60" r=${ae}></circle>
              <circle
                class="ring-progress"
                cx="60"
                cy="60"
                r=${ae}
                style="stroke-dasharray:${ze};stroke-dashoffset:${i}"
              ></circle>
            </svg>
            <div class="ring-label">
              <span class="countdown">${Oe(t.remaining)}</span>
              <span class="ring-cap">left</span>
            </div>
          </div>

          <div class="hero-info">
            <div class="hero-zone">
              <ha-icon icon=${t.icon}></ha-icon>
              <span>${t.name}</span>
            </div>
            <div class="hero-row">
              <span class="muted">${B(t.total)}</span>
              <span class="sep">·</span>
              <span class="muted">ends ${Ze(r)}</span>
            </div>
            <div class="hero-bar">
              <div class="hero-bar-fill" style="width:${T(n*100,0,100)}%"></div>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
              ${this._config.skip&&this._state(this._config.skip)&&e.queue.length?p`
                    <button class="ghost accent" @click=${this._skip}>
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                      <span>Skip</span>
                    </button>
                  `:""}
              ${e.queue.length?p`
                    <span class="queue-summary">
                      <ha-icon icon="mdi:timer-sand"></ha-icon>
                      ${B(e.remainingTotal)} total left
                    </span>
                  `:""}
            </div>
          </div>
        </section>
      `}return p`
      <section class="hero idle">
        <div class="idle-icon">
          <ha-icon icon="mdi:water-outline"></ha-icon>
        </div>
        <div class="hero-info">
          <div class="hero-zone">
            <span>${e.mainOn?"Starting\u2026":"Ready to water"}</span>
          </div>
          <div class="hero-row">
            <span class="muted">
              ${this._numberOfEnabled(e)} zones · ${B(e.cycleTotal)} per cycle
            </span>
          </div>
        </div>
      </section>
    `}_numberOfEnabled(e){return e.zones.filter(t=>t.enabled).length}_renderQueue(e){let t=new Map;e.queue.forEach((i,r)=>t.set(i.valve,r+1));let n=e.running&&e.autoAdvance;return p`
      <section class="queue">
        <div class="queue-head">
          <span class="queue-title">
            ${n?"Up next":"Zones"}
          </span>
          ${n&&e.queue.length?p`<span class="queue-count">${e.queue.length} queued</span>`:""}
        </div>

        <ul class="zone-list">
          ${e.zones.map(i=>this._renderZone(i,e,t))}
        </ul>
      </section>
    `}_renderZone(e,t,n){let i=n.get(e.valve)||0,r=i>0,o=t.done.has(e.valve)&&!e.running,h=["zone",e.running?"running":"",o?"done":"",r?"queued":"",e.enabled?"":"excluded",e.available?"":"unavailable"].filter(Boolean).join(" "),a;e.running?a="running":o?a="done":i===1?a="next":i>1?a=Fe(i):e.enabled?a="":a="skipped";let l=e.running?"mdi:play":o?"mdi:check":i===1?"mdi:skip-next-outline":i>1?"mdi:clock-outline":e.enabled?"mdi:circle-outline":"mdi:minus-circle-outline";return p`
      <li class=${h}>
        <button
          class="zone-main"
          @click=${()=>this._onZone(e)}
          aria-label=${e.running?`Stop ${e.name}`:`Run ${e.name}`}
        >
          <span class="zone-icon">
            <ha-icon icon=${l}></ha-icon>
          </span>
          <span class="zone-text">
            <span class="zone-name">${e.name}</span>
            ${a?p`<span class="zone-status ${i>1?"rank":""}">${a}</span>`:""}
          </span>
          ${e.running?p`<span class="zone-live">${Oe(e.remaining)}</span>`:""}
        </button>

        <button
          class="zone-dur"
          @click=${()=>this._moreInfo(e.duration)}
          aria-label="Edit ${e.name} duration"
        >
          ${e.available?B(e.total):"\u2014"}
        </button>
      </li>
    `}_renderModes(e){let t=[];return this._config.autoAdvance&&t.push(this._chip("mdi:skip-next-outline","Auto",e.autoAdvance,this._config.autoAdvance)),this._config.reverse&&t.push(this._chip("mdi:swap-horizontal","Reverse",e.reverse,this._config.reverse)),this._config.queueEnable&&t.push(this._chip("mdi:playlist-play","Queue",e.queueEnabled,this._config.queueEnable)),p`
      <footer class="modes">
        <div class="chips">${t}</div>
        <div class="chips meta">
          ${this._config.multiplier?p`
                <button class="chip value" @click=${()=>this._moreInfo(this._config.multiplier)}>
                  <ha-icon icon="mdi:percent"></ha-icon>
                  <span>${e.multiplier.toFixed(1)}×</span>
                </button>
              `:""}
          ${this._config.repeat?p`
                <button class="chip value" @click=${()=>this._moreInfo(this._config.repeat)}>
                  <ha-icon icon="mdi:repeat"></ha-icon>
                  <span>${e.repeat>0?`\xD7${e.repeat+1}`:"off"}</span>
                </button>
              `:""}
        </div>
      </footer>
    `}_chip(e,t,n,i){return p`
      <button
        class="chip ${n?"on":""}"
        @click=${()=>this._toggle("switch",i)}
        aria-pressed=${n?"true":"false"}
      >
        <ha-icon icon=${e}></ha-icon>
        <span>${t}</span>
      </button>
    `}};he(K,"styles",Z`
    :host {
      display: block;
      container-type: inline-size;
    }

    ha-card.card {
      overflow: hidden;
    }

    .pad {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .offline {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      color: var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
      font-size: 13px;
      font-weight: 500;
    }

    /* ------------------------------ header ----------------------------- */

    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .brand-icon {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border-radius: 12px;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      transition: color 0.3s, background 0.3s, box-shadow 0.3s;
      flex: none;
    }

    .brand-icon.is-active {
      color: var(--primary-background-color);
      background: var(--primary-color);
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--primary-color) 55%, transparent);
      animation: pulse 2.2s ease-out infinite;
    }

    @keyframes pulse {
      0% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--primary-color) 45%, transparent);
      }
      70% {
        box-shadow: 0 0 0 10px transparent;
      }
      100% {
        box-shadow: 0 0 0 0 transparent;
      }
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .title {
      font-size: 15px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .subtitle {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--disabled-text-color, #9e9e9e);
      flex: none;
    }

    .dot.on {
      background: var(--success-color, #43a047);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--success-color, #43a047) 20%, transparent);
    }

    .master {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px 8px 11px;
      border: none;
      border-radius: 999px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      transition: background 0.2s, color 0.2s, transform 0.1s;
      flex: none;
    }

    .master.is-on {
      color: var(--primary-background-color);
      background: var(--primary-color);
    }

    .master:active {
      transform: scale(0.96);
    }

    .master ha-icon {
      --mdc-icon-size: 18px;
    }

    /* ------------------------------- hero ------------------------------ */

    .hero {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px;
      border-radius: 16px;
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--primary-color) 10%, transparent),
        color-mix(in srgb, var(--primary-color) 3%, transparent)
      );
      border: 1px solid color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .hero.idle {
      background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
      border-color: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    }

    .ring-wrap {
      position: relative;
      width: 104px;
      height: 104px;
      flex: none;
    }

    .ring {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .ring-track {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-color) 16%, transparent);
      stroke-width: 7;
    }

    .ring-progress {
      fill: none;
      stroke: var(--primary-color);
      stroke-width: 7;
      stroke-linecap: round;
      transition: stroke-dashoffset 0.7s linear;
      filter: drop-shadow(0 0 5px color-mix(in srgb, var(--primary-color) 45%, transparent));
    }

    .ring-label {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
    }

    .countdown {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
      line-height: 1;
    }

    .ring-cap {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--secondary-text-color);
    }

    .idle-icon {
      display: grid;
      place-items: center;
      width: 104px;
      height: 104px;
      border-radius: 50%;
      flex: none;
      color: color-mix(in srgb, var(--secondary-text-color) 65%, transparent);
      background: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
      border: 2px dashed color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
    }

    .idle-icon ha-icon {
      --mdc-icon-size: 40px;
    }

    .hero-info {
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
      flex: 1;
    }

    .hero-zone {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color);
      min-width: 0;
    }

    .hero-zone ha-icon {
      --mdc-icon-size: 18px;
      color: var(--primary-color);
      flex: none;
    }

    .hero-zone span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .hero-row {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      flex-wrap: wrap;
    }

    .muted {
      color: var(--secondary-text-color);
    }

    .sep {
      color: var(--disabled-text-color, #9e9e9e);
    }

    .hero-bar {
      height: 4px;
      border-radius: 999px;
      overflow: hidden;
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    }

    .hero-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: var(--primary-color);
      transition: width 0.7s linear;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .ghost {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 11px 5px 8px;
      border: none;
      border-radius: 999px;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    }

    .ghost.danger {
      color: var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }

    .ghost.accent {
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }

    .ghost ha-icon {
      --mdc-icon-size: 16px;
    }

    .queue-summary {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .queue-summary ha-icon {
      --mdc-icon-size: 14px;
    }

    /* ------------------------------ queue ------------------------------ */

    .queue {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .queue-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      padding: 0 2px;
    }

    .queue-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--secondary-text-color);
    }

    .queue-count {
      font-size: 11px;
      color: var(--secondary-text-color);
    }

    .zone-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .zone {
      display: flex;
      align-items: center;
      gap: 4px;
      border-radius: 11px;
      transition: background 0.25s;
    }

    .zone.running {
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .zone-main {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      padding: 8px 6px 8px 10px;
      border: none;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
      color: inherit;
      border-radius: 11px;
    }

    .zone-main:focus-visible,
    .zone-dur:focus-visible,
    .chip:focus-visible,
    .master:focus-visible,
    .ghost:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .zone-icon {
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 8px;
      flex: none;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
    }

    .zone-icon ha-icon {
      --mdc-icon-size: 15px;
    }

    .zone-text {
      display: flex;
      align-items: baseline;
      gap: 7px;
      min-width: 0;
      flex: 1;
    }

    .zone-name {
      font-size: 13.5px;
      font-weight: 500;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .zone-status {
      font-size: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--secondary-text-color);
      flex: none;
    }

    /* Queue position badge: a muted pill so "2nd"/"3rd" reads as an order. */
    .zone-status.rank {
      padding: 1px 5px;
      border-radius: 5px;
      font-size: 10px;
      font-variant-numeric: tabular-nums;
      text-transform: none;
      letter-spacing: 0;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 13%, transparent);
    }

    .zone-live {
      font-size: 13px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-color);
      flex: none;
      padding-right: 4px;
    }

    .zone-dur {
      flex: none;
      padding: 5px 9px;
      margin-right: 6px;
      border: none;
      border-radius: 8px;
      font: inherit;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
      transition: background 0.2s, color 0.2s;
    }

    .zone-dur:hover {
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    /* states */
    .zone.running .zone-icon {
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
    }

    .zone.running .zone-name {
      font-weight: 650;
      color: var(--primary-color);
    }

    .zone.running .zone-status {
      color: var(--primary-color);
    }

    .zone.done .zone-name,
    .zone.done .zone-dur {
      color: var(--disabled-text-color, #9e9e9e);
    }

    .zone.done .zone-icon {
      color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
    }

    .zone.queued .zone-icon {
      color: var(--primary-color);
    }

    .zone.excluded {
      opacity: 0.55;
    }

    .zone.excluded .zone-name {
      text-decoration: line-through;
      text-decoration-thickness: 1px;
    }

    .zone.unavailable {
      opacity: 0.4;
      pointer-events: none;
    }

    /* ------------------------------ modes ------------------------------ */

    .modes {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
      margin-top: 2px;
      padding-top: 12px;
    }

    .chips {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px 5px 7px;
      border: none;
      border-radius: 999px;
      font: inherit;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 9%, transparent);
      transition: background 0.2s, color 0.2s;
      white-space: nowrap;
    }

    .chip ha-icon {
      --mdc-icon-size: 14px;
    }

    .chip.on {
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    }

    .chip.value {
      cursor: pointer;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 7%, transparent);
      font-variant-numeric: tabular-nums;
    }

    /* ---------------------------- reduced motion ----------------------- */

    @media (prefers-reduced-motion: reduce) {
      .brand-icon.is-active {
        animation: none;
      }
      .ring-progress,
      .hero-bar-fill {
        transition: none;
      }
    }

    /* ------------------------------ narrow ----------------------------- */

    @container (max-width: 320px) {
      .hero {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `);customElements.define("irrigation-tile-card",K);window.customCards=window.customCards||[];window.customCards.push({type:"irrigation-tile-card",name:"Irrigation Tile",description:"Single-tile ESPHome sprinkler controller: running zone, countdown, queue and per-zone durations.",preview:!0,documentationURL:"https://esphome.io/components/sprinkler/"});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
