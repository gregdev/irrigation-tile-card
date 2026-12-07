var Te=Object.defineProperty;var He=(s,e,t)=>e in s?Te(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var ue=(s,e,t)=>He(s,typeof e!="symbol"?e+"":e,t);var D=globalThis,L=D.ShadowRoot&&(D.ShadyCSS===void 0||D.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,G=Symbol(),ge=new WeakMap,M=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==G)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(L&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ge.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ge.set(t,e))}return e}toString(){return this.cssText}},fe=s=>new M(typeof s=="string"?s:s+"",void 0,G),F=(s,...e)=>{let t=s.length===1?s[0]:e.reduce((n,i,r)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new M(t,s,G)},me=(s,e)=>{if(L)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),i=D.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=t.cssText,s.appendChild(n)}},J=L?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return fe(t)})(s):s;var{is:Ne,defineProperty:De,getOwnPropertyDescriptor:Le,getOwnPropertyNames:Ie,getOwnPropertySymbols:je,getPrototypeOf:Be}=Object,I=globalThis,ve=I.trustedTypes,Ke=ve?ve.emptyScript:"",Ve=I.reactiveElementPolyfillSupport,O=(s,e)=>s,Y={toAttribute(s,e){switch(e){case Boolean:s=s?Ke:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},xe=(s,e)=>!Ne(s,e),_e={attribute:!0,type:String,converter:Y,reflect:!1,useDefault:!1,hasChanged:xe};Symbol.metadata??=Symbol("metadata"),I.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_e){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,t);i!==void 0&&De(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){let{get:i,set:r}=Le(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){let l=i?.call(this);r?.call(this,o),this.requestUpdate(e,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_e}static _$Ei(){if(this.hasOwnProperty(O("elementProperties")))return;let e=Be(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(O("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O("properties"))){let t=this.properties,n=[...Ie(t),...je(t)];for(let i of n)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,i]of t)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let i=this._$Eu(t,n);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)t.unshift(J(i))}else e!==void 0&&t.push(J(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return me(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Y).toAttribute(t,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Y;this._$Em=i;let l=o.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,n,i=!1,r){if(e!==void 0){let o=this.constructor;if(i===!1&&(r=this[e]),n??=o.getPropertyOptions(e),!((n.hasChanged??xe)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:r},o){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),r!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:o}=r,l=this[i];o!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[O("elementProperties")]=new Map,x[O("finalized")]=new Map,Ve?.({ReactiveElement:x}),(I.reactiveElementVersions??=[]).push("2.1.2");var re=globalThis,be=s=>s,j=re.trustedTypes,$e=j?j.createPolicy("lit-html",{createHTML:s=>s}):void 0,ke="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,ze="?"+$,Qe=`<${ze}>`,S=document,P=()=>S.createComment(""),U=s=>s===null||typeof s!="object"&&typeof s!="function",oe=Array.isArray,We=s=>oe(s)||typeof s?.[Symbol.iterator]=="function",X=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,we=/>/g,w=RegExp(`>|${X}(?:([^\\s"'>=/]+)(${X}*=${X}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ae=/'/g,Se=/"/g,Ce=/^(?:script|style|textarea|title)$/i,ae=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),d=ae(1),rt=ae(2),ot=ae(3),E=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Ee=new WeakMap,A=S.createTreeWalker(S,129);function Me(s,e){if(!oe(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return $e!==void 0?$e.createHTML(e):e}var Ze=(s,e)=>{let t=s.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",o=R;for(let l=0;l<t;l++){let a=s[l],c,p,h=-1,m=0;for(;m<a.length&&(o.lastIndex=m,p=o.exec(a),p!==null);)m=o.lastIndex,o===R?p[1]==="!--"?o=ye:p[1]!==void 0?o=we:p[2]!==void 0?(Ce.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=w):p[3]!==void 0&&(o=w):o===w?p[0]===">"?(o=i??R,h=-1):p[1]===void 0?h=-2:(h=o.lastIndex-p[2].length,c=p[1],o=p[3]===void 0?w:p[3]==='"'?Se:Ae):o===Se||o===Ae?o=w:o===ye||o===we?o=R:(o=w,i=void 0);let v=o===w&&s[l+1].startsWith("/>")?" ":"";r+=o===R?a+Qe:h>=0?(n.push(c),a.slice(0,h)+ke+a.slice(h)+$+v):a+$+(h===-2?l:v)}return[Me(s,r+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},q=class s{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let r=0,o=0,l=e.length-1,a=this.parts,[c,p]=Ze(e,t);if(this.el=s.createElement(c,n),A.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=A.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(ke)){let m=p[o++],v=i.getAttribute(h).split($),_=/([.?@])?(.*)/.exec(m);a.push({type:1,index:r,name:_[2],strings:v,ctor:_[1]==="."?te:_[1]==="?"?ne:_[1]==="@"?ie:z}),i.removeAttribute(h)}else h.startsWith($)&&(a.push({type:6,index:r}),i.removeAttribute(h));if(Ce.test(i.tagName)){let h=i.textContent.split($),m=h.length-1;if(m>0){i.textContent=j?j.emptyScript:"";for(let v=0;v<m;v++)i.append(h[v],P()),A.nextNode(),a.push({type:2,index:++r});i.append(h[m],P())}}}else if(i.nodeType===8)if(i.data===ze)a.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf($,h+1))!==-1;)a.push({type:7,index:r}),h+=$.length-1}r++}}static createElement(e,t){let n=S.createElement("template");return n.innerHTML=e,n}};function k(s,e,t=s,n){if(e===E)return e;let i=n!==void 0?t._$Co?.[n]:t._$Cl,r=U(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,t,n)),n!==void 0?(t._$Co??=[])[n]=i:t._$Cl=i),i!==void 0&&(e=k(s,i._$AS(s,e.values),i,n)),e}var ee=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??S).importNode(t,!0);A.currentNode=i;let r=A.nextNode(),o=0,l=0,a=n[0];for(;a!==void 0;){if(o===a.index){let c;a.type===2?c=new T(r,r.nextSibling,this,e):a.type===1?c=new a.ctor(r,a.name,a.strings,this,e):a.type===6&&(c=new se(r,this,e)),this._$AV.push(c),a=n[++l]}o!==a?.index&&(r=A.nextNode(),o++)}return A.currentNode=S,i}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},T=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),U(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==E&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):We(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=q.createElement(Me(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new ee(i,this),o=r.u(this.options);r.p(t),this.T(o),this._$AH=r}}_$AC(e){let t=Ee.get(e.strings);return t===void 0&&Ee.set(e.strings,t=new q(e)),t}k(e){oe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,i=0;for(let r of e)i===t.length?t.push(n=new s(this.O(P()),this.O(P()),this,this.options)):n=t[i],n._$AI(r),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=be(e).nextSibling;be(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=u}_$AI(e,t=this,n,i){let r=this.strings,o=!1;if(r===void 0)e=k(this,e,t,0),o=!U(e)||e!==this._$AH&&e!==E,o&&(this._$AH=e);else{let l=e,a,c;for(e=r[0],a=0;a<r.length-1;a++)c=k(this,l[n+a],t,a),c===E&&(c=this._$AH[a]),o||=!U(c)||c!==this._$AH[a],c===u?e=u:e!==u&&(e+=(c??"")+r[a+1]),this._$AH[a]=c}o&&!i&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},te=class extends z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},ne=class extends z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},ie=class extends z{constructor(e,t,n,i,r){super(e,t,n,i,r),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??u)===E)return;let n=this._$AH,i=e===u&&n!==u||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==u&&(n===u||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},se=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var Ge=re.litHtmlPolyfillSupport;Ge?.(q,T),(re.litHtmlVersions??=[]).push("3.3.3");var Oe=(s,e,t)=>{let n=t?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=t?.renderBefore??null;n._$litPart$=i=new T(e.insertBefore(P(),r),r,void 0,t??{})}return i._$AI(s),i};var ce=globalThis,y=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Oe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};y._$litElement$=!0,y.finalized=!0,ce.litElementHydrateSupport?.({LitElement:y});var Fe=ce.litElementPolyfillSupport;Fe?.({LitElement:y});(ce.litElementVersions??=[]).push("4.2.2");var he=52,Re=2*Math.PI*he,Je=5e3,H=(s,e,t)=>Math.min(t,Math.max(e,s));function le(s){let e=Math.max(0,Math.round(s)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60,r=o=>String(o).padStart(2,"0");return t>0?`${t}:${r(n)}:${r(i)}`:`${n}:${r(i)}`}function B(s){let e=Math.max(0,Math.round(s));if(e<60)return`${e} s`;let t=Math.floor(e/3600),n=Math.round(e%3600/60);return t&&n?`${t} h ${n} min`:t?`${t} h`:`${n} min`}function Ye(s){return s.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function Xe(s){let e=["th","st","nd","rd"],t=s%100;return s+(e[(t-20)%10]||e[t]||e[0])}var K=class extends y{constructor(){super(),this._config=null,this._hass=null,this._now=Date.now(),this._done=new Set,this._prevRunningKey=null,this._lastSignature=null,this._tick=null}connectedCallback(){super.connectedCallback(),this._tick||(this._tick=window.setInterval(()=>{this._now=Date.now();let e=this._config;!e||!this._hass||(e.zones.some(t=>this._isOn(t.valve))||this._isOn(e.main))&&this.requestUpdate()},1e3))}disconnectedCallback(){super.disconnectedCallback(),this._tick&&(clearInterval(this._tick),this._tick=null)}set hass(e){let t=this._hass;this._hass=e,this._now=Date.now();let n=this._signature(e);n!==this._lastSignature?(this._lastSignature=n,this.requestUpdate()):t||this.requestUpdate()}get hass(){return this._hass}_entities(){let e=this._config;return e?[e.main,e.autoAdvance,e.reverse,e.queueEnable,e.multiplier,e.repeat,e.skip,...e.zones.flatMap(t=>[t.valve,t.duration,t.enabled])].filter(Boolean):[]}_signature(e){return e?this._entities().map(t=>{let n=e.states[t];return n?`${t}:${n.state}:${n.last_changed}`:`${t}:-`}).join("|"):""}setConfig(e){if(!e||!Array.isArray(e.zones)||e.zones.length===0)throw new Error("irrigation-tile-card: `zones` must be a non-empty list.");let t=e.zones.map((n,i)=>{let r=n.valve||n.entity;if(!r)throw new Error(`irrigation-tile-card: zones[${i}] is missing \`valve\`.`);return{name:n.name||r.replace(/^switch\./,"").replace(/_/g," "),valve:r,duration:n.duration||r.replace(/^switch\./,"number.")+"_run_duration",enabled:n.enabled||null,icon:n.icon||"mdi:water"}});this._config={name:e.name||"Irrigation",icon:e.icon||"mdi:sprinkler-variant",main:e.main||null,autoAdvance:e.auto_advance||null,reverse:e.reverse||null,queueEnable:e.queue_enable||null,multiplier:e.multiplier||null,repeat:e.repeat||null,skip:e.skip||null,showModes:e.show_modes!==!1,showQueue:e.show_queue!==!1,zones:t},this._done=new Set,this._prevRunningKey=null,this._lastSignature=null,this.requestUpdate()}getCardSize(){return this._config?.showQueue===!1?4:6}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_state(e){return e?this._hass?.states?.[e]:void 0}_isOn(e){return this._state(e)?.state==="on"}_num(e,{duration:t=!1}={}){let n=this._state(e);if(!n)return null;let i=Number(n.state);return Number.isFinite(i)?t&&n.attributes?.unit_of_measurement==="min"?i*60:i:null}_model(){let e=this._config;if(!e||!this._hass)return null;let t=this._num(e.multiplier)??1,n=this._num(e.repeat)??0,i=this._isOn(e.reverse),r=this._isOn(e.autoAdvance),o=this._isOn(e.queueEnable),l=this._isOn(e.main),a=e.zones.map(g=>{let f=this._state(g.valve),b=this._num(g.duration,{duration:!0})??0,W=g.enabled?this._isOn(g.enabled):!0,C=f?.state==="on",Ue=!!f&&f.state!=="unavailable",pe=0,Z=0,N=0;if(C&&f?.last_changed){N=H(b*t,0,1/0);let qe=new Date(f.last_changed).getTime();Z=H((this._now-qe)/1e3,0,1/0),pe=H(N-Z,0,N)}return{...g,state:f,enabled:W,running:C,available:Ue,rawDuration:b,total:C?N:b*t,elapsed:C?Z:0,remaining:C?pe:b*t}}),c=a.find(g=>g.running)||null,p=this._state(e.main),h=l&&p?.last_changed?this._now-new Date(p.last_changed).getTime():0,m=l&&!c&&h>Je;l?c?(this._prevRunningKey&&this._prevRunningKey!==c.valve&&this._done.add(this._prevRunningKey),this._prevRunningKey=c.valve):this._prevRunningKey&&this._done.add(this._prevRunningKey):(this._done.size&&(this._done=new Set),this._prevRunningKey=null);let v=a.filter(g=>g.enabled),_=i?[...v].reverse():v,V=[],Q=0;if(c){let g=_.findIndex(f=>f.valve===c.valve);if(r&&g>=0&&(V=_.slice(g+1),Q=V.reduce((f,b)=>f+b.total,0),n>0)){let f=_.reduce((b,W)=>b+W.total,0);Q+=f*n}}let Pe=c?c.remaining:0,de=_.reduce((g,f)=>g+f.total,0);return{zones:a,running:c,unmanaged:m,mainElapsed:l?Math.max(0,h/1e3):0,queue:V,autoAdvance:r,reverse:i,queueEnabled:o,mainOn:l,multiplier:t,repeat:n,enabledTotal:de,remainingTotal:Pe+Q,cycleTotal:de,done:this._done}}_call(e,t,n,i={}){n&&this._hass.callService(e,t,{entity_id:n,...i})}_toggle(e,t){this._call(e,this._isOn(t)?"turn_off":"turn_on",t)}_onMaster(){this._toggle("switch",this._config.main)}_onZone(e){e.running?this._call("switch","turn_off",e.valve):this._call("switch","turn_on",e.valve)}_stop(){if(this._config.main)this._call("switch","turn_off",this._config.main);else for(let e of this._model()?.zones??[])e.running&&this._call("switch","turn_off",e.valve)}_skip(){this._call("button","press",this._config.skip)}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}render(){if(!this._config)return d``;if(!this._hass)return d`<ha-card><div class="pad">Loading…</div></ha-card>`;let e=this._model();if(!e)return d``;let t=!e.running&&this._config.main&&!this._state(this._config.main);return d`
      <ha-card class="card">
        <div class="pad">
          ${t?this._renderOffline():""}
          ${this._renderHeader(e)}
          ${this._renderHero(e)}
          ${this._config.showQueue?this._renderQueue(e):""}
          ${this._config.showModes?this._renderModes(e):""}
        </div>
      </ha-card>
    `}_renderOffline(){return d`
      <div class="offline">
        <ha-icon icon="mdi:lan-disconnect"></ha-icon>
        <span>Controller unavailable</span>
      </div>
    `}_renderHeader(e){let t=e.running?e.autoAdvance?"Cycle running":"Single zone":e.unmanaged?"Other zone active":e.mainOn?"Starting\u2026":"Idle";return d`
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

        ${this._config.main?d`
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
    `}_renderHero(e){if(e.running){let t=e.running,n=t.total>0?t.remaining/t.total:0,i=Re*(1-H(n,0,1)),r=new Date(this._now+t.remaining*1e3);return d`
        <section class="hero">
          <div class="ring-wrap">
            <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
              <circle class="ring-track" cx="60" cy="60" r=${he}></circle>
              <circle
                class="ring-progress"
                cx="60"
                cy="60"
                r=${he}
                style="stroke-dasharray:${Re};stroke-dashoffset:${i}"
              ></circle>
            </svg>
            <div class="ring-label">
              <span class="countdown">${le(t.remaining)}</span>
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
              <span class="muted">ends ${Ye(r)}</span>
            </div>
            <div class="hero-bar">
              <div class="hero-bar-fill" style="width:${H(n*100,0,100)}%"></div>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
              ${this._config.skip&&this._state(this._config.skip)&&e.queue.length?d`
                    <button class="ghost accent" @click=${this._skip}>
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                      <span>Skip</span>
                    </button>
                  `:""}
              ${e.queue.length?d`
                    <span class="queue-summary">
                      <ha-icon icon="mdi:timer-sand"></ha-icon>
                      ${B(e.remainingTotal)} total left
                    </span>
                  `:""}
            </div>
          </div>
        </section>
      `}return e.unmanaged?d`
        <section class="hero idle">
          <div class="idle-icon unmanaged">
            <ha-icon icon="mdi:sprinkler-variant"></ha-icon>
          </div>
          <div class="hero-info">
            <div class="hero-zone">
              <span>Zone not on this card</span>
            </div>
            <div class="hero-row">
              <span class="muted">Active for ${le(e.mainElapsed)}</span>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
            </div>
          </div>
        </section>
      `:d`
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
    `}_numberOfEnabled(e){return e.zones.filter(t=>t.enabled).length}_renderQueue(e){let t=new Map;e.queue.forEach((i,r)=>t.set(i.valve,r+1));let n=e.running&&e.autoAdvance;return d`
      <section class="queue">
        <div class="queue-head">
          <span class="queue-title">
            ${n?"Up next":"Zones"}
          </span>
          ${n&&e.queue.length?d`<span class="queue-count">${e.queue.length} queued</span>`:""}
        </div>

        <ul class="zone-list">
          ${e.zones.map(i=>this._renderZone(i,e,t))}
        </ul>
      </section>
    `}_renderZone(e,t,n){let i=n.get(e.valve)||0,r=i>0,o=t.done.has(e.valve)&&!e.running,l=["zone",e.running?"running":"",o?"done":"",r?"queued":"",e.enabled?"":"excluded",e.available?"":"unavailable"].filter(Boolean).join(" "),a;e.running?a="running":o?a="done":i===1?a="next":i>1?a=Xe(i):e.enabled?a="":a="skipped";let c=e.running?"mdi:play":o?"mdi:check":i===1?"mdi:skip-next-outline":i>1?"mdi:clock-outline":e.enabled?"mdi:circle-outline":"mdi:minus-circle-outline";return d`
      <li class=${l}>
        <button
          class="zone-main"
          @click=${()=>this._onZone(e)}
          aria-label=${e.running?`Stop ${e.name}`:`Run ${e.name}`}
        >
          <span class="zone-icon">
            <ha-icon icon=${c}></ha-icon>
          </span>
          <span class="zone-text">
            <span class="zone-name">${e.name}</span>
            ${a?d`<span class="zone-status ${i>1?"rank":""}">${a}</span>`:""}
          </span>
          ${e.running?d`<span class="zone-live">${le(e.remaining)}</span>`:""}
        </button>

        <button
          class="zone-dur"
          @click=${()=>this._moreInfo(e.duration)}
          aria-label="Edit ${e.name} duration"
        >
          ${e.available?B(e.total):"\u2014"}
        </button>
      </li>
    `}_renderModes(e){let t=[];this._config.autoAdvance&&t.push(this._chip("mdi:skip-next-outline","Auto",e.autoAdvance,this._config.autoAdvance,`Auto-advance: ${e.autoAdvance?"on":"off"} \u2014 water the next zone on its own`)),this._config.reverse&&t.push(this._chip("mdi:swap-horizontal","Reverse",e.reverse,this._config.reverse,`Reverse order: ${e.reverse?"on":"off"} \u2014 water zones last to first`)),this._config.queueEnable&&t.push(this._chip("mdi:playlist-play","Queue",e.queueEnabled,this._config.queueEnable,`Queue: ${e.queueEnabled?"on":"off"} \u2014 run queued zones before the cycle`));let n=e.multiplier.toFixed(1);return d`
      <footer class="modes">
        <div class="chips">${t}</div>
        <div class="chips meta">
          ${this._config.multiplier?d`
                <button
                  class="chip value"
                  data-tooltip="Multiplier — scales every zone's run duration"
                  aria-label="Multiplier ${n}× — scales every zone's run duration"
                  @click=${()=>this._moreInfo(this._config.multiplier)}
                >
                  <ha-icon icon="mdi:percent"></ha-icon>
                  <span>${n}×</span>
                </button>
              `:""}
          ${this._config.repeat?d`
                <button
                  class="chip value"
                  data-tooltip="Repeat — extra full passes after the first"
                  aria-label="Repeat ${e.repeat>0?`\xD7${e.repeat+1} total passes`:"off"} — extra full passes after the first"
                  @click=${()=>this._moreInfo(this._config.repeat)}
                >
                  <ha-icon icon="mdi:repeat"></ha-icon>
                  <span>${e.repeat>0?`\xD7${e.repeat+1}`:"off"}</span>
                </button>
              `:""}
        </div>
      </footer>
    `}_chip(e,t,n,i,r){return d`
      <button
        class="chip ${n?"on":""}"
        data-tooltip=${r}
        @click=${()=>this._toggle("switch",i)}
        aria-pressed=${n?"true":"false"}
        aria-label=${r}
      >
        <ha-icon icon=${e}></ha-icon>
        <span>${t}</span>
      </button>
    `}};ue(K,"styles",F`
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

    /* Running a valve this card doesn't manage: solid, not dashed, so it
       reads as "something is happening" rather than "waiting". */
    .idle-icon.unmanaged {
      border-style: solid;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      border-color: color-mix(in srgb, var(--primary-color) 22%, transparent);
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
      /* Tooltip positioning context. */
      position: relative;
    }

    /* ---- tooltips ----
     * Sits above the chip so it stays inside the card, which clips overflow.
     * Anchored to grow inward (left group to the right, right group to the
     * left) so a bubble near a card edge can never be cut off.
     */
    .chip::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 0;
      z-index: 10;

      /* max-content so it wraps only when genuinely long, and grows away
         from the anchored edge. */
      width: max-content;
      max-width: 210px;
      white-space: normal;
      text-align: left;

      padding: 6px 9px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.35;
      letter-spacing: 0;
      text-transform: none;

      color: var(--primary-text-color);
      /* Elevate against the card: --card-background-color alone matches the
         card surface, leaving only a border to read the bubble by. */
      background: color-mix(
        in srgb,
        var(--card-background-color, #fff) 80%,
        var(--primary-text-color)
      );
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);

      opacity: 0;
      transform: translateY(2px);
      pointer-events: none;
      transition: opacity 0.12s ease, transform 0.12s ease;
    }

    /* The right-hand group grows leftwards so it can't overflow the card. */
    .chips.meta > .chip::after {
      left: auto;
      right: 0;
      text-align: right;
    }

    .chip:hover::after,
    .chip:focus-visible::after {
      opacity: 1;
      transform: translateY(0);
    }

    /* Tooltips are a mouse/keyboard affordance; on touch they'd stick after a
       tap, so rely on the aria-label there instead. */
    @media (hover: none) {
      .chip::after {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .chip::after {
        transition: none;
      }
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
