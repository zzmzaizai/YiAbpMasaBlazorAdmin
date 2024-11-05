/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const se = globalThis, ts = se.ShadowRoot && (se.ShadyCSS === void 0 || se.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, es = Symbol(), Cs = /* @__PURE__ */ new WeakMap();
let Ws = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== es) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (ts && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = Cs.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Cs.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const yi = (t) => new Ws(typeof t == "string" ? t : t + "", void 0, es), A = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, o, r) => s + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + t[r + 1], t[0]);
  return new Ws(i, t, es);
}, vi = (t, e) => {
  if (ts) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), o = se.litNonce;
    o !== void 0 && s.setAttribute("nonce", o), s.textContent = i.cssText, t.appendChild(s);
  }
}, $s = ts ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return yi(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: _i, defineProperty: xi, getOwnPropertyDescriptor: wi, getOwnPropertyNames: Ci, getOwnPropertySymbols: $i, getPrototypeOf: Ai } = Object, yt = globalThis, As = yt.trustedTypes, Ei = As ? As.emptyScript : "", ke = yt.reactiveElementPolyfillSupport, Wt = (t, e) => t, ne = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Ei : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, ss = (t, e) => !_i(t, e), Es = { attribute: !0, type: String, converter: ne, reflect: !1, hasChanged: ss };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), yt.litPropertyMetadata ?? (yt.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
class zt extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = Es) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.elementProperties.set(e, i), !i.noAccessor) {
      const s = Symbol(), o = this.getPropertyDescriptor(e, s, i);
      o !== void 0 && xi(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: o, set: r } = wi(this.prototype, e) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get() {
      return o == null ? void 0 : o.call(this);
    }, set(n) {
      const a = o == null ? void 0 : o.call(this);
      r.call(this, n), this.requestUpdate(e, a, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Es;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Wt("elementProperties"))) return;
    const e = Ai(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Wt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Wt("properties"))) {
      const i = this.properties, s = [...Ci(i), ...$i(i)];
      for (const o of s) this.createProperty(o, i[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [s, o] of i) this.elementProperties.set(s, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const o = this._$Eu(i, s);
      o !== void 0 && this._$Eh.set(o, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const o of s) i.unshift($s(o));
    } else e !== void 0 && i.push($s(e));
    return i;
  }
  static _$Eu(e, i) {
    const s = i.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((i) => this.enableUpdating = i), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((i) => i(this));
  }
  addController(e) {
    var i;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((i = e.hostConnected) == null || i.call(e));
  }
  removeController(e) {
    var i;
    (i = this._$EO) == null || i.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const s of i.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return vi(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostConnected) == null ? void 0 : s.call(i);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostDisconnected) == null ? void 0 : s.call(i);
    });
  }
  attributeChangedCallback(e, i, s) {
    this._$AK(e, s);
  }
  _$EC(e, i) {
    var r;
    const s = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, s);
    if (o !== void 0 && s.reflect === !0) {
      const n = (((r = s.converter) == null ? void 0 : r.toAttribute) !== void 0 ? s.converter : ne).toAttribute(i, s.type);
      this._$Em = e, n == null ? this.removeAttribute(o) : this.setAttribute(o, n), this._$Em = null;
    }
  }
  _$AK(e, i) {
    var r;
    const s = this.constructor, o = s._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const n = s.getPropertyOptions(o), a = typeof n.converter == "function" ? { fromAttribute: n.converter } : ((r = n.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? n.converter : ne;
      this._$Em = o, this[o] = a.fromAttribute(i, n.type), this._$Em = null;
    }
  }
  requestUpdate(e, i, s) {
    if (e !== void 0) {
      if (s ?? (s = this.constructor.getPropertyOptions(e)), !(s.hasChanged ?? ss)(this[e], i)) return;
      this.P(e, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$ET());
  }
  P(e, i, s) {
    this._$AL.has(e) || this._$AL.set(e, i), s.reflect === !0 && this._$Em !== e && (this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Set())).add(e);
  }
  async _$ET() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [r, n] of o) n.wrapped !== !0 || this._$AL.has(r) || this[r] === void 0 || this.P(r, this[r], n);
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), (s = this._$EO) == null || s.forEach((o) => {
        var r;
        return (r = o.hostUpdate) == null ? void 0 : r.call(o);
      }), this.update(i)) : this._$EU();
    } catch (o) {
      throw e = !1, this._$EU(), o;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var i;
    (i = this._$EO) == null || i.forEach((s) => {
      var o;
      return (o = s.hostUpdated) == null ? void 0 : o.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EU() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Ej && (this._$Ej = this._$Ej.forEach((i) => this._$EC(i, this[i]))), this._$EU();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
}
zt.elementStyles = [], zt.shadowRootOptions = { mode: "open" }, zt[Wt("elementProperties")] = /* @__PURE__ */ new Map(), zt[Wt("finalized")] = /* @__PURE__ */ new Map(), ke == null || ke({ ReactiveElement: zt }), (yt.reactiveElementVersions ?? (yt.reactiveElementVersions = [])).push("2.0.4");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yt = globalThis, ae = Yt.trustedTypes, Ss = ae ? ae.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Ys = "$lit$", gt = `lit$${Math.random().toFixed(9).slice(2)}$`, Xs = "?" + gt, Si = `<${Xs}>`, St = document, Kt = () => St.createComment(""), Vt = (t) => t === null || typeof t != "object" && typeof t != "function", is = Array.isArray, Oi = (t) => is(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", Te = `[ 	
\f\r]`, Ht = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Os = /-->/g, Ps = />/g, At = RegExp(`>|${Te}(?:([^\\s"'>=/]+)(${Te}*=${Te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ks = /'/g, Ts = /"/g, Ks = /^(?:script|style|textarea|title)$/i, Pi = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), _ = Pi(1), vt = Symbol.for("lit-noChange"), T = Symbol.for("lit-nothing"), zs = /* @__PURE__ */ new WeakMap(), Et = St.createTreeWalker(St, 129);
function Vs(t, e) {
  if (!is(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ss !== void 0 ? Ss.createHTML(e) : e;
}
const ki = (t, e) => {
  const i = t.length - 1, s = [];
  let o, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = Ht;
  for (let a = 0; a < i; a++) {
    const l = t[a];
    let c, d, h = -1, u = 0;
    for (; u < l.length && (n.lastIndex = u, d = n.exec(l), d !== null); ) u = n.lastIndex, n === Ht ? d[1] === "!--" ? n = Os : d[1] !== void 0 ? n = Ps : d[2] !== void 0 ? (Ks.test(d[2]) && (o = RegExp("</" + d[2], "g")), n = At) : d[3] !== void 0 && (n = At) : n === At ? d[0] === ">" ? (n = o ?? Ht, h = -1) : d[1] === void 0 ? h = -2 : (h = n.lastIndex - d[2].length, c = d[1], n = d[3] === void 0 ? At : d[3] === '"' ? Ts : ks) : n === Ts || n === ks ? n = At : n === Os || n === Ps ? n = Ht : (n = At, o = void 0);
    const p = n === At && t[a + 1].startsWith("/>") ? " " : "";
    r += n === Ht ? l + Si : h >= 0 ? (s.push(c), l.slice(0, h) + Ys + l.slice(h) + gt + p) : l + gt + (h === -2 ? a : p);
  }
  return [Vs(t, r + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class Gt {
  constructor({ strings: e, _$litType$: i }, s) {
    let o;
    this.parts = [];
    let r = 0, n = 0;
    const a = e.length - 1, l = this.parts, [c, d] = ki(e, i);
    if (this.el = Gt.createElement(c, s), Et.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (o = Et.nextNode()) !== null && l.length < a; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const h of o.getAttributeNames()) if (h.endsWith(Ys)) {
          const u = d[n++], p = o.getAttribute(h).split(gt), m = /([.?@])?(.*)/.exec(u);
          l.push({ type: 1, index: r, name: m[2], strings: p, ctor: m[1] === "." ? zi : m[1] === "?" ? Di : m[1] === "@" ? Ii : ye }), o.removeAttribute(h);
        } else h.startsWith(gt) && (l.push({ type: 6, index: r }), o.removeAttribute(h));
        if (Ks.test(o.tagName)) {
          const h = o.textContent.split(gt), u = h.length - 1;
          if (u > 0) {
            o.textContent = ae ? ae.emptyScript : "";
            for (let p = 0; p < u; p++) o.append(h[p], Kt()), Et.nextNode(), l.push({ type: 2, index: ++r });
            o.append(h[u], Kt());
          }
        }
      } else if (o.nodeType === 8) if (o.data === Xs) l.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = o.data.indexOf(gt, h + 1)) !== -1; ) l.push({ type: 7, index: r }), h += gt.length - 1;
      }
      r++;
    }
  }
  static createElement(e, i) {
    const s = St.createElement("template");
    return s.innerHTML = e, s;
  }
}
function Rt(t, e, i = t, s) {
  var n, a;
  if (e === vt) return e;
  let o = s !== void 0 ? (n = i._$Co) == null ? void 0 : n[s] : i._$Cl;
  const r = Vt(e) ? void 0 : e._$litDirective$;
  return (o == null ? void 0 : o.constructor) !== r && ((a = o == null ? void 0 : o._$AO) == null || a.call(o, !1), r === void 0 ? o = void 0 : (o = new r(t), o._$AT(t, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = o : i._$Cl = o), o !== void 0 && (e = Rt(t, o._$AS(t, e.values), o, s)), e;
}
class Ti {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: s } = this._$AD, o = ((e == null ? void 0 : e.creationScope) ?? St).importNode(i, !0);
    Et.currentNode = o;
    let r = Et.nextNode(), n = 0, a = 0, l = s[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let c;
        l.type === 2 ? c = new Jt(r, r.nextSibling, this, e) : l.type === 1 ? c = new l.ctor(r, l.name, l.strings, this, e) : l.type === 6 && (c = new Li(r, this, e)), this._$AV.push(c), l = s[++a];
      }
      n !== (l == null ? void 0 : l.index) && (r = Et.nextNode(), n++);
    }
    return Et.currentNode = St, o;
  }
  p(e) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, i), i += s.strings.length - 2) : s._$AI(e[i])), i++;
  }
}
class Jt {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, i, s, o) {
    this.type = 2, this._$AH = T, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = s, this.options = o, this._$Cv = (o == null ? void 0 : o.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = Rt(this, e, i), Vt(e) ? e === T || e == null || e === "" ? (this._$AH !== T && this._$AR(), this._$AH = T) : e !== this._$AH && e !== vt && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Oi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== T && Vt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(St.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var r;
    const { values: i, _$litType$: s } = e, o = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = Gt.createElement(Vs(s.h, s.h[0]), this.options)), s);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === o) this._$AH.p(i);
    else {
      const n = new Ti(o, this), a = n.u(this.options);
      n.p(i), this.T(a), this._$AH = n;
    }
  }
  _$AC(e) {
    let i = zs.get(e.strings);
    return i === void 0 && zs.set(e.strings, i = new Gt(e)), i;
  }
  k(e) {
    is(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, o = 0;
    for (const r of e) o === i.length ? i.push(s = new Jt(this.O(Kt()), this.O(Kt()), this, this.options)) : s = i[o], s._$AI(r), o++;
    o < i.length && (this._$AR(s && s._$AB.nextSibling, o), i.length = o);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); e && e !== this._$AB; ) {
      const o = e.nextSibling;
      e.remove(), e = o;
    }
  }
  setConnected(e) {
    var i;
    this._$AM === void 0 && (this._$Cv = e, (i = this._$AP) == null || i.call(this, e));
  }
}
class ye {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, s, o, r) {
    this.type = 1, this._$AH = T, this._$AN = void 0, this.element = e, this.name = i, this._$AM = o, this.options = r, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = T;
  }
  _$AI(e, i = this, s, o) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) e = Rt(this, e, i, 0), n = !Vt(e) || e !== this._$AH && e !== vt, n && (this._$AH = e);
    else {
      const a = e;
      let l, c;
      for (e = r[0], l = 0; l < r.length - 1; l++) c = Rt(this, a[s + l], i, l), c === vt && (c = this._$AH[l]), n || (n = !Vt(c) || c !== this._$AH[l]), c === T ? e = T : e !== T && (e += (c ?? "") + r[l + 1]), this._$AH[l] = c;
    }
    n && !o && this.j(e);
  }
  j(e) {
    e === T ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class zi extends ye {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === T ? void 0 : e;
  }
}
class Di extends ye {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== T);
  }
}
class Ii extends ye {
  constructor(e, i, s, o, r) {
    super(e, i, s, o, r), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = Rt(this, e, i, 0) ?? T) === vt) return;
    const s = this._$AH, o = e === T && s !== T || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, r = e !== T && (s === T || o);
    o && this.element.removeEventListener(this.name, this, s), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Li {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Rt(this, e);
  }
}
const ze = Yt.litHtmlPolyfillSupport;
ze == null || ze(Gt, Jt), (Yt.litHtmlVersions ?? (Yt.litHtmlVersions = [])).push("3.2.1");
const Ri = (t, e, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? e;
  let o = s._$litPart$;
  if (o === void 0) {
    const r = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = o = new Jt(e.insertBefore(Kt(), r), r, void 0, i ?? {});
  }
  return o._$AI(t), o;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let Dt = class extends zt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const e = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = e.firstChild), e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ri(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return vt;
  }
};
var Hs;
Dt._$litElement$ = !0, Dt.finalized = !0, (Hs = globalThis.litElementHydrateSupport) == null || Hs.call(globalThis, { LitElement: Dt });
const De = globalThis.litElementPolyfillSupport;
De == null || De({ LitElement: Dt });
(globalThis.litElementVersions ?? (globalThis.litElementVersions = [])).push("4.1.1");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const P = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Mi = { attribute: !0, type: String, converter: ne, reflect: !1, hasChanged: ss }, Ni = (t = Mi, e, i) => {
  const { kind: s, metadata: o } = i;
  let r = globalThis.litPropertyMetadata.get(o);
  if (r === void 0 && globalThis.litPropertyMetadata.set(o, r = /* @__PURE__ */ new Map()), r.set(i.name, t), s === "accessor") {
    const { name: n } = i;
    return { set(a) {
      const l = e.get.call(this);
      e.set.call(this, a), this.requestUpdate(n, l, t);
    }, init(a) {
      return a !== void 0 && this.P(n, void 0, t), a;
    } };
  }
  if (s === "setter") {
    const { name: n } = i;
    return function(a) {
      const l = this[n];
      e.call(this, a), this.requestUpdate(n, l, t);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function f(t) {
  return (e, i) => typeof i == "object" ? Ni(t, e, i) : ((s, o, r) => {
    const n = o.hasOwnProperty(r);
    return o.constructor.createProperty(r, n ? { ...s, wrapped: !0 } : s), n ? Object.getOwnPropertyDescriptor(o, r) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function os(t) {
  return f({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Bi = (t, e, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function G(t, e) {
  return (i, s, o) => {
    const r = (n) => {
      var a;
      return ((a = n.renderRoot) == null ? void 0 : a.querySelector(t)) ?? null;
    };
    return Bi(i, s, { get() {
      return r(this);
    } });
  };
}
var Ui = Object.defineProperty, Fi = Object.getOwnPropertyDescriptor, ji = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Fi(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Ui(e, i, o), o;
};
let Fe = class extends Dt {
  firstUpdated() {
    if (this.textContent) {
      const t = document.createElement("script");
      t.type = "text/javascript", t.textContent = this.textContent, this.textContent = null, this.appendChild(t);
    }
  }
  connectedCallback() {
    super.connectedCallback();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
  }
  render() {
    return _`<!--internal script-->`;
  }
};
Fe.styles = [A`:host {display: none;}`];
Fe = ji([
  P("e-script")
], Fe);
let Hi = 0;
const xs = class xs extends Dt {
  get _id() {
    return this.__id || (this.__id = `ewc_${++Hi}`), this.__id;
  }
  calcDir() {
    var e;
    return this.dir === "rtl" || ((e = this.parentElement) == null ? void 0 : e.dir) === "rtl" || window.document.dir === "rtl" || window.document.body.dir === "rtl" ? "rtl" : "ltr";
  }
  emit(e, i) {
    const s = new CustomEvent(e, { bubbles: !0, cancelable: !1, composed: !0, detail: {}, ...i });
    return this.dispatchEvent(s), s;
  }
  static define(e, i = this, s = {}) {
    if (!customElements.get(e)) {
      customElements.define(e, class extends i {
      }, s);
      return;
    }
  }
  constructor() {
    super(), Object.entries(this.constructor.dependencies).forEach(([e, i]) => {
      this.constructor.define(e, i);
    });
  }
};
xs.dependencies = {};
let O = xs;
const Wi = [
  { offset: 0, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", transform: "translate3d(0, 0, 0)" },
  { offset: 0.2, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", transform: "translate3d(0, 0, 0)" },
  { offset: 0.4, easing: "cubic-bezier(0.755, 0.05, 0.855, 0.06)", transform: "translate3d(0, -30px, 0) scaleY(1.1)" },
  { offset: 0.43, easing: "cubic-bezier(0.755, 0.05, 0.855, 0.06)", transform: "translate3d(0, -30px, 0) scaleY(1.1)" },
  { offset: 0.53, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", transform: "translate3d(0, 0, 0)" },
  { offset: 0.7, easing: "cubic-bezier(0.755, 0.05, 0.855, 0.06)", transform: "translate3d(0, -15px, 0) scaleY(1.05)" },
  {
    offset: 0.8,
    "transition-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
    transform: "translate3d(0, 0, 0) scaleY(0.95)"
  },
  { offset: 0.9, transform: "translate3d(0, -4px, 0) scaleY(1.02)" },
  { offset: 1, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", transform: "translate3d(0, 0, 0)" }
], Yi = [
  { offset: 0, opacity: "1" },
  { offset: 0.25, opacity: "0" },
  { offset: 0.5, opacity: "1" },
  { offset: 0.75, opacity: "0" },
  { offset: 1, opacity: "1" }
], Xi = [
  { offset: 0, transform: "translateX(0)" },
  { offset: 0.065, transform: "translateX(-6px) rotateY(-9deg)" },
  { offset: 0.185, transform: "translateX(5px) rotateY(7deg)" },
  { offset: 0.315, transform: "translateX(-3px) rotateY(-5deg)" },
  { offset: 0.435, transform: "translateX(2px) rotateY(3deg)" },
  { offset: 0.5, transform: "translateX(0)" }
], Ki = [
  { offset: 0, transform: "scale(1)" },
  { offset: 0.14, transform: "scale(1.3)" },
  { offset: 0.28, transform: "scale(1)" },
  { offset: 0.42, transform: "scale(1.3)" },
  { offset: 0.7, transform: "scale(1)" }
], Vi = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 0.111, transform: "translate3d(0, 0, 0)" },
  { offset: 0.222, transform: "skewX(-12.5deg) skewY(-12.5deg)" },
  { offset: 0.33299999999999996, transform: "skewX(6.25deg) skewY(6.25deg)" },
  { offset: 0.444, transform: "skewX(-3.125deg) skewY(-3.125deg)" },
  { offset: 0.555, transform: "skewX(1.5625deg) skewY(1.5625deg)" },
  { offset: 0.6659999999999999, transform: "skewX(-0.78125deg) skewY(-0.78125deg)" },
  { offset: 0.777, transform: "skewX(0.390625deg) skewY(0.390625deg)" },
  { offset: 0.888, transform: "skewX(-0.1953125deg) skewY(-0.1953125deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Gi = [
  { offset: 0, transform: "scale3d(1, 1, 1)" },
  { offset: 0.5, transform: "scale3d(1.05, 1.05, 1.05)" },
  { offset: 1, transform: "scale3d(1, 1, 1)" }
], qi = [
  { offset: 0, transform: "scale3d(1, 1, 1)" },
  { offset: 0.3, transform: "scale3d(1.25, 0.75, 1)" },
  { offset: 0.4, transform: "scale3d(0.75, 1.25, 1)" },
  { offset: 0.5, transform: "scale3d(1.15, 0.85, 1)" },
  { offset: 0.65, transform: "scale3d(0.95, 1.05, 1)" },
  { offset: 0.75, transform: "scale3d(1.05, 0.95, 1)" },
  { offset: 1, transform: "scale3d(1, 1, 1)" }
], Qi = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 0.1, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.2, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.3, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.4, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.5, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.6, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.7, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.8, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.9, transform: "translate3d(-10px, 0, 0)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Zi = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 0.1, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.2, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.3, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.4, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.5, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.6, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.7, transform: "translate3d(-10px, 0, 0)" },
  { offset: 0.8, transform: "translate3d(10px, 0, 0)" },
  { offset: 0.9, transform: "translate3d(-10px, 0, 0)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Ji = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 0.1, transform: "translate3d(0, -10px, 0)" },
  { offset: 0.2, transform: "translate3d(0, 10px, 0)" },
  { offset: 0.3, transform: "translate3d(0, -10px, 0)" },
  { offset: 0.4, transform: "translate3d(0, 10px, 0)" },
  { offset: 0.5, transform: "translate3d(0, -10px, 0)" },
  { offset: 0.6, transform: "translate3d(0, 10px, 0)" },
  { offset: 0.7, transform: "translate3d(0, -10px, 0)" },
  { offset: 0.8, transform: "translate3d(0, 10px, 0)" },
  { offset: 0.9, transform: "translate3d(0, -10px, 0)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], to = [
  { offset: 0.2, transform: "rotate3d(0, 0, 1, 15deg)" },
  { offset: 0.4, transform: "rotate3d(0, 0, 1, -10deg)" },
  { offset: 0.6, transform: "rotate3d(0, 0, 1, 5deg)" },
  { offset: 0.8, transform: "rotate3d(0, 0, 1, -5deg)" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 0deg)" }
], eo = [
  { offset: 0, transform: "scale3d(1, 1, 1)" },
  { offset: 0.1, transform: "scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.2, transform: "scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.3, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg)" },
  { offset: 0.4, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.5, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg)" },
  { offset: 0.6, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.7, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg)" },
  { offset: 0.8, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.9, transform: "scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg)" },
  { offset: 1, transform: "scale3d(1, 1, 1)" }
], so = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 0.15, transform: "translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg)" },
  { offset: 0.3, transform: "translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg)" },
  { offset: 0.45, transform: "translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.6, transform: "translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg)" },
  { offset: 0.75, transform: "translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], io = [
  { offset: 0, transform: "translateY(-1200px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], oo = [
  { offset: 0, transform: "translateX(-2000px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], ro = [
  { offset: 0, transform: "translateX(2000px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], no = [
  { offset: 0, transform: "translateY(1200px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], ao = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateY(700px) scale(0.7)", opacity: "0.7" }
], lo = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateX(-2000px) scale(0.7)", opacity: "0.7" }
], co = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateX(2000px) scale(0.7)", opacity: "0.7" }
], fo = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateY(-700px) scale(0.7)", opacity: "0.7" }
], ho = [
  { offset: 0, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" },
  { offset: 0, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.2, transform: "scale3d(1.1, 1.1, 1.1)" },
  { offset: 0.2, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.4, transform: "scale3d(0.9, 0.9, 0.9)" },
  { offset: 0.4, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.6, opacity: "1", transform: "scale3d(1.03, 1.03, 1.03)" },
  { offset: 0.6, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.8, transform: "scale3d(0.97, 0.97, 0.97)" },
  { offset: 0.8, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 1, opacity: "1", transform: "scale3d(1, 1, 1)" },
  { offset: 1, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" }
], po = [
  { offset: 0, opacity: "0", transform: "translate3d(0, -3000px, 0) scaleY(3)" },
  { offset: 0, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.6, opacity: "1", transform: "translate3d(0, 25px, 0) scaleY(0.9)" },
  { offset: 0.6, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.75, transform: "translate3d(0, -10px, 0) scaleY(0.95)" },
  { offset: 0.75, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.9, transform: "translate3d(0, 5px, 0) scaleY(0.985)" },
  { offset: 0.9, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" },
  { offset: 1, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" }
], uo = [
  { offset: 0, opacity: "0", transform: "translate3d(-3000px, 0, 0) scaleX(3)" },
  { offset: 0, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.6, opacity: "1", transform: "translate3d(25px, 0, 0) scaleX(1)" },
  { offset: 0.6, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.75, transform: "translate3d(-10px, 0, 0) scaleX(0.98)" },
  { offset: 0.75, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.9, transform: "translate3d(5px, 0, 0) scaleX(0.995)" },
  { offset: 0.9, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" },
  { offset: 1, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" }
], mo = [
  { offset: 0, opacity: "0", transform: "translate3d(3000px, 0, 0) scaleX(3)" },
  { offset: 0, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.6, opacity: "1", transform: "translate3d(-25px, 0, 0) scaleX(1)" },
  { offset: 0.6, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.75, transform: "translate3d(10px, 0, 0) scaleX(0.98)" },
  { offset: 0.75, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.9, transform: "translate3d(-5px, 0, 0) scaleX(0.995)" },
  { offset: 0.9, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" },
  { offset: 1, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" }
], go = [
  { offset: 0, opacity: "0", transform: "translate3d(0, 3000px, 0) scaleY(5)" },
  { offset: 0, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.6, opacity: "1", transform: "translate3d(0, -20px, 0) scaleY(0.9)" },
  { offset: 0.6, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.75, transform: "translate3d(0, 10px, 0) scaleY(0.95)" },
  { offset: 0.75, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 0.9, transform: "translate3d(0, -5px, 0) scaleY(0.985)" },
  { offset: 0.9, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" },
  { offset: 1, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" }
], bo = [
  { offset: 0.2, transform: "scale3d(0.9, 0.9, 0.9)" },
  { offset: 0.5, opacity: "1", transform: "scale3d(1.1, 1.1, 1.1)" },
  { offset: 0.55, opacity: "1", transform: "scale3d(1.1, 1.1, 1.1)" },
  { offset: 1, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" }
], yo = [
  { offset: 0.2, transform: "translate3d(0, 10px, 0) scaleY(0.985)" },
  { offset: 0.4, opacity: "1", transform: "translate3d(0, -20px, 0) scaleY(0.9)" },
  { offset: 0.45, opacity: "1", transform: "translate3d(0, -20px, 0) scaleY(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(0, 2000px, 0) scaleY(3)" }
], vo = [
  { offset: 0.2, opacity: "1", transform: "translate3d(20px, 0, 0) scaleX(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(-2000px, 0, 0) scaleX(2)" }
], _o = [
  { offset: 0.2, opacity: "1", transform: "translate3d(-20px, 0, 0) scaleX(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(2000px, 0, 0) scaleX(2)" }
], xo = [
  { offset: 0.2, transform: "translate3d(0, -10px, 0) scaleY(0.985)" },
  { offset: 0.4, opacity: "1", transform: "translate3d(0, 20px, 0) scaleY(0.9)" },
  { offset: 0.45, opacity: "1", transform: "translate3d(0, 20px, 0) scaleY(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(0, -2000px, 0) scaleY(3)" }
], wo = [
  { offset: 0, opacity: "0" },
  { offset: 1, opacity: "1" }
], Co = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, 100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], $o = [
  { offset: 0, opacity: "0", transform: "translate3d(100%, 100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Ao = [
  { offset: 0, opacity: "0", transform: "translate3d(0, -100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Eo = [
  { offset: 0, opacity: "0", transform: "translate3d(0, -2000px, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], So = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Oo = [
  { offset: 0, opacity: "0", transform: "translate3d(-2000px, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Po = [
  { offset: 0, opacity: "0", transform: "translate3d(100%, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ko = [
  { offset: 0, opacity: "0", transform: "translate3d(2000px, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], To = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, -100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], zo = [
  { offset: 0, opacity: "0", transform: "translate3d(100%, -100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Do = [
  { offset: 0, opacity: "0", transform: "translate3d(0, 100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Io = [
  { offset: 0, opacity: "0", transform: "translate3d(0, 2000px, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Lo = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0" }
], Ro = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(-100%, 100%, 0)" }
], Mo = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, 100%, 0)" }
], No = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, 100%, 0)" }
], Bo = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, 2000px, 0)" }
], Uo = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(-100%, 0, 0)" }
], Fo = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(-2000px, 0, 0)" }
], jo = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, 0, 0)" }
], Ho = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(2000px, 0, 0)" }
], Wo = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(-100%, -100%, 0)" }
], Yo = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, -100%, 0)" }
], Xo = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, -100%, 0)" }
], Ko = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, -2000px, 0)" }
], Vo = [
  {
    offset: 0,
    transform: "perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, -360deg)",
    easing: "ease-out"
  },
  {
    offset: 0.4,
    transform: `perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -190deg)`,
    easing: "ease-out"
  },
  {
    offset: 0.5,
    transform: `perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -170deg)`,
    easing: "ease-in"
  },
  {
    offset: 0.8,
    transform: `perspective(400px) scale3d(0.95, 0.95, 0.95) translate3d(0, 0, 0)
      rotate3d(0, 1, 0, 0deg)`,
    easing: "ease-in"
  },
  {
    offset: 1,
    transform: "perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg)",
    easing: "ease-in"
  }
], Go = [
  { offset: 0, transform: "perspective(400px) rotate3d(1, 0, 0, 90deg)", easing: "ease-in", opacity: "0" },
  { offset: 0.4, transform: "perspective(400px) rotate3d(1, 0, 0, -20deg)", easing: "ease-in" },
  { offset: 0.6, transform: "perspective(400px) rotate3d(1, 0, 0, 10deg)", opacity: "1" },
  { offset: 0.8, transform: "perspective(400px) rotate3d(1, 0, 0, -5deg)" },
  { offset: 1, transform: "perspective(400px)" }
], qo = [
  { offset: 0, transform: "perspective(400px) rotate3d(0, 1, 0, 90deg)", easing: "ease-in", opacity: "0" },
  { offset: 0.4, transform: "perspective(400px) rotate3d(0, 1, 0, -20deg)", easing: "ease-in" },
  { offset: 0.6, transform: "perspective(400px) rotate3d(0, 1, 0, 10deg)", opacity: "1" },
  { offset: 0.8, transform: "perspective(400px) rotate3d(0, 1, 0, -5deg)" },
  { offset: 1, transform: "perspective(400px)" }
], Qo = [
  { offset: 0, transform: "perspective(400px)" },
  { offset: 0.3, transform: "perspective(400px) rotate3d(1, 0, 0, -20deg)", opacity: "1" },
  { offset: 1, transform: "perspective(400px) rotate3d(1, 0, 0, 90deg)", opacity: "0" }
], Zo = [
  { offset: 0, transform: "perspective(400px)" },
  { offset: 0.3, transform: "perspective(400px) rotate3d(0, 1, 0, -15deg)", opacity: "1" },
  { offset: 1, transform: "perspective(400px) rotate3d(0, 1, 0, 90deg)", opacity: "0" }
], Jo = [
  { offset: 0, transform: "translate3d(-100%, 0, 0) skewX(30deg)", opacity: "0" },
  { offset: 0.6, transform: "skewX(-20deg)", opacity: "1" },
  { offset: 0.8, transform: "skewX(5deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], tr = [
  { offset: 0, transform: "translate3d(100%, 0, 0) skewX(-30deg)", opacity: "0" },
  { offset: 0.6, transform: "skewX(20deg)", opacity: "1" },
  { offset: 0.8, transform: "skewX(-5deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], er = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "translate3d(-100%, 0, 0) skewX(-30deg)", opacity: "0" }
], sr = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "translate3d(100%, 0, 0) skewX(30deg)", opacity: "0" }
], ir = [
  { offset: 0, transform: "rotate3d(0, 0, 1, -200deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], or = [
  { offset: 0, transform: "rotate3d(0, 0, 1, -45deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], rr = [
  { offset: 0, transform: "rotate3d(0, 0, 1, 45deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], nr = [
  { offset: 0, transform: "rotate3d(0, 0, 1, 45deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], ar = [
  { offset: 0, transform: "rotate3d(0, 0, 1, -90deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], lr = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 200deg)", opacity: "0" }
], cr = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 45deg)", opacity: "0" }
], dr = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, -45deg)", opacity: "0" }
], fr = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, -45deg)", opacity: "0" }
], hr = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 90deg)", opacity: "0" }
], pr = [
  { offset: 0, transform: "translate3d(0, -100%, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], ur = [
  { offset: 0, transform: "translate3d(-100%, 0, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], mr = [
  { offset: 0, transform: "translate3d(100%, 0, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], gr = [
  { offset: 0, transform: "translate3d(0, 100%, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], br = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(0, 100%, 0)" }
], yr = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(-100%, 0, 0)" }
], vr = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(100%, 0, 0)" }
], _r = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(0, -100%, 0)" }
], xr = [
  { offset: 0, easing: "ease-in-out" },
  { offset: 0.2, transform: "rotate3d(0, 0, 1, 80deg)", easing: "ease-in-out" },
  { offset: 0.4, transform: "rotate3d(0, 0, 1, 60deg)", easing: "ease-in-out", opacity: "1" },
  { offset: 0.6, transform: "rotate3d(0, 0, 1, 80deg)", easing: "ease-in-out" },
  { offset: 0.8, transform: "rotate3d(0, 0, 1, 60deg)", easing: "ease-in-out", opacity: "1" },
  { offset: 1, transform: "translate3d(0, 700px, 0)", opacity: "0" }
], wr = [
  { offset: 0, opacity: "0", transform: "scale(0.1) rotate(30deg)", "transform-origin": "center bottom" },
  { offset: 0.5, transform: "rotate(-10deg)" },
  { offset: 0.7, transform: "rotate(3deg)" },
  { offset: 1, opacity: "1", transform: "scale(1)" }
], Cr = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], $r = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg)" }
], Ar = [
  { offset: 0, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" },
  { offset: 0.5, opacity: "1" }
], Er = [
  {
    offset: 0,
    opacity: "0",
    transform: "scale3d(0.1, 0.1, 0.1) translate3d(0, -1000px, 0)",
    easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)"
  },
  {
    offset: 0.6,
    opacity: "1",
    transform: "scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0)",
    easing: "cubic-bezier(0.175, 0.885, 0.32, 1)"
  }
], Sr = [
  {
    offset: 0,
    opacity: "0",
    transform: "scale3d(0.1, 0.1, 0.1) translate3d(-1000px, 0, 0)",
    easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)"
  },
  {
    offset: 0.6,
    opacity: "1",
    transform: "scale3d(0.475, 0.475, 0.475) translate3d(10px, 0, 0)",
    easing: "cubic-bezier(0.175, 0.885, 0.32, 1)"
  }
], Or = [
  {
    offset: 0,
    opacity: "0",
    transform: "scale3d(0.1, 0.1, 0.1) translate3d(1000px, 0, 0)",
    easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)"
  },
  {
    offset: 0.6,
    opacity: "1",
    transform: "scale3d(0.475, 0.475, 0.475) translate3d(-10px, 0, 0)",
    easing: "cubic-bezier(0.175, 0.885, 0.32, 1)"
  }
], Pr = [
  {
    offset: 0,
    opacity: "0",
    transform: "scale3d(0.1, 0.1, 0.1) translate3d(0, 1000px, 0)",
    easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)"
  },
  {
    offset: 0.6,
    opacity: "1",
    transform: "scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0)",
    easing: "cubic-bezier(0.175, 0.885, 0.32, 1)"
  }
], kr = [
  { offset: 0, opacity: "1" },
  { offset: 0.5, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" },
  { offset: 1, opacity: "0" }
], Tr = [
  {
    offset: 0.4,
    opacity: "1",
    transform: "scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0)",
    easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)"
  },
  {
    offset: 1,
    opacity: "0",
    transform: "scale3d(0.1, 0.1, 0.1) translate3d(0, 2000px, 0)",
    easing: "cubic-bezier(0.175, 0.885, 0.32, 1)"
  }
], zr = [
  { offset: 0.4, opacity: "1", transform: "scale3d(0.475, 0.475, 0.475) translate3d(42px, 0, 0)" },
  { offset: 1, opacity: "0", transform: "scale(0.1) translate3d(-2000px, 0, 0)" }
], Dr = [
  { offset: 0.4, opacity: "1", transform: "scale3d(0.475, 0.475, 0.475) translate3d(-42px, 0, 0)" },
  { offset: 1, opacity: "0", transform: "scale(0.1) translate3d(2000px, 0, 0)" }
], Ir = [
  {
    offset: 0.4,
    opacity: "1",
    transform: "scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0)",
    easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)"
  },
  {
    offset: 1,
    opacity: "0",
    transform: "scale3d(0.1, 0.1, 0.1) translate3d(0, -2000px, 0)",
    easing: "cubic-bezier(0.175, 0.885, 0.32, 1)"
  }
], rs = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  easeInSine: "cubic-bezier(0.47, 0, 0.745, 0.715)",
  easeOutSine: "cubic-bezier(0.39, 0.575, 0.565, 1)",
  easeInOutSine: "cubic-bezier(0.445, 0.05, 0.55, 0.95)",
  easeInQuad: "cubic-bezier(0.55, 0.085, 0.68, 0.53)",
  easeOutQuad: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  easeInOutQuad: "cubic-bezier(0.455, 0.03, 0.515, 0.955)",
  easeInCubic: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
  easeOutCubic: "cubic-bezier(0.215, 0.61, 0.355, 1)",
  easeInOutCubic: "cubic-bezier(0.645, 0.045, 0.355, 1)",
  easeInQuart: "cubic-bezier(0.895, 0.03, 0.685, 0.22)",
  easeOutQuart: "cubic-bezier(0.165, 0.84, 0.44, 1)",
  easeInOutQuart: "cubic-bezier(0.77, 0, 0.175, 1)",
  easeInQuint: "cubic-bezier(0.755, 0.05, 0.855, 0.06)",
  easeOutQuint: "cubic-bezier(0.23, 1, 0.32, 1)",
  easeInOutQuint: "cubic-bezier(0.86, 0, 0.07, 1)",
  easeInExpo: "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
  easeOutExpo: "cubic-bezier(0.19, 1, 0.22, 1)",
  easeInOutExpo: "cubic-bezier(1, 0, 0, 1)",
  easeInCirc: "cubic-bezier(0.6, 0.04, 0.98, 0.335)",
  easeOutCirc: "cubic-bezier(0.075, 0.82, 0.165, 1)",
  easeInOutCirc: "cubic-bezier(0.785, 0.135, 0.15, 0.86)",
  easeInBack: "cubic-bezier(0.6, -0.28, 0.735, 0.045)",
  easeOutBack: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  easeInOutBack: "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
}, ns = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  backInDown: io,
  backInLeft: oo,
  backInRight: ro,
  backInUp: no,
  backOutDown: ao,
  backOutLeft: lo,
  backOutRight: co,
  backOutUp: fo,
  bounce: Wi,
  bounceIn: ho,
  bounceInDown: po,
  bounceInLeft: uo,
  bounceInRight: mo,
  bounceInUp: go,
  bounceOut: bo,
  bounceOutDown: yo,
  bounceOutLeft: vo,
  bounceOutRight: _o,
  bounceOutUp: xo,
  easings: rs,
  fadeIn: wo,
  fadeInBottomLeft: Co,
  fadeInBottomRight: $o,
  fadeInDown: Ao,
  fadeInDownBig: Eo,
  fadeInLeft: So,
  fadeInLeftBig: Oo,
  fadeInRight: Po,
  fadeInRightBig: ko,
  fadeInTopLeft: To,
  fadeInTopRight: zo,
  fadeInUp: Do,
  fadeInUpBig: Io,
  fadeOut: Lo,
  fadeOutBottomLeft: Ro,
  fadeOutBottomRight: Mo,
  fadeOutDown: No,
  fadeOutDownBig: Bo,
  fadeOutLeft: Uo,
  fadeOutLeftBig: Fo,
  fadeOutRight: jo,
  fadeOutRightBig: Ho,
  fadeOutTopLeft: Wo,
  fadeOutTopRight: Yo,
  fadeOutUp: Xo,
  fadeOutUpBig: Ko,
  flash: Yi,
  flip: Vo,
  flipInX: Go,
  flipInY: qo,
  flipOutX: Qo,
  flipOutY: Zo,
  headShake: Xi,
  heartBeat: Ki,
  hinge: xr,
  jackInTheBox: wr,
  jello: Vi,
  lightSpeedInLeft: Jo,
  lightSpeedInRight: tr,
  lightSpeedOutLeft: er,
  lightSpeedOutRight: sr,
  pulse: Gi,
  rollIn: Cr,
  rollOut: $r,
  rotateIn: ir,
  rotateInDownLeft: or,
  rotateInDownRight: rr,
  rotateInUpLeft: nr,
  rotateInUpRight: ar,
  rotateOut: lr,
  rotateOutDownLeft: cr,
  rotateOutDownRight: dr,
  rotateOutUpLeft: fr,
  rotateOutUpRight: hr,
  rubberBand: qi,
  shake: Qi,
  shakeX: Zi,
  shakeY: Ji,
  slideInDown: pr,
  slideInLeft: ur,
  slideInRight: mr,
  slideInUp: gr,
  slideOutDown: br,
  slideOutLeft: yr,
  slideOutRight: vr,
  slideOutUp: _r,
  swing: to,
  tada: eo,
  wobble: so,
  zoomIn: Ar,
  zoomInDown: Er,
  zoomInLeft: Sr,
  zoomInRight: Or,
  zoomInUp: Pr,
  zoomOut: kr,
  zoomOutDown: Tr,
  zoomOutLeft: zr,
  zoomOutRight: Dr,
  zoomOutUp: Ir
}, Symbol.toStringTag, { value: "Module" }));
var Lr = Object.defineProperty, Rr = Object.getOwnPropertyDescriptor, nt = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Rr(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Lr(e, i, o), o;
};
let Q = class extends O {
  constructor() {
    super(...arguments), this.event = "click", this.effect = !1, this.stopPropagation = !1, this.mergeProps = (t, e) => {
      if (e)
        for (let i in e) {
          if (i == this.stateProp)
            continue;
          let s = i.toLowerCase();
          s != "id" && s != "name" && (t[i] = e[i]);
        }
    }, this.updateState = () => {
      if (this._target) {
        let t = this.stateProp;
        this._target[t] == !0 ? (this._target[t] = !1, this.mergeProps(this._target, this.restored)) : (this._target[t] = !0, this.mergeProps(this._target, this.effected));
      }
    }, this.handleToggle = (t) => {
      this.stopPropagation && t.stopPropagation(), this._animation && this._animation.play(), this.updateState();
    }, this.handleMouseleave = (t) => {
      let e = this.stateProp;
      t.target[e] == !0 && (t.target[e] = !1, this.mergeProps(t.target, this.restored));
    };
  }
  get stateProp() {
    return this.effectProp ?? "blazortoggled";
  }
  connectedCallback() {
    super.connectedCallback(), this._target = null, this._trigger = null;
  }
  disconnectedCallback() {
    var t, e;
    super.disconnectedCallback(), (t = this._trigger) == null || t.removeEventListener(this.event, this.handleToggle), (e = this._animation) == null || e.cancel(), this._target && this._target.hasAttribute("leave-restore") && this._target.removeEventListener("mouseleave", this.handleMouseleave);
  }
  firstUpdated() {
    if (!this.renderRoot || this.renderRoot.childElementCount == 0)
      return;
    const t = this.renderRoot.firstElementChild;
    if (this._trigger = t.assignedElements()[0], this.targetId) {
      const e = document.getElementById(this.targetId);
      if (e)
        this._target = e;
      else
        return;
    } else {
      const i = this.renderRoot.lastElementChild.assignedElements();
      this._target = (i == null ? void 0 : i.length) > 0 ? i[0] : this._trigger;
    }
    if (this.anchorProp && this._target && this._target != this._trigger && (this._target[this.anchorProp] = this._trigger, this._target.hasAttribute("leave-restore") && this._target.addEventListener("mouseleave", this.handleMouseleave)), this._trigger.addEventListener(this.event, this.handleToggle), this.animation) {
      const e = ns[this.animation];
      e && (this._animation = this._trigger.animate(e, {
        delay: 0,
        direction: "normal",
        duration: 500,
        easing: "linear",
        endDelay: 0,
        fill: "auto",
        iterationStart: 0,
        iterations: 1,
        playbackRate: 1
      }), this._animation.pause());
    }
    this.effect && (this._target[this.stateProp] = !0, this.mergeProps(this._target, this.effected));
  }
  render() {
    return _`<slot></slot><slot name="target"></slot>`;
  }
};
Q.styles = [A`:host{display:contents}`];
nt([
  f({ type: String })
], Q.prototype, "event", 2);
nt([
  f({ type: String, attribute: "target-id" })
], Q.prototype, "targetId", 2);
nt([
  f({ type: String, attribute: "effect-prop" })
], Q.prototype, "effectProp", 2);
nt([
  f({ type: String, attribute: "anchor-prop" })
], Q.prototype, "anchorProp", 2);
nt([
  f({ type: Boolean })
], Q.prototype, "effect", 2);
nt([
  f({ type: Object })
], Q.prototype, "effected", 2);
nt([
  f({ type: Object })
], Q.prototype, "restored", 2);
nt([
  f({ type: String })
], Q.prototype, "animation", 2);
nt([
  f({ type: Boolean, attribute: "stop-propagation" })
], Q.prototype, "stopPropagation", 2);
Q = nt([
  P("e-toggle")
], Q);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const as = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 }, ls = (t) => (...e) => ({ _$litDirective$: t, values: e });
let cs = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, i, s) {
    this._$Ct = e, this._$AM = i, this._$Ci = s;
  }
  _$AS(e, i) {
    return this.update(e, i);
  }
  update(e, i) {
    return this.render(...i);
  }
};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Gs = "important", Mr = " !" + Gs, Ds = ls(class extends cs {
  constructor(t) {
    var e;
    if (super(t), t.type !== as.ATTRIBUTE || t.name !== "style" || ((e = t.strings) == null ? void 0 : e.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return Object.keys(t).reduce((e, i) => {
      const s = t[i];
      return s == null ? e : e + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(t, [e]) {
    const { style: i } = t.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const s of this.ft) e[s] == null && (this.ft.delete(s), s.includes("-") ? i.removeProperty(s) : i[s] = null);
    for (const s in e) {
      const o = e[s];
      if (o != null) {
        this.ft.add(s);
        const r = typeof o == "string" && o.endsWith(Mr);
        s.includes("-") || r ? i.setProperty(s, r ? o.slice(0, -11) : o, r ? Gs : "") : i[s] = o;
      }
    }
    return vt;
  }
});
function j(t, e) {
  const i = {
    waitUntilFirstUpdate: !1,
    ...e
  };
  return (s, o) => {
    const { update: r } = s, n = Array.isArray(t) ? t : [t];
    s.update = function(a) {
      n.forEach((l) => {
        const c = l;
        if (a.has(c)) {
          const d = a.get(c), h = this[c];
          d !== h && (!i.waitUntilFirstUpdate || this.hasUpdated) && this[o](d, h);
        }
      }), r.call(this, a);
    };
  };
}
var Nr = Object.defineProperty, Br = Object.getOwnPropertyDescriptor, q = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Br(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Nr(e, i, o), o;
};
function Ie(t, e) {
  var i = t.replace(/[^0-9A-Fa-f]/g, "");
  i.length === 3 && (i = i[0] + i[0] + i[1] + i[1] + i[2] + i[2]), i = (i + "FFFFFF").substring(1, 7);
  const s = parseInt(t.substring(1, 3), 16), o = parseInt(t.substring(3, 5), 16), r = parseInt(t.substring(5, 7), 16), n = e < 0 || e > 1 ? 0 : e;
  return `rgba(${s}, ${o}, ${r}, ${n})`;
}
let F = class extends O {
  constructor() {
    super(...arguments), this.open = !1, this.zIndex = 9900, this.opacity = 1, this.alignment = "center", this.justification = "center", this.backgroundColor = "#FFFFFF", this.handleTransitionend = (t) => {
      this.open || (t.target.style.display = "none");
    };
  }
  handleOpenChange() {
    const t = this.shadowRoot.firstElementChild;
    this.open ? (t.style.backgroundColor = Ie(this.backgroundColor, this.opacity), t.style.display = "flex") : t.style.backgroundColor = Ie(this.backgroundColor, 0), t.style.display = this.open ? "flex" : "none", this.emit("change", {
      detail: {
        open: this.open
      }
    });
  }
  render() {
    return _`
        <div style="${Ds({
      inset: 0,
      pointerEvents: `${this.preventEvent ? "none" : "auto"}`,
      width: "100%",
      height: "100%",
      zIndex: `${this.zIndex}`,
      display: `${this.open ? "flex" : "none"}`,
      cursor: `${this.transparent ? "auto" : "default"}`,
      position: `${this.fullScreen ? "fixed" : "absolute"}`,
      overflow: `${this.preventScroll ? "hidden" : "hidden auto"}`,
      backgroundColor: `${Ie(this.backgroundColor, this.opacity)}`,
      transition: "opacity 1s ease-in-out"
    })}"
            @transitionend=${this.handleTransitionend}>
            <div style="${Ds({ display: "flex", alignItems: this.alignment, justifyContent: this.justification, width: "100%", height: "100%" })}">
                <slot></slot>
            </div>
        </div>`;
  }
};
F.styles = [A`:host{display:contents}`];
q([
  f({ type: Boolean, reflect: !0 })
], F.prototype, "open", 2);
q([
  f({ type: Boolean, attribute: "prevent-event" })
], F.prototype, "preventEvent", 2);
q([
  f({ type: Boolean, attribute: "prevent-scroll" })
], F.prototype, "preventScroll", 2);
q([
  f({ type: Boolean, attribute: "full-screen" })
], F.prototype, "fullScreen", 2);
q([
  f({ type: Number, attribute: "z-index" })
], F.prototype, "zIndex", 2);
q([
  f({ type: Number })
], F.prototype, "opacity", 2);
q([
  f({ type: Boolean })
], F.prototype, "transparent", 2);
q([
  f({ type: Boolean })
], F.prototype, "dismissable", 2);
q([
  f()
], F.prototype, "alignment", 2);
q([
  f()
], F.prototype, "justification", 2);
q([
  f({ type: String, attribute: "background-color" })
], F.prototype, "backgroundColor", 2);
q([
  j("open", { waitUntilFirstUpdate: !0 })
], F.prototype, "handleOpenChange", 1);
F = q([
  P("e-overlay")
], F);
const B = typeof document > "u", $ = {
  get userAgent() {
    return B ? "" : navigator.userAgent;
  },
  get touch() {
    return B ? !1 : "ontouchstart" in window || navigator.maxTouchPoints > 0;
  },
  get chrome() {
    return B ? !1 : /(Chrome|CriOS)/.test($.userAgent);
  },
  get firefox() {
    return B ? !1 : /Firefox/.test($.userAgent);
  },
  get safari() {
    return B ? !1 : !$.chrome && /(Version|PhantomJS)\/(\d+\.\d+).*Safari/.test($.userAgent);
  },
  get webkit() {
    return B ? !1 : /webkit/.test($.userAgent);
  },
  get windows() {
    return B ? !1 : navigator.platform.indexOf("Win") !== -1;
  },
  get macOS() {
    return B ? !1 : !!navigator.userAgent.match(/Macintosh|Mac OS X/i);
  },
  get iOS() {
    return B ? !1 : !!navigator.platform.match(/iPhone|iPad|iPod/) || !!($.userAgent.match(/Mac/) && "ontouchend" in document);
  },
  get android() {
    return B ? !1 : !$.windows && /Android/.test($.userAgent);
  },
  get androidPhone() {
    return B ? !1 : $.android && /(?=android)(?=.*mobile)/i.test($.userAgent);
  },
  get ipad() {
    return B ? !1 : /ipad/i.test($.userAgent) || /Macintosh/i.test($.userAgent) && "ontouchend" in document;
  }
};
let Le, Re, mt;
const ds = () => {
  if (B || !$.windows)
    return !1;
  if (Le === void 0) {
    const t = $.userAgent.match(/Windows NT (\d+).(\d)/);
    Le = t ? parseFloat(t[1]) : 0;
  }
  return Le >= 8;
}, Ur = () => {
  if (B || !$.webkit)
    return !1;
  if (Re === void 0) {
    const t = $.userAgent.match(/(webkit)[ /]([\w.]+)/);
    Re = t ? parseFloat(t[1]) : 0;
  }
  return Re >= 537.1;
}, qs = () => {
  if (B)
    return !1;
  if (mt === void 0) {
    if ($.ipad) {
      mt = !0;
      return;
    }
    if ($.touch) {
      if (ds()) {
        mt = !0;
        return;
      }
      if ($.chrome && $.android) {
        mt = !/Mobile Safari\/[.0-9]+/.test($.userAgent);
        return;
      }
      let t = window.devicePixelRatio ? window.devicePixelRatio : 1;
      $.android && Ur() && (t = 1), mt = Math.min(window.screen.width / t, window.screen.height / t) >= 600;
      return;
    }
    mt = $.userAgent.indexOf("Touch") !== -1 || $.android && !$.androidPhone;
  }
}, fs = () => (qs(), ($.touch || ds()) && mt), Qs = () => (qs(), $.touch && !mt), Zs = () => B ? !1 : !fs() && !Qs() || ds(), Fr = () => fs() && Zs(), jr = {
  BACKSPACE: 8,
  TAB: 9,
  ENTER: 13,
  SHIFT: 16,
  CONTROL: 17,
  ALT: 18,
  BREAK: 19,
  CAPS_LOCK: 20,
  ESCAPE: 27,
  SPACE: 32,
  PAGE_UP: 33,
  PAGE_DOWN: 34,
  END: 35,
  HOME: 36,
  ARROW_LEFT: 37,
  ARROW_UP: 38,
  ARROW_RIGHT: 39,
  ARROW_DOWN: 40,
  PRINT: 44,
  INSERT: 45,
  DELETE: 46,
  DIGIT_0: 48,
  DIGIT_1: 49,
  DIGIT_2: 50,
  DIGIT_3: 51,
  DIGIT_4: 52,
  DIGIT_5: 53,
  DIGIT_6: 54,
  DIGIT_7: 55,
  DIGIT_8: 56,
  DIGIT_9: 57,
  A: 65,
  B: 66,
  C: 67,
  D: 68,
  E: 69,
  F: 70,
  G: 71,
  H: 72,
  I: 73,
  J: 74,
  K: 75,
  L: 76,
  M: 77,
  N: 78,
  O: 79,
  P: 80,
  Q: 81,
  R: 82,
  S: 83,
  T: 84,
  U: 85,
  V: 86,
  W: 87,
  X: 88,
  Y: 89,
  Z: 90,
  WINDOWS: 91,
  CONTEXT_MENU: 93,
  TURN_OFF: 94,
  SLEEP: 95,
  NUMPAD_0: 96,
  NUMPAD_1: 97,
  NUMPAD_2: 98,
  NUMPAD_3: 99,
  NUMPAD_4: 100,
  NUMPAD_5: 101,
  NUMPAD_6: 102,
  NUMPAD_7: 103,
  NUMPAD_8: 104,
  NUMPAD_9: 105,
  NUMPAD_ASTERISK: 106,
  NUMPAD_PLUS: 107,
  NUMPAD_MINUS: 109,
  NUMPAD_COMMA: 110,
  NUMPAD_SLASH: 111,
  F1: 112,
  F2: 113,
  F3: 114,
  F4: 115,
  F5: 116,
  F6: 117,
  F7: 118,
  F8: 119,
  F9: 120,
  F10: 121,
  F11: 122,
  F12: 123,
  NUM_LOCK: 144,
  SCROLL_LOCK: 145,
  COLON: 186,
  PLUS: 187,
  COMMA: 188,
  SLASH: 189,
  DOT: 190,
  PIPE: 191,
  SEMICOLON: 192,
  MINUS: 219,
  GREAT_ACCENT: 220,
  EQUALS: 221,
  SINGLE_QUOTE: 222,
  BACKSLASH: 226
}, Hr = (t) => (t.key ? t.key === "Tab" : t.keyCode === jr.TAB) && !Wr(t), Wr = (t) => t.shiftKey || t.altKey || Yr(t), Yr = (t) => !!(t.metaKey || t.ctrlKey);
var Xr = Object.defineProperty, Kr = Object.getOwnPropertyDescriptor, $t = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Kr(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Xr(e, i, o), o;
};
let ot = class extends O {
  constructor() {
    super(...arguments), this.size = "M", this.active = !1, this.delay = 1e3, this.textPlacement = "Bottom", this._isBusy = !1, this.handleKeydown = (t) => {
      this._isBusy && (t.stopImmediatePropagation(), Hr(t) && (this.focusForward = !0, this.shadowRoot.querySelector("[data-focus-redirect]").focus(), this.focusForward = !1));
    }, this.handleKeyuo = (t) => {
      this._isBusy && t.stopImmediatePropagation();
    };
  }
  /**
   * Moves the focus to busy area when coming with SHIFT + TAB
   */
  _redirectFocus(t) {
    this.focusForward || (t.preventDefault(), this.shadowRoot.querySelector(".e-busy-area").focus());
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("keydown", this.handleKeydown, { capture: !0 }), this.addEventListener("keyup", this.handleKeyuo, { capture: !0 }), Zs() && this.setAttribute("desktop", "");
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._busyTimeoutId && (clearTimeout(this._busyTimeoutId), delete this._busyTimeoutId), this.removeEventListener("keydown", this.handleKeydown, !0), this.removeEventListener("keyup", this.handleKeyuo, !0);
  }
  handleActiveChange() {
    this.active ? (this._busyTimeoutId && (clearTimeout(this._busyTimeoutId), delete this._busyTimeoutId), this._isBusy = !1) : !this._isBusy && !this._busyTimeoutId && (this._busyTimeoutId = setTimeout(() => {
      delete this._busyTimeoutId, this._isBusy = !0;
    }, Math.max(0, this.delay)));
  }
  render() {
    return _`
        <div class="e-busy-root">
         ${this._isBusy ? "" : _` <div class="e-busy-area" tabindex="0" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuetext="Busy">
                ${this.textPlacement === "Top" ? _`<span class="e-busy-text">${this.text}</span>` : ""}
                <div class="e-busy-circles-wrapper">
                    <div class="e-busy-circle circle-animation-0"></div>
                    <div class="e-busy-circle circle-animation-1"></div>
                    <div class="e-busy-circle circle-animation-2"></div>
                </div>
                ${this.textPlacement === "Bottom" ? _`<span class="e-busy-text">${this.text}</span>` : ""}
            </div>`}
            <slot></slot>
            <span data-focus-redirect tabindex="0" @focusin="${this._redirectFocus}"></span>
        </div>`;
  }
};
ot.styles = [A`
    :host{
	    --m-busy_color:#0064d9;
        --m-busy_focus_outline:0.125rem solid #0032a5;
        --m-busy_block_layer:color-mix(in oklch, transparent, #000 20%);
    }
    .theme--dark :host,:host .theme--dark {
	    --m-busy_color:#4db1ff;
        --m-busy_focus_outline:0.125rem solid #9ad3ff;
    }
    :host(:not([hidden])) {
	    display: inline-block;
    }

    :host([active]) {
	    color: var(--m-busy_color);
    }

    :host([size="S"]) .e-busy-root {
	    min-width: 2rem; /*width of the dots plus the gap between them*/
	    min-height: .5rem;
    }

    :host([size="S"][text]:not([text=""])) .e-busy-root {
	    min-height: 1.75rem;
    }

    :host([size="S"]) .e-busy-circle {
	    width: .5rem;
	    height: .5rem;
    }

    :host([size="S"]) .e-busy-circle:first-child,
    :host([size="S"]) .e-busy-circle:nth-child(2) {
	    margin-inline-end: 0.0625rem;
    }

    :host(:not([size])) .e-busy-root,
    :host([size="M"]) .e-busy-root {
	    min-width: 4rem; /*width of the dots plus the gap between them*/
	    min-height: 1rem;
    }

    :host([size="M"]) .e-busy-circle:first-child,
    :host([size="M"]) .e-busy-circle:nth-child(2) {
	    margin-inline-end: 0.1875rem;
    }

    :host(:not([size])[text]:not([text=""])) .e-busy-root,
    :host([size="M"][text]:not([text=""])) .e-busy-root {
	    min-height: 2.25rem;
    }

    :host(:not([size])) .e-busy-circle,
    :host([size="M"])  .e-busy-circle {
	    width: 1rem;
	    height: 1rem;
    }

    :host([size="L"]) .e-busy-root {
	    min-width: 7rem; /*width of the dots plus the gap between them*/
	    min-height: 2rem;
    }

    :host([size="L"]) .e-busy-circle:first-child,
    :host([size="L"]) .e-busy-circle:nth-child(2) {
	    margin-inline-end: 0.25rem;
    }

    :host([size="L"][text]:not([text=""])) .e-busy-root {
	    min-height: 3.25rem;
    }

    :host([size="L"]) .e-busy-circle {
	    width: 2rem;
	    height: 2rem;
    }

    .e-busy-root {
	    display: flex;
	    justify-content: center;
	    align-items: center;
	    position: relative;
	    background-color: inherit;
	    height: inherit;
	    border-radius: inherit;
    }

    .e-busy-area {
	    position: absolute;
	    z-index: 99;
	    left: 0;
	    right: 0;
	    top: 0;
	    bottom: 0;
	    display: flex;
	    justify-content: center;
	    align-items: center;
	    background-color: inherit;
	    flex-direction: column;
	    border-radius: inherit;
    }

    :host(:not(:empty)) .e-busy-area {
	    background-color: var(--m-busy_block_layer);
    }

    :host([desktop]) .e-busy-area:focus,
    .e-busy-area:focus-visible {
	    outline: var(--m-busy_focus_outline);
	    outline-offset: -2px;
    }

    .e-busy-circles-wrapper {
	    line-height: 0;
    }

    .e-busy-circle {
	    display: inline-block;
	    background-color: currentColor;
	    border-radius: 50%;
    }

    .e-busy-circle::before {
	    content: "";
	    width: 100%;
	    height: 100%;
	    border-radius: 100%;
    }

    .circle-animation-0 {
	    animation: grow 1.6s infinite cubic-bezier(0.32, 0.06, 0.85, 1.11);
    }

    .circle-animation-1 {
	    animation: grow 1.6s infinite cubic-bezier(0.32, 0.06, 0.85, 1.11);
	    animation-delay: 200ms;
    }

    .circle-animation-2 {
	    animation: grow 1.6s infinite cubic-bezier(0.32, 0.06, 0.85, 1.11);
	    animation-delay: 400ms;
    }

    .e-busy-text {
	    width: 100%;
	    text-align: center;
    }

    :host([text-placement="Top"]) .e-busy-text {
	    margin-bottom: 0.5rem
     }
 
     :host(:not([text-placement])) .e-busy-text,
     :host([text-placement="Bottom"]) .e-busy-text {
	      margin-top: 0.5rem;
     }

    @keyframes grow {
	    0%, 50%, 100% {
		    -webkit-transform: scale(0.5);
		    -moz-transform: scale(0.5);
		    transform: scale(0.5);
	    }
	    25% {
		    -webkit-transform: scale(1);
		    -moz-transform: scale(1);   
		    transform: scale(1);
	    }
    }`];
$t([
  f()
], ot.prototype, "text", 2);
$t([
  f()
], ot.prototype, "size", 2);
$t([
  f({ type: Boolean })
], ot.prototype, "active", 2);
$t([
  f({ type: Number })
], ot.prototype, "delay", 2);
$t([
  f()
], ot.prototype, "textPlacement", 2);
$t([
  os()
], ot.prototype, "_isBusy", 2);
$t([
  j("active")
], ot.prototype, "handleActiveChange", 1);
ot = $t([
  P("e-busy")
], ot);
var Vr = Object.defineProperty, Gr = Object.getOwnPropertyDescriptor, H = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Gr(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Vr(e, i, o), o;
};
let M = class extends O {
  constructor() {
    super(...arguments), this.show = "slideInDown", this.hide = "slideOutUp", this.display = "block", this.delay = 0, this.direction = "normal", this.duration = 500, this.easing = "linear", this.endDelay = 0, this.fill = "auto", this.iterationStart = 0, this.playbackRate = 1, this.open = !1, this.handleAnimationTrigger = () => {
      console.info("handleAnimationTrigger"), this.open = !this.open, this.emit("change", {
        detail: {
          open: this.open
        }
      });
    }, this.handleAnimationFinish = (t) => {
      console.info("handleAnimationFinish"), this.open || (t.target.effect.target.style.display = "none");
    };
  }
  handleVisibleChange() {
    this.createAnimation();
  }
  destroyAnimation() {
    this._animation && (this._animation.cancel(), this._animation.removeEventListener("finish", this.handleAnimationFinish));
  }
  async createAnimation() {
    const t = this.open ? this._showKeyframes : this._hideKeyframes;
    this.style.display = this.display, this.destroyAnimation(), this._animation = this.animate(t, {
      delay: this.delay,
      direction: this.direction,
      duration: this.duration,
      easing: this._easing,
      endDelay: this.endDelay,
      fill: this.fill,
      iterationStart: this.iterationStart,
      iterations: 1,
      playbackRate: this.playbackRate
    }), this._animation.addEventListener("finish", this.handleAnimationFinish), console.info(this._showKeyframes), console.info(this._hideKeyframes);
  }
  connectedCallback() {
    super.connectedCallback();
    const t = ns;
    this._showKeyframes = t[this.show] ?? t.fadeIn, this._hideKeyframes = t[this.hide] ?? t.fadeOut, this._easing = rs[this.easing] ?? this.easing, this.style.display = this.open ? this.display : "none";
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), this.destroyAnimation(), (t = this._trigger) == null || t.removeEventListener("click", this.handleAnimationTrigger);
  }
  firstUpdated() {
    var t;
    if (this.triggerId)
      this._trigger = document.getElementById(this.triggerId);
    else {
      const i = this.renderRoot.lastElementChild.assignedElements();
      (i == null ? void 0 : i.length) > 0 && (this._trigger = i[0]);
    }
    (t = this._trigger) == null || t.addEventListener("click", this.handleAnimationTrigger), console.info(this._trigger);
  }
  render() {
    return _`<slot></slot><slot name="trigger"></slot>`;
  }
};
M.styles = [A`:host{display:none}`];
H([
  f({ type: String })
], M.prototype, "show", 2);
H([
  f({ type: String })
], M.prototype, "hide", 2);
H([
  f({ type: String })
], M.prototype, "display", 2);
H([
  f({ type: Number })
], M.prototype, "delay", 2);
H([
  f()
], M.prototype, "direction", 2);
H([
  f({ type: Number })
], M.prototype, "duration", 2);
H([
  f()
], M.prototype, "easing", 2);
H([
  f({ attribute: "end-delay", type: Number })
], M.prototype, "endDelay", 2);
H([
  f()
], M.prototype, "fill", 2);
H([
  f({ attribute: "iteration-start", type: Number })
], M.prototype, "iterationStart", 2);
H([
  f({ attribute: "playback-rate", type: Number })
], M.prototype, "playbackRate", 2);
H([
  f({ type: Boolean, reflect: !0 })
], M.prototype, "open", 2);
H([
  f({ attribute: "trigger-id", type: String })
], M.prototype, "triggerId", 2);
H([
  j("open", { waitUntilFirstUpdate: !0 })
], M.prototype, "handleVisibleChange", 1);
M = H([
  P("e-display")
], M);
var qr = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, N = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Qr(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && qr(e, i, o), o;
};
let L = class extends O {
  constructor() {
    super(...arguments), this._events = [], this._hasStarted = !1, this.name = "rubberBand", this.play = !1, this.delay = 0, this.direction = "normal", this.duration = 1e3, this.easing = "linear", this.endDelay = 0, this.fill = "auto", this.iterations = 1, this.iterationStart = 0, this.playbackRate = 1, this.triggerEvents = "click", this.handleTriggerEvent = () => {
      console.info("handleTriggerEvent"), this.play || (this.play = !0);
    }, this.handleAnimationFinish = () => {
      console.info("handleAnimationFinish"), this.play = !1, this._hasStarted = !1, this.emit("e-notify");
    }, this.handleAnimationCancel = () => {
      console.info("handleAnimationCancel"), this.play = !1, this._hasStarted = !1;
    };
  }
  async createAnimation() {
    const t = rs[this.easing] ?? this.easing, e = this.keyframes ?? this._keyframes[this.name];
    return e ? (this.destroyAnimation(), this._animation = this.animate(e, {
      easing: t,
      delay: this.delay,
      direction: this.direction,
      duration: this.duration,
      endDelay: this.endDelay,
      fill: this.fill,
      iterationStart: this.iterationStart,
      iterations: this.iterations < 1 ? 1 / 0 : this.iterations
    }), this._animation.updatePlaybackRate(this.playbackRate), this._animation.addEventListener("cancel", this.handleAnimationCancel), this._animation.addEventListener("finish", this.handleAnimationFinish), this.play ? this._hasStarted = !0 : this._animation.pause(), !0) : !1;
  }
  destroyAnimation() {
    this._animation && (this._animation.cancel(), this._animation.removeEventListener("cancel", this.handleAnimationCancel), this._animation.removeEventListener("finish", this.handleAnimationFinish), this._hasStarted = !1);
  }
  handleAnimationChange() {
    this.hasUpdated && this.createAnimation();
  }
  handlePlayChange() {
    return this._animation ? (this.play && !this._hasStarted && (this._hasStarted = !0), this.play ? this._animation.play() : this._animation.pause(), !0) : !1;
  }
  handlePlaybackRateChange() {
    var t;
    (t = this._animation) == null || t.updatePlaybackRate(this.playbackRate);
  }
  connectedCallback() {
    var e;
    super.connectedCallback();
    const t = ["mouseenter", "mouseleave", "click", "dblclick"];
    this._keyframes = ns, this._events = (e = this.triggerEvents) == null ? void 0 : e.split(",").filter((i) => t.includes(i)), this.createAnimation(), this._events.forEach((i) => this.addEventListener(i, this.handleTriggerEvent));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.destroyAnimation(), this._events.forEach((t) => this.removeEventListener(t, this.handleTriggerEvent));
  }
  render() {
    return _`<slot></slot>`;
  }
};
L.styles = [A`:host{display: inline-block}`];
N([
  f()
], L.prototype, "name", 2);
N([
  f({ attribute: !1 })
], L.prototype, "keyframes", 2);
N([
  f({ type: Boolean, reflect: !0 })
], L.prototype, "play", 2);
N([
  f({ type: Number })
], L.prototype, "delay", 2);
N([
  f()
], L.prototype, "direction", 2);
N([
  f({ type: Number })
], L.prototype, "duration", 2);
N([
  f()
], L.prototype, "easing", 2);
N([
  f({ attribute: "end-delay", type: Number })
], L.prototype, "endDelay", 2);
N([
  f()
], L.prototype, "fill", 2);
N([
  f({ type: Number })
], L.prototype, "iterations", 2);
N([
  f({ attribute: "iteration-start", type: Number })
], L.prototype, "iterationStart", 2);
N([
  f({ attribute: "playback-rate", type: Number })
], L.prototype, "playbackRate", 2);
N([
  f({ attribute: "trigger-events", type: String })
], L.prototype, "triggerEvents", 2);
N([
  j([
    "name",
    "delay",
    "direction",
    "duration",
    "easing",
    "endDelay",
    "fill",
    "iterations",
    "iterationsStart",
    "keyframes"
  ])
], L.prototype, "handleAnimationChange", 1);
N([
  j("play")
], L.prototype, "handlePlayChange", 1);
N([
  j("playbackRate")
], L.prototype, "handlePlaybackRateChange", 1);
L = N([
  P("e-animation")
], L);
var Zr = Object.defineProperty, Jr = Object.getOwnPropertyDescriptor, at = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Jr(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Zr(e, i, o), o;
};
let Z = class extends O {
  constructor() {
    super(), this.body = !1, this.resizeThreshold = 0.01, this.xsThreshold = 600, this.smThreshold = 960, this.mdThreshold = 1280, this.lgThreshold = 1920, this.scrollBarWidth = 16, this.isTouchDevice = !1, this._element = this.body ? document.body : this;
  }
  connectedCallback() {
    super.connectedCallback(), this.isTouchDevice = Qs() || fs() && !Fr(), this._observer = new ResizeObserver(this.handleResize.bind(this)), this._observer.observe(this._element, { threshold: [this.resizeThreshold] });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._observer && (this._observer.unobserve(this._element), this._observer.disconnect(), this._observer = void 0);
  }
  handleResize(t) {
    const e = t[0].contentBoxSize[0].inlineSize, i = this.getBreakpoint(e);
    i !== this.breakpoints && (this.breakpoints = i, requestAnimationFrame(() => this.breakpoints = i));
  }
  getBreakpoint(t) {
    return t >= this.lgThreshold - this.scrollBarWidth ? "xl" : t >= this.mdThreshold - this.scrollBarWidth ? "lg" : t >= this.smThreshold ? "md" : t >= this.xsThreshold ? "sm" : "xs";
  }
  render() {
    return _`<slot></slot>`;
  }
};
Z.styles = [A`:host { display: block; }`];
at([
  f({ type: Boolean })
], Z.prototype, "body", 2);
at([
  f({ type: Number })
], Z.prototype, "resizeThreshold", 2);
at([
  f({ type: Number })
], Z.prototype, "xsThreshold", 2);
at([
  f({ type: Number })
], Z.prototype, "smThreshold", 2);
at([
  f({ type: Number })
], Z.prototype, "mdThreshold", 2);
at([
  f({ type: Number })
], Z.prototype, "lgThreshold", 2);
at([
  f({ type: Number })
], Z.prototype, "scrollBarWidth", 2);
at([
  f({ type: Boolean, reflect: !0 })
], Z.prototype, "isTouchDevice", 2);
at([
  f({ type: String, reflect: !0 })
], Z.prototype, "breakpoints", 2);
Z = at([
  P("e-resize")
], Z);
const _t = Math.min, K = Math.max, le = Math.round, ee = Math.floor, xt = (t) => ({
  x: t,
  y: t
}), tn = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, en = {
  start: "end",
  end: "start"
};
function je(t, e, i) {
  return K(t, _t(e, i));
}
function Bt(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function wt(t) {
  return t.split("-")[0];
}
function Ut(t) {
  return t.split("-")[1];
}
function Js(t) {
  return t === "x" ? "y" : "x";
}
function hs(t) {
  return t === "y" ? "height" : "width";
}
function Ot(t) {
  return ["top", "bottom"].includes(wt(t)) ? "y" : "x";
}
function ps(t) {
  return Js(Ot(t));
}
function sn(t, e, i) {
  i === void 0 && (i = !1);
  const s = Ut(t), o = ps(t), r = hs(o);
  let n = o === "x" ? s === (i ? "end" : "start") ? "right" : "left" : s === "start" ? "bottom" : "top";
  return e.reference[r] > e.floating[r] && (n = ce(n)), [n, ce(n)];
}
function on(t) {
  const e = ce(t);
  return [He(t), e, He(e)];
}
function He(t) {
  return t.replace(/start|end/g, (e) => en[e]);
}
function rn(t, e, i) {
  const s = ["left", "right"], o = ["right", "left"], r = ["top", "bottom"], n = ["bottom", "top"];
  switch (t) {
    case "top":
    case "bottom":
      return i ? e ? o : s : e ? s : o;
    case "left":
    case "right":
      return e ? r : n;
    default:
      return [];
  }
}
function nn(t, e, i, s) {
  const o = Ut(t);
  let r = rn(wt(t), i === "start", s);
  return o && (r = r.map((n) => n + "-" + o), e && (r = r.concat(r.map(He)))), r;
}
function ce(t) {
  return t.replace(/left|right|bottom|top/g, (e) => tn[e]);
}
function an(t) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...t
  };
}
function ti(t) {
  return typeof t != "number" ? an(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function de(t) {
  const {
    x: e,
    y: i,
    width: s,
    height: o
  } = t;
  return {
    width: s,
    height: o,
    top: i,
    left: e,
    right: e + s,
    bottom: i + o,
    x: e,
    y: i
  };
}
function Is(t, e, i) {
  let {
    reference: s,
    floating: o
  } = t;
  const r = Ot(e), n = ps(e), a = hs(n), l = wt(e), c = r === "y", d = s.x + s.width / 2 - o.width / 2, h = s.y + s.height / 2 - o.height / 2, u = s[a] / 2 - o[a] / 2;
  let p;
  switch (l) {
    case "top":
      p = {
        x: d,
        y: s.y - o.height
      };
      break;
    case "bottom":
      p = {
        x: d,
        y: s.y + s.height
      };
      break;
    case "right":
      p = {
        x: s.x + s.width,
        y: h
      };
      break;
    case "left":
      p = {
        x: s.x - o.width,
        y: h
      };
      break;
    default:
      p = {
        x: s.x,
        y: s.y
      };
  }
  switch (Ut(e)) {
    case "start":
      p[n] -= u * (i && c ? -1 : 1);
      break;
    case "end":
      p[n] += u * (i && c ? -1 : 1);
      break;
  }
  return p;
}
const ln = async (t, e, i) => {
  const {
    placement: s = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: n
  } = i, a = r.filter(Boolean), l = await (n.isRTL == null ? void 0 : n.isRTL(e));
  let c = await n.getElementRects({
    reference: t,
    floating: e,
    strategy: o
  }), {
    x: d,
    y: h
  } = Is(c, s, l), u = s, p = {}, m = 0;
  for (let g = 0; g < a.length; g++) {
    const {
      name: y,
      fn: b
    } = a[g], {
      x: v,
      y: x,
      data: S,
      reset: C
    } = await b({
      x: d,
      y: h,
      initialPlacement: s,
      placement: u,
      strategy: o,
      middlewareData: p,
      rects: c,
      platform: n,
      elements: {
        reference: t,
        floating: e
      }
    });
    d = v ?? d, h = x ?? h, p = {
      ...p,
      [y]: {
        ...p[y],
        ...S
      }
    }, C && m <= 50 && (m++, typeof C == "object" && (C.placement && (u = C.placement), C.rects && (c = C.rects === !0 ? await n.getElementRects({
      reference: t,
      floating: e,
      strategy: o
    }) : C.rects), {
      x: d,
      y: h
    } = Is(c, u, l)), g = -1);
  }
  return {
    x: d,
    y: h,
    placement: u,
    strategy: o,
    middlewareData: p
  };
};
async function us(t, e) {
  var i;
  e === void 0 && (e = {});
  const {
    x: s,
    y: o,
    platform: r,
    rects: n,
    elements: a,
    strategy: l
  } = t, {
    boundary: c = "clippingAncestors",
    rootBoundary: d = "viewport",
    elementContext: h = "floating",
    altBoundary: u = !1,
    padding: p = 0
  } = Bt(e, t), m = ti(p), y = a[u ? h === "floating" ? "reference" : "floating" : h], b = de(await r.getClippingRect({
    element: (i = await (r.isElement == null ? void 0 : r.isElement(y))) == null || i ? y : y.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: d,
    strategy: l
  })), v = h === "floating" ? {
    x: s,
    y: o,
    width: n.floating.width,
    height: n.floating.height
  } : n.reference, x = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(a.floating)), S = await (r.isElement == null ? void 0 : r.isElement(x)) ? await (r.getScale == null ? void 0 : r.getScale(x)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, C = de(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: v,
    offsetParent: x,
    strategy: l
  }) : v);
  return {
    top: (b.top - C.top + m.top) / S.y,
    bottom: (C.bottom - b.bottom + m.bottom) / S.y,
    left: (b.left - C.left + m.left) / S.x,
    right: (C.right - b.right + m.right) / S.x
  };
}
const cn = (t) => ({
  name: "arrow",
  options: t,
  async fn(e) {
    const {
      x: i,
      y: s,
      placement: o,
      rects: r,
      platform: n,
      elements: a,
      middlewareData: l
    } = e, {
      element: c,
      padding: d = 0
    } = Bt(t, e) || {};
    if (c == null)
      return {};
    const h = ti(d), u = {
      x: i,
      y: s
    }, p = ps(o), m = hs(p), g = await n.getDimensions(c), y = p === "y", b = y ? "top" : "left", v = y ? "bottom" : "right", x = y ? "clientHeight" : "clientWidth", S = r.reference[m] + r.reference[p] - u[p] - r.floating[m], C = u[p] - r.reference[p], k = await (n.getOffsetParent == null ? void 0 : n.getOffsetParent(c));
    let Y = k ? k[x] : 0;
    (!Y || !await (n.isElement == null ? void 0 : n.isElement(k))) && (Y = a.floating[x] || r.floating[m]);
    const X = S / 2 - C / 2, z = Y / 2 - g[m] / 2 - 1, D = _t(h[b], z), ft = _t(h[v], z), st = D, ht = Y - g[m] - ft, U = Y / 2 - g[m] / 2 + X, Tt = je(st, U, ht), ct = !l.arrow && Ut(o) != null && U !== Tt && r.reference[m] / 2 - (U < st ? D : ft) - g[m] / 2 < 0, it = ct ? U < st ? U - st : U - ht : 0;
    return {
      [p]: u[p] + it,
      data: {
        [p]: Tt,
        centerOffset: U - Tt - it,
        ...ct && {
          alignmentOffset: it
        }
      },
      reset: ct
    };
  }
}), dn = function(t) {
  return t === void 0 && (t = {}), {
    name: "flip",
    options: t,
    async fn(e) {
      var i, s;
      const {
        placement: o,
        middlewareData: r,
        rects: n,
        initialPlacement: a,
        platform: l,
        elements: c
      } = e, {
        mainAxis: d = !0,
        crossAxis: h = !0,
        fallbackPlacements: u,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: m = "none",
        flipAlignment: g = !0,
        ...y
      } = Bt(t, e);
      if ((i = r.arrow) != null && i.alignmentOffset)
        return {};
      const b = wt(o), v = Ot(a), x = wt(a) === a, S = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)), C = u || (x || !g ? [ce(a)] : on(a)), k = m !== "none";
      !u && k && C.push(...nn(a, g, m, S));
      const Y = [a, ...C], X = await us(e, y), z = [];
      let D = ((s = r.flip) == null ? void 0 : s.overflows) || [];
      if (d && z.push(X[b]), h) {
        const U = sn(o, n, S);
        z.push(X[U[0]], X[U[1]]);
      }
      if (D = [...D, {
        placement: o,
        overflows: z
      }], !z.every((U) => U <= 0)) {
        var ft, st;
        const U = (((ft = r.flip) == null ? void 0 : ft.index) || 0) + 1, Tt = Y[U];
        if (Tt)
          return {
            data: {
              index: U,
              overflows: D
            },
            reset: {
              placement: Tt
            }
          };
        let ct = (st = D.filter((it) => it.overflows[0] <= 0).sort((it, pt) => it.overflows[1] - pt.overflows[1])[0]) == null ? void 0 : st.placement;
        if (!ct)
          switch (p) {
            case "bestFit": {
              var ht;
              const it = (ht = D.filter((pt) => {
                if (k) {
                  const ut = Ot(pt.placement);
                  return ut === v || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ut === "y";
                }
                return !0;
              }).map((pt) => [pt.placement, pt.overflows.filter((ut) => ut > 0).reduce((ut, bi) => ut + bi, 0)]).sort((pt, ut) => pt[1] - ut[1])[0]) == null ? void 0 : ht[0];
              it && (ct = it);
              break;
            }
            case "initialPlacement":
              ct = a;
              break;
          }
        if (o !== ct)
          return {
            reset: {
              placement: ct
            }
          };
      }
      return {};
    }
  };
};
async function fn(t, e) {
  const {
    placement: i,
    platform: s,
    elements: o
  } = t, r = await (s.isRTL == null ? void 0 : s.isRTL(o.floating)), n = wt(i), a = Ut(i), l = Ot(i) === "y", c = ["left", "top"].includes(n) ? -1 : 1, d = r && l ? -1 : 1, h = Bt(e, t);
  let {
    mainAxis: u,
    crossAxis: p,
    alignmentAxis: m
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return a && typeof m == "number" && (p = a === "end" ? m * -1 : m), l ? {
    x: p * d,
    y: u * c
  } : {
    x: u * c,
    y: p * d
  };
}
const hn = function(t) {
  return t === void 0 && (t = 0), {
    name: "offset",
    options: t,
    async fn(e) {
      var i, s;
      const {
        x: o,
        y: r,
        placement: n,
        middlewareData: a
      } = e, l = await fn(e, t);
      return n === ((i = a.offset) == null ? void 0 : i.placement) && (s = a.arrow) != null && s.alignmentOffset ? {} : {
        x: o + l.x,
        y: r + l.y,
        data: {
          ...l,
          placement: n
        }
      };
    }
  };
}, pn = function(t) {
  return t === void 0 && (t = {}), {
    name: "shift",
    options: t,
    async fn(e) {
      const {
        x: i,
        y: s,
        placement: o
      } = e, {
        mainAxis: r = !0,
        crossAxis: n = !1,
        limiter: a = {
          fn: (y) => {
            let {
              x: b,
              y: v
            } = y;
            return {
              x: b,
              y: v
            };
          }
        },
        ...l
      } = Bt(t, e), c = {
        x: i,
        y: s
      }, d = await us(e, l), h = Ot(wt(o)), u = Js(h);
      let p = c[u], m = c[h];
      if (r) {
        const y = u === "y" ? "top" : "left", b = u === "y" ? "bottom" : "right", v = p + d[y], x = p - d[b];
        p = je(v, p, x);
      }
      if (n) {
        const y = h === "y" ? "top" : "left", b = h === "y" ? "bottom" : "right", v = m + d[y], x = m - d[b];
        m = je(v, m, x);
      }
      const g = a.fn({
        ...e,
        [u]: p,
        [h]: m
      });
      return {
        ...g,
        data: {
          x: g.x - i,
          y: g.y - s,
          enabled: {
            [u]: r,
            [h]: n
          }
        }
      };
    }
  };
}, un = function(t) {
  return t === void 0 && (t = {}), {
    name: "size",
    options: t,
    async fn(e) {
      var i, s;
      const {
        placement: o,
        rects: r,
        platform: n,
        elements: a
      } = e, {
        apply: l = () => {
        },
        ...c
      } = Bt(t, e), d = await us(e, c), h = wt(o), u = Ut(o), p = Ot(o) === "y", {
        width: m,
        height: g
      } = r.floating;
      let y, b;
      h === "top" || h === "bottom" ? (y = h, b = u === (await (n.isRTL == null ? void 0 : n.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (b = h, y = u === "end" ? "top" : "bottom");
      const v = g - d.top - d.bottom, x = m - d.left - d.right, S = _t(g - d[y], v), C = _t(m - d[b], x), k = !e.middlewareData.shift;
      let Y = S, X = C;
      if ((i = e.middlewareData.shift) != null && i.enabled.x && (X = x), (s = e.middlewareData.shift) != null && s.enabled.y && (Y = v), k && !u) {
        const D = K(d.left, 0), ft = K(d.right, 0), st = K(d.top, 0), ht = K(d.bottom, 0);
        p ? X = m - 2 * (D !== 0 || ft !== 0 ? D + ft : K(d.left, d.right)) : Y = g - 2 * (st !== 0 || ht !== 0 ? st + ht : K(d.top, d.bottom));
      }
      await l({
        ...e,
        availableWidth: X,
        availableHeight: Y
      });
      const z = await n.getDimensions(a.floating);
      return m !== z.width || g !== z.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ve() {
  return typeof window < "u";
}
function Ft(t) {
  return ei(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function V(t) {
  var e;
  return (t == null || (e = t.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function lt(t) {
  var e;
  return (e = (ei(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : e.documentElement;
}
function ei(t) {
  return ve() ? t instanceof Node || t instanceof V(t).Node : !1;
}
function tt(t) {
  return ve() ? t instanceof Element || t instanceof V(t).Element : !1;
}
function rt(t) {
  return ve() ? t instanceof HTMLElement || t instanceof V(t).HTMLElement : !1;
}
function Ls(t) {
  return !ve() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof V(t).ShadowRoot;
}
function te(t) {
  const {
    overflow: e,
    overflowX: i,
    overflowY: s,
    display: o
  } = et(t);
  return /auto|scroll|overlay|hidden|clip/.test(e + s + i) && !["inline", "contents"].includes(o);
}
function mn(t) {
  return ["table", "td", "th"].includes(Ft(t));
}
function _e(t) {
  return [":popover-open", ":modal"].some((e) => {
    try {
      return t.matches(e);
    } catch {
      return !1;
    }
  });
}
function xe(t) {
  const e = ms(), i = tt(t) ? et(t) : t;
  return i.transform !== "none" || i.perspective !== "none" || (i.containerType ? i.containerType !== "normal" : !1) || !e && (i.backdropFilter ? i.backdropFilter !== "none" : !1) || !e && (i.filter ? i.filter !== "none" : !1) || ["transform", "perspective", "filter"].some((s) => (i.willChange || "").includes(s)) || ["paint", "layout", "strict", "content"].some((s) => (i.contain || "").includes(s));
}
function gn(t) {
  let e = Ct(t);
  for (; rt(e) && !Mt(e); ) {
    if (xe(e))
      return e;
    if (_e(e))
      return null;
    e = Ct(e);
  }
  return null;
}
function ms() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
function Mt(t) {
  return ["html", "body", "#document"].includes(Ft(t));
}
function et(t) {
  return V(t).getComputedStyle(t);
}
function we(t) {
  return tt(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function Ct(t) {
  if (Ft(t) === "html")
    return t;
  const e = (
    // Step into the shadow DOM of the parent of a slotted node.
    t.assignedSlot || // DOM Element detected.
    t.parentNode || // ShadowRoot detected.
    Ls(t) && t.host || // Fallback.
    lt(t)
  );
  return Ls(e) ? e.host : e;
}
function si(t) {
  const e = Ct(t);
  return Mt(e) ? t.ownerDocument ? t.ownerDocument.body : t.body : rt(e) && te(e) ? e : si(e);
}
function qt(t, e, i) {
  var s;
  e === void 0 && (e = []), i === void 0 && (i = !0);
  const o = si(t), r = o === ((s = t.ownerDocument) == null ? void 0 : s.body), n = V(o);
  if (r) {
    const a = We(n);
    return e.concat(n, n.visualViewport || [], te(o) ? o : [], a && i ? qt(a) : []);
  }
  return e.concat(o, qt(o, [], i));
}
function We(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
function ii(t) {
  const e = et(t);
  let i = parseFloat(e.width) || 0, s = parseFloat(e.height) || 0;
  const o = rt(t), r = o ? t.offsetWidth : i, n = o ? t.offsetHeight : s, a = le(i) !== r || le(s) !== n;
  return a && (i = r, s = n), {
    width: i,
    height: s,
    $: a
  };
}
function gs(t) {
  return tt(t) ? t : t.contextElement;
}
function It(t) {
  const e = gs(t);
  if (!rt(e))
    return xt(1);
  const i = e.getBoundingClientRect(), {
    width: s,
    height: o,
    $: r
  } = ii(e);
  let n = (r ? le(i.width) : i.width) / s, a = (r ? le(i.height) : i.height) / o;
  return (!n || !Number.isFinite(n)) && (n = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: n,
    y: a
  };
}
const bn = /* @__PURE__ */ xt(0);
function oi(t) {
  const e = V(t);
  return !ms() || !e.visualViewport ? bn : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function yn(t, e, i) {
  return e === void 0 && (e = !1), !i || e && i !== V(t) ? !1 : e;
}
function Pt(t, e, i, s) {
  e === void 0 && (e = !1), i === void 0 && (i = !1);
  const o = t.getBoundingClientRect(), r = gs(t);
  let n = xt(1);
  e && (s ? tt(s) && (n = It(s)) : n = It(t));
  const a = yn(r, i, s) ? oi(r) : xt(0);
  let l = (o.left + a.x) / n.x, c = (o.top + a.y) / n.y, d = o.width / n.x, h = o.height / n.y;
  if (r) {
    const u = V(r), p = s && tt(s) ? V(s) : s;
    let m = u, g = We(m);
    for (; g && s && p !== m; ) {
      const y = It(g), b = g.getBoundingClientRect(), v = et(g), x = b.left + (g.clientLeft + parseFloat(v.paddingLeft)) * y.x, S = b.top + (g.clientTop + parseFloat(v.paddingTop)) * y.y;
      l *= y.x, c *= y.y, d *= y.x, h *= y.y, l += x, c += S, m = V(g), g = We(m);
    }
  }
  return de({
    width: d,
    height: h,
    x: l,
    y: c
  });
}
function vn(t) {
  let {
    elements: e,
    rect: i,
    offsetParent: s,
    strategy: o
  } = t;
  const r = o === "fixed", n = lt(s), a = e ? _e(e.floating) : !1;
  if (s === n || a && r)
    return i;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = xt(1);
  const d = xt(0), h = rt(s);
  if ((h || !h && !r) && ((Ft(s) !== "body" || te(n)) && (l = we(s)), rt(s))) {
    const u = Pt(s);
    c = It(s), d.x = u.x + s.clientLeft, d.y = u.y + s.clientTop;
  }
  return {
    width: i.width * c.x,
    height: i.height * c.y,
    x: i.x * c.x - l.scrollLeft * c.x + d.x,
    y: i.y * c.y - l.scrollTop * c.y + d.y
  };
}
function _n(t) {
  return Array.from(t.getClientRects());
}
function Ye(t, e) {
  const i = we(t).scrollLeft;
  return e ? e.left + i : Pt(lt(t)).left + i;
}
function xn(t) {
  const e = lt(t), i = we(t), s = t.ownerDocument.body, o = K(e.scrollWidth, e.clientWidth, s.scrollWidth, s.clientWidth), r = K(e.scrollHeight, e.clientHeight, s.scrollHeight, s.clientHeight);
  let n = -i.scrollLeft + Ye(t);
  const a = -i.scrollTop;
  return et(s).direction === "rtl" && (n += K(e.clientWidth, s.clientWidth) - o), {
    width: o,
    height: r,
    x: n,
    y: a
  };
}
function wn(t, e) {
  const i = V(t), s = lt(t), o = i.visualViewport;
  let r = s.clientWidth, n = s.clientHeight, a = 0, l = 0;
  if (o) {
    r = o.width, n = o.height;
    const c = ms();
    (!c || c && e === "fixed") && (a = o.offsetLeft, l = o.offsetTop);
  }
  return {
    width: r,
    height: n,
    x: a,
    y: l
  };
}
function Cn(t, e) {
  const i = Pt(t, !0, e === "fixed"), s = i.top + t.clientTop, o = i.left + t.clientLeft, r = rt(t) ? It(t) : xt(1), n = t.clientWidth * r.x, a = t.clientHeight * r.y, l = o * r.x, c = s * r.y;
  return {
    width: n,
    height: a,
    x: l,
    y: c
  };
}
function Rs(t, e, i) {
  let s;
  if (e === "viewport")
    s = wn(t, i);
  else if (e === "document")
    s = xn(lt(t));
  else if (tt(e))
    s = Cn(e, i);
  else {
    const o = oi(t);
    s = {
      ...e,
      x: e.x - o.x,
      y: e.y - o.y
    };
  }
  return de(s);
}
function ri(t, e) {
  const i = Ct(t);
  return i === e || !tt(i) || Mt(i) ? !1 : et(i).position === "fixed" || ri(i, e);
}
function $n(t, e) {
  const i = e.get(t);
  if (i)
    return i;
  let s = qt(t, [], !1).filter((a) => tt(a) && Ft(a) !== "body"), o = null;
  const r = et(t).position === "fixed";
  let n = r ? Ct(t) : t;
  for (; tt(n) && !Mt(n); ) {
    const a = et(n), l = xe(n);
    !l && a.position === "fixed" && (o = null), (r ? !l && !o : !l && a.position === "static" && !!o && ["absolute", "fixed"].includes(o.position) || te(n) && !l && ri(t, n)) ? s = s.filter((d) => d !== n) : o = a, n = Ct(n);
  }
  return e.set(t, s), s;
}
function An(t) {
  let {
    element: e,
    boundary: i,
    rootBoundary: s,
    strategy: o
  } = t;
  const n = [...i === "clippingAncestors" ? _e(e) ? [] : $n(e, this._c) : [].concat(i), s], a = n[0], l = n.reduce((c, d) => {
    const h = Rs(e, d, o);
    return c.top = K(h.top, c.top), c.right = _t(h.right, c.right), c.bottom = _t(h.bottom, c.bottom), c.left = K(h.left, c.left), c;
  }, Rs(e, a, o));
  return {
    width: l.right - l.left,
    height: l.bottom - l.top,
    x: l.left,
    y: l.top
  };
}
function En(t) {
  const {
    width: e,
    height: i
  } = ii(t);
  return {
    width: e,
    height: i
  };
}
function Sn(t, e, i) {
  const s = rt(e), o = lt(e), r = i === "fixed", n = Pt(t, !0, r, e);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = xt(0);
  if (s || !s && !r)
    if ((Ft(e) !== "body" || te(o)) && (a = we(e)), s) {
      const p = Pt(e, !0, r, e);
      l.x = p.x + e.clientLeft, l.y = p.y + e.clientTop;
    } else o && (l.x = Ye(o));
  let c = 0, d = 0;
  if (o && !s && !r) {
    const p = o.getBoundingClientRect();
    d = p.top + a.scrollTop, c = p.left + a.scrollLeft - // RTL <body> scrollbar.
    Ye(o, p);
  }
  const h = n.left + a.scrollLeft - l.x - c, u = n.top + a.scrollTop - l.y - d;
  return {
    x: h,
    y: u,
    width: n.width,
    height: n.height
  };
}
function Me(t) {
  return et(t).position === "static";
}
function Ms(t, e) {
  if (!rt(t) || et(t).position === "fixed")
    return null;
  if (e)
    return e(t);
  let i = t.offsetParent;
  return lt(t) === i && (i = i.ownerDocument.body), i;
}
function ni(t, e) {
  const i = V(t);
  if (_e(t))
    return i;
  if (!rt(t)) {
    let o = Ct(t);
    for (; o && !Mt(o); ) {
      if (tt(o) && !Me(o))
        return o;
      o = Ct(o);
    }
    return i;
  }
  let s = Ms(t, e);
  for (; s && mn(s) && Me(s); )
    s = Ms(s, e);
  return s && Mt(s) && Me(s) && !xe(s) ? i : s || gn(t) || i;
}
const On = async function(t) {
  const e = this.getOffsetParent || ni, i = this.getDimensions, s = await i(t.floating);
  return {
    reference: Sn(t.reference, await e(t.floating), t.strategy),
    floating: {
      x: 0,
      y: 0,
      width: s.width,
      height: s.height
    }
  };
};
function Pn(t) {
  return et(t).direction === "rtl";
}
const ie = {
  convertOffsetParentRelativeRectToViewportRelativeRect: vn,
  getDocumentElement: lt,
  getClippingRect: An,
  getOffsetParent: ni,
  getElementRects: On,
  getClientRects: _n,
  getDimensions: En,
  getScale: It,
  isElement: tt,
  isRTL: Pn
};
function kn(t, e) {
  let i = null, s;
  const o = lt(t);
  function r() {
    var a;
    clearTimeout(s), (a = i) == null || a.disconnect(), i = null;
  }
  function n(a, l) {
    a === void 0 && (a = !1), l === void 0 && (l = 1), r();
    const {
      left: c,
      top: d,
      width: h,
      height: u
    } = t.getBoundingClientRect();
    if (a || e(), !h || !u)
      return;
    const p = ee(d), m = ee(o.clientWidth - (c + h)), g = ee(o.clientHeight - (d + u)), y = ee(c), v = {
      rootMargin: -p + "px " + -m + "px " + -g + "px " + -y + "px",
      threshold: K(0, _t(1, l)) || 1
    };
    let x = !0;
    function S(C) {
      const k = C[0].intersectionRatio;
      if (k !== l) {
        if (!x)
          return n();
        k ? n(!1, k) : s = setTimeout(() => {
          n(!1, 1e-7);
        }, 1e3);
      }
      x = !1;
    }
    try {
      i = new IntersectionObserver(S, {
        ...v,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(S, v);
    }
    i.observe(t);
  }
  return n(!0), r;
}
function Tn(t, e, i, s) {
  s === void 0 && (s = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: r = !0,
    elementResize: n = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = s, c = gs(t), d = o || r ? [...c ? qt(c) : [], ...qt(e)] : [];
  d.forEach((b) => {
    o && b.addEventListener("scroll", i, {
      passive: !0
    }), r && b.addEventListener("resize", i);
  });
  const h = c && a ? kn(c, i) : null;
  let u = -1, p = null;
  n && (p = new ResizeObserver((b) => {
    let [v] = b;
    v && v.target === c && p && (p.unobserve(e), cancelAnimationFrame(u), u = requestAnimationFrame(() => {
      var x;
      (x = p) == null || x.observe(e);
    })), i();
  }), c && !l && p.observe(c), p.observe(e));
  let m, g = l ? Pt(t) : null;
  l && y();
  function y() {
    const b = Pt(t);
    g && (b.x !== g.x || b.y !== g.y || b.width !== g.width || b.height !== g.height) && i(), g = b, m = requestAnimationFrame(y);
  }
  return i(), () => {
    var b;
    d.forEach((v) => {
      o && v.removeEventListener("scroll", i), r && v.removeEventListener("resize", i);
    }), h == null || h(), (b = p) == null || b.disconnect(), p = null, l && cancelAnimationFrame(m);
  };
}
const zn = hn, Dn = pn, In = dn, Ns = un, Ln = cn, Rn = (t, e, i) => {
  const s = /* @__PURE__ */ new Map(), o = {
    platform: ie,
    ...i
  }, r = {
    ...o.platform,
    _c: s
  };
  return ln(t, e, {
    ...o,
    platform: r
  });
};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const kt = ls(class extends cs {
  constructor(t) {
    var e;
    if (super(t), t.type !== as.ATTRIBUTE || t.name !== "class" || ((e = t.strings) == null ? void 0 : e.length) > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return " " + Object.keys(t).filter((e) => t[e]).join(" ") + " ";
  }
  update(t, [e]) {
    var s, o;
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), t.strings !== void 0 && (this.nt = new Set(t.strings.join(" ").split(/\s/).filter((r) => r !== "")));
      for (const r in e) e[r] && !((s = this.nt) != null && s.has(r)) && this.st.add(r);
      return this.render(e);
    }
    const i = t.element.classList;
    for (const r of this.st) r in e || (i.remove(r), this.st.delete(r));
    for (const r in e) {
      const n = !!e[r];
      n === this.st.has(r) || (o = this.nt) != null && o.has(r) || (n ? (i.add(r), this.st.add(r)) : (i.remove(r), this.st.delete(r)));
    }
    return vt;
  }
});
function Mn(t) {
  return Nn(t);
}
function Ne(t) {
  return t.assignedSlot ? t.assignedSlot : t.parentNode instanceof ShadowRoot ? t.parentNode.host : t.parentNode;
}
function Nn(t) {
  for (let e = t; e; e = Ne(e))
    if (e instanceof Element && getComputedStyle(e).display === "none")
      return null;
  for (let e = Ne(t); e; e = Ne(e)) {
    if (!(e instanceof Element))
      continue;
    const i = getComputedStyle(e);
    if (i.display !== "contents" && (i.position !== "static" || xe(i) || e.tagName === "BODY"))
      return e;
  }
  return null;
}
var Bn = Object.defineProperty, Un = Object.getOwnPropertyDescriptor, E = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Un(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Bn(e, i, o), o;
};
function Fn(t) {
  return t !== null && typeof t == "object" && "getBoundingClientRect" in t && ("contextElement" in t ? t instanceof Element : !0);
}
let w = class extends O {
  constructor() {
    super(...arguments), this.active = !1, this.placement = "top", this.strategy = "absolute", this.distance = 0, this.skidding = 0, this.arrow = !1, this.arrowPlacement = "anchor", this.arrowPadding = 10, this.flip = !1, this.flipFallbackPlacements = "", this.flipFallbackStrategy = "best-fit", this.flipPadding = 0, this.shift = !1, this.shiftPadding = 0, this.autoSizePadding = 0, this.hoverBridge = !1, this.updateHoverBridge = () => {
      if (this.hoverBridge && this.anchorEl) {
        const t = this.anchorEl.getBoundingClientRect(), e = this.popup.getBoundingClientRect(), i = this.placement.includes("top") || this.placement.includes("bottom");
        let s = 0, o = 0, r = 0, n = 0, a = 0, l = 0, c = 0, d = 0;
        i ? t.top < e.top ? (s = t.left, o = t.bottom, r = t.right, n = t.bottom, a = e.left, l = e.top, c = e.right, d = e.top) : (s = e.left, o = e.bottom, r = e.right, n = e.bottom, a = t.left, l = t.top, c = t.right, d = t.top) : t.left < e.left ? (s = t.right, o = t.top, r = e.left, n = e.top, a = t.right, l = t.bottom, c = e.left, d = e.bottom) : (s = e.right, o = e.top, r = t.left, n = t.top, a = e.right, l = e.bottom, c = t.left, d = t.bottom), this.style.setProperty("--hover-bridge-top-left-x", `${s}px`), this.style.setProperty("--hover-bridge-top-left-y", `${o}px`), this.style.setProperty("--hover-bridge-top-right-x", `${r}px`), this.style.setProperty("--hover-bridge-top-right-y", `${n}px`), this.style.setProperty("--hover-bridge-bottom-left-x", `${a}px`), this.style.setProperty("--hover-bridge-bottom-left-y", `${l}px`), this.style.setProperty("--hover-bridge-bottom-right-x", `${c}px`), this.style.setProperty("--hover-bridge-bottom-right-y", `${d}px`);
      }
    };
  }
  async connectedCallback() {
    super.connectedCallback(), await this.updateComplete, this.start();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stop();
  }
  async updated(t) {
    super.updated(t), t.has("active") && (this.active ? this.start() : this.stop()), t.has("anchor") && this.handleAnchorChange(), this.active && (await this.updateComplete, this.reposition());
  }
  async handleAnchorChange() {
    if (await this.stop(), this.anchor && typeof this.anchor == "string") {
      const t = this.getRootNode();
      this.anchorEl = t.getElementById(this.anchor);
    } else this.anchor instanceof Element || Fn(this.anchor) ? this.anchorEl = this.anchor : this.anchorEl = this.querySelector('[slot="anchor"]');
    this.anchorEl instanceof HTMLSlotElement && (this.anchorEl = this.anchorEl.assignedElements({ flatten: !0 })[0]), this.anchorEl && this.start();
  }
  start() {
    this.anchorEl && (this.cleanup = Tn(this.anchorEl, this.popup, () => {
      this.reposition();
    }));
  }
  async stop() {
    return new Promise((t) => {
      this.cleanup ? (this.cleanup(), this.cleanup = void 0, this.removeAttribute("data-current-placement"), this.style.removeProperty("--auto-size-available-width"), this.style.removeProperty("--auto-size-available-height"), requestAnimationFrame(() => t())) : t();
    });
  }
  /** Forces the popup to recalculate and reposition itself. */
  reposition() {
    if (!this.active || !this.anchorEl)
      return;
    const t = [
      // The offset middleware goes first
      zn({ mainAxis: this.distance, crossAxis: this.skidding })
    ];
    this.sync ? t.push(
      Ns({
        apply: ({ rects: i }) => {
          const s = this.sync === "width" || this.sync === "both", o = this.sync === "height" || this.sync === "both";
          this.popup.style.width = s ? `${i.reference.width}px` : "", this.popup.style.height = o ? `${i.reference.height}px` : "";
        }
      })
    ) : (this.popup.style.width = "", this.popup.style.height = ""), this.flip && t.push(
      In({
        boundary: this.flipBoundary,
        // @ts-expect-error - We're converting a string attribute to an array here
        fallbackPlacements: this.flipFallbackPlacements,
        fallbackStrategy: this.flipFallbackStrategy === "best-fit" ? "bestFit" : "initialPlacement",
        padding: this.flipPadding
      })
    ), this.shift && t.push(
      Dn({
        boundary: this.shiftBoundary,
        padding: this.shiftPadding
      })
    ), this.autoSize ? t.push(
      Ns({
        boundary: this.autoSizeBoundary,
        padding: this.autoSizePadding,
        apply: ({ availableWidth: i, availableHeight: s }) => {
          this.autoSize === "vertical" || this.autoSize === "both" ? this.style.setProperty("--auto-size-available-height", `${s}px`) : this.style.removeProperty("--auto-size-available-height"), this.autoSize === "horizontal" || this.autoSize === "both" ? this.style.setProperty("--auto-size-available-width", `${i}px`) : this.style.removeProperty("--auto-size-available-width");
        }
      })
    ) : (this.style.removeProperty("--auto-size-available-width"), this.style.removeProperty("--auto-size-available-height")), this.arrow && t.push(
      Ln({
        element: this.arrowEl,
        padding: this.arrowPadding
      })
    );
    const e = this.strategy === "absolute" ? (i) => ie.getOffsetParent(i, Mn) : ie.getOffsetParent;
    Rn(this.anchorEl, this.popup, {
      placement: this.placement,
      middleware: t,
      strategy: this.strategy,
      platform: {
        ...ie,
        getOffsetParent: e
      }
    }).then(({ x: i, y: s, middlewareData: o, placement: r }) => {
      const n = getComputedStyle(this).direction === "rtl", a = { top: "bottom", right: "left", bottom: "top", left: "right" }[r.split("-")[0]];
      if (this.setAttribute("data-current-placement", r), Object.assign(this.popup.style, {
        left: `${i}px`,
        top: `${s}px`
      }), this.arrow) {
        const l = o.arrow.x, c = o.arrow.y;
        let d = "", h = "", u = "", p = "";
        if (this.arrowPlacement === "start") {
          const m = typeof l == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
          d = typeof c == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "", h = n ? m : "", p = n ? "" : m;
        } else if (this.arrowPlacement === "end") {
          const m = typeof l == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
          h = n ? "" : m, p = n ? m : "", u = typeof c == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
        } else this.arrowPlacement === "center" ? (p = typeof l == "number" ? "calc(50% - var(--arrow-size-diagonal))" : "", d = typeof c == "number" ? "calc(50% - var(--arrow-size-diagonal))" : "") : (p = typeof l == "number" ? `${l}px` : "", d = typeof c == "number" ? `${c}px` : "");
        Object.assign(this.arrowEl.style, {
          top: d,
          right: h,
          bottom: u,
          left: p,
          [a]: "calc(var(--arrow-size-diagonal) * -1)"
        });
      }
    }), requestAnimationFrame(() => this.updateHoverBridge()), this.emit("e-notify");
  }
  render() {
    return _`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${kt({
      "popup-hover-bridge": !0,
      "popup-hover-bridge--visible": this.hoverBridge && this.active
    })}
      ></span>

      <div
        part="popup"
        class=${kt({
      popup: !0,
      "popup--active": this.active,
      "popup--fixed": this.strategy === "fixed",
      "popup--has-arrow": this.arrow
    })}
      >
        <slot></slot>
        ${this.arrow ? _`<div part="arrow" class="popup__arrow" role="presentation"></div>` : ""}
      </div>
    `;
  }
};
w.styles = [A`
    :host {
        box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
        box-sizing: inherit;
    }

    [hidden] {
        display: none !important;
    }
    :host {
        --arrow-color: hsl(203.1 80.4% 36.1%);
        --arrow-size: 6px;

        /*
         * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
         * 0.7071 is derived from sin(45), which is the diagonal size of the arrow's container after rotating.
         */
        --arrow-size-diagonal: calc(var(--arrow-size) * 0.7071);
        --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));

        display: contents;
      }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);
  }

  .popup--fixed {
    position: fixed;
  }

  .popup:not(.popup--active) {
    display: none;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--arrow-size-diagonal) * 2);
    height: calc(var(--arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--arrow-color);
    z-index: -1;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge--visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: calc(var(--e-z-index-dropdown) - 1);
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

    `];
E([
  G(".popup")
], w.prototype, "popup", 2);
E([
  G(".popup__arrow")
], w.prototype, "arrowEl", 2);
E([
  f()
], w.prototype, "anchor", 2);
E([
  f({ type: Boolean, reflect: !0 })
], w.prototype, "active", 2);
E([
  f({ reflect: !0 })
], w.prototype, "placement", 2);
E([
  f({ reflect: !0 })
], w.prototype, "strategy", 2);
E([
  f({ type: Number })
], w.prototype, "distance", 2);
E([
  f({ type: Number })
], w.prototype, "skidding", 2);
E([
  f({ type: Boolean })
], w.prototype, "arrow", 2);
E([
  f({ attribute: "arrow-placement" })
], w.prototype, "arrowPlacement", 2);
E([
  f({ attribute: "arrow-padding", type: Number })
], w.prototype, "arrowPadding", 2);
E([
  f({ type: Boolean })
], w.prototype, "flip", 2);
E([
  f({
    attribute: "flip-fallback-placements",
    converter: {
      fromAttribute: (t) => t.split(" ").map((e) => e.trim()).filter((e) => e !== ""),
      toAttribute: (t) => t.join(" ")
    }
  })
], w.prototype, "flipFallbackPlacements", 2);
E([
  f({ attribute: "flip-fallback-strategy" })
], w.prototype, "flipFallbackStrategy", 2);
E([
  f({ type: Object })
], w.prototype, "flipBoundary", 2);
E([
  f({ attribute: "flip-padding", type: Number })
], w.prototype, "flipPadding", 2);
E([
  f({ type: Boolean })
], w.prototype, "shift", 2);
E([
  f({ type: Object })
], w.prototype, "shiftBoundary", 2);
E([
  f({ attribute: "shift-padding", type: Number })
], w.prototype, "shiftPadding", 2);
E([
  f({ attribute: "auto-size" })
], w.prototype, "autoSize", 2);
E([
  f()
], w.prototype, "sync", 2);
E([
  f({ type: Object })
], w.prototype, "autoSizeBoundary", 2);
E([
  f({ attribute: "auto-size-padding", type: Number })
], w.prototype, "autoSizePadding", 2);
E([
  f({ attribute: "hover-bridge", type: Boolean })
], w.prototype, "hoverBridge", 2);
w = E([
  P("e-popup")
], w);
function fe(t, e, i) {
  return new Promise((s) => {
    if ((i == null ? void 0 : i.duration) === 1 / 0)
      throw new Error("Promise-based animations must be finite.");
    const o = t.animate(e, {
      ...i,
      duration: jn() ? 0 : i.duration
    });
    o.addEventListener("cancel", s, { once: !0 }), o.addEventListener("finish", s, { once: !0 });
  });
}
function Bs(t) {
  return t = t.toString().toLowerCase(), t.indexOf("ms") > -1 ? parseFloat(t) : t.indexOf("s") > -1 ? parseFloat(t) * 1e3 : parseFloat(t);
}
function jn() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function he(t) {
  return Promise.all(
    t.getAnimations().map((e) => new Promise((i) => {
      e.cancel(), requestAnimationFrame(i);
    }))
  );
}
function Us(t, e) {
  return t.map((i) => ({
    ...i,
    height: i.height === "auto" ? `${e}px` : i.height
  }));
}
const ai = /* @__PURE__ */ new Map(), Hn = /* @__PURE__ */ new WeakMap();
function Wn(t) {
  return t ?? { keyframes: [], options: { duration: 0 } };
}
function Fs(t, e) {
  return e.toLowerCase() === "rtl" ? {
    keyframes: t.rtlKeyframes || t.keyframes,
    options: t.options
  } : t;
}
function Ce(t, e) {
  ai.set(t, Wn(e));
}
function pe(t, e, i) {
  const s = Hn.get(t);
  if (s != null && s[e])
    return Fs(s[e], i.dir);
  const o = ai.get(e);
  return o ? Fs(o, i.dir) : {
    keyframes: [],
    options: { duration: 0 }
  };
}
var Yn = Object.defineProperty, Xn = Object.getOwnPropertyDescriptor, W = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Xn(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Yn(e, i, o), o;
};
let R = class extends O {
  constructor() {
    super(), this.content = "", this.placement = "top", this.disabled = !1, this.distance = 8, this.open = !1, this.skidding = 0, this.trigger = "hover focus", this.hoist = !1, this.handleBlur = () => {
      this.hasTrigger("focus") && this.hide();
    }, this.handleClick = () => {
      this.hasTrigger("click") && (this.open ? this.hide() : this.show());
    }, this.handleFocus = () => {
      this.hasTrigger("focus") && this.show();
    }, this.handleDocumentKeyDown = (t) => {
      t.key === "Escape" && (t.stopPropagation(), this.hide());
    }, this.handleMouseOver = () => {
      if (this.hasTrigger("hover")) {
        const t = Bs(getComputedStyle(this).getPropertyValue("--show-delay"));
        clearTimeout(this.hoverTimeout), this.hoverTimeout = window.setTimeout(() => this.show(), t);
      }
    }, this.handleMouseOut = () => {
      if (this.hasTrigger("hover")) {
        const t = Bs(getComputedStyle(this).getPropertyValue("--hide-delay"));
        clearTimeout(this.hoverTimeout), this.hoverTimeout = window.setTimeout(() => this.hide(), t);
      }
    }, this.addEventListener("blur", this.handleBlur, !0), this.addEventListener("focus", this.handleFocus, !0), this.addEventListener("click", this.handleClick), this.addEventListener("mouseover", this.handleMouseOver), this.addEventListener("mouseout", this.handleMouseOut);
  }
  disconnectedCallback() {
    var t;
    (t = this.closeWatcher) == null || t.destroy(), document.removeEventListener("keydown", this.handleDocumentKeyDown);
  }
  firstUpdated() {
    this.body.hidden = !this.open, this.open && (this.popup.active = !0, this.popup.reposition());
  }
  hasTrigger(t) {
    return this.trigger.split(" ").includes(t);
  }
  async handleOpenChange() {
    var t, e;
    if (this.open) {
      if (this.disabled)
        return;
      "CloseWatcher" in window ? ((t = this.closeWatcher) == null || t.destroy(), this.closeWatcher = new CloseWatcher(), this.closeWatcher.onclose = () => {
        this.hide();
      }) : document.addEventListener("keydown", this.handleDocumentKeyDown), await he(this.body), this.body.hidden = !1, this.popup.active = !0;
      const { keyframes: i, options: s } = pe(this, "tooltip.show", { dir: this.dir });
      await fe(this.popup.popup, i, s), this.popup.reposition();
    } else {
      (e = this.closeWatcher) == null || e.destroy(), document.removeEventListener("keydown", this.handleDocumentKeyDown), await he(this.body);
      const { keyframes: i, options: s } = pe(this, "tooltip.hide", { dir: this.dir });
      await fe(this.popup.popup, i, s), this.popup.active = !1, this.body.hidden = !0;
    }
  }
  async handleOptionsChange() {
    this.hasUpdated && (await this.updateComplete, this.popup.reposition());
  }
  handleDisabledChange() {
    this.disabled && this.open && this.hide();
  }
  /** Shows the tooltip. */
  async show() {
    this.open || (this.open = !0);
  }
  /** Hides the tooltip */
  async hide() {
    this.open && (this.open = !1);
  }
  //
  // NOTE: Tooltip is a bit unique in that we're using aria-live instead of aria-labelledby to trick screen readers into
  // announcing the content. It works really well, but it violates an accessibility rule. We're also adding the
  // aria-describedby attribute to a slot, which is required by <e-popup> to correctly locate the first assigned
  // element, otherwise positioning is incorrect.
  //
  render() {
    return _`
      <e-popup
        part="base"
        exportparts="
          popup:base__popup,
          arrow:base__arrow
        "
        class=${kt({
      tooltip: !0,
      "tooltip--open": this.open
    })}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        strategy=${this.hoist ? "fixed" : "absolute"}
        flip
        shift
        arrow
        hover-bridge
      >
        ${""}
        <slot slot="anchor" aria-describedby="tooltip"></slot>

        ${""}
        <div part="body" id="tooltip" class="tooltip__body" role="tooltip" aria-live=${this.open ? "polite" : "off"}>
          <slot name="content">${this.content}</slot>
        </div>
      </sl-popup>
    `;
  }
};
R.styles = [A`
    :host {
        box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
        box-sizing: inherit;
    }

    [hidden] {
        display: none !important;
    }
:host {
    --max-width: 20rem;
    --hide-delay: 0ms;
    --show-delay: 150ms;

    display: contents;
  }

  .tooltip {
    --arrow-size: var(--e-tooltip-arrow-size);
    --arrow-color: var(--e-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: var(--e-z-index-tooltip);
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .tooltip__body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--e-tooltip-border-radius);
    background-color: var(--e-tooltip-background-color);
    font-family: var(--e-tooltip-font-family);
    font-size: var(--e-tooltip-font-size);
    font-weight: var(--e-tooltip-font-weight);
    line-height: var(--e-tooltip-line-height);
    text-align: start;
    white-space: normal;
    color: var(--e-tooltip-color);
    padding: var(--e-tooltip-padding);
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }`];
R.dependencies = { "e-popup": w };
W([
  G("slot:not([name])")
], R.prototype, "defaultSlot", 2);
W([
  G(".tooltip__body")
], R.prototype, "body", 2);
W([
  G("e-popup")
], R.prototype, "popup", 2);
W([
  f()
], R.prototype, "content", 2);
W([
  f()
], R.prototype, "placement", 2);
W([
  f({ type: Boolean, reflect: !0 })
], R.prototype, "disabled", 2);
W([
  f({ type: Number })
], R.prototype, "distance", 2);
W([
  f({ type: Boolean, reflect: !0 })
], R.prototype, "open", 2);
W([
  f({ type: Number })
], R.prototype, "skidding", 2);
W([
  f()
], R.prototype, "trigger", 2);
W([
  f({ type: Boolean })
], R.prototype, "hoist", 2);
W([
  j("open", { waitUntilFirstUpdate: !0 })
], R.prototype, "handleOpenChange", 1);
W([
  j(["content", "distance", "hoist", "placement", "skidding"])
], R.prototype, "handleOptionsChange", 1);
W([
  j("disabled")
], R.prototype, "handleDisabledChange", 1);
R = W([
  P("e-tooltip")
], R);
Ce("tooltip.show", {
  keyframes: [
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1 }
  ],
  options: { duration: 150, easing: "ease" }
});
Ce("tooltip.hide", {
  keyframes: [
    { opacity: 1, scale: 1 },
    { opacity: 0, scale: 0.8 }
  ],
  options: { duration: 150, easing: "ease" }
});
class Kn {
  constructor(e, ...i) {
    this.slotNames = [], this.handleSlotChange = (s) => {
      const o = s.target;
      (this.slotNames.includes("[default]") && !o.name || o.name && this.slotNames.includes(o.name)) && this.host.requestUpdate();
    }, (this.host = e).addController(this), this.slotNames = i;
  }
  hasDefaultSlot() {
    return [...this.host.childNodes].some((e) => {
      if (e.nodeType === e.TEXT_NODE && e.textContent.trim() !== "")
        return !0;
      if (e.nodeType === e.ELEMENT_NODE) {
        const i = e;
        if (i.tagName.toLowerCase() === "sl-visually-hidden")
          return !1;
        if (!i.hasAttribute("slot"))
          return !0;
      }
      return !1;
    });
  }
  hasNamedSlot(e) {
    return this.host.querySelector(`:scope > [slot="${e}"]`) !== null;
  }
  test(e) {
    return e === "[default]" ? this.hasDefaultSlot() : this.hasNamedSlot(e);
  }
  hostConnected() {
    this.host.shadowRoot.addEventListener("slotchange", this.handleSlotChange);
  }
  hostDisconnected() {
    this.host.shadowRoot.removeEventListener("slotchange", this.handleSlotChange);
  }
}
function Vn(t) {
  if (!t)
    return "";
  const e = t.assignedNodes({ flatten: !0 });
  let i = "";
  return [...e].forEach((s) => {
    s.nodeType === Node.TEXT_NODE && (i += s.textContent);
  }), i;
}
const Gn = _`<svg xmlns="http://www.w3.org/2000/svg" style="display: block;height: 100%;width: 100%;" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/></svg>`, qn = _`<svg xmlns="http://www.w3.org/2000/svg" style="display: block;height: 100%;width: 100%;" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" part="svg"><path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"></path></svg>`, Qn = _`<svg xmlns="http://www.w3.org/2000/svg" style="display: block;height: 100%;width: 100%;" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" part="svg"><path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"></path></svg>`;
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Zn = (t) => t.strings === void 0;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Xt = (t, e) => {
  var s;
  const i = t._$AN;
  if (i === void 0) return !1;
  for (const o of i) (s = o._$AO) == null || s.call(o, e, !1), Xt(o, e);
  return !0;
}, ue = (t) => {
  let e, i;
  do {
    if ((e = t._$AM) === void 0) break;
    i = e._$AN, i.delete(t), t = e;
  } while ((i == null ? void 0 : i.size) === 0);
}, li = (t) => {
  for (let e; e = t._$AM; t = e) {
    let i = e._$AN;
    if (i === void 0) e._$AN = i = /* @__PURE__ */ new Set();
    else if (i.has(t)) break;
    i.add(t), ea(e);
  }
};
function Jn(t) {
  this._$AN !== void 0 ? (ue(this), this._$AM = t, li(this)) : this._$AM = t;
}
function ta(t, e = !1, i = 0) {
  const s = this._$AH, o = this._$AN;
  if (o !== void 0 && o.size !== 0) if (e) if (Array.isArray(s)) for (let r = i; r < s.length; r++) Xt(s[r], !1), ue(s[r]);
  else s != null && (Xt(s, !1), ue(s));
  else Xt(this, t);
}
const ea = (t) => {
  t.type == as.CHILD && (t._$AP ?? (t._$AP = ta), t._$AQ ?? (t._$AQ = Jn));
};
class sa extends cs {
  constructor() {
    super(...arguments), this._$AN = void 0;
  }
  _$AT(e, i, s) {
    super._$AT(e, i, s), li(this), this.isConnected = e._$AU;
  }
  _$AO(e, i = !0) {
    var s, o;
    e !== this.isConnected && (this.isConnected = e, e ? (s = this.reconnected) == null || s.call(this) : (o = this.disconnected) == null || o.call(this)), i && (Xt(this, e), ue(this));
  }
  setValue(e) {
    if (Zn(this._$Ct)) this._$Ct._$AI(e, this);
    else {
      const i = [...this._$Ct._$AH];
      i[this._$Ci] = e, this._$Ct._$AI(i, this, 0);
    }
  }
  disconnected() {
  }
  reconnected() {
  }
}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ci = () => new ia();
class ia {
}
const Be = /* @__PURE__ */ new WeakMap(), di = ls(class extends sa {
  render(t) {
    return T;
  }
  update(t, [e]) {
    var s;
    const i = e !== this.Y;
    return i && this.Y !== void 0 && this.rt(void 0), (i || this.lt !== this.ct) && (this.Y = e, this.ht = (s = t.options) == null ? void 0 : s.host, this.rt(this.ct = t.element)), T;
  }
  rt(t) {
    if (this.isConnected || (t = void 0), typeof this.Y == "function") {
      const e = this.ht ?? globalThis;
      let i = Be.get(e);
      i === void 0 && (i = /* @__PURE__ */ new WeakMap(), Be.set(e, i)), i.get(this.Y) !== void 0 && this.Y.call(this.ht, void 0), i.set(this.Y, t), t !== void 0 && this.Y.call(this.ht, t);
    } else this.Y.value = t;
  }
  get lt() {
    var t, e;
    return typeof this.Y == "function" ? (t = Be.get(this.ht ?? globalThis)) == null ? void 0 : t.get(this.Y) : (e = this.Y) == null ? void 0 : e.value;
  }
  disconnected() {
    this.lt === this.ct && this.rt(void 0);
  }
  reconnected() {
    this.rt(this.ct);
  }
});
class oa {
  constructor(e, i) {
    this.popupRef = ci(), this.enableSubmenuTimer = -1, this.isConnected = !1, this.isPopupConnected = !1, this.skidding = 0, this.submenuOpenDelay = 100, this.handleMouseMove = (s) => {
      this.host.style.setProperty("--safe-triangle-cursor-x", `${s.clientX}px`), this.host.style.setProperty("--safe-triangle-cursor-y", `${s.clientY}px`);
    }, this.handleMouseOver = () => {
      this.hasSlotController.test("submenu") && this.enableSubmenu();
    }, this.handleKeyDown = (s) => {
      switch (s.key) {
        case "Escape":
        case "Tab":
          this.disableSubmenu();
          break;
        case "ArrowLeft":
          s.target !== this.host && (s.preventDefault(), s.stopPropagation(), this.host.focus(), this.disableSubmenu());
          break;
        case "ArrowRight":
        case "Enter":
        case " ":
          this.handleSubmenuEntry(s);
          break;
      }
    }, this.handleClick = (s) => {
      var o;
      s.target === this.host ? (s.preventDefault(), s.stopPropagation()) : s.target instanceof Element && (s.target.tagName === "e-menu-item" || (o = s.target.role) != null && o.startsWith("menuitem")) && this.disableSubmenu();
    }, this.handleFocusOut = (s) => {
      s.relatedTarget && s.relatedTarget instanceof Element && this.host.contains(s.relatedTarget) || this.disableSubmenu();
    }, this.handlePopupMouseover = (s) => {
      s.stopPropagation();
    }, this.handlePopupReposition = () => {
      const s = this.host.renderRoot.querySelector("slot[name='submenu']"), o = s == null ? void 0 : s.assignedElements({ flatten: !0 }).filter((d) => d.localName === "e-menu")[0], r = this.host.calcDir() === "rtl";
      if (!o)
        return;
      const { left: n, top: a, width: l, height: c } = o.getBoundingClientRect();
      this.host.style.setProperty("--safe-triangle-submenu-start-x", `${r ? n + l : n}px`), this.host.style.setProperty("--safe-triangle-submenu-start-y", `${a}px`), this.host.style.setProperty("--safe-triangle-submenu-end-x", `${r ? n + l : n}px`), this.host.style.setProperty("--safe-triangle-submenu-end-y", `${a + c}px`);
    }, (this.host = e).addController(this), this.hasSlotController = i;
  }
  hostConnected() {
    this.hasSlotController.test("submenu") && !this.host.disabled && this.addListeners();
  }
  hostDisconnected() {
    this.removeListeners();
  }
  hostUpdated() {
    this.hasSlotController.test("submenu") && !this.host.disabled ? (this.addListeners(), this.updateSkidding()) : this.removeListeners();
  }
  addListeners() {
    this.isConnected || (this.host.addEventListener("mousemove", this.handleMouseMove), this.host.addEventListener("mouseover", this.handleMouseOver), this.host.addEventListener("keydown", this.handleKeyDown), this.host.addEventListener("click", this.handleClick), this.host.addEventListener("focusout", this.handleFocusOut), this.isConnected = !0), this.isPopupConnected || this.popupRef.value && (this.popupRef.value.addEventListener("mouseover", this.handlePopupMouseover), this.popupRef.value.addEventListener("e-notify", this.handlePopupReposition), this.isPopupConnected = !0);
  }
  removeListeners() {
    this.isConnected && (this.host.removeEventListener("mousemove", this.handleMouseMove), this.host.removeEventListener("mouseover", this.handleMouseOver), this.host.removeEventListener("keydown", this.handleKeyDown), this.host.removeEventListener("click", this.handleClick), this.host.removeEventListener("focusout", this.handleFocusOut), this.isConnected = !1), this.isPopupConnected && this.popupRef.value && (this.popupRef.value.removeEventListener("mouseover", this.handlePopupMouseover), this.popupRef.value.removeEventListener("e-reposition", this.handlePopupReposition), this.isPopupConnected = !1);
  }
  handleSubmenuEntry(e) {
    const i = this.host.renderRoot.querySelector("slot[name='submenu']");
    if (!i) {
      console.error("Cannot activate a submenu if no corresponding menuitem can be found.", this);
      return;
    }
    let s = null;
    for (const o of i.assignedElements())
      if (s = o.querySelectorAll("e-menu-item, [role^='menuitem']"), s.length !== 0)
        break;
    if (!(!s || s.length === 0)) {
      s[0].setAttribute("tabindex", "0");
      for (let o = 1; o !== s.length; ++o)
        s[o].setAttribute("tabindex", "-1");
      this.popupRef.value && (e.preventDefault(), e.stopPropagation(), this.popupRef.value.active ? s[0] instanceof HTMLElement && s[0].focus() : (this.enableSubmenu(!1), this.host.updateComplete.then(() => {
        s[0] instanceof HTMLElement && s[0].focus();
      }), this.host.requestUpdate()));
    }
  }
  setSubmenuState(e) {
    this.popupRef.value && this.popupRef.value.active !== e && (this.popupRef.value.active = e, this.host.requestUpdate());
  }
  // Shows the submenu. Supports disabling the opening delay, e.g. for keyboard events that want to set the focus to the
  // newly opened menu.
  enableSubmenu(e = !0) {
    e ? (window.clearTimeout(this.enableSubmenuTimer), this.enableSubmenuTimer = window.setTimeout(() => {
      this.setSubmenuState(!0);
    }, this.submenuOpenDelay)) : this.setSubmenuState(!0);
  }
  disableSubmenu() {
    window.clearTimeout(this.enableSubmenuTimer), this.setSubmenuState(!1);
  }
  // Calculate the space the top of a menu takes-up, for aligning the popup menu-item with the activating element.
  updateSkidding() {
    var o;
    if (!((o = this.host.parentElement) != null && o.computedStyleMap))
      return;
    const e = this.host.parentElement.computedStyleMap(), s = ["padding-top", "border-top-width", "margin-top"].reduce((r, n) => {
      const a = e.get(n) ?? new CSSUnitValue(0, "px"), c = (a instanceof CSSUnitValue ? a : new CSSUnitValue(0, "px")).to("px");
      return r - c.value;
    }, 0);
    this.skidding = s;
  }
  isExpanded() {
    return this.popupRef.value ? this.popupRef.value.active : !1;
  }
  renderSubmenu() {
    const e = this.host.calcDir() === "ltr";
    return this.isConnected ? _`
          <e-popup
            ${di(this.popupRef)}
            placement=${e ? "right-start" : "left-start"}
            anchor="anchor"
            flip
            flip-fallback-strategy="best-fit"
            skidding="${this.skidding}"
            strategy="fixed"
          >
            <slot name="submenu"></slot>
          </e-popup>
        ` : _` <slot name="submenu" hidden></slot> `;
  }
}
const $e = A`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`;
var ra = Object.defineProperty, na = Object.getOwnPropertyDescriptor, jt = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? na(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && ra(e, i, o), o;
};
let dt = class extends O {
  constructor() {
    super(...arguments), this.value = "", this.disabled = !1, this.hasSlotController = new Kn(this, "submenu"), this.submenuController = new oa(this, this.hasSlotController), this.handleHostClick = (t) => {
      this.disabled && (t.preventDefault(), t.stopImmediatePropagation());
    }, this.handleMouseOver = (t) => {
      this.focus(), t.stopPropagation();
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("click", this.handleHostClick), this.addEventListener("mouseover", this.handleMouseOver);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("click", this.handleHostClick), this.removeEventListener("mouseover", this.handleMouseOver);
  }
  handleDefaultSlotChange() {
    const t = this.getTextLabel();
    if (typeof this.cachedTextLabel > "u") {
      this.cachedTextLabel = t;
      return;
    }
    t !== this.cachedTextLabel && (this.cachedTextLabel = t, this.emit("slotchange", { bubbles: !0, composed: !1, cancelable: !1 }));
  }
  handleDisabledChange() {
    this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  /** Returns a text label based on the contents of the menu item's default slot. */
  getTextLabel() {
    return Vn(this.defaultSlot);
  }
  isSubmenu() {
    return this.hasSlotController.test("submenu");
  }
  render() {
    const t = this.calcDir() === "rtl", e = this.submenuController.isExpanded();
    return _`
      <div
        id="anchor"
        part="base"
        class=${kt({
      "menu-item": !0,
      "menu-item--rtl": t,
      "menu-item--disabled": this.disabled,
      "menu-item--has-submenu": this.isSubmenu(),
      "menu-item--submenu-expanded": e
    })}
        ?aria-haspopup="${this.isSubmenu()}"
        ?aria-expanded="${!!e}"
      >
        <slot name="prefix" part="prefix" class="menu-item__prefix"></slot>
        <slot part="label" class="menu-item__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot name="suffix" part="suffix" class="menu-item__suffix"></slot>
        <span part="submenu-icon" class="menu-item__chevron">
          <div class="icon" aria-hidden="true">
            ${t ? qn : Qn}
          </div>
        </span>

        ${this.submenuController.renderSubmenu()}
      </div>
    `;
  }
};
dt.styles = [$e, A`
     :host {
        --submenu-offset: -2px;
        display: block;
      }

      :host([inert]) {
        display: none;
      }

      .menu-item {
        position: relative;
        display: flex;
        align-items: center;
        padding-inline: 1rem;
        font-family: var(--e-font);
        font-size: var(--e-font-size);
        font-weight: var(--e-font-weight);
        line-height: var(--e-line-height);
        color: var(--e-font-color);
        letter-spacing: normal;
        transition: 150ms fill;
        user-select: none;
        -webkit-user-select: none;
        white-space: nowrap;
        cursor: pointer;
        min-height: 3rem;
      }

      .menu-item.menu-item--disabled {
        outline: none;
        opacity: 0.5;
        cursor: not-allowed;
      }

      .menu-item .menu-item__label {
        flex: 1 1 auto;
        display: inline-block;
        text-overflow: ellipsis;
        overflow: hidden;
      }

      .menu-item .menu-item__prefix {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        margin-inline-end: 1rem;
        font-size: var(--e-icon-font-size);
      }

      .menu-item .menu-item__prefix::slotted(*) {
        margin-inline-end: 0.5rem;
      }

      .menu-item .menu-item__suffix {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
      }

      .menu-item .menu-item__suffix::slotted(*) {
        margin-inline-start: 0.5rem;
      }

      /* Safe triangle */
      .menu-item--submenu-expanded::after {
        content: '';
        position: fixed;
        z-index: calc(var(--e-z-index-dropdown) - 1);
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        clip-path: polygon(
          var(--safe-triangle-cursor-x, 0) var(--safe-triangle-cursor-y, 0),
          var(--safe-triangle-submenu-start-x, 0) var(--safe-triangle-submenu-start-y, 0),
          var(--safe-triangle-submenu-end-x, 0) var(--safe-triangle-submenu-end-y, 0)
        );
      }

      :host(:focus-visible) {
        outline: none;
      }

      :host(:hover:not([aria-disabled='true'], :focus-visible)) .menu-item,
      .menu-item--submenu-expanded {
        background-color: var(--e-color-neutral-100);
        color: var(--e-color-neutral-1000);
      }

      :host(:focus-visible) .menu-item {
        outline: none;
        background-color: var(--e-color-primary-600);
        opacity: 1;
      }

      .menu-item .menu-item__chevron {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 1.5em;
        visibility: hidden;
      }

      .menu-item--has-submenu .menu-item__chevron {
        visibility: visible;
      }

      /* Add elevation and z-index to submenus */
      e-popup::part(popup) {
        box-shadow: 0 2px 8px hsl(240 3.8% 46.1% / 12%);
        z-index: var(--e-z-index-dropdown);
        margin-left: var(--submenu-offset);
      }

      .menu-item--rtl e-popup::part(popup) {
        margin-left: calc(-1 * var(--submenu-offset));
      }

      .icon {
        display: inline-block;
        width: 1em;
        height: 1em;
        box-sizing: content-box !important;
      }

      @media (forced-colors: active) {
        :host(:hover:not([aria-disabled='true'])) .menu-item,
        :host(:focus-visible) .menu-item {
          outline: dashed 1px SelectedItem;
          outline-offset: -1px;
        }
      }`];
dt.dependencies = {
  "e-popup": w
};
jt([
  G("slot:not([name])")
], dt.prototype, "defaultSlot", 2);
jt([
  G(".menu-item")
], dt.prototype, "menuItem", 2);
jt([
  f()
], dt.prototype, "value", 2);
jt([
  f({ type: Boolean, reflect: !0 })
], dt.prototype, "disabled", 2);
jt([
  j("disabled")
], dt.prototype, "handleDisabledChange", 1);
dt = jt([
  P("e-menu-item")
], dt);
var aa = Object.defineProperty, la = Object.getOwnPropertyDescriptor, fi = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? la(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && aa(e, i, o), o;
};
let me = class extends O {
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "menu");
  }
  disconnectedCallback() {
    super.disconnectedCallback();
  }
  handleClick(t) {
    const e = t.composedPath().find((s) => {
      var o;
      return ((o = s == null ? void 0 : s.getAttribute) == null ? void 0 : o.call(s, "role")) === "menuitem";
    });
    if (!e) return;
    const i = e;
    this.emit("e-select", { detail: { item: i } });
  }
  handleKeyDown(t) {
    if (t.key === "Enter" || t.key === " ") {
      const e = this.getCurrentItem();
      t.preventDefault(), t.stopPropagation(), e == null || e.click();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(t.key)) {
      const e = this.getAllItems(), i = this.getCurrentItem();
      let s = i ? e.indexOf(i) : 0;
      e.length > 0 && (t.preventDefault(), t.stopPropagation(), t.key === "ArrowDown" ? s++ : t.key === "ArrowUp" ? s-- : t.key === "Home" ? s = 0 : t.key === "End" && (s = e.length - 1), s < 0 && (s = e.length - 1), s > e.length - 1 && (s = 0), this.setCurrentItem(e[s]), e[s].focus());
    }
  }
  handleMouseDown(t) {
    const e = t.target;
    this.isMenuItem(e) && this.setCurrentItem(e);
  }
  handleSlotChange() {
    const t = this.getAllItems();
    t.length > 0 && this.setCurrentItem(t[0]);
  }
  isMenuItem(t) {
    return t.tagName.toLowerCase() === "e-menu-item" || t.getAttribute("role") === "menuitem";
  }
  /** @internal Gets all slotted menu items, ignoring dividers, headers, and other elements. */
  getAllItems() {
    return [...this.defaultSlot.assignedElements({ flatten: !0 })].filter((t) => !(t.inert || !this.isMenuItem(t)));
  }
  /**
   * @internal Gets the current menu item, which is the menu item that has `tabindex="0"` within the roving tab index.
   * The menu item may or may not have focus, but for keyboard interaction purposes it's considered the "active" item.
   */
  getCurrentItem() {
    return this.getAllItems().find((t) => t.getAttribute("tabindex") === "0");
  }
  /**
   * @internal Sets the current menu item to the specified element. This sets `tabindex="0"` on the target element and
   * `tabindex="-1"` to all other items. This method must be called prior to setting focus on a menu item.
   */
  setCurrentItem(t) {
    this.getAllItems().forEach((i) => {
      i.setAttribute("tabindex", i === t ? "0" : "-1");
    });
  }
  render() {
    return _`
          <slot
            @slotchange=${this.handleSlotChange}
            @click=${this.handleClick}
            @keydown=${this.handleKeyDown}
            @mousedown=${this.handleMouseDown}
          ></slot>
        `;
  }
};
me.styles = [$e, A`
    :host {
        display: block;
        position: relative;
        overflow: auto;
        overscroll-behavior: none;
        box-shadow: var(--_e_side_bar_popup_box_shadow);
        background: var(--_e_Group_ContentBackground);
        border-radius: var(--_e_popup_border_radius);
        padding-block: 0.5rem!important;
    }`];
fi([
  G("slot")
], me.prototype, "defaultSlot", 2);
me = fi([
  P("e-menu")
], me);
var oe = {
  className: "",
  color: "currentcolor",
  opacity: 0.1,
  spreadingDuration: ".4s",
  spreadingDelay: "0s",
  spreadingTimingFunction: "linear",
  clearing: !0,
  clearingDuration: "1s",
  clearingDelay: "0s",
  clearingTimingFunction: "ease-in-out",
  centered: !1,
  appendTo: "auto"
}, bt = /* @__PURE__ */ new Map(), Ue, ca = function(t, e) {
  if (e && e !== "auto")
    return e === "target" ? t : e === "parent" ? t.parentElement : document.querySelector(e);
  for (; t && (t instanceof SVGElement || t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement || t instanceof HTMLImageElement || t instanceof HTMLHRElement); )
    t = t.parentElement;
  return t;
};
function Ae(t, e) {
  var i = t.currentTarget, s = t.clientX, o = t.clientY;
  if (i instanceof Element) {
    var r = e ? Object.keys(oe).reduce(function(z, D) {
      return z[D] = e.hasOwnProperty(D) ? e[D] : oe[D], z;
    }, {}) : oe;
    if (!Ue) {
      var n = document.createElement("div");
      n.innerHTML = '<div style="float:left;position:relative;isolation:isolate;pointer-events:none"><div style="position:absolute;overflow:hidden;transform-origin:0 0"><div style="border-radius:50%;transform:scale(0)"></div></div></div>', Ue = n.firstChild;
    }
    var a = i.getBoundingClientRect();
    if (r.centered && r.centered !== "false")
      s = a.left + a.width * 0.5, o = a.top + a.height * 0.5;
    else {
      if (typeof s != "number" || typeof o != "number")
        return;
      var l = 1 / (+getComputedStyle(document.body).zoom || 1);
      s = s * l, o = o * l;
    }
    var c = getComputedStyle(i), d = function(z) {
      var D = z && /^var\((--.+)\)$/.exec(z);
      return D ? c.getPropertyValue(D[1]) : z;
    }, h = ca(i, r.appendTo), u = h.appendChild(Ue.cloneNode(!0));
    u.style.zIndex = (+c.zIndex || 0) + 1;
    var p = u.firstChild;
    {
      var m = p.getBoundingClientRect(), g = p.style;
      g.top = a.top - m.top + "px", g.left = a.left - m.left + "px", g.width = a.width + "px", g.height = a.height + "px", g.opacity = d(r.opacity), g.borderTopLeftRadius = c.borderTopLeftRadius, g.borderTopRightRadius = c.borderTopRightRadius, g.borderBottomLeftRadius = c.borderBottomLeftRadius, g.borderBottomRightRadius = c.borderBottomRightRadius, g.clipPath = c.clipPath, m = p.getBoundingClientRect();
      var y = a.width / m.width, b = a.height / m.height;
      g.transform = "scale(" + y + "," + b + ") translate(" + (a.left - m.left) + "px," + (a.top - m.top) + "px)";
    }
    {
      var v = Math.max(s - a.left, a.right - s), x = Math.max(o - a.top, a.bottom - o), S = Math.sqrt(v * v + x * x), C = p.firstChild, k = C.style, Y = d(r.color);
      if (k.backgroundColor = /^currentcolor$/i.test(Y) ? c.color : Y, C.className = r.className, k.width = k.height = S + S + "px", getComputedStyle(h).direction === "rtl" ? k.marginRight = a.right - s - S + "px" : k.marginLeft = s - a.left - S + "px", k.marginTop = o - a.top - S + "px", k.transition = "transform " + d(r.spreadingDuration) + " " + d(r.spreadingTimingFunction) + " " + d(r.spreadingDelay) + ",opacity " + d(r.clearingDuration) + " " + d(r.clearingTimingFunction) + " " + d(r.clearingDelay), C.addEventListener("transitionend", function(z) {
        z.propertyName === "opacity" && u.parentElement && u.parentElement.removeChild(u);
      }), r.clearing && r.clearing !== "false")
        k.opacity = "0";
      else {
        var X = bt.get(i);
        X || bt.set(i, X = /* @__PURE__ */ new Map()), X.set(u, C);
      }
      C.offsetWidth, k.transform = "";
    }
    return u;
  }
}
Ae.clear = function(t, e) {
  if (t) {
    var i = bt.get(t);
    if (i)
      if (e) {
        var s = i.get(e);
        s && (s.style.opacity = "0"), i.delete(e), i.size === 0 && bt.delete(t);
      } else
        i.forEach(function(o) {
          return o.style.opacity = "0";
        }), bt.delete(t);
  } else
    bt.forEach(function(o) {
      return o.forEach(function(r) {
        return r.style.opacity = "0";
      });
    }), bt.clear();
};
Ae.defaultOptions = oe;
Ae._ripplets = bt;
var da = Object.defineProperty, fa = Object.getOwnPropertyDescriptor, J = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? fa(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && da(e, i, o), o;
};
let I = class extends O {
  constructor() {
    super(...arguments), this.isLeaf = !1, this.selectable = !1, this.expanded = !1, this.selected = !1, this.disabled = !1, this.itemRef = ci();
  }
  static isTreeItem(t) {
    return t instanceof Element && t.getAttribute("role") === "treeitem";
  }
  connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "treeitem"), this.setAttribute("tabindex", "-1"), this.isNestedItem() && (this.slot = "children");
  }
  firstUpdated() {
    this.childrenContainer.hidden = !this.expanded, this.childrenContainer.style.height = this.expanded ? "auto" : "0", this.itemRef.value.addEventListener("pointerdown", Ae), this.isLeaf = this.getChildrenItems().length === 0, this.handleExpandedChange();
  }
  async animateCollapse() {
    await he(this.childrenContainer);
    const { keyframes: t, options: e } = pe(this, "tree-item.collapse", { dir: this.calcDir() });
    await fe(
      this.childrenContainer,
      Us(t, this.childrenContainer.scrollHeight),
      e
    ), this.childrenContainer.hidden = !0;
  }
  // Checks whether the item is nested into an item
  isNestedItem() {
    const t = this.parentElement;
    return !!t && I.isTreeItem(t);
  }
  handleChildrenSlotChange() {
    this.isLeaf = this.getChildrenItems().length === 0;
  }
  async animateExpand() {
    await he(this.childrenContainer), this.childrenContainer.hidden = !1;
    const { keyframes: t, options: e } = pe(this, "tree-item.expand", { dir: this.calcDir() });
    await fe(
      this.childrenContainer,
      Us(t, this.childrenContainer.scrollHeight),
      e
    ), this.childrenContainer.style.height = "auto";
  }
  handleDisabledChange() {
    this.setAttribute("aria-disabled", this.disabled ? "true" : "false");
  }
  handleSelectedChange() {
    this.setAttribute("aria-selected", this.selected ? "true" : "false");
  }
  handleExpandedChange() {
    this.isLeaf ? this.removeAttribute("aria-expanded") : this.setAttribute("aria-expanded", this.expanded ? "true" : "false");
  }
  handleExpandAnimation() {
    this.expanded ? this.animateExpand() : this.animateCollapse();
  }
  /** Gets all the nested tree items in this node. */
  getChildrenItems({ includeDisabled: t = !0 } = {}) {
    return this.childrenSlot ? [...this.childrenSlot.assignedElements({ flatten: !0 })].filter(
      (e) => I.isTreeItem(e) && (t || !e.disabled)
    ) : [];
  }
  render() {
    return _`
          <div
            part="base"
            class="${kt({
      "tree-item": !0,
      "tree-item--expanded": this.expanded,
      "tree-item--selected": this.selected,
      "tree-item--disabled": this.disabled,
      "tree-item--leaf": this.isLeaf,
      "tree-item--has-expand-button": !this.isLeaf,
      "tree-item--rtl": this.calcDir() === "rtl"
    })}"
          >
            <div
              ${di(this.itemRef)}
              class="tree-item__item"
              part="item ${this.disabled ? "item--disabled" : ""} ${this.expanded ? "item--expanded" : ""} ${this.selected ? "item--selected" : ""}">
              <div class="tree-item__indentation" part="indentation"></div>

              <div part="prefix-icon" class="prefix-icon">
                <slot name="prefix-icon"></slot>
              </div>

              <slot class="tree-item__label" part="label"></slot>

              <div part="expand-button" class=${kt({ "tree-item__expand-button": !0, "tree-item__expand-button--hidden": this.isLeaf })} aria-hidden="true">
                <div class="icon" aria-hidden="true">
                    ${Gn}
                </div>
              </div>
            </div>

            <div class="tree-item__children" part="children" role="group">
              <slot name="children" @slotchange="${this.handleChildrenSlotChange}"></slot>
            </div>
          </div>`;
  }
};
I.styles = [$e, A`
    :host {
        display: block;
        outline: 0;
        z-index: 0;
    }

    :host(:focus) {
        outline: none;
    }

    .tree-item {
        position: relative;
        display: flex;
        align-items: stretch;
        flex-direction: column;
        color: var(--e-font-color);
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
    }

    .tree-item__expand-button,
    .tree-item__label {
        font-family: var(--e-font);
        font-size: var(--e-font-size);
        font-weight: var(--e-font-weight);
        line-height: var(--e-line-height);
    }

    .tree-item__indentation {
        display: block;
        width: 1em;
        flex-shrink: 0;
    }

    .tree-item__expand-button {
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: content-box;
        padding: 0.5rem;
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        cursor: pointer;
        font-size: var(--e-icon-font-size);
    }

    .prefix-icon{
        align-items: center;
        display: inline-flex;
        font-feature-settings: "liga";
        font-size: var(--e-icon-font-size);
        justify-content: center;
        letter-spacing: normal;
        line-height: 1;
        position: relative;
        text-indent: 0;
        transition: .3s cubic-bezier(.25,.8,.5,1), visibility 0s;
        vertical-align: middle;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;           
        margin-inline-end: 1rem;
    }

    .tree-item__expand-button {
        transition: 250ms rotate ease;
        rotate: 180deg;
    }

    .tree-item--expanded{
        color: var(--e-menu-item__active-color);
    }

    .tree-item--expanded .tree-item__expand-button {
        rotate: 0deg;
    }

    .tree-item__expand-button--hidden {
        display: none;
    }

    .tree-item__item {
        display: flex;
        align-items: center;
        /*border-inline-end: solid 3px transparent;*/
        min-height:3rem;
        padding-inline: 1rem;
        position: relative;
        color: inherit;
    }

    .tree-item--disabled .tree-item__item {
        opacity: 0.5;
        outline: none;
        cursor: not-allowed;
    }

    /*
    :host(:focus-visible) .tree-item__item {
        outline: solid 3px var(--e-color-primary);
        outline-offset: 1px;
        z-index: 2;
    }

    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item{
        color: var(--e-color-primary-text);
        background-color: var(--e-color-primary);
        border-inline-end-color: var(--e-color-primary-text);
    }

    :host(:not([aria-disabled='true'])) .tree-item__item:hover{
        background-color: var(--e-color-neutral-300);
    }
    */

    :host(:not([aria-disabled='true'])) .tree-item__item:before {
        background-color: currentColor;
        bottom: 0;
        content: "";
        left: 0;
        opacity: 0;
        pointer-events: none;
        position: absolute;
        right: 0;
        top: 0;
        transition: .3s cubic-bezier(.25,.8,.5,1);
    }

    :host(:not([aria-disabled='true'])) .tree-item__item:hover::before {
        opacity: var(--e-menu-item__hover-opacity);
    }

    :host(:not([aria-disabled='true'])) .tree-item__item:focus::before,
    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item::before,
    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item:hover::before {
        opacity: var(--e-menu-item__active-opacity);
    }

    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item:focus::before{
        opacity: var(--e-menu-item__focus-opacity);
    }


    .tree-item__label {
        transition: 150ms color;
        flex: 1 1 auto;
        display: inline-block;
        text-overflow: ellipsis;
        overflow: hidden;
    }

    .tree-item__children {
        display: block;
        font-size: calc(1em + var(--indent-size, 1rem));
    }

    /* Indentation lines */
    .tree-item__children {
        position: relative;
    }

    .tree-item__children::before {
        content: '';
        position: absolute;
        top: var(--indent-guide-offset);
        bottom: var(--indent-guide-offset);
        left: calc(1em - (var(--indent-guide-width) / 2) + 8px);
        border-inline-end: var(--indent-guide-width) var(--indent-guide-style) var(--indent-guide-color);
        /*z-index: 1;*/
    }

    .tree-item--rtl .tree-item__children::before {
        left: auto;
        right: 1em;
    }

    .icon {
        display: inline-block;
        width: 1em;
        height: 1em;
        box-sizing: content-box !important;
    }

    @media (forced-colors: active) {
    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item {
        outline: dashed 1px SelectedItem;
    }
    }`];
J([
  os()
], I.prototype, "isLeaf", 2);
J([
  os()
], I.prototype, "selectable", 2);
J([
  f({ type: Boolean, reflect: !0 })
], I.prototype, "expanded", 2);
J([
  f({ type: Boolean, reflect: !0 })
], I.prototype, "selected", 2);
J([
  f({ type: Boolean, reflect: !0 })
], I.prototype, "disabled", 2);
J([
  G("slot[name=children]")
], I.prototype, "childrenSlot", 2);
J([
  G(".tree-item__children")
], I.prototype, "childrenContainer", 2);
J([
  j("disabled")
], I.prototype, "handleDisabledChange", 1);
J([
  j("selected")
], I.prototype, "handleSelectedChange", 1);
J([
  j("expanded", { waitUntilFirstUpdate: !0 })
], I.prototype, "handleExpandedChange", 1);
J([
  j("expanded", { waitUntilFirstUpdate: !0 })
], I.prototype, "handleExpandAnimation", 1);
I = J([
  P("e-tree-menu-item")
], I);
Ce("tree-item.expand", {
  keyframes: [
    { height: "0", opacity: "0", overflow: "hidden" },
    { height: "auto", opacity: "1", overflow: "hidden" }
  ],
  options: { duration: 250, easing: "cubic-bezier(0.4, 0.0, 0.2, 1)" }
});
Ce("tree-item.collapse", {
  keyframes: [
    { height: "auto", opacity: "1", overflow: "hidden" },
    { height: "0", opacity: "0", overflow: "hidden" }
  ],
  options: { duration: 200, easing: "cubic-bezier(0.4, 0.0, 0.2, 1)" }
});
function ha(t, e, i) {
  const s = (o) => Object.is(o, -0) ? 0 : o;
  return t < e ? s(e) : t > i ? s(i) : s(t);
}
var pa = Object.defineProperty, ua = Object.getOwnPropertyDescriptor, Ee = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? ua(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && pa(e, i, o), o;
};
let Nt = class extends O {
  constructor() {
    super(), this.clickTarget = null, this.initTreeItem = (t) => {
      t.selectable = !1;
    }, this.handleTreeChanged = (t) => {
      for (const e of t) {
        const i = [...e.addedNodes].filter(I.isTreeItem), s = [...e.removedNodes].filter(I.isTreeItem);
        i.forEach(this.initTreeItem), this.lastFocusedItem && s.includes(this.lastFocusedItem) && (this.lastFocusedItem = null);
      }
    }, this.handleFocusOut = (t) => {
      const e = t.relatedTarget;
      (!e || !this.contains(e)) && (this.tabIndex = 0);
    }, this.handleFocusIn = (t) => {
      const e = t.target;
      t.target === this && this.focusItem(this.lastFocusedItem || this.getAllTreeItems()[0]), I.isTreeItem(e) && !e.disabled && (this.lastFocusedItem && (this.lastFocusedItem.tabIndex = -1), this.lastFocusedItem = e, this.tabIndex = -1, e.tabIndex = 0);
    }, this.addEventListener("focusin", this.handleFocusIn), this.addEventListener("focusout", this.handleFocusOut);
  }
  async connectedCallback() {
    super.connectedCallback(), this.setAttribute("role", "tree"), this.setAttribute("tabindex", "0"), await this.updateComplete, this.mutationObserver = new MutationObserver(this.handleTreeChanged), this.mutationObserver.observe(this, { childList: !0, subtree: !0 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.mutationObserver.disconnect();
  }
  selectItem(t) {
    if (t.isLeaf) {
      const e = this.getAllTreeItems();
      for (const i of e)
        i.selected = i === t;
    } else
      t.expanded = !t.expanded;
  }
  getAllTreeItems() {
    return [...this.querySelectorAll("e-tree-menu-item")];
  }
  focusItem(t) {
    t == null || t.focus();
  }
  handleKeyDown(t) {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End", "Enter", " "].includes(t.key) || t.composedPath().some((o) => {
      var r;
      return ["input", "textarea"].includes((r = o == null ? void 0 : o.tagName) == null ? void 0 : r.toLowerCase());
    }))
      return;
    const e = this.getFocusableItems(), i = this.calcDir() === "ltr", s = this.calcDir() === "rtl";
    if (e.length > 0) {
      t.preventDefault();
      const o = e.findIndex((l) => l.matches(":focus")), r = e[o], n = (l) => {
        const c = e[ha(l, 0, e.length - 1)];
        this.focusItem(c);
      }, a = (l) => {
        r.expanded = l;
      };
      t.key === "ArrowDown" ? n(o + 1) : t.key === "ArrowUp" ? n(o - 1) : i && t.key === "ArrowRight" || s && t.key === "ArrowLeft" ? !r || r.disabled || r.expanded ? n(o + 1) : a(!0) : i && t.key === "ArrowLeft" || s && t.key === "ArrowRight" ? !r || r.disabled || r.isLeaf || !r.expanded ? n(o - 1) : a(!1) : t.key === "Home" ? n(0) : t.key === "End" ? n(e.length - 1) : (t.key === "Enter" || t.key === " ") && (r.disabled || this.selectItem(r));
    }
  }
  handleClick(t) {
    const e = t.target, i = e.closest("e-tree-menu-item"), s = t.composedPath().some((o) => {
      var r;
      return (r = o == null ? void 0 : o.classList) == null ? void 0 : r.contains("tree-item__expand-button");
    });
    !i || i.disabled || e !== this.clickTarget || (console.info(e.tagName + " handleClick " + s), s ? i.expanded = !i.expanded : this.selectItem(i));
  }
  handleMouseDown(t) {
    this.clickTarget = t.target;
  }
  handleSlotChange() {
    this.getAllTreeItems().forEach(this.initTreeItem);
  }
  /** @internal Returns the list of tree items that are selected in the tree. */
  get selectedItems() {
    const t = this.getAllTreeItems(), e = (i) => i.selected;
    return t.filter(e);
  }
  /** @internal Gets focusable tree items in the tree. */
  getFocusableItems() {
    const t = this.getAllTreeItems(), e = /* @__PURE__ */ new Set();
    return t.filter((i) => {
      var o;
      if (i.disabled) return !1;
      const s = (o = i.parentElement) == null ? void 0 : o.closest("[role=treeitem]");
      return s && (!s.expanded || e.has(s)) && e.add(i), !e.has(i);
    });
  }
  render() {
    return _`
          <div
            part="base"
            style="margin-block: 0.5rem;"
            @click=${this.handleClick}
            @keydown=${this.handleKeyDown}
            @mousedown=${this.handleMouseDown}
          >
            <slot @slotchange=${this.handleSlotChange}></slot>
          </div>
        `;
  }
};
Nt.styles = [$e, A`
    :host {
        --indent-guide-color: var(--e-color-neutral-400);
        --indent-guide-offset: 0;
        --indent-guide-style: solid;
        --indent-guide-width: 0;
        --indent-size: 1.25rem;
        display: block;
        font-size: 0;
    }`];
Ee([
  G("slot:not([name])")
], Nt.prototype, "defaultSlot", 2);
Ee([
  G("slot[name=expand-icon]")
], Nt.prototype, "expandedIconSlot", 2);
Ee([
  G("slot[name=collapse-icon]")
], Nt.prototype, "collapsedIconSlot", 2);
Nt = Ee([
  P("e-tree-menu")
], Nt);
var ma = Object.defineProperty, ga = Object.getOwnPropertyDescriptor, hi = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? ga(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && ma(e, i, o), o;
};
function js(t, e) {
  let i, s = 0;
  return function(...o) {
    const r = this, n = Date.now(), a = e - (n - s);
    clearTimeout(i), a <= 0 ? (s = n, t.apply(r, o)) : i = setTimeout(() => {
      s = Date.now(), t.apply(r, o);
    }, a);
  };
}
function pi(t) {
  return t.clientWidth == 0 ? t.parentElement ? pi(t.parentElement) : 0 : t.clientWidth;
}
let ge = class extends O {
  constructor() {
    super(...arguments), this._clickTimer = 0, this._clickTimeStamp = 0, this.breakWidth = 0, this.bindDotNetWithElement = (t, e) => {
      this._dotNetInternop = t, this._elementSetting = e;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    const t = this, e = (s, o) => {
      const r = s.dataset.effect;
      return !r || r && o.indexOf(r) === -1 ? !0 : s.dataset.tblId !== t.id;
    }, i = (s, o, r, n) => ({
      isDblClick: o,
      rowName: r,
      colId: n,
      detail: s.detail,
      screenX: s.screenX,
      screenY: s.screenY,
      clientX: s.clientX,
      clientY: s.clientY,
      offsetX: s.offsetX,
      offsetY: s.offsetY,
      pageX: s.pageX,
      pageY: s.pageY,
      movementX: s.movementX,
      movementY: s.movementY,
      button: s.button,
      buttons: s.buttons,
      ctrlKey: s.ctrlKey,
      shiftKey: s.shiftKey,
      altKey: s.altKey,
      metaKey: s.metaKey,
      type: s.type
    });
    this.breakWidth > 0 && (this._isBreaked = pi(t) <= this.breakWidth), this._resizeObserver = new ResizeObserver((s) => {
      requestAnimationFrame(() => {
        var n, a;
        if (this.breakWidth > 0) {
          var o = s[0].contentBoxSize[0].inlineSize, r = o <= this.breakWidth && o > 0;
          this._isBreaked != r && (this._isBreaked = r, (n = t._dotNetInternop) == null || n.invokeMethodAsync("OnBreak", r));
        }
        (a = this.dgHead) == null || a.updateWidth();
      });
    }), this._resizeObserver.observe(t, { threshold: [0.01] }), t.addEventListener("mousedown", (s) => {
      const o = s.target;
      if (e(o, ["resize"]))
        return;
      const r = o.dataset.colId;
      var n = {
        colId: r,
        value: null,
        property: `--${r}`,
        clientX: s.clientX,
        width: o.parentElement.getBoundingClientRect().width,
        minWidth: parseInt(o.dataset.minWidth || "0", 10),
        maxWidth: parseInt(o.dataset.maxWidth || "0", 10),
        mouseUpHandler: () => {
          var a;
          if (n) {
            document.removeEventListener("mousemove", n.throttledMouseMoveHandler), document.removeEventListener("mouseup", n.mouseUpHandler), document.removeEventListener("touchmove", n.throttledTouchMoveHandler), document.removeEventListener("touchend", n.mouseUpHandler);
            const l = n.colId, c = n.value;
            n = void 0, (a = t._dotNetInternop) == null || a.invokeMethodAsync("OnResize", l, c);
          }
        },
        throttledMouseMoveHandler: js((a) => {
          if (n) {
            var l = n.width - (n.clientX - a.clientX);
            (n.minWidth <= 0 || l >= n.minWidth && l > 0) && (n.maxWidth <= 0 || l <= n.maxWidth) && (n.value = l, requestAnimationFrame(() => {
              var c, d;
              n && ((c = t.dgBody) == null || c.style.setProperty(n.property, n.value + "px"), (d = t.dgHead) == null || d.updateWidth());
            }));
          }
        }, 100),
        throttledTouchMoveHandler: js((a) => {
          a.targetTouches[0] && n.throttledMouseMoveHandler(a.targetTouches[0]);
        }, 100)
      };
      document.addEventListener("mousemove", n.throttledMouseMoveHandler), document.addEventListener("mouseup", n.mouseUpHandler), document.addEventListener("touchmove", n.throttledTouchMoveHandler, { passive: !0 }), document.addEventListener("touchend", n.mouseUpHandler, { passive: !0 });
    }), t.addEventListener("dragstart", (s) => {
      var c;
      const o = s.target;
      if (e(o, ["drag"]))
        return;
      const r = o.dataset.colId;
      if (!r || !s.dataTransfer)
        return;
      var n = document.createElement("div");
      n.id = `${r}-ghost`, n.className = "e-dg__ghost", n.innerHTML = ((c = o.nextElementSibling) == null ? void 0 : c.innerHTML) || "", t.appendChild(n), s.dataTransfer.dropEffect = "move", s.dataTransfer.effectAllowed = "move", s.dataTransfer.setData("colId", r), s.dataTransfer.setDragImage(n, 0, 0);
      const a = s.currentTarget;
      a && (a.style.cursor = "move"), this._dragingData = { colId: r, reordering: !1, grouping: !1, ghost: n };
      const l = o.dataset.accepts;
      l && (l.indexOf("reorder") > -1 && (this._dragingData.reordering = !0, t.classList.add("reordering")), l.indexOf("group") > -1 && (this._dragingData.grouping = !0, t.classList.add("grouping")));
    }), t.addEventListener("dragend", (s) => {
      const o = s.target;
      if (e(o, ["drag"]) || !o.dataset.colId)
        return;
      const n = s.currentTarget;
      n && (n.style.cursor = ""), t._dragingData && (t.classList.remove("grouping"), t.classList.remove("reordering"), t.removeChild(this._dragingData.ghost), this._dragingData = null);
    }), t.addEventListener("dragenter", (s) => {
      var r;
      const o = s.target;
      if (console.info(o.tagName + " : " + o.dataset.effect), !(e(o, ["reorder", "group"]) || !this._dragingData) && (s.dataTransfer && (s.dataTransfer.dropEffect = "move"), !o.classList.contains("overed")))
        switch (o.dataset.effect) {
          case "group":
            if (this._dragingData.grouping) {
              const n = (r = t.dgHead) == null ? void 0 : r.dataset.groupableIds;
              n && n.indexOf(this._dragingData.colId) > -1 && o.classList.add("overed");
            }
            break;
          case "reorder":
            if (this._dragingData.reordering) {
              const n = o.dataset.colId;
              n && n !== this._dragingData.colId && o.classList.add("overed");
            }
            break;
        }
    }), t.addEventListener("dragleave", (s) => {
      const o = s.target;
      e(o, ["reorder", "group"]) || o.classList.remove("overed");
    }), t.addEventListener("dragover", (s) => {
      const o = s.target;
      e(o, ["reorder", "group"]) || s.preventDefault();
    }), t.addEventListener("drop", (s) => {
      var r, n;
      const o = s.target;
      if (o.dataset.tblId === t.id && o.classList.contains("overed")) {
        o.classList.remove("overed");
        const a = o.dataset.effect, l = s.dataTransfer.getData("colId"), c = o.dataset.colId;
        switch (console.info((/* @__PURE__ */ new Date()).toLocaleString("zh-cn") + " " + a + " from [" + l + "] to [" + c + "]"), a) {
          case "group":
            (r = t._dotNetInternop) == null || r.invokeMethodAsync("OnGroup", l);
            break;
          case "reorder":
            (n = t._dotNetInternop) == null || n.invokeMethodAsync("OnReorder", l, c);
            break;
        }
      }
    }), t.addEventListener("click", async (s) => {
      var a, l, c, d;
      const o = s.target, r = s.timeStamp - (t._clickTimeStamp || 0);
      t._clickTimeStamp = s.timeStamp;
      const n = o.dataset.effect;
      if (n) {
        if (s.detail > 1) {
          s.stopPropagation();
          return;
        }
        if (o.dataset.tblId !== t.id)
          return;
        switch (console.info("Handling click events for effect elements,effect:" + n + ",tagName:" + o.tagName + ",detail:" + s.detail), n) {
          case "group":
          case "reorder":
          case "drag":
          case "resize":
            s.stopPropagation();
            return;
          case "selectall": {
            s.stopPropagation(), (a = t.dgBody) == null || a.select(), (l = t._dotNetInternop) == null || l.invokeMethodAsync("OnSelect", "r-0.0");
            return;
          }
          case "selectrow": {
            s.stopPropagation();
            const h = o.closest("e-dgrow"), u = h.getAttribute("name");
            h.select(), (c = t._dotNetInternop) == null || c.invokeMethodAsync("OnSelect", u);
            return;
          }
        }
      } else {
        const h = o.closest("e-dgrow-cell,e-dgrow,e-dg");
        if ((h == null ? void 0 : h.tagName) === "E-DGROW-CELL") {
          if (h.getAttribute("role") !== "gridcell")
            return;
          const u = h.parentElement;
          if (u.dataset.tblId !== t.id)
            return;
          if (!(u != null && u.classList.contains("editing")) && !u.classList.contains("added")) {
            const p = u.getAttribute("name"), m = h.dataset.colId;
            s.detail === 2 && r <= 250 && (clearTimeout(t._clickTimer), console.info("dblclick " + o.tagName + " at " + s.timeStamp), (d = t._dotNetInternop) == null || d.invokeMethodAsync("OnClick", i(s, !0, p, m))), r > 500 && s.detail === 1 && (t._clickTimer = setTimeout(() => {
              var g, y;
              console.info("click " + o.tagName + " at " + s.timeStamp), ((g = this._elementSetting) == null ? void 0 : g.clickToSelect) === !0 && u.select(), (y = t._dotNetInternop) == null || y.invokeMethodAsync("OnClick", i(s, !1, p, m));
            }, 250));
          }
        }
      }
      r < 500 && s.stopPropagation();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resizeObserver && (this._resizeObserver.unobserve(this), this._resizeObserver.disconnect(), this._resizeObserver = void 0), this._dotNetInternop = null, this.dgBody = null;
  }
  render() {
    return _`<slot></slot>`;
  }
};
ge.styles = [A`
    :host {
        display: flex;
        flex-direction: column;
        position: relative;
        font-size: var(--e-dg__font-size);
        font-family: var(--e-dg__cfont-family);
        color: var(--e-dg__color);
        box-sizing: border-box!important;
        border-radius: 4px;
        border: var(--e-dg__border-width) solid var(--e-dg__border-color);
        box-shadow: 0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px 0px rgba(0, 0, 0, 0.14), 0px 1px 3px 0px rgba(0, 0, 0, 0.12);
        background: var(--e-dg__background);
        min-width: 480px;
        min-height: 400px;
        height: 100%;
    }
    ::slotted(.e-dg__topbar) {
        display: contents;
    }
    ::slotted(.e-dg__pager){
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        font-size: .75rem;
        padding: 0 8px;
    }
    ::slotted(.e-dg__ghost) {
      position: absolute;
      top: -200px;
      left: -200px;
      border-radius: 4px;
      box-sizing: border-box;
      border: var(--e-dg__border-width) solid var(--e-dg__border-color);
      opacity: 1;
      font-weight: bold;
      font-size: 1rem;
      padding: 2px 2px 2px 16px;
      width: 120px;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      color: var(--e-dg__color);
      background: var(--e-dg__background);
    }`];
hi([
  f({ type: Number, reflect: !0, attribute: "break-width" })
], ge.prototype, "breakWidth", 2);
ge = hi([
  P("e-dg")
], ge);
var ba = Object.defineProperty, ya = Object.getOwnPropertyDescriptor, va = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? ya(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && ba(e, i, o), o;
};
let Xe = class extends O {
};
Xe.styles = [A`
    :host{
        width:24px;
        cursor: pointer;
        align-items: center;
        display: inline-flex;
        font-feature-settings: "liga";
        font-size: 24px;
        justify-content: center;
        letter-spacing: normal;
        line-height: 1;
        position: relative;
        text-indent: 0;
        transition: .3s cubic-bezier(.25,.8,.5,1),visibility 0s;
        color: var(--e-dg__color);
        vertical-align: middle;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }
    :host::before {
        display: inline-block;
        font: normal normal normal 24px / 1 "checkbox";
        font-size: inherit;
        text-rendering: auto;
        line-height: inherit;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        content: '\\e901';
    }

    :host::after {
        background-color: currentColor;
        border-radius: 50%;
        content: "";
        display: inline-block;
        height: 100%;
        left: 0;
        opacity: 0;
        pointer-events: none;
        position: absolute;
        top: 0;
        transform: scale(1.3);
        width: 100%;
        transition: opacity .2s cubic-bezier(.4,0,.6,1);
        pointer-events: none;
    }`];
Xe = va([
  P("e-dgcheckbox")
], Xe);
var _a = Object.defineProperty, ui = (t, e, i, s) => {
  for (var o = void 0, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = n(e, i, o) || o);
  return o && _a(e, i, o), o;
};
function re(t) {
  const e = t.selected, i = t.indeterminate;
  t.indeterminate = t.childRowCount > t.childSelected && t.childSelected > 0 || t.childIndeterminate > 0, t.parent ? (t.selected = t.childRowCount == t.childSelected, t.selected !== e && (t.selected ? t.parent.childSelected += 1 : t.parent.childSelected -= 1), t.indeterminate !== i && (t.indeterminate ? t.parent.childIndeterminate += 1 : t.parent.childIndeterminate -= 1), (t.selected !== e || t.indeterminate !== i) && re(t.parent)) : t.selected = t.childRowCount == t.childSelected && t.childRowCount > 0;
}
function mi(t, e) {
  for (var i = t.children.length; i > 0; i--) {
    const s = t.children[i - 1];
    if ((s == null ? void 0 : s.isRowCollection) === !0)
      s.indeterminate = !1, s.childIndeterminate = 0, e ? (s.selected = !0, s.childSelected = s.childRowCount) : (s.selected = !1, s.childSelected = 0), mi(s, e);
    else if ((s == null ? void 0 : s.tagName) === "E-DGROW-CELL")
      break;
  }
}
class Se extends O {
  constructor() {
    super(...arguments), this.childRowCount = 0, this.childSelected = 0, this.childIndeterminate = 0, this.indeterminate = !1, this.selected = !1, this.getParent = () => {
    }, this.select = () => {
      const e = this.selected, i = this.indeterminate;
      this.childIndeterminate = 0, this.indeterminate = !1, e ? (this.selected = !1, this.childSelected = 0) : (this.selected = !0, this.childSelected = this.childRowCount), mi(this, !e), this.parent && (e ? this.parent.childSelected -= 1 : this.parent.childSelected += 1, i && (this.parent.childIndeterminate -= 1), re(this.parent));
    };
  }
  get isRowCollection() {
    return !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.parent = this.getParent(), this.parent && (this.parent.childRowCount += 1, this.selected && (this.parent.childSelected += 1), this.indeterminate && (this.parent.childIndeterminate += 1), re(this.parent));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.parent && (this.parent.childRowCount -= 1, this.selected && (this.parent.childSelected -= 1), this.indeterminate && (this.parent.childIndeterminate -= 1), re(this.parent));
  }
}
ui([
  f({ type: Boolean, reflect: !0 })
], Se.prototype, "indeterminate");
ui([
  f({ type: Boolean, reflect: !0 })
], Se.prototype, "selected");
var xa = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Ca = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? wa(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && xa(e, i, o), o;
};
let Ke = class extends Se {
  constructor() {
    super(...arguments), this.updateWidth = (t, e) => {
      this._body && (this._body.style.setProperty("--e-dg__scroll-width", e + "px"), this._body.style.setProperty("--e-dg__client-width", t + "px"), console.info("EDGBody: updateCssVariable, scrollWidth: " + e + ", clientWidth: " + t));
    };
  }
  connectedCallback() {
    super.connectedCallback();
    const t = this.parentElement;
    (t == null ? void 0 : t.tagName) === "E-DG" && (this._container = t, this._container.dgBody = this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._container && (this._container.dgBody = void 0, this._container = void 0);
  }
  firstUpdated() {
    this._body = this.renderRoot.lastElementChild;
  }
  render() {
    return _`
            <div class="head">
                <slot name="head"></slot>
            </div>
            <div class="body">
                <slot></slot>
            </div>
            `;
  }
};
Ke.styles = [A`
    :host{                      
        flex: 1;
        overflow: auto;
        position: relative;
        box-sizing: border-box!important;
        border-top: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
    }
    .head {
        display: flex;
        flex-direction: column;
        position: sticky;
        top: 0;
        z-index: 5;
    }
    .body{
        display: flex;
        flex-direction: column;
    }`];
Ke = Ca([
  P("e-dgbody")
], Ke);
var $a = Object.defineProperty, Aa = Object.getOwnPropertyDescriptor, Ea = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Aa(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && $a(e, i, o), o;
};
let Ve = class extends O {
  constructor() {
    super(...arguments), this.updateWidth = () => requestAnimationFrame(() => {
      if (this._body) {
        const t = this.scrollWidth > this.clientWidth ? this.scrollWidth - this.clientWidth : 0;
        this._body.updateWidth(this.clientWidth, t);
      }
    });
  }
  connectedCallback() {
    var i;
    console.info("MDGHead connectedCallback."), super.connectedCallback();
    const t = this.parentElement, e = (i = this.parentElement) == null ? void 0 : i.parentElement;
    (t == null ? void 0 : t.tagName) === "E-DGBODY" && (this._body = t), (e == null ? void 0 : e.tagName) === "E-DG" && (this._container = e, this._container.dgHead = this);
  }
  disconnectedCallback() {
    console.info("MDGHead disconnectedCallback."), super.disconnectedCallback(), this._body && (this._body = void 0), this._container && (this._container.dgHead = void 0, this._container = void 0);
  }
  render() {
    return _`
            <div class="content">
                <slot @slotchange=${this.updateWidth}></slot>
            </div>`;
  }
};
Ve.styles = [A`
    :host{display:flex;}
    .content{
        display: inline-flex;
        position:relative;
        box-sizing: border-box;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__header-border-color);
    }
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }`];
Ve = Ea([
  P("e-dghead")
], Ve);
var Sa = Object.defineProperty, Oa = Object.getOwnPropertyDescriptor, Pa = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Oa(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Sa(e, i, o), o;
};
let Ge = class extends O {
  render() {
    return _`
            <div class="group">
                <div class="content">
                    <slot><slot>
                </div>
            </div>
            <slot name="group"><slot>`;
  }
};
Ge.styles = [A`
    :host{
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        background-color: var(--e-dg__header-background);
    }
    .group {
        text-align: center;
        height: var(--e-dg__cell-height);
        box-sizing: border-box!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color);
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color);
    }
    .content {
        display: flex;
        height: 100%;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        column-gap: 0.2rem;
        padding: 0.2rem;
    }
    ::slotted(.e-dg__groupcols){
        display: flex;
    }`];
Ge = Pa([
  P("e-dgheader-group")
], Ge);
var ka = Object.defineProperty, Ta = Object.getOwnPropertyDescriptor, za = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Ta(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && ka(e, i, o), o;
};
let qe = class extends O {
  render() {
    return _`<div class="content"><slot></slot></div>`;
  }
};
qe.styles = [A`
    :host{
        min-width: 36px;
        min-height:var(--e-dg__cell-height);
        box-sizing: border-box!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        flex-shrink: 0;
        background: var(--e-dg__header-background);
    }
    .content {
        display: flex;
        height: 100%;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        column-gap: 0.2rem;
        padding: 0.2rem;
    }
    ::slotted(.e-dg__drag){
        color:var(--e-dg__active-color)!important;
        cursor: grabbing;
        position: absolute!important;
        top: 0;
        left: 0;
    }
    ::slotted(.e-dg__resize){ 
        color:var(--e-dg__active-color)!important;
        user-select: none;
        position: absolute!important;
        transform: rotate(-90deg);
        pointer-events: none;
        top: 0;
        right: 0;
    }
    ::slotted(.e-dg__resizer) {
        position: absolute!important;
        top: 0;
        right: 0;
        bottom: 0;
        width: 4px;
        cursor: col-resize;
        user-select: none;
    }
    ::slotted(.e-dg__resizer:hover) {
        border-right: 1px solid var(--e-dg__active-color)!important;
        opacity: 0.7;
    }
    ::slotted(.e-dg__colsort) {
        opacity: 0.2;
        transition: .3s cubic-bezier(.25,.8,.5,1);
        line-height: .9;
    }
    ::slotted(.e-dg__colsort:hover),
    ::slotted(.e-dg__colsort.asc), 
    ::slotted(.e-dg__colsort.desc) {
        opacity: 1;
    }
    ::slotted(.e-dg__colsort.desc) {
        transform: rotate(-180deg);
    }
    ::slotted(.e-dg__colsortno) {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        border: 0;
        border-radius: 50%;
        min-width: 18px;
        min-height: 18px;
        height: 18px;
        width: 18px;
        background-color: var(--e-dg__border-color);
    }`];
qe = za([
  P("e-dgheader-cell")
], qe);
var Da = Object.defineProperty, Ia = Object.getOwnPropertyDescriptor, La = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Ia(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Da(e, i, o), o;
};
let Qe = class extends Se {
  constructor() {
    super(...arguments), this.getParent = () => {
      const t = this.parentElement;
      return t != null && t.isRowCollection ? t : void 0;
    };
  }
  render() {
    return _`
            <div style="display:flex;">
                <div style="display: inline-flex;position:relative;">
                    <slot></slot>
                </div>
            </div>    
            <slot name="detail"></slot>
            <slot name="child"></slot>`;
  }
};
Qe.styles = [A`
    :host{display:contents;}
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }
    `];
Qe = La([
  P("e-dgrow")
], Qe);
var Ra = Object.defineProperty, Ma = Object.getOwnPropertyDescriptor, Na = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Ma(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Ra(e, i, o), o;
};
let Ze = class extends O {
  render() {
    return _`
            <div style="display: inline-flex;position:relative;">
                <slot></slot>
            </div>`;
  }
};
Ze.styles = [A`
    :host{display:flex;}
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }`];
Ze = Na([
  P("e-dgfilter-row")
], Ze);
var Ba = Object.defineProperty, Ua = Object.getOwnPropertyDescriptor, gi = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Ua(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Ba(e, i, o), o;
};
let be = class extends O {
  constructor() {
    super(...arguments), this.justify = "center";
  }
  render() {
    return _`
            <div style="display: flex;height: 100%;align-items: center;justify-content:${this.justify};padding:0 0.25rem;overflow:hidden;">
                <slot></slot>
            </div>`;
  }
};
be.styles = [A`
    :host{
        display:block;
        overflow: hidden;
        box-sizing: border-box!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        background-color: var(--e-dg__header-background);
        flex-shrink: 0;  
        min-height:var(--e-dg__cell-height);
        transition: height .2s cubic-bezier(.4,0,.6,1);
    }
    :host(.active){
        background-color: var(--e-dg__active-color);
    }
    `];
gi([
  f()
], be.prototype, "justify", 2);
be = gi([
  P("e-dgrow-cell")
], be);
var Fa = Object.defineProperty, ja = Object.getOwnPropertyDescriptor, bs = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? ja(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Fa(e, i, o), o;
};
let Qt = class extends O {
  constructor() {
    super(...arguments), this.bordered = !1, this.colored = !1;
  }
  render() {
    return _`
            <div style="display: inline-flex;position:relative;">
                <div class="${kt({ frozen: !0, colored: this.colored, bordered: this.bordered })}">
                    <div style="padding: 0.5rem;">
                        <slot></slot>
                    </div>
                </div>
                <div style="width: var(--e-dg__scroll-width);">&nbsp;</div>
            </div>
            `;
  }
};
Qt.styles = [A`
    :host{display:flex;}
    .frozen {
        position: sticky;
        left: 0;
        width: var(--e-dg__client-width);
    }
    .colored {
        background-color: var(--e-dg__hover-background);
    }
    .bordered {
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color);
    }
    ::slotted(.e-dg__message){
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: inherit;
        flex-basis: content;
    }`];
bs([
  f({ type: Boolean, reflect: !0 })
], Qt.prototype, "bordered", 2);
bs([
  f({ type: Boolean, reflect: !0 })
], Qt.prototype, "colored", 2);
Qt = bs([
  P("e-dgrow-detail")
], Qt);
var Ha = Object.defineProperty, Wa = Object.getOwnPropertyDescriptor, ys = (t, e, i, s) => {
  for (var o = s > 1 ? void 0 : s ? Wa(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (s ? n(e, i, o) : n(o)) || o);
  return s && o && Ha(e, i, o), o;
};
let Zt = class extends O {
  constructor() {
    super(...arguments), this.loading = !1, this.handleTransitionend = () => {
      this.loading || (this.style.display = "none");
    };
  }
  handleOpenChange() {
    this.loading ? (this.style.opacity = "1", this.style.display = "flex") : this.style.opacity = "0";
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("transitionend", this.handleTransitionend), this.loading ? (this.style.opacity = "1", this.style.display = "flex") : (this.style.opacity = "0", this.style.display = "none");
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("transitionend", this.handleTransitionend);
  }
  render() {
    return _`
        <div class="content">
            <div class="loading"></div>
        </div>`;
  }
};
Zt.styles = [A`
    :host{
        position: absolute;
        z-index: 4;
        width: 100%;
        height: 100%;
        opacity: 1;
        transition: opacity 1s ease-in-out;
    }

    .content{
        left: 0;
        width: var(--e-dg__client-width);
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        position: sticky;
        background-color: var(--e-dg__background);
        box-sizing: border-box!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
    }

    .loading {
      width: 40px;
      height: 12px;
      display: inline-block;
      position: relative;
      border-radius: 4px;
      color: var(--e-dg__border-color);
      background: currentColor;
      animation: loading-animation 0.6s 0.3s ease infinite alternate;
    }

    .loading::after,
    .loading::before {
      content: "";
      width: 40px;
      height: 12px;
      background: currentColor;
      position: absolute;
      border-radius: 4px;
      top: 0;
      right: 110%;
      animation: loading-animation 0.6s ease infinite alternate;
    }

    .loading::after {
      left: 110%;
      right: auto;
      animation-delay: 0.6s;
    }

    @keyframes loading-animation {
      0% {
        width: 40px;
      }

      100% {
        width: 96px;
      }
    }
    `];
ys([
  f({ type: Boolean, reflect: !0 })
], Zt.prototype, "loading", 2);
ys([
  j("loading", { waitUntilFirstUpdate: !0 })
], Zt.prototype, "handleOpenChange", 1);
Zt = ys([
  P("e-dgrow-loading")
], Zt);
const Lt = /* @__PURE__ */ new Map(), ws = class ws extends HTMLElement {
  constructor() {
    super(...arguments), this.src = null;
  }
  attributeChangedCallback(e, i, s) {
    e === "src" && (this.src = s, this.unregisterPageScriptElement(i), this.registerPageScriptElement(s));
  }
  connectedCallback() {
    this.style.display = "contents";
  }
  disconnectedCallback() {
    this.unregisterPageScriptElement(this.src);
  }
  registerPageScriptElement(e) {
    if (!e)
      throw new Error('Must provide a non-empty value for the "src" attribute.');
    let i = Lt.get(e);
    i ? i.referenceCount++ : (i = { referenceCount: 1, module: null }, Lt.set(e, i), this.initializePageScriptModule(e, i));
  }
  unregisterPageScriptElement(e) {
    if (!e)
      return;
    const i = Lt.get(e);
    i && i.referenceCount--;
  }
  async initializePageScriptModule(e, i) {
    var o, r;
    e.startsWith("./") && (e = new URL(e.substring(2), document.baseURI).toString());
    const s = await import(e);
    i.referenceCount <= 0 || (i.module = s, (o = s.onLoad) == null || o.call(s), (r = s.onUpdate) == null || r.call(s));
  }
};
ws.observedAttributes = ["src"];
let Je = ws;
function Ya() {
  var t, e;
  for (const [i, { module: s, referenceCount: o }] of Lt)
    o <= 0 && ((t = s == null ? void 0 : s.onDispose) == null || t.call(s), Lt.delete(i));
  for (const { module: i } of Lt.values())
    (e = i == null ? void 0 : i.onUpdate) == null || e.call(i);
}
let Oe = !1, Pe = !1;
function Ga(t) {
  Pe || vs(t, "web");
}
function qa(t) {
  Oe || _s(t);
}
function Qa(t) {
  Oe || _s(t);
}
function Za(t) {
  Pe || vs(t, "wasm");
}
function Ja(t) {
  Oe || _s(t);
}
function tl(t) {
  Pe || vs(t, "server");
}
function vs(t, e) {
  if (t.bindDotNetWithElement = (i, s, o) => {
    const r = document.getElementById(i);
    if (r) {
      const n = r.getBoundingClientRect();
      return r.bindDotNetWithElement && r.bindDotNetWithElement(s, o), console.info("bindDotNetWithElement " + i + ",width:" + n.width), Math.ceil(n.width);
    }
    return -1;
  }, !document.head.querySelector("#enjoy-blazor-style")) {
    const i = document.createElement("link");
    i.id = "enjoy-blazor-style", i.rel = "stylesheet", i.href = "_content/Enjoy.Blazor/all.css", document.head.insertAdjacentElement("beforeend", i);
  }
  t.registerCustomEventType("e_notify", {
    browserEventName: "e-notify",
    createEventArgs: (i) => (console.info(i), {
      notify: i.target.getAttribute("notify")
    })
  }), typeof t.addEventListener == "function" && e === "web" && t.addEventListener("enhancedload", Ya), Pe = !0;
}
function _s(t) {
  console.info("Enjoy.Blazor modules init start."), console.info(t), customElements.define("e-page-script", Je), Oe = !0;
}
export {
  tl as afterServerStarted,
  vs as afterStarted,
  Za as afterWebAssemblyStarted,
  Ga as afterWebStarted,
  Ja as beforeServerStart,
  _s as beforeStart,
  Qa as beforeWebAssemblyStart,
  qa as beforeWebStart
};
