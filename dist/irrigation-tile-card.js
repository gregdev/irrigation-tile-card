var Le=Object.defineProperty;var Ie=(i,e,t)=>e in i?Le(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var me=(i,e,t)=>Ie(i,typeof e!="symbol"?e+"":e,t);var j=globalThis,G=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,F=Symbol(),ve=new WeakMap,R=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==F)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(G&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ve.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ve.set(t,e))}return e}toString(){return this.cssText}},xe=i=>new R(typeof i=="string"?i:i+"",void 0,F),Y=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((n,r,s)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[s+1],i[0]);return new R(t,i,F)},be=(i,e)=>{if(G)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),r=j.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=t.cssText,i.appendChild(n)}},J=G?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return xe(t)})(i):i;var{is:je,defineProperty:Ge,getOwnPropertyDescriptor:Be,getOwnPropertyNames:Ke,getOwnPropertySymbols:Ve,getPrototypeOf:Qe}=Object,B=globalThis,_e=B.trustedTypes,We=_e?_e.emptyScript:"",Ze=B.reactiveElementPolyfillSupport,P=(i,e)=>i,X={toAttribute(i,e){switch(e){case Boolean:i=i?We:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},ye=(i,e)=>!je(i,e),$e={attribute:!0,type:String,converter:X,reflect:!1,useDefault:!1,hasChanged:ye};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$e){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Ge(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:s}=Be(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:r,set(o){let l=r?.call(this);s?.call(this,o),this.requestUpdate(e,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$e}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let e=Qe(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let t=this.properties,n=[...Ke(t),...Ve(t)];for(let r of n)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,r]of t)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let r=this._$Eu(t,n);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)t.unshift(J(r))}else e!==void 0&&t.push(J(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return be(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let s=(n.converter?.toAttribute!==void 0?n.converter:X).toAttribute(t,n.type);this._$Em=e,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let s=n.getPropertyOptions(r),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:X;this._$Em=r;let l=o.fromAttribute(t,s.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,t,n,r=!1,s){if(e!==void 0){let o=this.constructor;if(r===!1&&(s=this[e]),n??=o.getPropertyOptions(e),!((n.hasChanged??ye)(s,t)||n.useDefault&&n.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:s},o){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,s]of n){let{wrapped:o}=s,l=this[r];o!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,s,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[P("elementProperties")]=new Map,b[P("finalized")]=new Map,Ze?.({ReactiveElement:b}),(B.reactiveElementVersions??=[]).push("2.1.2");var oe=globalThis,we=i=>i,K=oe.trustedTypes,Ae=K?K.createPolicy("lit-html",{createHTML:i=>i}):void 0,Oe="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,Me="?"+_,Fe=`<${Me}>`,k=document,q=()=>k.createComment(""),T=i=>i===null||typeof i!="object"&&typeof i!="function",ae=Array.isArray,Ye=i=>ae(i)||typeof i?.[Symbol.iterator]=="function",ee=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Se=/-->/g,ke=/>/g,A=RegExp(`>|${ee}(?:([^\\s"'>=/]+)(${ee}*=${ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ee=/'/g,ze=/"/g,Re=/^(?:script|style|textarea|title)$/i,ce=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),h=ce(1),lt=ce(2),pt=ce(3),E=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Ce=new WeakMap,S=k.createTreeWalker(k,129);function Pe(i,e){if(!ae(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ae!==void 0?Ae.createHTML(e):e}var Je=(i,e)=>{let t=i.length-1,n=[],r,s=e===2?"<svg>":e===3?"<math>":"",o=U;for(let l=0;l<t;l++){let a=i[l],c,d,p=-1,v=0;for(;v<a.length&&(o.lastIndex=v,d=o.exec(a),d!==null);)v=o.lastIndex,o===U?d[1]==="!--"?o=Se:d[1]!==void 0?o=ke:d[2]!==void 0?(Re.test(d[2])&&(r=RegExp("</"+d[2],"g")),o=A):d[3]!==void 0&&(o=A):o===A?d[0]===">"?(o=r??U,p=-1):d[1]===void 0?p=-2:(p=o.lastIndex-d[2].length,c=d[1],o=d[3]===void 0?A:d[3]==='"'?ze:Ee):o===ze||o===Ee?o=A:o===Se||o===ke?o=U:(o=A,r=void 0);let m=o===A&&i[l+1].startsWith("/>")?" ":"";s+=o===U?a+Fe:p>=0?(n.push(c),a.slice(0,p)+Oe+a.slice(p)+_+m):a+_+(p===-2?l:m)}return[Pe(i,s+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},H=class i{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let s=0,o=0,l=e.length-1,a=this.parts,[c,d]=Je(e,t);if(this.el=i.createElement(c,n),S.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=S.nextNode())!==null&&a.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(Oe)){let v=d[o++],m=r.getAttribute(p).split(_),y=/([.?@])?(.*)/.exec(v);a.push({type:1,index:s,name:y[2],strings:m,ctor:y[1]==="."?ne:y[1]==="?"?re:y[1]==="@"?ie:C}),r.removeAttribute(p)}else p.startsWith(_)&&(a.push({type:6,index:s}),r.removeAttribute(p));if(Re.test(r.tagName)){let p=r.textContent.split(_),v=p.length-1;if(v>0){r.textContent=K?K.emptyScript:"";for(let m=0;m<v;m++)r.append(p[m],q()),S.nextNode(),a.push({type:2,index:++s});r.append(p[v],q())}}}else if(r.nodeType===8)if(r.data===Me)a.push({type:2,index:s});else{let p=-1;for(;(p=r.data.indexOf(_,p+1))!==-1;)a.push({type:7,index:s}),p+=_.length-1}s++}}static createElement(e,t){let n=k.createElement("template");return n.innerHTML=e,n}};function z(i,e,t=i,n){if(e===E)return e;let r=n!==void 0?t._$Co?.[n]:t._$Cl,s=T(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(i),r._$AT(i,t,n)),n!==void 0?(t._$Co??=[])[n]=r:t._$Cl=r),r!==void 0&&(e=z(i,r._$AS(i,e.values),r,n)),e}var te=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??k).importNode(t,!0);S.currentNode=r;let s=S.nextNode(),o=0,l=0,a=n[0];for(;a!==void 0;){if(o===a.index){let c;a.type===2?c=new N(s,s.nextSibling,this,e):a.type===1?c=new a.ctor(s,a.name,a.strings,this,e):a.type===6&&(c=new se(s,this,e)),this._$AV.push(c),a=n[++l]}o!==a?.index&&(s=S.nextNode(),o++)}return S.currentNode=k,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},N=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=z(this,e,t),T(e)?e===f||e==null||e===""?(this._$AH!==f&&this._$AR(),this._$AH=f):e!==this._$AH&&e!==E&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ye(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==f&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(k.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=H.createElement(Pe(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new te(r,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(e){let t=Ce.get(e.strings);return t===void 0&&Ce.set(e.strings,t=new H(e)),t}k(e){ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,r=0;for(let s of e)r===t.length?t.push(n=new i(this.O(q()),this.O(q()),this,this.options)):n=t[r],n._$AI(s),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=we(e).nextSibling;we(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,s){this.type=1,this._$AH=f,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=f}_$AI(e,t=this,n,r){let s=this.strings,o=!1;if(s===void 0)e=z(this,e,t,0),o=!T(e)||e!==this._$AH&&e!==E,o&&(this._$AH=e);else{let l=e,a,c;for(e=s[0],a=0;a<s.length-1;a++)c=z(this,l[n+a],t,a),c===E&&(c=this._$AH[a]),o||=!T(c)||c!==this._$AH[a],c===f?e=f:e!==f&&(e+=(c??"")+s[a+1]),this._$AH[a]=c}o&&!r&&this.j(e)}j(e){e===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ne=class extends C{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===f?void 0:e}},re=class extends C{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==f)}},ie=class extends C{constructor(e,t,n,r,s){super(e,t,n,r,s),this.type=5}_$AI(e,t=this){if((e=z(this,e,t,0)??f)===E)return;let n=this._$AH,r=e===f&&n!==f||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,s=e!==f&&(n===f||r);r&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},se=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){z(this,e)}};var Xe=oe.litHtmlPolyfillSupport;Xe?.(H,N),(oe.litHtmlVersions??=[]).push("3.3.3");var Ue=(i,e,t)=>{let n=t?.renderBefore??e,r=n._$litPart$;if(r===void 0){let s=t?.renderBefore??null;n._$litPart$=r=new N(e.insertBefore(q(),s),s,void 0,t??{})}return r._$AI(i),r};var le=globalThis,$=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ue(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};$._$litElement$=!0,$.finalized=!0,le.litElementHydrateSupport?.({LitElement:$});var et=le.litElementPolyfillSupport;et?.({LitElement:$});(le.litElementVersions??=[]).push("4.2.2");var de=52,qe=2*Math.PI*de,tt=5e3,D=(i,e,t)=>Math.min(t,Math.max(e,i));function pe(i){let e=Math.max(0,Math.round(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60,s=o=>String(o).padStart(2,"0");return t>0?`${t}:${s(n)}:${s(r)}`:`${n}:${s(r)}`}function V(i){let e=Math.max(0,Math.round(i));if(e<60)return`${e} s`;let t=Math.floor(e/3600),n=Math.round(e%3600/60);return t&&n?`${t} h ${n} min`:t?`${t} h`:`${n} min`}function nt(i){return i.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function rt(i){let e=["th","st","nd","rd"],t=i%100;return i+(e[(t-20)%10]||e[t]||e[0])}var Q=class extends ${constructor(){super(),this._config=null,this._hass=null,this._now=Date.now(),this._done=new Set,this._prevRunningKey=null,this._lastSignature=null,this._tick=null}connectedCallback(){super.connectedCallback(),this._tick||(this._tick=window.setInterval(()=>{this._now=Date.now();let e=this._config;!e||!this._hass||(e.zones.some(t=>this._isOn(t.valve))||this._isOn(e.main))&&this.requestUpdate()},1e3))}disconnectedCallback(){super.disconnectedCallback(),this._tick&&(clearInterval(this._tick),this._tick=null)}set hass(e){let t=this._hass;this._hass=e,this._now=Date.now();let n=this._signature(e);n!==this._lastSignature?(this._lastSignature=n,this.requestUpdate()):t||this.requestUpdate()}get hass(){return this._hass}_entities(){let e=this._config;return e?[e.main,e.autoAdvance,e.reverse,e.queueEnable,e.multiplier,e.repeat,e.skip,...e.zones.flatMap(t=>[t.valve,t.duration,t.enabled])].filter(Boolean):[]}_signature(e){return e?this._entities().map(t=>{let n=e.states[t];return n?`${t}:${n.state}:${n.last_changed}`:`${t}:-`}).join("|"):""}setConfig(e){if(!e||!Array.isArray(e.zones)||e.zones.length===0)throw new Error("irrigation-tile-card: `zones` must be a non-empty list.");let t=e.zones.map((o,l)=>{let a=o.valve||o.entity;if(!a)throw new Error(`irrigation-tile-card: zones[${l}] is missing \`valve\`.`);return{name:o.name||a.replace(/^switch\./,"").replace(/_/g," "),valve:a,duration:o.duration||a.replace(/^switch\./,"number.")+"_run_duration",enabled:o.enabled||null,icon:o.icon||"mdi:water"}}),n=new Map(t.map(o=>[o.valve,o])),r=new Map(t.map(o=>[o.name.toLowerCase(),o])),s=(e.groups||[]).map((o,l)=>{if(!o||!o.name)throw new Error(`irrigation-tile-card: groups[${l}] is missing \`name\`.`);if(!Array.isArray(o.zones)||o.zones.length===0)throw new Error(`irrigation-tile-card: group "${o.name}" must list at least one zone in \`zones\`.`);let a=o.zones.map(c=>{let d=typeof c=="string"?c:c?.valve;if(!d)throw new Error(`irrigation-tile-card: group "${o.name}" has an entry with no \`valve\`.
  Use a valve entity id or one of the zone names.`);let p=n.get(d)||r.get(d.toLowerCase());if(!p)throw new Error(`irrigation-tile-card: group "${o.name}" references \`${d}\`, which is not one of this card's zones.`);return p.valve});return{name:o.name,icon:o.icon||"mdi:water-sync",zones:a,script:o.script||null,running:o.running||null}});this._config={name:e.name||"Irrigation",icon:e.icon||"mdi:sprinkler-variant",main:e.main||null,autoAdvance:e.auto_advance||null,reverse:e.reverse||null,queueEnable:e.queue_enable||null,multiplier:e.multiplier||null,repeat:e.repeat||null,skip:e.skip||null,showModes:e.show_modes!==!1,showQueue:e.show_queue!==!1,groups:s,zones:t},this._done=new Set,this._prevRunningKey=null,this._lastSignature=null,this.requestUpdate()}getCardSize(){return(this._config?.showQueue===!1?3:5)+(this._config?.groups?.length?1:0)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_state(e){return e?this._hass?.states?.[e]:void 0}_isOn(e){return this._state(e)?.state==="on"}_num(e,{duration:t=!1}={}){let n=this._state(e);if(!n)return null;let r=Number(n.state);return Number.isFinite(r)?t&&n.attributes?.unit_of_measurement==="min"?r*60:r:null}_model(){let e=this._config;if(!e||!this._hass)return null;let t=this._num(e.multiplier)??1,n=this._num(e.repeat)??0,r=this._isOn(e.reverse),s=this._isOn(e.autoAdvance),o=this._isOn(e.queueEnable),l=this._isOn(e.main),a=e.zones.map(u=>{let g=this._state(u.valve),x=this._num(u.duration,{duration:!0})??0,W=u.enabled?this._isOn(u.enabled):!0,M=g?.state==="on",Ne=!!g&&g.state!=="unavailable",fe=0,Z=0,I=0;if(M&&g?.last_changed){I=D(x*t,0,1/0);let De=new Date(g.last_changed).getTime();Z=D((this._now-De)/1e3,0,1/0),fe=D(I-Z,0,I)}return{...u,state:g,enabled:W,running:M,available:Ne,rawDuration:x,total:M?I:x*t,elapsed:M?Z:0,remaining:M?fe:x*t}}),c=a.find(u=>u.running)||null,d=this._state(e.main),p=l&&d?.last_changed?this._now-new Date(d.last_changed).getTime():0;l?c?(this._prevRunningKey&&this._prevRunningKey!==c.valve&&this._done.add(this._prevRunningKey),this._prevRunningKey=c.valve):this._prevRunningKey&&this._done.add(this._prevRunningKey):(this._done.size&&(this._done=new Set),this._prevRunningKey=null);let v=a.filter(u=>u.enabled),m=r?[...v].reverse():v,y=l&&!s&&(e.groups||[]).find(u=>u.running&&this._isOn(u.running))||null,w=y||c&&!s&&(e.groups||[]).find(u=>u.zones.includes(c.valve))||null,he=!!y&&l&&!c,Te=l&&!c&&!he&&!w&&p>tt,O=[],L=0,ue=null;if(w&&c){let u=w.zones.indexOf(c.valve);ue=u+1,O=w.zones.slice(u+1).map(g=>a.find(x=>x.valve===g)).filter(Boolean),L=O.reduce((g,x)=>g+x.total,0)}else if(c){let u=m.findIndex(g=>g.valve===c.valve);if(s&&u>=0&&(O=m.slice(u+1),L=O.reduce((g,x)=>g+x.total,0),n>0)){let g=m.reduce((x,W)=>x+W.total,0);L+=g*n}}let He=c?c.remaining:0,ge=m.reduce((u,g)=>u+g.total,0);return{zones:a,running:c,unmanaged:Te,mainElapsed:l?Math.max(0,p/1e3):0,queue:O,groups:e.groups||[],activeGroup:w,groupHoldsController:he,groupPosition:ue,groupSize:w?w.zones.length:0,autoAdvance:s,reverse:r,queueEnabled:o,mainOn:l,multiplier:t,repeat:n,enabledTotal:ge,remainingTotal:He+L,cycleTotal:ge,done:this._done}}_call(e,t,n,r={}){n&&this._hass.callService(e,t,{entity_id:n,...r})}_toggle(e,t){this._call(e,this._isOn(t)?"turn_off":"turn_on",t)}_onMaster(){this._toggle("switch",this._config.main)}_onZone(e){e.running?this._call("switch","turn_off",e.valve):this._call("switch","turn_on",e.valve)}_stop(){if(this._config.main)this._call("switch","turn_off",this._config.main);else for(let e of this._model()?.zones??[])e.running&&this._call("switch","turn_off",e.valve)}_skip(){this._call("button","press",this._config.skip)}_startGroup(e){e?.script&&this._hass.callService("script","turn_on",{entity_id:e.script})}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}render(){if(!this._config)return h``;if(!this._hass)return h`<ha-card><div class="pad">Loading…</div></ha-card>`;let e=this._model();if(!e)return h``;let t=!e.running&&this._config.main&&!this._state(this._config.main);return h`
      <ha-card class="card">
        <div class="pad">
          ${t?this._renderOffline():""}
          ${this._renderHeader(e)}
          ${this._renderHero(e)}
          ${this._renderGroups(e)}
          ${this._config.showQueue?this._renderQueue(e):""}
          ${this._config.showModes?this._renderModes(e):""}
        </div>
      </ha-card>
    `}_renderOffline(){return h`
      <div class="offline">
        <ha-icon icon="mdi:lan-disconnect"></ha-icon>
        <span>Controller unavailable</span>
      </div>
    `}_renderGroups(e){let t=e.groups||[];if(!t.length)return"";let n=e.mainOn||!!e.running;return h`
      <section class="groups">
        <div class="queue-head">
          <span class="queue-title">Groups</span>
        </div>
        <div class="group-row">
          ${t.map(r=>{let s=e.activeGroup?.name===r.name,o=r.zones.filter(d=>this._isOn(d)).length,l=!!r.script,a=l?n&&!s?"Stop the current run first":`Water ${r.zones.length} zones in sequence`:"No script configured for this group",c=!s&&(!l||n);return h`
              <button
                class="group ${s?"is-active":""}"
                data-tooltip=${a}
                aria-label=${`${r.name} \u2014 ${a}`}
                ?disabled=${c}
                @click=${()=>s?this._stop():this._startGroup(r)}
              >
                <ha-icon icon=${s?"mdi:stop":r.icon}></ha-icon>
                <span class="group-name">${r.name}</span>
                <span class="group-meta">
                  ${s?"stop":o?`${o}/${r.zones.length} on`:`${r.zones.length}`}
                </span>
              </button>
            `})}
        </div>
      </section>
    `}_renderHeader(e){let t=e.running?e.activeGroup?`Group: ${e.activeGroup.name}`:e.autoAdvance?"Cycle running":"Single zone":e.unmanaged?"Other zone active":e.mainOn?"Starting\u2026":"Idle";return h`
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

        ${this._config.main?h`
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
    `}_renderHero(e){if(e.running){let t=e.running,n=t.total>0?t.remaining/t.total:0,r=qe*(1-D(n,0,1)),s=new Date(this._now+t.remaining*1e3);return h`
        <section class="hero">
          <div class="ring-wrap">
            <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
              <circle class="ring-track" cx="60" cy="60" r=${de}></circle>
              <circle
                class="ring-progress"
                cx="60"
                cy="60"
                r=${de}
                style="stroke-dasharray:${qe};stroke-dashoffset:${r}"
              ></circle>
            </svg>
            <div class="ring-label">
              <span class="countdown">${pe(t.remaining)}</span>
              <span class="ring-cap">left</span>
            </div>
          </div>

          <div class="hero-info">
            <div class="hero-zone">
              <ha-icon icon=${t.icon}></ha-icon>
              <span>${t.name}</span>
              ${e.activeGroup?h`
                    <span class="group-pos" title=${e.activeGroup.name}>
                      ${e.groupPosition}/${e.groupSize}
                    </span>
                  `:""}
            </div>
            <div class="hero-row">
              <span class="muted">${V(t.total)}</span>
              <span class="sep">·</span>
              <span class="muted">ends ${nt(s)}</span>
            </div>
            <div class="hero-bar">
              <div class="hero-bar-fill" style="width:${D(n*100,0,100)}%"></div>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
              ${this._config.skip&&this._state(this._config.skip)&&e.queue.length?h`
                    <button class="ghost accent" @click=${this._skip}>
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                      <span>Skip</span>
                    </button>
                  `:""}
              ${e.queue.length?h`
                    <span class="queue-summary">
                      <ha-icon icon="mdi:timer-sand"></ha-icon>
                      ${V(e.remainingTotal)} total left
                    </span>
                  `:""}
            </div>
          </div>
        </section>
      `}return e.unmanaged?h`
        <section class="hero idle">
          <div class="idle-icon unmanaged">
            <ha-icon icon="mdi:sprinkler-variant"></ha-icon>
          </div>
          <div class="hero-info">
            <div class="hero-zone">
              <span>Zone not on this card</span>
            </div>
            <div class="hero-row">
              <span class="muted">Active for ${pe(e.mainElapsed)}</span>
            </div>
            <div class="hero-actions">
              <button class="ghost danger" @click=${this._stop}>
                <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                <span>Stop</span>
              </button>
            </div>
          </div>
        </section>
      `:h`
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
              ${this._numberOfEnabled(e)} zones · ${V(e.cycleTotal)} per cycle
            </span>
          </div>
        </div>
      </section>
    `}_numberOfEnabled(e){return e.zones.filter(t=>t.enabled).length}_renderQueue(e){let t=new Map;e.queue.forEach((r,s)=>t.set(r.valve,s+1));let n=e.running&&(e.autoAdvance||e.activeGroup);return h`
      <section class="queue">
        <div class="queue-head">
          <span class="queue-title">
            ${n?"Up next":"Zones"}
          </span>
          ${n&&e.queue.length?h`<span class="queue-count">${e.queue.length} queued</span>`:""}
        </div>

        <ul class="zone-list">
          ${e.zones.map(r=>this._renderZone(r,e,t))}
        </ul>
      </section>
    `}_renderZone(e,t,n){let r=n.get(e.valve)||0,s=r>0,o=t.done.has(e.valve)&&!e.running,l=!e.enabled&&!s&&!e.running,a=["zone",e.running?"running":"",o?"done":"",s?"queued":"",l?"excluded":"",e.available?"":"unavailable"].filter(Boolean).join(" "),c;e.running?c="running":o?c="done":r===1?c="next":r>1?c=rt(r):l?c="skipped":c="";let d=e.running?"mdi:play":o?"mdi:check":r===1?"mdi:skip-next-outline":r>1?"mdi:clock-outline":l?"mdi:minus-circle-outline":"mdi:circle-outline";return h`
      <li class=${a}>
        <button
          class="zone-main"
          @click=${()=>this._onZone(e)}
          aria-label=${e.running?`Stop ${e.name}`:`Run ${e.name}`}
        >
          <span class="zone-icon">
            <ha-icon icon=${d}></ha-icon>
          </span>
          <span class="zone-text">
            <span class="zone-name">${e.name}</span>
            ${c?h`<span class="zone-status ${r>1?"rank":""}">${c}</span>`:""}
          </span>
          ${e.running?h`<span class="zone-live">${pe(e.remaining)}</span>`:""}
        </button>

        <button
          class="zone-dur"
          @click=${()=>this._moreInfo(e.duration)}
          aria-label="Edit ${e.name} duration"
        >
          ${e.available?V(e.total):"\u2014"}
        </button>
      </li>
    `}_renderModes(e){let t=[];this._config.autoAdvance&&t.push(this._chip("mdi:skip-next-outline","Auto",e.autoAdvance,this._config.autoAdvance,`Auto-advance: ${e.autoAdvance?"on":"off"} \u2014 water the next zone on its own`)),this._config.reverse&&t.push(this._chip("mdi:swap-horizontal","Reverse",e.reverse,this._config.reverse,`Reverse order: ${e.reverse?"on":"off"} \u2014 water zones last to first`)),this._config.queueEnable&&t.push(this._chip("mdi:playlist-play","Queue",e.queueEnabled,this._config.queueEnable,`Queue: ${e.queueEnabled?"on":"off"} \u2014 run queued zones before the cycle`));let n=e.multiplier.toFixed(1);return h`
      <footer class="modes">
        <div class="chips">${t}</div>
        <div class="chips meta">
          ${this._config.multiplier?h`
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
          ${this._config.repeat?h`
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
    `}_chip(e,t,n,r,s){return h`
      <button
        class="chip ${n?"on":""}"
        data-tooltip=${s}
        @click=${()=>this._toggle("switch",r)}
        aria-pressed=${n?"true":"false"}
        aria-label=${s}
      >
        <ha-icon icon=${e}></ha-icon>
        <span>${t}</span>
      </button>
    `}};me(Q,"styles",Y`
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

    /* ------------------------------ groups ----------------------------- */

    .groups {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .group-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 11px 7px 9px;
      border: 1px solid color-mix(in srgb, var(--primary-color) 22%, transparent);
      border-radius: 10px;
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 8%, transparent);
      transition: background 0.2s, border-color 0.2s, opacity 0.2s;
      position: relative;
    }

    .group:hover:not(:disabled) {
      background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    }

    .group:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .group ha-icon {
      --mdc-icon-size: 15px;
      flex: none;
    }

    .group-name {
      white-space: nowrap;
    }

    .group-meta {
      padding: 1px 6px;
      border-radius: 6px;
      font-size: 10.5px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    }

    /* Running this group: make it the obvious way to stop. */
    .group.is-active {
      color: var(--error-color, #db4437);
      border-color: color-mix(in srgb, var(--error-color, #db4437) 30%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
    }

    .group:disabled {
      cursor: not-allowed;
      opacity: 0.45;
      border-color: var(--divider-color, rgba(0, 0, 0, 0.12));
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--secondary-text-color) 7%, transparent);
    }

    /* Reuse the chip tooltip, anchored above the button. */
    .group::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 0;
      z-index: 10;
      width: max-content;
      max-width: 210px;
      white-space: normal;
      text-align: left;
      padding: 6px 9px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.35;
      color: var(--primary-text-color);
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

    .group:hover::after,
    .group:focus-visible::after {
      opacity: 1;
      transform: translateY(0);
    }

    @media (hover: none) {
      .group::after {
        display: none;
      }
    }

    /* Position pill in the hero, e.g. "1/2" during a group run. */
    .group-pos {
      margin-left: auto;
      padding: 1px 6px;
      border-radius: 6px;
      font-size: 10.5px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      flex: none;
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
  `);customElements.define("irrigation-tile-card",Q);window.customCards=window.customCards||[];window.customCards.push({type:"irrigation-tile-card",name:"Irrigation Tile",description:"Single-tile ESPHome sprinkler controller: running zone, countdown, queue and per-zone durations.",preview:!0,documentationURL:"https://esphome.io/components/sprinkler/"});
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
