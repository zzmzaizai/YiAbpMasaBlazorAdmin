/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yt = globalThis, De = Yt.ShadowRoot && (Yt.ShadyCSS === void 0 || Yt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Re = Symbol(), Qe = /* @__PURE__ */ new WeakMap();
let _s = class {
  constructor(e, s, o) {
    if (this._$cssResult$ = !0, o !== Re) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (De && e === void 0) {
      const o = s !== void 0 && s.length === 1;
      o && (e = Qe.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), o && Qe.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ys = (t) => new _s(typeof t == "string" ? t : t + "", void 0, Re), P = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((o, i, n) => o + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[n + 1], t[0]);
  return new _s(s, t, Re);
}, Ks = (t, e) => {
  if (De) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const o = document.createElement("style"), i = Yt.litNonce;
    i !== void 0 && o.setAttribute("nonce", i), o.textContent = s.cssText, t.appendChild(o);
  }
}, Je = De ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const o of e.cssRules) s += o.cssText;
  return Ys(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Vs, defineProperty: Gs, getOwnPropertyDescriptor: qs, getOwnPropertyNames: Qs, getOwnPropertySymbols: Js, getPrototypeOf: Zs } = Object, ft = globalThis, Ze = ft.trustedTypes, to = Ze ? Ze.emptyScript : "", fe = ft.reactiveElementPolyfillSupport, Rt = (t, e) => t, Gt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? to : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let s = t;
  switch (e) {
    case Boolean:
      s = t !== null;
      break;
    case Number:
      s = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(t);
      } catch {
        s = null;
      }
  }
  return s;
} }, Ie = (t, e) => !Vs(t, e), ts = { attribute: !0, type: String, converter: Gt, reflect: !1, hasChanged: Ie };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ft.litPropertyMetadata ?? (ft.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
class At extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = ts) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.elementProperties.set(e, s), !s.noAccessor) {
      const o = Symbol(), i = this.getPropertyDescriptor(e, o, s);
      i !== void 0 && Gs(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, s, o) {
    const { get: i, set: n } = qs(this.prototype, e) ?? { get() {
      return this[s];
    }, set(r) {
      this[s] = r;
    } };
    return { get() {
      return i == null ? void 0 : i.call(this);
    }, set(r) {
      const a = i == null ? void 0 : i.call(this);
      n.call(this, r), this.requestUpdate(e, a, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ts;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Rt("elementProperties"))) return;
    const e = Zs(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Rt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Rt("properties"))) {
      const s = this.properties, o = [...Qs(s), ...Js(s)];
      for (const i of o) this.createProperty(i, s[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [o, i] of s) this.elementProperties.set(o, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, o] of this.elementProperties) {
      const i = this._$Eu(s, o);
      i !== void 0 && this._$Eh.set(i, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const o = new Set(e.flat(1 / 0).reverse());
      for (const i of o) s.unshift(Je(i));
    } else e !== void 0 && s.push(Je(e));
    return s;
  }
  static _$Eu(e, s) {
    const o = s.attribute;
    return o === !1 ? void 0 : typeof o == "string" ? o : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((s) => this.enableUpdating = s), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((s) => s(this));
  }
  addController(e) {
    var s;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((s = e.hostConnected) == null || s.call(e));
  }
  removeController(e) {
    var s;
    (s = this._$EO) == null || s.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const o of s.keys()) this.hasOwnProperty(o) && (e.set(o, this[o]), delete this[o]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ks(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((s) => {
      var o;
      return (o = s.hostConnected) == null ? void 0 : o.call(s);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var o;
      return (o = s.hostDisconnected) == null ? void 0 : o.call(s);
    });
  }
  attributeChangedCallback(e, s, o) {
    this._$AK(e, o);
  }
  _$EC(e, s) {
    var n;
    const o = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, o);
    if (i !== void 0 && o.reflect === !0) {
      const r = (((n = o.converter) == null ? void 0 : n.toAttribute) !== void 0 ? o.converter : Gt).toAttribute(s, o.type);
      this._$Em = e, r == null ? this.removeAttribute(i) : this.setAttribute(i, r), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var n;
    const o = this.constructor, i = o._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const r = o.getPropertyOptions(i), a = typeof r.converter == "function" ? { fromAttribute: r.converter } : ((n = r.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? r.converter : Gt;
      this._$Em = i, this[i] = a.fromAttribute(s, r.type), this._$Em = null;
    }
  }
  requestUpdate(e, s, o) {
    if (e !== void 0) {
      if (o ?? (o = this.constructor.getPropertyOptions(e)), !(o.hasChanged ?? Ie)(this[e], s)) return;
      this.P(e, s, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$ET());
  }
  P(e, s, o) {
    this._$AL.has(e) || this._$AL.set(e, s), o.reflect === !0 && this._$Em !== e && (this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Set())).add(e);
  }
  async _$ET() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var o;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, r] of i) r.wrapped !== !0 || this._$AL.has(n) || this[n] === void 0 || this.P(n, this[n], r);
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (o = this._$EO) == null || o.forEach((i) => {
        var n;
        return (n = i.hostUpdate) == null ? void 0 : n.call(i);
      }), this.update(s)) : this._$EU();
    } catch (i) {
      throw e = !1, this._$EU(), i;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var s;
    (s = this._$EO) == null || s.forEach((o) => {
      var i;
      return (i = o.hostUpdated) == null ? void 0 : i.call(o);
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
    this._$Ej && (this._$Ej = this._$Ej.forEach((s) => this._$EC(s, this[s]))), this._$EU();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
}
At.elementStyles = [], At.shadowRootOptions = { mode: "open" }, At[Rt("elementProperties")] = /* @__PURE__ */ new Map(), At[Rt("finalized")] = /* @__PURE__ */ new Map(), fe == null || fe({ ReactiveElement: At }), (ft.reactiveElementVersions ?? (ft.reactiveElementVersions = [])).push("2.0.4");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const It = globalThis, qt = It.trustedTypes, es = qt ? qt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, xs = "$lit$", dt = `lit$${Math.random().toFixed(9).slice(2)}$`, ws = "?" + dt, eo = `<${ws}>`, _t = document, Lt = () => _t.createComment(""), Nt = (t) => t === null || typeof t != "object" && typeof t != "function", Le = Array.isArray, so = (t) => Le(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", pe = `[ 	
\f\r]`, Dt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ss = /-->/g, os = />/g, bt = RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), is = /'/g, rs = /"/g, $s = /^(?:script|style|textarea|title)$/i, oo = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), E = oo(1), pt = Symbol.for("lit-noChange"), z = Symbol.for("lit-nothing"), ns = /* @__PURE__ */ new WeakMap(), vt = _t.createTreeWalker(_t, 129);
function As(t, e) {
  if (!Le(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return es !== void 0 ? es.createHTML(e) : e;
}
const io = (t, e) => {
  const s = t.length - 1, o = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = Dt;
  for (let a = 0; a < s; a++) {
    const l = t[a];
    let c, f, d = -1, u = 0;
    for (; u < l.length && (r.lastIndex = u, f = r.exec(l), f !== null); ) u = r.lastIndex, r === Dt ? f[1] === "!--" ? r = ss : f[1] !== void 0 ? r = os : f[2] !== void 0 ? ($s.test(f[2]) && (i = RegExp("</" + f[2], "g")), r = bt) : f[3] !== void 0 && (r = bt) : r === bt ? f[0] === ">" ? (r = i ?? Dt, d = -1) : f[1] === void 0 ? d = -2 : (d = r.lastIndex - f[2].length, c = f[1], r = f[3] === void 0 ? bt : f[3] === '"' ? rs : is) : r === rs || r === is ? r = bt : r === ss || r === os ? r = Dt : (r = bt, i = void 0);
    const h = r === bt && t[a + 1].startsWith("/>") ? " " : "";
    n += r === Dt ? l + eo : d >= 0 ? (o.push(c), l.slice(0, d) + xs + l.slice(d) + dt + h) : l + dt + (d === -2 ? a : h);
  }
  return [As(t, n + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), o];
};
class Mt {
  constructor({ strings: e, _$litType$: s }, o) {
    let i;
    this.parts = [];
    let n = 0, r = 0;
    const a = e.length - 1, l = this.parts, [c, f] = io(e, s);
    if (this.el = Mt.createElement(c, o), vt.currentNode = this.el.content, s === 2 || s === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (i = vt.nextNode()) !== null && l.length < a; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const d of i.getAttributeNames()) if (d.endsWith(xs)) {
          const u = f[r++], h = i.getAttribute(d).split(dt), m = /([.?@])?(.*)/.exec(u);
          l.push({ type: 1, index: n, name: m[2], strings: h, ctor: m[1] === "." ? no : m[1] === "?" ? ao : m[1] === "@" ? lo : oe }), i.removeAttribute(d);
        } else d.startsWith(dt) && (l.push({ type: 6, index: n }), i.removeAttribute(d));
        if ($s.test(i.tagName)) {
          const d = i.textContent.split(dt), u = d.length - 1;
          if (u > 0) {
            i.textContent = qt ? qt.emptyScript : "";
            for (let h = 0; h < u; h++) i.append(d[h], Lt()), vt.nextNode(), l.push({ type: 2, index: ++n });
            i.append(d[u], Lt());
          }
        }
      } else if (i.nodeType === 8) if (i.data === ws) l.push({ type: 2, index: n });
      else {
        let d = -1;
        for (; (d = i.data.indexOf(dt, d + 1)) !== -1; ) l.push({ type: 7, index: n }), d += dt.length - 1;
      }
      n++;
    }
  }
  static createElement(e, s) {
    const o = _t.createElement("template");
    return o.innerHTML = e, o;
  }
}
function Pt(t, e, s = t, o) {
  var r, a;
  if (e === pt) return e;
  let i = o !== void 0 ? (r = s._$Co) == null ? void 0 : r[o] : s._$Cl;
  const n = Nt(e) ? void 0 : e._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== n && ((a = i == null ? void 0 : i._$AO) == null || a.call(i, !1), n === void 0 ? i = void 0 : (i = new n(t), i._$AT(t, s, o)), o !== void 0 ? (s._$Co ?? (s._$Co = []))[o] = i : s._$Cl = i), i !== void 0 && (e = Pt(t, i._$AS(t, e.values), i, o)), e;
}
class ro {
  constructor(e, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: s }, parts: o } = this._$AD, i = ((e == null ? void 0 : e.creationScope) ?? _t).importNode(s, !0);
    vt.currentNode = i;
    let n = vt.nextNode(), r = 0, a = 0, l = o[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let c;
        l.type === 2 ? c = new Ft(n, n.nextSibling, this, e) : l.type === 1 ? c = new l.ctor(n, l.name, l.strings, this, e) : l.type === 6 && (c = new co(n, this, e)), this._$AV.push(c), l = o[++a];
      }
      r !== (l == null ? void 0 : l.index) && (n = vt.nextNode(), r++);
    }
    return vt.currentNode = _t, i;
  }
  p(e) {
    let s = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(e, o, s), s += o.strings.length - 2) : o._$AI(e[s])), s++;
  }
}
class Ft {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, o, i) {
    this.type = 2, this._$AH = z, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = o, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = s.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, s = this) {
    e = Pt(this, e, s), Nt(e) ? e === z || e == null || e === "" ? (this._$AH !== z && this._$AR(), this._$AH = z) : e !== this._$AH && e !== pt && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : so(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== z && Nt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(_t.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: s, _$litType$: o } = e, i = typeof o == "number" ? this._$AC(e) : (o.el === void 0 && (o.el = Mt.createElement(As(o.h, o.h[0]), this.options)), o);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === i) this._$AH.p(s);
    else {
      const r = new ro(i, this), a = r.u(this.options);
      r.p(s), this.T(a), this._$AH = r;
    }
  }
  _$AC(e) {
    let s = ns.get(e.strings);
    return s === void 0 && ns.set(e.strings, s = new Mt(e)), s;
  }
  k(e) {
    Le(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let o, i = 0;
    for (const n of e) i === s.length ? s.push(o = new Ft(this.O(Lt()), this.O(Lt()), this, this.options)) : o = s[i], o._$AI(n), i++;
    i < s.length && (this._$AR(o && o._$AB.nextSibling, i), s.length = i);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var o;
    for ((o = this._$AP) == null ? void 0 : o.call(this, !1, !0, s); e && e !== this._$AB; ) {
      const i = e.nextSibling;
      e.remove(), e = i;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class oe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, o, i, n) {
    this.type = 1, this._$AH = z, this._$AN = void 0, this.element = e, this.name = s, this._$AM = i, this.options = n, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = z;
  }
  _$AI(e, s = this, o, i) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) e = Pt(this, e, s, 0), r = !Nt(e) || e !== this._$AH && e !== pt, r && (this._$AH = e);
    else {
      const a = e;
      let l, c;
      for (e = n[0], l = 0; l < n.length - 1; l++) c = Pt(this, a[o + l], s, l), c === pt && (c = this._$AH[l]), r || (r = !Nt(c) || c !== this._$AH[l]), c === z ? e = z : e !== z && (e += (c ?? "") + n[l + 1]), this._$AH[l] = c;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class no extends oe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === z ? void 0 : e;
  }
}
class ao extends oe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== z);
  }
}
class lo extends oe {
  constructor(e, s, o, i, n) {
    super(e, s, o, i, n), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = Pt(this, e, s, 0) ?? z) === pt) return;
    const o = this._$AH, i = e === z && o !== z || e.capture !== o.capture || e.once !== o.once || e.passive !== o.passive, n = e !== z && (o === z || i);
    i && this.element.removeEventListener(this.name, this, o), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class co {
  constructor(e, s, o) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Pt(this, e);
  }
}
const he = It.litHtmlPolyfillSupport;
he == null || he(Mt, Ft), (It.litHtmlVersions ?? (It.litHtmlVersions = [])).push("3.2.1");
const fo = (t, e, s) => {
  const o = (s == null ? void 0 : s.renderBefore) ?? e;
  let i = o._$litPart$;
  if (i === void 0) {
    const n = (s == null ? void 0 : s.renderBefore) ?? null;
    o._$litPart$ = i = new Ft(e.insertBefore(Lt(), n), n, void 0, s ?? {});
  }
  return i._$AI(t), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let Et = class extends At {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var s;
    const e = super.createRenderRoot();
    return (s = this.renderOptions).renderBefore ?? (s.renderBefore = e.firstChild), e;
  }
  update(e) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = fo(s, this.renderRoot, this.renderOptions);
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
    return pt;
  }
};
var vs;
Et._$litElement$ = !0, Et.finalized = !0, (vs = globalThis.litElementHydrateSupport) == null || vs.call(globalThis, { LitElement: Et });
const ue = globalThis.litElementPolyfillSupport;
ue == null || ue({ LitElement: Et });
(globalThis.litElementVersions ?? (globalThis.litElementVersions = [])).push("4.1.1");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const S = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const po = { attribute: !0, type: String, converter: Gt, reflect: !1, hasChanged: Ie }, ho = (t = po, e, s) => {
  const { kind: o, metadata: i } = s;
  let n = globalThis.litPropertyMetadata.get(i);
  if (n === void 0 && globalThis.litPropertyMetadata.set(i, n = /* @__PURE__ */ new Map()), n.set(s.name, t), o === "accessor") {
    const { name: r } = s;
    return { set(a) {
      const l = e.get.call(this);
      e.set.call(this, a), this.requestUpdate(r, l, t);
    }, init(a) {
      return a !== void 0 && this.P(r, void 0, t), a;
    } };
  }
  if (o === "setter") {
    const { name: r } = s;
    return function(a) {
      const l = this[r];
      e.call(this, a), this.requestUpdate(r, l, t);
    };
  }
  throw Error("Unsupported decorator location: " + o);
};
function p(t) {
  return (e, s) => typeof s == "object" ? ho(t, e, s) : ((o, i, n) => {
    const r = i.hasOwnProperty(n);
    return i.constructor.createProperty(n, r ? { ...o, wrapped: !0 } : o), r ? Object.getOwnPropertyDescriptor(i, n) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function uo(t) {
  return p({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mo = (t, e, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Wt(t, e) {
  return (s, o, i) => {
    const n = (r) => {
      var a;
      return ((a = r.renderRoot) == null ? void 0 : a.querySelector(t)) ?? null;
    };
    return mo(s, o, { get() {
      return n(this);
    } });
  };
}
var go = Object.defineProperty, yo = Object.getOwnPropertyDescriptor, bo = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? yo(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && go(e, s, i), i;
};
let _e = class extends Et {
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
    return E`<!--internal script-->`;
  }
};
_e.styles = [P`:host {display: none;}`];
_e = bo([
  S("e-script")
], _e);
const Ge = class Ge extends Et {
  emit(e, s) {
    const o = new CustomEvent(e, { bubbles: !0, cancelable: !1, composed: !0, detail: {}, ...s });
    return this.dispatchEvent(o), o;
  }
  static define(e, s = this, o = {}) {
    if (!customElements.get(e)) {
      customElements.define(e, class extends s {
      }, o);
      return;
    }
  }
  /*static shadowRootOptions: ShadowRootInit = { mode: 'closed' };*/
  constructor() {
    super(), Object.entries(this.constructor.dependencies).forEach(([e, s]) => {
      this.constructor.define(e, s);
    });
  }
};
Ge.dependencies = {};
let O = Ge;
const vo = [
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
], _o = [
  { offset: 0, opacity: "1" },
  { offset: 0.25, opacity: "0" },
  { offset: 0.5, opacity: "1" },
  { offset: 0.75, opacity: "0" },
  { offset: 1, opacity: "1" }
], xo = [
  { offset: 0, transform: "translateX(0)" },
  { offset: 0.065, transform: "translateX(-6px) rotateY(-9deg)" },
  { offset: 0.185, transform: "translateX(5px) rotateY(7deg)" },
  { offset: 0.315, transform: "translateX(-3px) rotateY(-5deg)" },
  { offset: 0.435, transform: "translateX(2px) rotateY(3deg)" },
  { offset: 0.5, transform: "translateX(0)" }
], wo = [
  { offset: 0, transform: "scale(1)" },
  { offset: 0.14, transform: "scale(1.3)" },
  { offset: 0.28, transform: "scale(1)" },
  { offset: 0.42, transform: "scale(1.3)" },
  { offset: 0.7, transform: "scale(1)" }
], $o = [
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
], Ao = [
  { offset: 0, transform: "scale3d(1, 1, 1)" },
  { offset: 0.5, transform: "scale3d(1.05, 1.05, 1.05)" },
  { offset: 1, transform: "scale3d(1, 1, 1)" }
], Eo = [
  { offset: 0, transform: "scale3d(1, 1, 1)" },
  { offset: 0.3, transform: "scale3d(1.25, 0.75, 1)" },
  { offset: 0.4, transform: "scale3d(0.75, 1.25, 1)" },
  { offset: 0.5, transform: "scale3d(1.15, 0.85, 1)" },
  { offset: 0.65, transform: "scale3d(0.95, 1.05, 1)" },
  { offset: 0.75, transform: "scale3d(1.05, 0.95, 1)" },
  { offset: 1, transform: "scale3d(1, 1, 1)" }
], Oo = [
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
], Co = [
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
], Po = [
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
], So = [
  { offset: 0.2, transform: "rotate3d(0, 0, 1, 15deg)" },
  { offset: 0.4, transform: "rotate3d(0, 0, 1, -10deg)" },
  { offset: 0.6, transform: "rotate3d(0, 0, 1, 5deg)" },
  { offset: 0.8, transform: "rotate3d(0, 0, 1, -5deg)" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 0deg)" }
], ko = [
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
], zo = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 0.15, transform: "translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg)" },
  { offset: 0.3, transform: "translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg)" },
  { offset: 0.45, transform: "translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg)" },
  { offset: 0.6, transform: "translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg)" },
  { offset: 0.75, transform: "translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], To = [
  { offset: 0, transform: "translateY(-1200px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], Do = [
  { offset: 0, transform: "translateX(-2000px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], Ro = [
  { offset: 0, transform: "translateX(2000px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], Io = [
  { offset: 0, transform: "translateY(1200px) scale(0.7)", opacity: "0.7" },
  { offset: 0.8, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "scale(1)", opacity: "1" }
], Lo = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateY(700px) scale(0.7)", opacity: "0.7" }
], No = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateX(-2000px) scale(0.7)", opacity: "0.7" }
], Mo = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateX(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateX(2000px) scale(0.7)", opacity: "0.7" }
], Bo = [
  { offset: 0, transform: "scale(1)", opacity: "1" },
  { offset: 0.2, transform: "translateY(0px) scale(0.7)", opacity: "0.7" },
  { offset: 1, transform: "translateY(-700px) scale(0.7)", opacity: "0.7" }
], Uo = [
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
], jo = [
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
], Fo = [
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
], Wo = [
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
], Ho = [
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
], Xo = [
  { offset: 0.2, transform: "scale3d(0.9, 0.9, 0.9)" },
  { offset: 0.5, opacity: "1", transform: "scale3d(1.1, 1.1, 1.1)" },
  { offset: 0.55, opacity: "1", transform: "scale3d(1.1, 1.1, 1.1)" },
  { offset: 1, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" }
], Yo = [
  { offset: 0.2, transform: "translate3d(0, 10px, 0) scaleY(0.985)" },
  { offset: 0.4, opacity: "1", transform: "translate3d(0, -20px, 0) scaleY(0.9)" },
  { offset: 0.45, opacity: "1", transform: "translate3d(0, -20px, 0) scaleY(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(0, 2000px, 0) scaleY(3)" }
], Ko = [
  { offset: 0.2, opacity: "1", transform: "translate3d(20px, 0, 0) scaleX(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(-2000px, 0, 0) scaleX(2)" }
], Vo = [
  { offset: 0.2, opacity: "1", transform: "translate3d(-20px, 0, 0) scaleX(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(2000px, 0, 0) scaleX(2)" }
], Go = [
  { offset: 0.2, transform: "translate3d(0, -10px, 0) scaleY(0.985)" },
  { offset: 0.4, opacity: "1", transform: "translate3d(0, 20px, 0) scaleY(0.9)" },
  { offset: 0.45, opacity: "1", transform: "translate3d(0, 20px, 0) scaleY(0.9)" },
  { offset: 1, opacity: "0", transform: "translate3d(0, -2000px, 0) scaleY(3)" }
], qo = [
  { offset: 0, opacity: "0" },
  { offset: 1, opacity: "1" }
], Qo = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, 100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Jo = [
  { offset: 0, opacity: "0", transform: "translate3d(100%, 100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Zo = [
  { offset: 0, opacity: "0", transform: "translate3d(0, -100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ti = [
  { offset: 0, opacity: "0", transform: "translate3d(0, -2000px, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ei = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], si = [
  { offset: 0, opacity: "0", transform: "translate3d(-2000px, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], oi = [
  { offset: 0, opacity: "0", transform: "translate3d(100%, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ii = [
  { offset: 0, opacity: "0", transform: "translate3d(2000px, 0, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ri = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, -100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ni = [
  { offset: 0, opacity: "0", transform: "translate3d(100%, -100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ai = [
  { offset: 0, opacity: "0", transform: "translate3d(0, 100%, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], li = [
  { offset: 0, opacity: "0", transform: "translate3d(0, 2000px, 0)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], ci = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0" }
], di = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(-100%, 100%, 0)" }
], fi = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, 100%, 0)" }
], pi = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, 100%, 0)" }
], hi = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, 2000px, 0)" }
], ui = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(-100%, 0, 0)" }
], mi = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(-2000px, 0, 0)" }
], gi = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, 0, 0)" }
], yi = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(2000px, 0, 0)" }
], bi = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(-100%, -100%, 0)" }
], vi = [
  { offset: 0, opacity: "1", transform: "translate3d(0, 0, 0)" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, -100%, 0)" }
], _i = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, -100%, 0)" }
], xi = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(0, -2000px, 0)" }
], wi = [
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
], $i = [
  { offset: 0, transform: "perspective(400px) rotate3d(1, 0, 0, 90deg)", easing: "ease-in", opacity: "0" },
  { offset: 0.4, transform: "perspective(400px) rotate3d(1, 0, 0, -20deg)", easing: "ease-in" },
  { offset: 0.6, transform: "perspective(400px) rotate3d(1, 0, 0, 10deg)", opacity: "1" },
  { offset: 0.8, transform: "perspective(400px) rotate3d(1, 0, 0, -5deg)" },
  { offset: 1, transform: "perspective(400px)" }
], Ai = [
  { offset: 0, transform: "perspective(400px) rotate3d(0, 1, 0, 90deg)", easing: "ease-in", opacity: "0" },
  { offset: 0.4, transform: "perspective(400px) rotate3d(0, 1, 0, -20deg)", easing: "ease-in" },
  { offset: 0.6, transform: "perspective(400px) rotate3d(0, 1, 0, 10deg)", opacity: "1" },
  { offset: 0.8, transform: "perspective(400px) rotate3d(0, 1, 0, -5deg)" },
  { offset: 1, transform: "perspective(400px)" }
], Ei = [
  { offset: 0, transform: "perspective(400px)" },
  { offset: 0.3, transform: "perspective(400px) rotate3d(1, 0, 0, -20deg)", opacity: "1" },
  { offset: 1, transform: "perspective(400px) rotate3d(1, 0, 0, 90deg)", opacity: "0" }
], Oi = [
  { offset: 0, transform: "perspective(400px)" },
  { offset: 0.3, transform: "perspective(400px) rotate3d(0, 1, 0, -15deg)", opacity: "1" },
  { offset: 1, transform: "perspective(400px) rotate3d(0, 1, 0, 90deg)", opacity: "0" }
], Ci = [
  { offset: 0, transform: "translate3d(-100%, 0, 0) skewX(30deg)", opacity: "0" },
  { offset: 0.6, transform: "skewX(-20deg)", opacity: "1" },
  { offset: 0.8, transform: "skewX(5deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Pi = [
  { offset: 0, transform: "translate3d(100%, 0, 0) skewX(-30deg)", opacity: "0" },
  { offset: 0.6, transform: "skewX(20deg)", opacity: "1" },
  { offset: 0.8, transform: "skewX(-5deg)" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Si = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "translate3d(-100%, 0, 0) skewX(-30deg)", opacity: "0" }
], ki = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "translate3d(100%, 0, 0) skewX(30deg)", opacity: "0" }
], zi = [
  { offset: 0, transform: "rotate3d(0, 0, 1, -200deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], Ti = [
  { offset: 0, transform: "rotate3d(0, 0, 1, -45deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], Di = [
  { offset: 0, transform: "rotate3d(0, 0, 1, 45deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], Ri = [
  { offset: 0, transform: "rotate3d(0, 0, 1, 45deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], Ii = [
  { offset: 0, transform: "rotate3d(0, 0, 1, -90deg)", opacity: "0" },
  { offset: 1, transform: "translate3d(0, 0, 0)", opacity: "1" }
], Li = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 200deg)", opacity: "0" }
], Ni = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 45deg)", opacity: "0" }
], Mi = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, -45deg)", opacity: "0" }
], Bi = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, -45deg)", opacity: "0" }
], Ui = [
  { offset: 0, opacity: "1" },
  { offset: 1, transform: "rotate3d(0, 0, 1, 90deg)", opacity: "0" }
], ji = [
  { offset: 0, transform: "translate3d(0, -100%, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Fi = [
  { offset: 0, transform: "translate3d(-100%, 0, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Wi = [
  { offset: 0, transform: "translate3d(100%, 0, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Hi = [
  { offset: 0, transform: "translate3d(0, 100%, 0)", visibility: "visible" },
  { offset: 1, transform: "translate3d(0, 0, 0)" }
], Xi = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(0, 100%, 0)" }
], Yi = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(-100%, 0, 0)" }
], Ki = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(100%, 0, 0)" }
], Vi = [
  { offset: 0, transform: "translate3d(0, 0, 0)" },
  { offset: 1, visibility: "hidden", transform: "translate3d(0, -100%, 0)" }
], Gi = [
  { offset: 0, easing: "ease-in-out" },
  { offset: 0.2, transform: "rotate3d(0, 0, 1, 80deg)", easing: "ease-in-out" },
  { offset: 0.4, transform: "rotate3d(0, 0, 1, 60deg)", easing: "ease-in-out", opacity: "1" },
  { offset: 0.6, transform: "rotate3d(0, 0, 1, 80deg)", easing: "ease-in-out" },
  { offset: 0.8, transform: "rotate3d(0, 0, 1, 60deg)", easing: "ease-in-out", opacity: "1" },
  { offset: 1, transform: "translate3d(0, 700px, 0)", opacity: "0" }
], qi = [
  { offset: 0, opacity: "0", transform: "scale(0.1) rotate(30deg)", "transform-origin": "center bottom" },
  { offset: 0.5, transform: "rotate(-10deg)" },
  { offset: 0.7, transform: "rotate(3deg)" },
  { offset: 1, opacity: "1", transform: "scale(1)" }
], Qi = [
  { offset: 0, opacity: "0", transform: "translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg)" },
  { offset: 1, opacity: "1", transform: "translate3d(0, 0, 0)" }
], Ji = [
  { offset: 0, opacity: "1" },
  { offset: 1, opacity: "0", transform: "translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg)" }
], Zi = [
  { offset: 0, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" },
  { offset: 0.5, opacity: "1" }
], tr = [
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
], er = [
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
], sr = [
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
], or = [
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
], ir = [
  { offset: 0, opacity: "1" },
  { offset: 0.5, opacity: "0", transform: "scale3d(0.3, 0.3, 0.3)" },
  { offset: 1, opacity: "0" }
], rr = [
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
], nr = [
  { offset: 0.4, opacity: "1", transform: "scale3d(0.475, 0.475, 0.475) translate3d(42px, 0, 0)" },
  { offset: 1, opacity: "0", transform: "scale(0.1) translate3d(-2000px, 0, 0)" }
], ar = [
  { offset: 0.4, opacity: "1", transform: "scale3d(0.475, 0.475, 0.475) translate3d(-42px, 0, 0)" },
  { offset: 1, opacity: "0", transform: "scale(0.1) translate3d(2000px, 0, 0)" }
], lr = [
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
], Ne = {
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
}, Me = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  backInDown: To,
  backInLeft: Do,
  backInRight: Ro,
  backInUp: Io,
  backOutDown: Lo,
  backOutLeft: No,
  backOutRight: Mo,
  backOutUp: Bo,
  bounce: vo,
  bounceIn: Uo,
  bounceInDown: jo,
  bounceInLeft: Fo,
  bounceInRight: Wo,
  bounceInUp: Ho,
  bounceOut: Xo,
  bounceOutDown: Yo,
  bounceOutLeft: Ko,
  bounceOutRight: Vo,
  bounceOutUp: Go,
  easings: Ne,
  fadeIn: qo,
  fadeInBottomLeft: Qo,
  fadeInBottomRight: Jo,
  fadeInDown: Zo,
  fadeInDownBig: ti,
  fadeInLeft: ei,
  fadeInLeftBig: si,
  fadeInRight: oi,
  fadeInRightBig: ii,
  fadeInTopLeft: ri,
  fadeInTopRight: ni,
  fadeInUp: ai,
  fadeInUpBig: li,
  fadeOut: ci,
  fadeOutBottomLeft: di,
  fadeOutBottomRight: fi,
  fadeOutDown: pi,
  fadeOutDownBig: hi,
  fadeOutLeft: ui,
  fadeOutLeftBig: mi,
  fadeOutRight: gi,
  fadeOutRightBig: yi,
  fadeOutTopLeft: bi,
  fadeOutTopRight: vi,
  fadeOutUp: _i,
  fadeOutUpBig: xi,
  flash: _o,
  flip: wi,
  flipInX: $i,
  flipInY: Ai,
  flipOutX: Ei,
  flipOutY: Oi,
  headShake: xo,
  heartBeat: wo,
  hinge: Gi,
  jackInTheBox: qi,
  jello: $o,
  lightSpeedInLeft: Ci,
  lightSpeedInRight: Pi,
  lightSpeedOutLeft: Si,
  lightSpeedOutRight: ki,
  pulse: Ao,
  rollIn: Qi,
  rollOut: Ji,
  rotateIn: zi,
  rotateInDownLeft: Ti,
  rotateInDownRight: Di,
  rotateInUpLeft: Ri,
  rotateInUpRight: Ii,
  rotateOut: Li,
  rotateOutDownLeft: Ni,
  rotateOutDownRight: Mi,
  rotateOutUpLeft: Bi,
  rotateOutUpRight: Ui,
  rubberBand: Eo,
  shake: Oo,
  shakeX: Co,
  shakeY: Po,
  slideInDown: ji,
  slideInLeft: Fi,
  slideInRight: Wi,
  slideInUp: Hi,
  slideOutDown: Xi,
  slideOutLeft: Yi,
  slideOutRight: Ki,
  slideOutUp: Vi,
  swing: So,
  tada: ko,
  wobble: zo,
  zoomIn: Zi,
  zoomInDown: tr,
  zoomInLeft: er,
  zoomInRight: sr,
  zoomInUp: or,
  zoomOut: ir,
  zoomOutDown: rr,
  zoomOutLeft: nr,
  zoomOutRight: ar,
  zoomOutUp: lr
}, Symbol.toStringTag, { value: "Module" }));
var cr = Object.defineProperty, dr = Object.getOwnPropertyDescriptor, tt = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? dr(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && cr(e, s, i), i;
};
let H = class extends O {
  constructor() {
    super(...arguments), this.event = "click", this.effect = !1, this.stopPropagation = !1, this.mergeProps = (t, e) => {
      if (e)
        for (let s in e) {
          if (s == this.stateProp)
            continue;
          let o = s.toLowerCase();
          o != "id" && o != "name" && (t[s] = e[s]);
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
      const s = this.renderRoot.lastElementChild.assignedElements();
      this._target = (s == null ? void 0 : s.length) > 0 ? s[0] : this._trigger;
    }
    if (this.anchorProp && this._target && this._target != this._trigger && (this._target[this.anchorProp] = this._trigger, this._target.hasAttribute("leave-restore") && this._target.addEventListener("mouseleave", this.handleMouseleave)), this._trigger.addEventListener(this.event, this.handleToggle), this.animation) {
      const e = Me[this.animation];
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
    return E`<slot></slot><slot name="target"></slot>`;
  }
};
H.styles = [P`:host{display:contents}`];
tt([
  p({ type: String })
], H.prototype, "event", 2);
tt([
  p({ type: String, attribute: "target-id" })
], H.prototype, "targetId", 2);
tt([
  p({ type: String, attribute: "effect-prop" })
], H.prototype, "effectProp", 2);
tt([
  p({ type: String, attribute: "anchor-prop" })
], H.prototype, "anchorProp", 2);
tt([
  p({ type: Boolean })
], H.prototype, "effect", 2);
tt([
  p({ type: Object })
], H.prototype, "effected", 2);
tt([
  p({ type: Object })
], H.prototype, "restored", 2);
tt([
  p({ type: String })
], H.prototype, "animation", 2);
tt([
  p({ type: Boolean, attribute: "stop-propagation" })
], H.prototype, "stopPropagation", 2);
H = tt([
  S("e-toggle")
], H);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Es = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 }, Os = (t) => (...e) => ({ _$litDirective$: t, values: e });
let Cs = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, s, o) {
    this._$Ct = e, this._$AM = s, this._$Ci = o;
  }
  _$AS(e, s) {
    return this.update(e, s);
  }
  update(e, s) {
    return this.render(...s);
  }
};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ps = "important", fr = " !" + Ps, as = Os(class extends Cs {
  constructor(t) {
    var e;
    if (super(t), t.type !== Es.ATTRIBUTE || t.name !== "style" || ((e = t.strings) == null ? void 0 : e.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return Object.keys(t).reduce((e, s) => {
      const o = t[s];
      return o == null ? e : e + `${s = s.includes("-") ? s : s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${o};`;
    }, "");
  }
  update(t, [e]) {
    const { style: s } = t.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const o of this.ft) e[o] == null && (this.ft.delete(o), o.includes("-") ? s.removeProperty(o) : s[o] = null);
    for (const o in e) {
      const i = e[o];
      if (i != null) {
        this.ft.add(o);
        const n = typeof i == "string" && i.endsWith(fr);
        o.includes("-") || n ? s.setProperty(o, n ? i.slice(0, -11) : i, n ? Ps : "") : s[o] = i;
      }
    }
    return pt;
  }
});
function et(t, e) {
  const s = {
    waitUntilFirstUpdate: !1,
    ...e
  };
  return (o, i) => {
    const { update: n } = o, r = Array.isArray(t) ? t : [t];
    o.update = function(a) {
      r.forEach((l) => {
        const c = l;
        if (a.has(c)) {
          const f = a.get(c), d = this[c];
          f !== d && (!s.waitUntilFirstUpdate || this.hasUpdated) && this[i](f, d);
        }
      }), n.call(this, a);
    };
  };
}
var pr = Object.defineProperty, hr = Object.getOwnPropertyDescriptor, F = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? hr(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && pr(e, s, i), i;
};
function me(t, e) {
  var s = t.replace(/[^0-9A-Fa-f]/g, "");
  s.length === 3 && (s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2]), s = (s + "FFFFFF").substring(1, 7);
  const o = parseInt(t.substring(1, 3), 16), i = parseInt(t.substring(3, 5), 16), n = parseInt(t.substring(5, 7), 16), r = e < 0 || e > 1 ? 0 : e;
  return `rgba(${o}, ${i}, ${n}, ${r})`;
}
let N = class extends O {
  constructor() {
    super(...arguments), this.open = !1, this.zIndex = 9900, this.opacity = 1, this.alignment = "center", this.justification = "center", this.backgroundColor = "#FFFFFF", this.handleTransitionend = (t) => {
      this.open || (t.target.style.display = "none");
    };
  }
  handleOpenChange() {
    const t = this.shadowRoot.firstElementChild;
    this.open ? (t.style.backgroundColor = me(this.backgroundColor, this.opacity), t.style.display = "flex") : t.style.backgroundColor = me(this.backgroundColor, 0), t.style.display = this.open ? "flex" : "none", this.emit("change", {
      detail: {
        open: this.open
      }
    });
  }
  render() {
    return E`
        <div style="${as({
      inset: 0,
      pointerEvents: `${this.preventEvent ? "none" : "auto"}`,
      width: "100%",
      height: "100%",
      zIndex: `${this.zIndex}`,
      display: `${this.open ? "flex" : "none"}`,
      cursor: `${this.transparent ? "auto" : "default"}`,
      position: `${this.fullScreen ? "fixed" : "absolute"}`,
      overflow: `${this.preventScroll ? "hidden" : "hidden auto"}`,
      backgroundColor: `${me(this.backgroundColor, this.opacity)}`,
      transition: "opacity 1s ease-in-out"
    })}"
            @transitionend=${this.handleTransitionend}>
            <div style="${as({ display: "flex", alignItems: this.alignment, justifyContent: this.justification, width: "100%", height: "100%" })}">
                <slot></slot>
            </div>
        </div>`;
  }
};
N.styles = [P`:host{display:contents}`];
F([
  p({ type: Boolean, reflect: !0 })
], N.prototype, "open", 2);
F([
  p({ type: Boolean, attribute: "prevent-event" })
], N.prototype, "preventEvent", 2);
F([
  p({ type: Boolean, attribute: "prevent-scroll" })
], N.prototype, "preventScroll", 2);
F([
  p({ type: Boolean, attribute: "full-screen" })
], N.prototype, "fullScreen", 2);
F([
  p({ type: Number, attribute: "z-index" })
], N.prototype, "zIndex", 2);
F([
  p({ type: Number })
], N.prototype, "opacity", 2);
F([
  p({ type: Boolean })
], N.prototype, "transparent", 2);
F([
  p({ type: Boolean })
], N.prototype, "dismissable", 2);
F([
  p()
], N.prototype, "alignment", 2);
F([
  p()
], N.prototype, "justification", 2);
F([
  p({ type: String, attribute: "background-color" })
], N.prototype, "backgroundColor", 2);
F([
  et("open", { waitUntilFirstUpdate: !0 })
], N.prototype, "handleOpenChange", 1);
N = F([
  S("e-overlay")
], N);
const I = typeof document > "u", x = {
  get userAgent() {
    return I ? "" : navigator.userAgent;
  },
  get touch() {
    return I ? !1 : "ontouchstart" in window || navigator.maxTouchPoints > 0;
  },
  get chrome() {
    return I ? !1 : /(Chrome|CriOS)/.test(x.userAgent);
  },
  get firefox() {
    return I ? !1 : /Firefox/.test(x.userAgent);
  },
  get safari() {
    return I ? !1 : !x.chrome && /(Version|PhantomJS)\/(\d+\.\d+).*Safari/.test(x.userAgent);
  },
  get webkit() {
    return I ? !1 : /webkit/.test(x.userAgent);
  },
  get windows() {
    return I ? !1 : navigator.platform.indexOf("Win") !== -1;
  },
  get macOS() {
    return I ? !1 : !!navigator.userAgent.match(/Macintosh|Mac OS X/i);
  },
  get iOS() {
    return I ? !1 : !!navigator.platform.match(/iPhone|iPad|iPod/) || !!(x.userAgent.match(/Mac/) && "ontouchend" in document);
  },
  get android() {
    return I ? !1 : !x.windows && /Android/.test(x.userAgent);
  },
  get androidPhone() {
    return I ? !1 : x.android && /(?=android)(?=.*mobile)/i.test(x.userAgent);
  },
  get ipad() {
    return I ? !1 : /ipad/i.test(x.userAgent) || /Macintosh/i.test(x.userAgent) && "ontouchend" in document;
  }
};
let ge, ye, ct;
const Be = () => {
  if (I || !x.windows)
    return !1;
  if (ge === void 0) {
    const t = x.userAgent.match(/Windows NT (\d+).(\d)/);
    ge = t ? parseFloat(t[1]) : 0;
  }
  return ge >= 8;
}, ur = () => {
  if (I || !x.webkit)
    return !1;
  if (ye === void 0) {
    const t = x.userAgent.match(/(webkit)[ /]([\w.]+)/);
    ye = t ? parseFloat(t[1]) : 0;
  }
  return ye >= 537.1;
}, Ss = () => {
  if (I)
    return !1;
  if (ct === void 0) {
    if (x.ipad) {
      ct = !0;
      return;
    }
    if (x.touch) {
      if (Be()) {
        ct = !0;
        return;
      }
      if (x.chrome && x.android) {
        ct = !/Mobile Safari\/[.0-9]+/.test(x.userAgent);
        return;
      }
      let t = window.devicePixelRatio ? window.devicePixelRatio : 1;
      x.android && ur() && (t = 1), ct = Math.min(window.screen.width / t, window.screen.height / t) >= 600;
      return;
    }
    ct = x.userAgent.indexOf("Touch") !== -1 || x.android && !x.androidPhone;
  }
}, mr = () => (Ss(), (x.touch || Be()) && ct), gr = () => (Ss(), x.touch && !ct), yr = () => I ? !1 : !mr() && !gr() || Be(), br = {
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
}, vr = (t) => (t.key ? t.key === "Tab" : t.keyCode === br.TAB) && !_r(t), _r = (t) => t.shiftKey || t.altKey || xr(t), xr = (t) => !!(t.metaKey || t.ctrlKey);
var wr = Object.defineProperty, $r = Object.getOwnPropertyDescriptor, yt = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? $r(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && wr(e, s, i), i;
};
let J = class extends O {
  constructor() {
    super(...arguments), this.size = "M", this.active = !1, this.delay = 1e3, this.textPlacement = "Bottom", this._isBusy = !1, this.handleKeydown = (t) => {
      this._isBusy && (t.stopImmediatePropagation(), vr(t) && (this.focusForward = !0, this.shadowRoot.querySelector("[data-focus-redirect]").focus(), this.focusForward = !1));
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
    super.connectedCallback(), this.addEventListener("keydown", this.handleKeydown, { capture: !0 }), this.addEventListener("keyup", this.handleKeyuo, { capture: !0 }), yr() && this.setAttribute("desktop", "");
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
    return E`
        <div class="e-busy-root">
         ${this._isBusy ? "" : E` <div class="e-busy-area" tabindex="0" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuetext="Busy">
                ${this.textPlacement === "Top" ? E`<span class="e-busy-text">${this.text}</span>` : ""}
                <div class="e-busy-circles-wrapper">
                    <div class="e-busy-circle circle-animation-0"></div>
                    <div class="e-busy-circle circle-animation-1"></div>
                    <div class="e-busy-circle circle-animation-2"></div>
                </div>
                ${this.textPlacement === "Bottom" ? E`<span class="e-busy-text">${this.text}</span>` : ""}
            </div>`}
            <slot></slot>
            <span data-focus-redirect tabindex="0" @focusin="${this._redirectFocus}"></span>
        </div>`;
  }
};
J.styles = [P`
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
yt([
  p()
], J.prototype, "text", 2);
yt([
  p()
], J.prototype, "size", 2);
yt([
  p({ type: Boolean })
], J.prototype, "active", 2);
yt([
  p({ type: Number })
], J.prototype, "delay", 2);
yt([
  p()
], J.prototype, "textPlacement", 2);
yt([
  uo()
], J.prototype, "_isBusy", 2);
yt([
  et("active")
], J.prototype, "handleActiveChange", 1);
J = yt([
  S("e-busy")
], J);
var Ar = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, M = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Er(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Ar(e, s, i), i;
};
let D = class extends O {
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
    const t = Me;
    this._showKeyframes = t[this.show] ?? t.fadeIn, this._hideKeyframes = t[this.hide] ?? t.fadeOut, this._easing = Ne[this.easing] ?? this.easing, this.style.display = this.open ? this.display : "none";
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
      const s = this.renderRoot.lastElementChild.assignedElements();
      (s == null ? void 0 : s.length) > 0 && (this._trigger = s[0]);
    }
    (t = this._trigger) == null || t.addEventListener("click", this.handleAnimationTrigger), console.info(this._trigger);
  }
  render() {
    return E`<slot></slot><slot name="trigger"></slot>`;
  }
};
D.styles = [P`:host{display:none}`];
M([
  p({ type: String })
], D.prototype, "show", 2);
M([
  p({ type: String })
], D.prototype, "hide", 2);
M([
  p({ type: String })
], D.prototype, "display", 2);
M([
  p({ type: Number })
], D.prototype, "delay", 2);
M([
  p()
], D.prototype, "direction", 2);
M([
  p({ type: Number })
], D.prototype, "duration", 2);
M([
  p()
], D.prototype, "easing", 2);
M([
  p({ attribute: "end-delay", type: Number })
], D.prototype, "endDelay", 2);
M([
  p()
], D.prototype, "fill", 2);
M([
  p({ attribute: "iteration-start", type: Number })
], D.prototype, "iterationStart", 2);
M([
  p({ attribute: "playback-rate", type: Number })
], D.prototype, "playbackRate", 2);
M([
  p({ type: Boolean, reflect: !0 })
], D.prototype, "open", 2);
M([
  p({ attribute: "trigger-id", type: String })
], D.prototype, "triggerId", 2);
M([
  et("open", { waitUntilFirstUpdate: !0 })
], D.prototype, "handleVisibleChange", 1);
D = M([
  S("e-display")
], D);
var Or = Object.defineProperty, Cr = Object.getOwnPropertyDescriptor, R = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Cr(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Or(e, s, i), i;
};
let C = class extends O {
  constructor() {
    super(...arguments), this._events = [], this._hasStarted = !1, this.name = "rubberBand", this.play = !1, this.delay = 0, this.direction = "normal", this.duration = 1e3, this.easing = "linear", this.endDelay = 0, this.fill = "auto", this.iterations = 1, this.iterationStart = 0, this.playbackRate = 1, this.triggerEvents = "click", this.handleTriggerEvent = () => {
      console.info("handleTriggerEvent"), this.play || (this.play = !0);
    }, this.handleAnimationFinish = () => {
      console.info("handleAnimationFinish"), this.play = !1, this._hasStarted = !1, this.emit("animationfinish");
    }, this.handleAnimationCancel = () => {
      console.info("handleAnimationCancel"), this.play = !1, this._hasStarted = !1;
    };
  }
  async createAnimation() {
    const t = Ne[this.easing] ?? this.easing, e = this.keyframes ?? this._keyframes[this.name];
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
    this._keyframes = Me, this._events = (e = this.triggerEvents) == null ? void 0 : e.split(",").filter((s) => t.includes(s)), this.createAnimation(), this._events.forEach((s) => this.addEventListener(s, this.handleTriggerEvent));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.destroyAnimation(), this._events.forEach((t) => this.removeEventListener(t, this.handleTriggerEvent));
  }
  render() {
    return E`<slot></slot>`;
  }
};
C.styles = [P`:host{display: inline-block}`];
R([
  p()
], C.prototype, "name", 2);
R([
  p({ attribute: !1 })
], C.prototype, "keyframes", 2);
R([
  p({ type: Boolean, reflect: !0 })
], C.prototype, "play", 2);
R([
  p({ type: Number })
], C.prototype, "delay", 2);
R([
  p()
], C.prototype, "direction", 2);
R([
  p({ type: Number })
], C.prototype, "duration", 2);
R([
  p()
], C.prototype, "easing", 2);
R([
  p({ attribute: "end-delay", type: Number })
], C.prototype, "endDelay", 2);
R([
  p()
], C.prototype, "fill", 2);
R([
  p({ type: Number })
], C.prototype, "iterations", 2);
R([
  p({ attribute: "iteration-start", type: Number })
], C.prototype, "iterationStart", 2);
R([
  p({ attribute: "playback-rate", type: Number })
], C.prototype, "playbackRate", 2);
R([
  p({ attribute: "trigger-events", type: String })
], C.prototype, "triggerEvents", 2);
R([
  et([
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
], C.prototype, "handleAnimationChange", 1);
R([
  et("play")
], C.prototype, "handlePlayChange", 1);
R([
  et("playbackRate")
], C.prototype, "handlePlaybackRateChange", 1);
C = R([
  S("e-animation")
], C);
const ht = Math.min, U = Math.max, Qt = Math.round, Xt = Math.floor, ut = (t) => ({
  x: t,
  y: t
}), Pr = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, Sr = {
  start: "end",
  end: "start"
};
function xe(t, e, s) {
  return U(t, ht(e, s));
}
function kt(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function mt(t) {
  return t.split("-")[0];
}
function zt(t) {
  return t.split("-")[1];
}
function ks(t) {
  return t === "x" ? "y" : "x";
}
function Ue(t) {
  return t === "y" ? "height" : "width";
}
function xt(t) {
  return ["top", "bottom"].includes(mt(t)) ? "y" : "x";
}
function je(t) {
  return ks(xt(t));
}
function kr(t, e, s) {
  s === void 0 && (s = !1);
  const o = zt(t), i = je(t), n = Ue(i);
  let r = i === "x" ? o === (s ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return e.reference[n] > e.floating[n] && (r = Jt(r)), [r, Jt(r)];
}
function zr(t) {
  const e = Jt(t);
  return [we(t), e, we(e)];
}
function we(t) {
  return t.replace(/start|end/g, (e) => Sr[e]);
}
function Tr(t, e, s) {
  const o = ["left", "right"], i = ["right", "left"], n = ["top", "bottom"], r = ["bottom", "top"];
  switch (t) {
    case "top":
    case "bottom":
      return s ? e ? i : o : e ? o : i;
    case "left":
    case "right":
      return e ? n : r;
    default:
      return [];
  }
}
function Dr(t, e, s, o) {
  const i = zt(t);
  let n = Tr(mt(t), s === "start", o);
  return i && (n = n.map((r) => r + "-" + i), e && (n = n.concat(n.map(we)))), n;
}
function Jt(t) {
  return t.replace(/left|right|bottom|top/g, (e) => Pr[e]);
}
function Rr(t) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...t
  };
}
function zs(t) {
  return typeof t != "number" ? Rr(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function Zt(t) {
  const {
    x: e,
    y: s,
    width: o,
    height: i
  } = t;
  return {
    width: o,
    height: i,
    top: s,
    left: e,
    right: e + o,
    bottom: s + i,
    x: e,
    y: s
  };
}
function ls(t, e, s) {
  let {
    reference: o,
    floating: i
  } = t;
  const n = xt(e), r = je(e), a = Ue(r), l = mt(e), c = n === "y", f = o.x + o.width / 2 - i.width / 2, d = o.y + o.height / 2 - i.height / 2, u = o[a] / 2 - i[a] / 2;
  let h;
  switch (l) {
    case "top":
      h = {
        x: f,
        y: o.y - i.height
      };
      break;
    case "bottom":
      h = {
        x: f,
        y: o.y + o.height
      };
      break;
    case "right":
      h = {
        x: o.x + o.width,
        y: d
      };
      break;
    case "left":
      h = {
        x: o.x - i.width,
        y: d
      };
      break;
    default:
      h = {
        x: o.x,
        y: o.y
      };
  }
  switch (zt(e)) {
    case "start":
      h[r] -= u * (s && c ? -1 : 1);
      break;
    case "end":
      h[r] += u * (s && c ? -1 : 1);
      break;
  }
  return h;
}
const Ir = async (t, e, s) => {
  const {
    placement: o = "bottom",
    strategy: i = "absolute",
    middleware: n = [],
    platform: r
  } = s, a = n.filter(Boolean), l = await (r.isRTL == null ? void 0 : r.isRTL(e));
  let c = await r.getElementRects({
    reference: t,
    floating: e,
    strategy: i
  }), {
    x: f,
    y: d
  } = ls(c, o, l), u = o, h = {}, m = 0;
  for (let g = 0; g < a.length; g++) {
    const {
      name: b,
      fn: y
    } = a[g], {
      x: v,
      y: w,
      data: k,
      reset: A
    } = await y({
      x: f,
      y: d,
      initialPlacement: o,
      placement: u,
      strategy: i,
      middlewareData: h,
      rects: c,
      platform: r,
      elements: {
        reference: t,
        floating: e
      }
    });
    f = v ?? f, d = w ?? d, h = {
      ...h,
      [b]: {
        ...h[b],
        ...k
      }
    }, A && m <= 50 && (m++, typeof A == "object" && (A.placement && (u = A.placement), A.rects && (c = A.rects === !0 ? await r.getElementRects({
      reference: t,
      floating: e,
      strategy: i
    }) : A.rects), {
      x: f,
      y: d
    } = ls(c, u, l)), g = -1);
  }
  return {
    x: f,
    y: d,
    placement: u,
    strategy: i,
    middlewareData: h
  };
};
async function Fe(t, e) {
  var s;
  e === void 0 && (e = {});
  const {
    x: o,
    y: i,
    platform: n,
    rects: r,
    elements: a,
    strategy: l
  } = t, {
    boundary: c = "clippingAncestors",
    rootBoundary: f = "viewport",
    elementContext: d = "floating",
    altBoundary: u = !1,
    padding: h = 0
  } = kt(e, t), m = zs(h), b = a[u ? d === "floating" ? "reference" : "floating" : d], y = Zt(await n.getClippingRect({
    element: (s = await (n.isElement == null ? void 0 : n.isElement(b))) == null || s ? b : b.contextElement || await (n.getDocumentElement == null ? void 0 : n.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: f,
    strategy: l
  })), v = d === "floating" ? {
    x: o,
    y: i,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, w = await (n.getOffsetParent == null ? void 0 : n.getOffsetParent(a.floating)), k = await (n.isElement == null ? void 0 : n.isElement(w)) ? await (n.getScale == null ? void 0 : n.getScale(w)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, A = Zt(n.convertOffsetParentRelativeRectToViewportRelativeRect ? await n.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: v,
    offsetParent: w,
    strategy: l
  }) : v);
  return {
    top: (y.top - A.top + m.top) / k.y,
    bottom: (A.bottom - y.bottom + m.bottom) / k.y,
    left: (y.left - A.left + m.left) / k.x,
    right: (A.right - y.right + m.right) / k.x
  };
}
const Lr = (t) => ({
  name: "arrow",
  options: t,
  async fn(e) {
    const {
      x: s,
      y: o,
      placement: i,
      rects: n,
      platform: r,
      elements: a,
      middlewareData: l
    } = e, {
      element: c,
      padding: f = 0
    } = kt(t, e) || {};
    if (c == null)
      return {};
    const d = zs(f), u = {
      x: s,
      y: o
    }, h = je(i), m = Ue(h), g = await r.getDimensions(c), b = h === "y", y = b ? "top" : "left", v = b ? "bottom" : "right", w = b ? "clientHeight" : "clientWidth", k = n.reference[m] + n.reference[h] - u[h] - n.floating[m], A = u[h] - n.reference[h], W = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(c));
    let X = W ? W[w] : 0;
    (!X || !await (r.isElement == null ? void 0 : r.isElement(W))) && (X = a.floating[w] || n.floating[m]);
    const ot = k / 2 - A / 2, G = X / 2 - g[m] / 2 - 1, Y = ht(d[y], G), rt = ht(d[v], G), q = Y, nt = X - g[m] - rt, L = X / 2 - g[m] / 2 + ot, $t = xe(q, L, nt), it = !l.arrow && zt(i) != null && L !== $t && n.reference[m] / 2 - (L < q ? Y : rt) - g[m] / 2 < 0, Q = it ? L < q ? L - q : L - nt : 0;
    return {
      [h]: u[h] + Q,
      data: {
        [h]: $t,
        centerOffset: L - $t - Q,
        ...it && {
          alignmentOffset: Q
        }
      },
      reset: it
    };
  }
}), Nr = function(t) {
  return t === void 0 && (t = {}), {
    name: "flip",
    options: t,
    async fn(e) {
      var s, o;
      const {
        placement: i,
        middlewareData: n,
        rects: r,
        initialPlacement: a,
        platform: l,
        elements: c
      } = e, {
        mainAxis: f = !0,
        crossAxis: d = !0,
        fallbackPlacements: u,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: m = "none",
        flipAlignment: g = !0,
        ...b
      } = kt(t, e);
      if ((s = n.arrow) != null && s.alignmentOffset)
        return {};
      const y = mt(i), v = xt(a), w = mt(a) === a, k = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)), A = u || (w || !g ? [Jt(a)] : zr(a)), W = m !== "none";
      !u && W && A.push(...Dr(a, g, m, k));
      const X = [a, ...A], ot = await Fe(e, b), G = [];
      let Y = ((o = n.flip) == null ? void 0 : o.overflows) || [];
      if (f && G.push(ot[y]), d) {
        const L = kr(i, r, k);
        G.push(ot[L[0]], ot[L[1]]);
      }
      if (Y = [...Y, {
        placement: i,
        overflows: G
      }], !G.every((L) => L <= 0)) {
        var rt, q;
        const L = (((rt = n.flip) == null ? void 0 : rt.index) || 0) + 1, $t = X[L];
        if ($t)
          return {
            data: {
              index: L,
              overflows: Y
            },
            reset: {
              placement: $t
            }
          };
        let it = (q = Y.filter((Q) => Q.overflows[0] <= 0).sort((Q, at) => Q.overflows[1] - at.overflows[1])[0]) == null ? void 0 : q.placement;
        if (!it)
          switch (h) {
            case "bestFit": {
              var nt;
              const Q = (nt = Y.filter((at) => {
                if (W) {
                  const lt = xt(at.placement);
                  return lt === v || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  lt === "y";
                }
                return !0;
              }).map((at) => [at.placement, at.overflows.filter((lt) => lt > 0).reduce((lt, Xs) => lt + Xs, 0)]).sort((at, lt) => at[1] - lt[1])[0]) == null ? void 0 : nt[0];
              Q && (it = Q);
              break;
            }
            case "initialPlacement":
              it = a;
              break;
          }
        if (i !== it)
          return {
            reset: {
              placement: it
            }
          };
      }
      return {};
    }
  };
};
async function Mr(t, e) {
  const {
    placement: s,
    platform: o,
    elements: i
  } = t, n = await (o.isRTL == null ? void 0 : o.isRTL(i.floating)), r = mt(s), a = zt(s), l = xt(s) === "y", c = ["left", "top"].includes(r) ? -1 : 1, f = n && l ? -1 : 1, d = kt(e, t);
  let {
    mainAxis: u,
    crossAxis: h,
    alignmentAxis: m
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return a && typeof m == "number" && (h = a === "end" ? m * -1 : m), l ? {
    x: h * f,
    y: u * c
  } : {
    x: u * c,
    y: h * f
  };
}
const Br = function(t) {
  return t === void 0 && (t = 0), {
    name: "offset",
    options: t,
    async fn(e) {
      var s, o;
      const {
        x: i,
        y: n,
        placement: r,
        middlewareData: a
      } = e, l = await Mr(e, t);
      return r === ((s = a.offset) == null ? void 0 : s.placement) && (o = a.arrow) != null && o.alignmentOffset ? {} : {
        x: i + l.x,
        y: n + l.y,
        data: {
          ...l,
          placement: r
        }
      };
    }
  };
}, Ur = function(t) {
  return t === void 0 && (t = {}), {
    name: "shift",
    options: t,
    async fn(e) {
      const {
        x: s,
        y: o,
        placement: i
      } = e, {
        mainAxis: n = !0,
        crossAxis: r = !1,
        limiter: a = {
          fn: (b) => {
            let {
              x: y,
              y: v
            } = b;
            return {
              x: y,
              y: v
            };
          }
        },
        ...l
      } = kt(t, e), c = {
        x: s,
        y: o
      }, f = await Fe(e, l), d = xt(mt(i)), u = ks(d);
      let h = c[u], m = c[d];
      if (n) {
        const b = u === "y" ? "top" : "left", y = u === "y" ? "bottom" : "right", v = h + f[b], w = h - f[y];
        h = xe(v, h, w);
      }
      if (r) {
        const b = d === "y" ? "top" : "left", y = d === "y" ? "bottom" : "right", v = m + f[b], w = m - f[y];
        m = xe(v, m, w);
      }
      const g = a.fn({
        ...e,
        [u]: h,
        [d]: m
      });
      return {
        ...g,
        data: {
          x: g.x - s,
          y: g.y - o,
          enabled: {
            [u]: n,
            [d]: r
          }
        }
      };
    }
  };
}, jr = function(t) {
  return t === void 0 && (t = {}), {
    name: "size",
    options: t,
    async fn(e) {
      var s, o;
      const {
        placement: i,
        rects: n,
        platform: r,
        elements: a
      } = e, {
        apply: l = () => {
        },
        ...c
      } = kt(t, e), f = await Fe(e, c), d = mt(i), u = zt(i), h = xt(i) === "y", {
        width: m,
        height: g
      } = n.floating;
      let b, y;
      d === "top" || d === "bottom" ? (b = d, y = u === (await (r.isRTL == null ? void 0 : r.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (y = d, b = u === "end" ? "top" : "bottom");
      const v = g - f.top - f.bottom, w = m - f.left - f.right, k = ht(g - f[b], v), A = ht(m - f[y], w), W = !e.middlewareData.shift;
      let X = k, ot = A;
      if ((s = e.middlewareData.shift) != null && s.enabled.x && (ot = w), (o = e.middlewareData.shift) != null && o.enabled.y && (X = v), W && !u) {
        const Y = U(f.left, 0), rt = U(f.right, 0), q = U(f.top, 0), nt = U(f.bottom, 0);
        h ? ot = m - 2 * (Y !== 0 || rt !== 0 ? Y + rt : U(f.left, f.right)) : X = g - 2 * (q !== 0 || nt !== 0 ? q + nt : U(f.top, f.bottom));
      }
      await l({
        ...e,
        availableWidth: ot,
        availableHeight: X
      });
      const G = await r.getDimensions(a.floating);
      return m !== G.width || g !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ie() {
  return typeof window < "u";
}
function Tt(t) {
  return Ts(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function j(t) {
  var e;
  return (t == null || (e = t.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function st(t) {
  var e;
  return (e = (Ts(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : e.documentElement;
}
function Ts(t) {
  return ie() ? t instanceof Node || t instanceof j(t).Node : !1;
}
function K(t) {
  return ie() ? t instanceof Element || t instanceof j(t).Element : !1;
}
function Z(t) {
  return ie() ? t instanceof HTMLElement || t instanceof j(t).HTMLElement : !1;
}
function cs(t) {
  return !ie() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof j(t).ShadowRoot;
}
function Ht(t) {
  const {
    overflow: e,
    overflowX: s,
    overflowY: o,
    display: i
  } = V(t);
  return /auto|scroll|overlay|hidden|clip/.test(e + o + s) && !["inline", "contents"].includes(i);
}
function Fr(t) {
  return ["table", "td", "th"].includes(Tt(t));
}
function re(t) {
  return [":popover-open", ":modal"].some((e) => {
    try {
      return t.matches(e);
    } catch {
      return !1;
    }
  });
}
function ne(t) {
  const e = We(), s = K(t) ? V(t) : t;
  return s.transform !== "none" || s.perspective !== "none" || (s.containerType ? s.containerType !== "normal" : !1) || !e && (s.backdropFilter ? s.backdropFilter !== "none" : !1) || !e && (s.filter ? s.filter !== "none" : !1) || ["transform", "perspective", "filter"].some((o) => (s.willChange || "").includes(o)) || ["paint", "layout", "strict", "content"].some((o) => (s.contain || "").includes(o));
}
function Wr(t) {
  let e = gt(t);
  for (; Z(e) && !St(e); ) {
    if (ne(e))
      return e;
    if (re(e))
      return null;
    e = gt(e);
  }
  return null;
}
function We() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
function St(t) {
  return ["html", "body", "#document"].includes(Tt(t));
}
function V(t) {
  return j(t).getComputedStyle(t);
}
function ae(t) {
  return K(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function gt(t) {
  if (Tt(t) === "html")
    return t;
  const e = (
    // Step into the shadow DOM of the parent of a slotted node.
    t.assignedSlot || // DOM Element detected.
    t.parentNode || // ShadowRoot detected.
    cs(t) && t.host || // Fallback.
    st(t)
  );
  return cs(e) ? e.host : e;
}
function Ds(t) {
  const e = gt(t);
  return St(e) ? t.ownerDocument ? t.ownerDocument.body : t.body : Z(e) && Ht(e) ? e : Ds(e);
}
function Bt(t, e, s) {
  var o;
  e === void 0 && (e = []), s === void 0 && (s = !0);
  const i = Ds(t), n = i === ((o = t.ownerDocument) == null ? void 0 : o.body), r = j(i);
  if (n) {
    const a = $e(r);
    return e.concat(r, r.visualViewport || [], Ht(i) ? i : [], a && s ? Bt(a) : []);
  }
  return e.concat(i, Bt(i, [], s));
}
function $e(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
function Rs(t) {
  const e = V(t);
  let s = parseFloat(e.width) || 0, o = parseFloat(e.height) || 0;
  const i = Z(t), n = i ? t.offsetWidth : s, r = i ? t.offsetHeight : o, a = Qt(s) !== n || Qt(o) !== r;
  return a && (s = n, o = r), {
    width: s,
    height: o,
    $: a
  };
}
function He(t) {
  return K(t) ? t : t.contextElement;
}
function Ot(t) {
  const e = He(t);
  if (!Z(e))
    return ut(1);
  const s = e.getBoundingClientRect(), {
    width: o,
    height: i,
    $: n
  } = Rs(e);
  let r = (n ? Qt(s.width) : s.width) / o, a = (n ? Qt(s.height) : s.height) / i;
  return (!r || !Number.isFinite(r)) && (r = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: r,
    y: a
  };
}
const Hr = /* @__PURE__ */ ut(0);
function Is(t) {
  const e = j(t);
  return !We() || !e.visualViewport ? Hr : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function Xr(t, e, s) {
  return e === void 0 && (e = !1), !s || e && s !== j(t) ? !1 : e;
}
function wt(t, e, s, o) {
  e === void 0 && (e = !1), s === void 0 && (s = !1);
  const i = t.getBoundingClientRect(), n = He(t);
  let r = ut(1);
  e && (o ? K(o) && (r = Ot(o)) : r = Ot(t));
  const a = Xr(n, s, o) ? Is(n) : ut(0);
  let l = (i.left + a.x) / r.x, c = (i.top + a.y) / r.y, f = i.width / r.x, d = i.height / r.y;
  if (n) {
    const u = j(n), h = o && K(o) ? j(o) : o;
    let m = u, g = $e(m);
    for (; g && o && h !== m; ) {
      const b = Ot(g), y = g.getBoundingClientRect(), v = V(g), w = y.left + (g.clientLeft + parseFloat(v.paddingLeft)) * b.x, k = y.top + (g.clientTop + parseFloat(v.paddingTop)) * b.y;
      l *= b.x, c *= b.y, f *= b.x, d *= b.y, l += w, c += k, m = j(g), g = $e(m);
    }
  }
  return Zt({
    width: f,
    height: d,
    x: l,
    y: c
  });
}
function Yr(t) {
  let {
    elements: e,
    rect: s,
    offsetParent: o,
    strategy: i
  } = t;
  const n = i === "fixed", r = st(o), a = e ? re(e.floating) : !1;
  if (o === r || a && n)
    return s;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = ut(1);
  const f = ut(0), d = Z(o);
  if ((d || !d && !n) && ((Tt(o) !== "body" || Ht(r)) && (l = ae(o)), Z(o))) {
    const u = wt(o);
    c = Ot(o), f.x = u.x + o.clientLeft, f.y = u.y + o.clientTop;
  }
  return {
    width: s.width * c.x,
    height: s.height * c.y,
    x: s.x * c.x - l.scrollLeft * c.x + f.x,
    y: s.y * c.y - l.scrollTop * c.y + f.y
  };
}
function Kr(t) {
  return Array.from(t.getClientRects());
}
function Ae(t, e) {
  const s = ae(t).scrollLeft;
  return e ? e.left + s : wt(st(t)).left + s;
}
function Vr(t) {
  const e = st(t), s = ae(t), o = t.ownerDocument.body, i = U(e.scrollWidth, e.clientWidth, o.scrollWidth, o.clientWidth), n = U(e.scrollHeight, e.clientHeight, o.scrollHeight, o.clientHeight);
  let r = -s.scrollLeft + Ae(t);
  const a = -s.scrollTop;
  return V(o).direction === "rtl" && (r += U(e.clientWidth, o.clientWidth) - i), {
    width: i,
    height: n,
    x: r,
    y: a
  };
}
function Gr(t, e) {
  const s = j(t), o = st(t), i = s.visualViewport;
  let n = o.clientWidth, r = o.clientHeight, a = 0, l = 0;
  if (i) {
    n = i.width, r = i.height;
    const c = We();
    (!c || c && e === "fixed") && (a = i.offsetLeft, l = i.offsetTop);
  }
  return {
    width: n,
    height: r,
    x: a,
    y: l
  };
}
function qr(t, e) {
  const s = wt(t, !0, e === "fixed"), o = s.top + t.clientTop, i = s.left + t.clientLeft, n = Z(t) ? Ot(t) : ut(1), r = t.clientWidth * n.x, a = t.clientHeight * n.y, l = i * n.x, c = o * n.y;
  return {
    width: r,
    height: a,
    x: l,
    y: c
  };
}
function ds(t, e, s) {
  let o;
  if (e === "viewport")
    o = Gr(t, s);
  else if (e === "document")
    o = Vr(st(t));
  else if (K(e))
    o = qr(e, s);
  else {
    const i = Is(t);
    o = {
      ...e,
      x: e.x - i.x,
      y: e.y - i.y
    };
  }
  return Zt(o);
}
function Ls(t, e) {
  const s = gt(t);
  return s === e || !K(s) || St(s) ? !1 : V(s).position === "fixed" || Ls(s, e);
}
function Qr(t, e) {
  const s = e.get(t);
  if (s)
    return s;
  let o = Bt(t, [], !1).filter((a) => K(a) && Tt(a) !== "body"), i = null;
  const n = V(t).position === "fixed";
  let r = n ? gt(t) : t;
  for (; K(r) && !St(r); ) {
    const a = V(r), l = ne(r);
    !l && a.position === "fixed" && (i = null), (n ? !l && !i : !l && a.position === "static" && !!i && ["absolute", "fixed"].includes(i.position) || Ht(r) && !l && Ls(t, r)) ? o = o.filter((f) => f !== r) : i = a, r = gt(r);
  }
  return e.set(t, o), o;
}
function Jr(t) {
  let {
    element: e,
    boundary: s,
    rootBoundary: o,
    strategy: i
  } = t;
  const r = [...s === "clippingAncestors" ? re(e) ? [] : Qr(e, this._c) : [].concat(s), o], a = r[0], l = r.reduce((c, f) => {
    const d = ds(e, f, i);
    return c.top = U(d.top, c.top), c.right = ht(d.right, c.right), c.bottom = ht(d.bottom, c.bottom), c.left = U(d.left, c.left), c;
  }, ds(e, a, i));
  return {
    width: l.right - l.left,
    height: l.bottom - l.top,
    x: l.left,
    y: l.top
  };
}
function Zr(t) {
  const {
    width: e,
    height: s
  } = Rs(t);
  return {
    width: e,
    height: s
  };
}
function tn(t, e, s) {
  const o = Z(e), i = st(e), n = s === "fixed", r = wt(t, !0, n, e);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = ut(0);
  if (o || !o && !n)
    if ((Tt(e) !== "body" || Ht(i)) && (a = ae(e)), o) {
      const h = wt(e, !0, n, e);
      l.x = h.x + e.clientLeft, l.y = h.y + e.clientTop;
    } else i && (l.x = Ae(i));
  let c = 0, f = 0;
  if (i && !o && !n) {
    const h = i.getBoundingClientRect();
    f = h.top + a.scrollTop, c = h.left + a.scrollLeft - // RTL <body> scrollbar.
    Ae(i, h);
  }
  const d = r.left + a.scrollLeft - l.x - c, u = r.top + a.scrollTop - l.y - f;
  return {
    x: d,
    y: u,
    width: r.width,
    height: r.height
  };
}
function be(t) {
  return V(t).position === "static";
}
function fs(t, e) {
  if (!Z(t) || V(t).position === "fixed")
    return null;
  if (e)
    return e(t);
  let s = t.offsetParent;
  return st(t) === s && (s = s.ownerDocument.body), s;
}
function Ns(t, e) {
  const s = j(t);
  if (re(t))
    return s;
  if (!Z(t)) {
    let i = gt(t);
    for (; i && !St(i); ) {
      if (K(i) && !be(i))
        return i;
      i = gt(i);
    }
    return s;
  }
  let o = fs(t, e);
  for (; o && Fr(o) && be(o); )
    o = fs(o, e);
  return o && St(o) && be(o) && !ne(o) ? s : o || Wr(t) || s;
}
const en = async function(t) {
  const e = this.getOffsetParent || Ns, s = this.getDimensions, o = await s(t.floating);
  return {
    reference: tn(t.reference, await e(t.floating), t.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function sn(t) {
  return V(t).direction === "rtl";
}
const Kt = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Yr,
  getDocumentElement: st,
  getClippingRect: Jr,
  getOffsetParent: Ns,
  getElementRects: en,
  getClientRects: Kr,
  getDimensions: Zr,
  getScale: Ot,
  isElement: K,
  isRTL: sn
};
function on(t, e) {
  let s = null, o;
  const i = st(t);
  function n() {
    var a;
    clearTimeout(o), (a = s) == null || a.disconnect(), s = null;
  }
  function r(a, l) {
    a === void 0 && (a = !1), l === void 0 && (l = 1), n();
    const {
      left: c,
      top: f,
      width: d,
      height: u
    } = t.getBoundingClientRect();
    if (a || e(), !d || !u)
      return;
    const h = Xt(f), m = Xt(i.clientWidth - (c + d)), g = Xt(i.clientHeight - (f + u)), b = Xt(c), v = {
      rootMargin: -h + "px " + -m + "px " + -g + "px " + -b + "px",
      threshold: U(0, ht(1, l)) || 1
    };
    let w = !0;
    function k(A) {
      const W = A[0].intersectionRatio;
      if (W !== l) {
        if (!w)
          return r();
        W ? r(!1, W) : o = setTimeout(() => {
          r(!1, 1e-7);
        }, 1e3);
      }
      w = !1;
    }
    try {
      s = new IntersectionObserver(k, {
        ...v,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      s = new IntersectionObserver(k, v);
    }
    s.observe(t);
  }
  return r(!0), n;
}
function rn(t, e, s, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: i = !0,
    ancestorResize: n = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, c = He(t), f = i || n ? [...c ? Bt(c) : [], ...Bt(e)] : [];
  f.forEach((y) => {
    i && y.addEventListener("scroll", s, {
      passive: !0
    }), n && y.addEventListener("resize", s);
  });
  const d = c && a ? on(c, s) : null;
  let u = -1, h = null;
  r && (h = new ResizeObserver((y) => {
    let [v] = y;
    v && v.target === c && h && (h.unobserve(e), cancelAnimationFrame(u), u = requestAnimationFrame(() => {
      var w;
      (w = h) == null || w.observe(e);
    })), s();
  }), c && !l && h.observe(c), h.observe(e));
  let m, g = l ? wt(t) : null;
  l && b();
  function b() {
    const y = wt(t);
    g && (y.x !== g.x || y.y !== g.y || y.width !== g.width || y.height !== g.height) && s(), g = y, m = requestAnimationFrame(b);
  }
  return s(), () => {
    var y;
    f.forEach((v) => {
      i && v.removeEventListener("scroll", s), n && v.removeEventListener("resize", s);
    }), d == null || d(), (y = h) == null || y.disconnect(), h = null, l && cancelAnimationFrame(m);
  };
}
const nn = Br, an = Ur, ln = Nr, ps = jr, cn = Lr, dn = (t, e, s) => {
  const o = /* @__PURE__ */ new Map(), i = {
    platform: Kt,
    ...s
  }, n = {
    ...i.platform,
    _c: o
  };
  return Ir(t, e, {
    ...i,
    platform: n
  });
};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const te = Os(class extends Cs {
  constructor(t) {
    var e;
    if (super(t), t.type !== Es.ATTRIBUTE || t.name !== "class" || ((e = t.strings) == null ? void 0 : e.length) > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return " " + Object.keys(t).filter((e) => t[e]).join(" ") + " ";
  }
  update(t, [e]) {
    var o, i;
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), t.strings !== void 0 && (this.nt = new Set(t.strings.join(" ").split(/\s/).filter((n) => n !== "")));
      for (const n in e) e[n] && !((o = this.nt) != null && o.has(n)) && this.st.add(n);
      return this.render(e);
    }
    const s = t.element.classList;
    for (const n of this.st) n in e || (s.remove(n), this.st.delete(n));
    for (const n in e) {
      const r = !!e[n];
      r === this.st.has(n) || (i = this.nt) != null && i.has(n) || (r ? (s.add(n), this.st.add(n)) : (s.remove(n), this.st.delete(n)));
    }
    return pt;
  }
});
function fn(t) {
  return pn(t);
}
function ve(t) {
  return t.assignedSlot ? t.assignedSlot : t.parentNode instanceof ShadowRoot ? t.parentNode.host : t.parentNode;
}
function pn(t) {
  for (let e = t; e; e = ve(e)) if (e instanceof Element && getComputedStyle(e).display === "none") return null;
  for (let e = ve(t); e; e = ve(e)) {
    if (!(e instanceof Element)) continue;
    const s = getComputedStyle(e);
    if (s.display !== "contents" && (s.position !== "static" || ne(s) || e.tagName === "BODY"))
      return e;
  }
  return null;
}
var hn = Object.defineProperty, un = Object.getOwnPropertyDescriptor, $ = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? un(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && hn(e, s, i), i;
};
function mn(t) {
  return t !== null && typeof t == "object" && "getBoundingClientRect" in t && ("contextElement" in t ? t instanceof Element : !0);
}
let _ = class extends O {
  constructor() {
    super(...arguments), this.active = !1, this.placement = "top", this.strategy = "absolute", this.distance = 0, this.skidding = 0, this.arrow = !1, this.arrowPlacement = "anchor", this.arrowPadding = 10, this.flip = !1, this.flipFallbackPlacements = "", this.flipFallbackStrategy = "best-fit", this.flipPadding = 0, this.shift = !1, this.shiftPadding = 0, this.autoSizePadding = 0, this.hoverBridge = !1, this.updateHoverBridge = () => {
      if (this.hoverBridge && this.anchorEl) {
        const t = this.anchorEl.getBoundingClientRect(), e = this.popup.getBoundingClientRect(), s = this.placement.includes("top") || this.placement.includes("bottom");
        let o = 0, i = 0, n = 0, r = 0, a = 0, l = 0, c = 0, f = 0;
        s ? t.top < e.top ? (o = t.left, i = t.bottom, n = t.right, r = t.bottom, a = e.left, l = e.top, c = e.right, f = e.top) : (o = e.left, i = e.bottom, n = e.right, r = e.bottom, a = t.left, l = t.top, c = t.right, f = t.top) : t.left < e.left ? (o = t.right, i = t.top, n = e.left, r = e.top, a = t.right, l = t.bottom, c = e.left, f = e.bottom) : (o = e.right, i = e.top, n = t.left, r = t.top, a = e.right, l = e.bottom, c = t.left, f = t.bottom), this.style.setProperty("--hover-bridge-top-left-x", `${o}px`), this.style.setProperty("--hover-bridge-top-left-y", `${i}px`), this.style.setProperty("--hover-bridge-top-right-x", `${n}px`), this.style.setProperty("--hover-bridge-top-right-y", `${r}px`), this.style.setProperty("--hover-bridge-bottom-left-x", `${a}px`), this.style.setProperty("--hover-bridge-bottom-left-y", `${l}px`), this.style.setProperty("--hover-bridge-bottom-right-x", `${c}px`), this.style.setProperty("--hover-bridge-bottom-right-y", `${f}px`);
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
    } else this.anchor instanceof Element || mn(this.anchor) ? this.anchorEl = this.anchor : this.anchorEl = this.querySelector('[slot="anchor"]');
    this.anchorEl instanceof HTMLSlotElement && (this.anchorEl = this.anchorEl.assignedElements({ flatten: !0 })[0]), this.anchorEl && this.start();
  }
  start() {
    this.anchorEl && (this.cleanup = rn(this.anchorEl, this.popup, () => {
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
      nn({ mainAxis: this.distance, crossAxis: this.skidding })
    ];
    this.sync ? t.push(
      ps({
        apply: ({ rects: s }) => {
          const o = this.sync === "width" || this.sync === "both", i = this.sync === "height" || this.sync === "both";
          this.popup.style.width = o ? `${s.reference.width}px` : "", this.popup.style.height = i ? `${s.reference.height}px` : "";
        }
      })
    ) : (this.popup.style.width = "", this.popup.style.height = ""), this.flip && t.push(
      ln({
        boundary: this.flipBoundary,
        // @ts-expect-error - We're converting a string attribute to an array here
        fallbackPlacements: this.flipFallbackPlacements,
        fallbackStrategy: this.flipFallbackStrategy === "best-fit" ? "bestFit" : "initialPlacement",
        padding: this.flipPadding
      })
    ), this.shift && t.push(
      an({
        boundary: this.shiftBoundary,
        padding: this.shiftPadding
      })
    ), this.autoSize ? t.push(
      ps({
        boundary: this.autoSizeBoundary,
        padding: this.autoSizePadding,
        apply: ({ availableWidth: s, availableHeight: o }) => {
          this.autoSize === "vertical" || this.autoSize === "both" ? this.style.setProperty("--auto-size-available-height", `${o}px`) : this.style.removeProperty("--auto-size-available-height"), this.autoSize === "horizontal" || this.autoSize === "both" ? this.style.setProperty("--auto-size-available-width", `${s}px`) : this.style.removeProperty("--auto-size-available-width");
        }
      })
    ) : (this.style.removeProperty("--auto-size-available-width"), this.style.removeProperty("--auto-size-available-height")), this.arrow && t.push(
      cn({
        element: this.arrowEl,
        padding: this.arrowPadding
      })
    );
    const e = this.strategy === "absolute" ? (s) => Kt.getOffsetParent(s, fn) : Kt.getOffsetParent;
    dn(this.anchorEl, this.popup, {
      placement: this.placement,
      middleware: t,
      strategy: this.strategy,
      platform: {
        ...Kt,
        getOffsetParent: e
      }
    }).then(({ x: s, y: o, middlewareData: i, placement: n }) => {
      const r = getComputedStyle(this).direction === "rtl", a = { top: "bottom", right: "left", bottom: "top", left: "right" }[n.split("-")[0]];
      if (this.setAttribute("data-current-placement", n), Object.assign(this.popup.style, {
        left: `${s}px`,
        top: `${o}px`
      }), this.arrow) {
        const l = i.arrow.x, c = i.arrow.y;
        let f = "", d = "", u = "", h = "";
        if (this.arrowPlacement === "start") {
          const m = typeof l == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
          f = typeof c == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "", d = r ? m : "", h = r ? "" : m;
        } else if (this.arrowPlacement === "end") {
          const m = typeof l == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
          d = r ? "" : m, h = r ? m : "", u = typeof c == "number" ? `calc(${this.arrowPadding}px - var(--arrow-padding-offset))` : "";
        } else this.arrowPlacement === "center" ? (h = typeof l == "number" ? "calc(50% - var(--arrow-size-diagonal))" : "", f = typeof c == "number" ? "calc(50% - var(--arrow-size-diagonal))" : "") : (h = typeof l == "number" ? `${l}px` : "", f = typeof c == "number" ? `${c}px` : "");
        Object.assign(this.arrowEl.style, {
          top: f,
          right: d,
          bottom: u,
          left: h,
          [a]: "calc(var(--arrow-size-diagonal) * -1)"
        });
      }
    }), requestAnimationFrame(() => this.updateHoverBridge());
  }
  render() {
    return E`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${te({
      "popup-hover-bridge": !0,
      "popup-hover-bridge--visible": this.hoverBridge && this.active
    })}
      ></span>

      <div
        part="popup"
        class=${te({
      popup: !0,
      "popup--active": this.active,
      "popup--fixed": this.strategy === "fixed",
      "popup--has-arrow": this.arrow
    })}
      >
        <slot></slot>
        ${this.arrow ? E`<div part="arrow" class="popup__arrow" role="presentation"></div>` : ""}
      </div>
    `;
  }
};
_.styles = [P`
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
        --arrow-color: var(--sl-color-neutral-1000);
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
    z-index: calc(var(--sl-z-index-dropdown) - 1);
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
$([
  Wt(".popup")
], _.prototype, "popup", 2);
$([
  Wt(".popup__arrow")
], _.prototype, "arrowEl", 2);
$([
  p()
], _.prototype, "anchor", 2);
$([
  p({ type: Boolean, reflect: !0 })
], _.prototype, "active", 2);
$([
  p({ reflect: !0 })
], _.prototype, "placement", 2);
$([
  p({ reflect: !0 })
], _.prototype, "strategy", 2);
$([
  p({ type: Number })
], _.prototype, "distance", 2);
$([
  p({ type: Number })
], _.prototype, "skidding", 2);
$([
  p({ type: Boolean })
], _.prototype, "arrow", 2);
$([
  p({ attribute: "arrow-placement" })
], _.prototype, "arrowPlacement", 2);
$([
  p({ attribute: "arrow-padding", type: Number })
], _.prototype, "arrowPadding", 2);
$([
  p({ type: Boolean })
], _.prototype, "flip", 2);
$([
  p({
    attribute: "flip-fallback-placements",
    converter: {
      fromAttribute: (t) => t.split(" ").map((e) => e.trim()).filter((e) => e !== ""),
      toAttribute: (t) => t.join(" ")
    }
  })
], _.prototype, "flipFallbackPlacements", 2);
$([
  p({ attribute: "flip-fallback-strategy" })
], _.prototype, "flipFallbackStrategy", 2);
$([
  p({ type: Object })
], _.prototype, "flipBoundary", 2);
$([
  p({ attribute: "flip-padding", type: Number })
], _.prototype, "flipPadding", 2);
$([
  p({ type: Boolean })
], _.prototype, "shift", 2);
$([
  p({ type: Object })
], _.prototype, "shiftBoundary", 2);
$([
  p({ attribute: "shift-padding", type: Number })
], _.prototype, "shiftPadding", 2);
$([
  p({ attribute: "auto-size" })
], _.prototype, "autoSize", 2);
$([
  p()
], _.prototype, "sync", 2);
$([
  p({ type: Object })
], _.prototype, "autoSizeBoundary", 2);
$([
  p({ attribute: "auto-size-padding", type: Number })
], _.prototype, "autoSizePadding", 2);
$([
  p({ attribute: "hover-bridge", type: Boolean })
], _.prototype, "hoverBridge", 2);
_ = $([
  S("e-popup")
], _);
function hs(t, e, s) {
  return new Promise((o) => {
    if ((s == null ? void 0 : s.duration) === 1 / 0)
      throw new Error("Promise-based animations must be finite.");
    const i = t.animate(e, {
      ...s,
      duration: gn() ? 0 : s.duration
    });
    i.addEventListener("cancel", o, { once: !0 }), i.addEventListener("finish", o, { once: !0 });
  });
}
function us(t) {
  return t = t.toString().toLowerCase(), t.indexOf("ms") > -1 ? parseFloat(t) : t.indexOf("s") > -1 ? parseFloat(t) * 1e3 : parseFloat(t);
}
function gn() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ms(t) {
  return Promise.all(
    t.getAnimations().map((e) => new Promise((s) => {
      e.cancel(), requestAnimationFrame(s);
    }))
  );
}
const Ms = /* @__PURE__ */ new Map(), yn = /* @__PURE__ */ new WeakMap();
function bn(t) {
  return t ?? { keyframes: [], options: { duration: 0 } };
}
function gs(t, e) {
  return e.toLowerCase() === "rtl" ? {
    keyframes: t.rtlKeyframes || t.keyframes,
    options: t.options
  } : t;
}
function Bs(t, e) {
  Ms.set(t, bn(e));
}
function ys(t, e, s) {
  const o = yn.get(t);
  if (o != null && o[e])
    return gs(o[e], s.dir);
  const i = Ms.get(e);
  return i ? gs(i, s.dir) : {
    keyframes: [],
    options: { duration: 0 }
  };
}
var vn = Object.defineProperty, _n = Object.getOwnPropertyDescriptor, B = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? _n(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && vn(e, s, i), i;
};
let T = class extends O {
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
        const t = us(getComputedStyle(this).getPropertyValue("--show-delay"));
        clearTimeout(this.hoverTimeout), this.hoverTimeout = window.setTimeout(() => this.show(), t);
      }
    }, this.handleMouseOut = () => {
      if (this.hasTrigger("hover")) {
        const t = us(getComputedStyle(this).getPropertyValue("--hide-delay"));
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
      }) : document.addEventListener("keydown", this.handleDocumentKeyDown), await ms(this.body), this.body.hidden = !1, this.popup.active = !0;
      const { keyframes: s, options: o } = ys(this, "tooltip.show", { dir: this.dir });
      await hs(this.popup.popup, s, o), this.popup.reposition();
    } else {
      (e = this.closeWatcher) == null || e.destroy(), document.removeEventListener("keydown", this.handleDocumentKeyDown), await ms(this.body);
      const { keyframes: s, options: o } = ys(this, "tooltip.hide", { dir: this.dir });
      await hs(this.popup.popup, s, o), this.popup.active = !1, this.body.hidden = !0;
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
  // aria-describedby attribute to a slot, which is required by <sl-popup> to correctly locate the first assigned
  // element, otherwise positioning is incorrect.
  //
  render() {
    return E`
      <sl-popup
        part="base"
        exportparts="
          popup:base__popup,
          arrow:base__arrow
        "
        class=${te({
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
T.styles = [P`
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
    --arrow-size: var(--sl-tooltip-arrow-size);
    --arrow-color: var(--sl-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: var(--sl-z-index-tooltip);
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
    border-radius: var(--sl-tooltip-border-radius);
    background-color: var(--sl-tooltip-background-color);
    font-family: var(--sl-tooltip-font-family);
    font-size: var(--sl-tooltip-font-size);
    font-weight: var(--sl-tooltip-font-weight);
    line-height: var(--sl-tooltip-line-height);
    text-align: start;
    white-space: normal;
    color: var(--sl-tooltip-color);
    padding: var(--sl-tooltip-padding);
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }`];
T.dependencies = { "e-popup": _ };
B([
  Wt("slot:not([name])")
], T.prototype, "defaultSlot", 2);
B([
  Wt(".tooltip__body")
], T.prototype, "body", 2);
B([
  Wt("e-popup")
], T.prototype, "popup", 2);
B([
  p()
], T.prototype, "content", 2);
B([
  p()
], T.prototype, "placement", 2);
B([
  p({ type: Boolean, reflect: !0 })
], T.prototype, "disabled", 2);
B([
  p({ type: Number })
], T.prototype, "distance", 2);
B([
  p({ type: Boolean, reflect: !0 })
], T.prototype, "open", 2);
B([
  p({ type: Number })
], T.prototype, "skidding", 2);
B([
  p()
], T.prototype, "trigger", 2);
B([
  p({ type: Boolean })
], T.prototype, "hoist", 2);
B([
  et("open", { waitUntilFirstUpdate: !0 })
], T.prototype, "handleOpenChange", 1);
B([
  et(["content", "distance", "hoist", "placement", "skidding"])
], T.prototype, "handleOptionsChange", 1);
B([
  et("disabled")
], T.prototype, "handleDisabledChange", 1);
T = B([
  S("e-tooltip")
], T);
Bs("tooltip.show", {
  keyframes: [
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1 }
  ],
  options: { duration: 150, easing: "ease" }
});
Bs("tooltip.hide", {
  keyframes: [
    { opacity: 1, scale: 1 },
    { opacity: 0, scale: 0.8 }
  ],
  options: { duration: 150, easing: "ease" }
});
var xn = Object.defineProperty, wn = Object.getOwnPropertyDescriptor, Us = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? wn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && xn(e, s, i), i;
};
function bs(t, e) {
  let s, o = 0;
  return function(...i) {
    const n = this, r = Date.now(), a = e - (r - o);
    clearTimeout(s), a <= 0 ? (o = r, t.apply(n, i)) : s = setTimeout(() => {
      o = Date.now(), t.apply(n, i);
    }, a);
  };
}
function js(t) {
  return t.clientWidth == 0 ? t.parentElement ? js(t.parentElement) : 0 : t.clientWidth;
}
let ee = class extends O {
  constructor() {
    super(...arguments), this._clickTimer = 0, this._clickTimeStamp = 0, this.breakWidth = 0, this.bindDotNetWithElement = (t, e) => {
      this._dotNetInternop = t, this._elementSetting = e;
    };
  }
  connectedCallback() {
    super.connectedCallback();
    const t = this, e = (o, i) => {
      const n = o.dataset.effect;
      return !n || n && i.indexOf(n) === -1 ? !0 : o.dataset.tblId !== t.id;
    }, s = (o, i, n, r) => ({
      isDblClick: i,
      rowName: n,
      colId: r,
      detail: o.detail,
      screenX: o.screenX,
      screenY: o.screenY,
      clientX: o.clientX,
      clientY: o.clientY,
      offsetX: o.offsetX,
      offsetY: o.offsetY,
      pageX: o.pageX,
      pageY: o.pageY,
      movementX: o.movementX,
      movementY: o.movementY,
      button: o.button,
      buttons: o.buttons,
      ctrlKey: o.ctrlKey,
      shiftKey: o.shiftKey,
      altKey: o.altKey,
      metaKey: o.metaKey,
      type: o.type
    });
    this.breakWidth > 0 && (this._isBreaked = js(t) <= this.breakWidth), this._resizeObserver = new ResizeObserver((o) => {
      requestAnimationFrame(() => {
        var r, a;
        if (this.breakWidth > 0) {
          var i = o[0].contentBoxSize[0].inlineSize, n = i <= this.breakWidth && i > 0;
          this._isBreaked != n && (this._isBreaked = n, (r = t._dotNetInternop) == null || r.invokeMethodAsync("OnBreak", n));
        }
        (a = this.dgHead) == null || a.updateWidth();
      });
    }), this._resizeObserver.observe(t, { threshold: [0.01] }), t.addEventListener("mousedown", (o) => {
      const i = o.target;
      if (e(i, ["resize"]))
        return;
      const n = i.dataset.colId;
      var r = {
        colId: n,
        value: null,
        property: `--${n}`,
        clientX: o.clientX,
        width: i.parentElement.getBoundingClientRect().width,
        minWidth: parseInt(i.dataset.minWidth || "0", 10),
        maxWidth: parseInt(i.dataset.maxWidth || "0", 10),
        mouseUpHandler: () => {
          var a;
          if (r) {
            document.removeEventListener("mousemove", r.throttledMouseMoveHandler), document.removeEventListener("mouseup", r.mouseUpHandler), document.removeEventListener("touchmove", r.throttledTouchMoveHandler), document.removeEventListener("touchend", r.mouseUpHandler);
            const l = r.colId, c = r.value;
            r = void 0, (a = t._dotNetInternop) == null || a.invokeMethodAsync("OnResize", l, c);
          }
        },
        throttledMouseMoveHandler: bs((a) => {
          if (r) {
            var l = r.width - (r.clientX - a.clientX);
            (r.minWidth <= 0 || l >= r.minWidth && l > 0) && (r.maxWidth <= 0 || l <= r.maxWidth) && (r.value = l, requestAnimationFrame(() => {
              var c, f;
              r && ((c = t.dgBody) == null || c.style.setProperty(r.property, r.value + "px"), (f = t.dgHead) == null || f.updateWidth());
            }));
          }
        }, 100),
        throttledTouchMoveHandler: bs((a) => {
          a.targetTouches[0] && r.throttledMouseMoveHandler(a.targetTouches[0]);
        }, 100)
      };
      document.addEventListener("mousemove", r.throttledMouseMoveHandler), document.addEventListener("mouseup", r.mouseUpHandler), document.addEventListener("touchmove", r.throttledTouchMoveHandler, { passive: !0 }), document.addEventListener("touchend", r.mouseUpHandler, { passive: !0 });
    }), t.addEventListener("dragstart", (o) => {
      var c;
      const i = o.target;
      if (e(i, ["drag"]))
        return;
      const n = i.dataset.colId;
      if (!n || !o.dataTransfer)
        return;
      var r = document.createElement("div");
      r.id = `${n}-ghost`, r.className = "e-dg__ghost", r.innerHTML = ((c = i.nextElementSibling) == null ? void 0 : c.innerHTML) || "", t.appendChild(r), o.dataTransfer.dropEffect = "move", o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("colId", n), o.dataTransfer.setDragImage(r, 0, 0);
      const a = o.currentTarget;
      a && (a.style.cursor = "move"), this._dragingData = { colId: n, reordering: !1, grouping: !1, ghost: r };
      const l = i.dataset.accepts;
      l && (l.indexOf("reorder") > -1 && (this._dragingData.reordering = !0, t.classList.add("reordering")), l.indexOf("group") > -1 && (this._dragingData.grouping = !0, t.classList.add("grouping")));
    }), t.addEventListener("dragend", (o) => {
      const i = o.target;
      if (e(i, ["drag"]) || !i.dataset.colId)
        return;
      const r = o.currentTarget;
      r && (r.style.cursor = ""), t._dragingData && (t.classList.remove("grouping"), t.classList.remove("reordering"), t.removeChild(this._dragingData.ghost), this._dragingData = null);
    }), t.addEventListener("dragenter", (o) => {
      var n;
      const i = o.target;
      if (console.info(i.tagName + " : " + i.dataset.effect), !(e(i, ["reorder", "group"]) || !this._dragingData) && (o.dataTransfer && (o.dataTransfer.dropEffect = "move"), !i.classList.contains("overed")))
        switch (i.dataset.effect) {
          case "group":
            if (this._dragingData.grouping) {
              const r = (n = t.dgHead) == null ? void 0 : n.dataset.groupableIds;
              r && r.indexOf(this._dragingData.colId) > -1 && i.classList.add("overed");
            }
            break;
          case "reorder":
            if (this._dragingData.reordering) {
              const r = i.dataset.colId;
              r && r !== this._dragingData.colId && i.classList.add("overed");
            }
            break;
        }
    }), t.addEventListener("dragleave", (o) => {
      const i = o.target;
      e(i, ["reorder", "group"]) || i.classList.remove("overed");
    }), t.addEventListener("dragover", (o) => {
      const i = o.target;
      e(i, ["reorder", "group"]) || o.preventDefault();
    }), t.addEventListener("drop", (o) => {
      var n, r;
      const i = o.target;
      if (i.dataset.tblId === t.id && i.classList.contains("overed")) {
        i.classList.remove("overed");
        const a = i.dataset.effect, l = o.dataTransfer.getData("colId"), c = i.dataset.colId;
        switch (console.info((/* @__PURE__ */ new Date()).toLocaleString("zh-cn") + " " + a + " from [" + l + "] to [" + c + "]"), a) {
          case "group":
            (n = t._dotNetInternop) == null || n.invokeMethodAsync("OnGroup", l);
            break;
          case "reorder":
            (r = t._dotNetInternop) == null || r.invokeMethodAsync("OnReorder", l, c);
            break;
        }
      }
    }), t.addEventListener("click", async (o) => {
      var a, l, c, f;
      const i = o.target, n = o.timeStamp - (t._clickTimeStamp || 0);
      t._clickTimeStamp = o.timeStamp;
      const r = i.dataset.effect;
      if (r) {
        if (o.detail > 1) {
          o.stopPropagation();
          return;
        }
        if (i.dataset.tblId !== t.id)
          return;
        switch (console.info("Handling click events for effect elements,effect:" + r + ",tagName:" + i.tagName + ",detail:" + o.detail), r) {
          case "group":
          case "reorder":
          case "drag":
          case "resize":
            o.stopPropagation();
            return;
          case "selectall": {
            o.stopPropagation(), (a = t.dgBody) == null || a.select(), (l = t._dotNetInternop) == null || l.invokeMethodAsync("OnSelect", "r-0.0");
            return;
          }
          case "selectrow": {
            o.stopPropagation();
            const d = i.closest("e-dgrow"), u = d.getAttribute("name");
            d.select(), (c = t._dotNetInternop) == null || c.invokeMethodAsync("OnSelect", u);
            return;
          }
        }
      } else {
        const d = i.closest("e-dgrow-cell,e-dgrow,e-dg");
        if ((d == null ? void 0 : d.tagName) === "E-DGROW-CELL") {
          if (d.getAttribute("role") !== "gridcell")
            return;
          const u = d.parentElement;
          if (u.dataset.tblId !== t.id)
            return;
          if (!(u != null && u.classList.contains("editing")) && !u.classList.contains("added")) {
            const h = u.getAttribute("name"), m = d.dataset.colId;
            o.detail === 2 && n <= 250 && (clearTimeout(t._clickTimer), console.info("dblclick " + i.tagName + " at " + o.timeStamp), (f = t._dotNetInternop) == null || f.invokeMethodAsync("OnClick", s(o, !0, h, m))), n > 500 && o.detail === 1 && (t._clickTimer = setTimeout(() => {
              var g, b;
              console.info("click " + i.tagName + " at " + o.timeStamp), ((g = this._elementSetting) == null ? void 0 : g.clickToSelect) === !0 && u.select(), (b = t._dotNetInternop) == null || b.invokeMethodAsync("OnClick", s(o, !1, h, m));
            }, 250));
          }
        }
      }
      n < 500 && o.stopPropagation();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resizeObserver && (this._resizeObserver.unobserve(this), this._resizeObserver.disconnect(), this._resizeObserver = void 0), this._dotNetInternop = null, this.dgBody = null;
  }
  render() {
    return E`<slot></slot>`;
  }
};
ee.styles = [P`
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
Us([
  p({ type: Number, reflect: !0, attribute: "break-width" })
], ee.prototype, "breakWidth", 2);
ee = Us([
  S("e-dg")
], ee);
var $n = Object.defineProperty, An = Object.getOwnPropertyDescriptor, En = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? An(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && $n(e, s, i), i;
};
let Ee = class extends O {
};
Ee.styles = [P`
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
Ee = En([
  S("e-dgcheckbox")
], Ee);
var On = Object.defineProperty, Fs = (t, e, s, o) => {
  for (var i = void 0, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = r(e, s, i) || i);
  return i && On(e, s, i), i;
};
function Vt(t) {
  const e = t.selected, s = t.indeterminate;
  t.indeterminate = t.childRowCount > t.childSelected && t.childSelected > 0 || t.childIndeterminate > 0, t.parent ? (t.selected = t.childRowCount == t.childSelected, t.selected !== e && (t.selected ? t.parent.childSelected += 1 : t.parent.childSelected -= 1), t.indeterminate !== s && (t.indeterminate ? t.parent.childIndeterminate += 1 : t.parent.childIndeterminate -= 1), (t.selected !== e || t.indeterminate !== s) && Vt(t.parent)) : t.selected = t.childRowCount == t.childSelected && t.childRowCount > 0;
}
function Ws(t, e) {
  for (var s = t.children.length; s > 0; s--) {
    const o = t.children[s - 1];
    if ((o == null ? void 0 : o.isRowCollection) === !0)
      o.indeterminate = !1, o.childIndeterminate = 0, e ? (o.selected = !0, o.childSelected = o.childRowCount) : (o.selected = !1, o.childSelected = 0), Ws(o, e);
    else if ((o == null ? void 0 : o.tagName) === "E-DGROW-CELL")
      break;
  }
}
class le extends O {
  constructor() {
    super(...arguments), this.childRowCount = 0, this.childSelected = 0, this.childIndeterminate = 0, this.indeterminate = !1, this.selected = !1, this.getParent = () => {
    }, this.select = () => {
      const e = this.selected, s = this.indeterminate;
      this.childIndeterminate = 0, this.indeterminate = !1, e ? (this.selected = !1, this.childSelected = 0) : (this.selected = !0, this.childSelected = this.childRowCount), Ws(this, !e), this.parent && (e ? this.parent.childSelected -= 1 : this.parent.childSelected += 1, s && (this.parent.childIndeterminate -= 1), Vt(this.parent));
    };
  }
  get isRowCollection() {
    return !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.parent = this.getParent(), this.parent && (this.parent.childRowCount += 1, this.selected && (this.parent.childSelected += 1), this.indeterminate && (this.parent.childIndeterminate += 1), Vt(this.parent));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.parent && (this.parent.childRowCount -= 1, this.selected && (this.parent.childSelected -= 1), this.indeterminate && (this.parent.childIndeterminate -= 1), Vt(this.parent));
  }
}
Fs([
  p({ type: Boolean, reflect: !0 })
], le.prototype, "indeterminate");
Fs([
  p({ type: Boolean, reflect: !0 })
], le.prototype, "selected");
var Cn = Object.defineProperty, Pn = Object.getOwnPropertyDescriptor, Sn = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Pn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Cn(e, s, i), i;
};
let Oe = class extends le {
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
    return E`
            <div class="head">
                <slot name="head"></slot>
            </div>
            <div class="body">
                <slot></slot>
            </div>
            `;
  }
};
Oe.styles = [P`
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
Oe = Sn([
  S("e-dgbody")
], Oe);
var kn = Object.defineProperty, zn = Object.getOwnPropertyDescriptor, Tn = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? zn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && kn(e, s, i), i;
};
let Ce = class extends O {
  constructor() {
    super(...arguments), this.updateWidth = () => requestAnimationFrame(() => {
      if (this._body) {
        const t = this.scrollWidth > this.clientWidth ? this.scrollWidth - this.clientWidth : 0;
        this._body.updateWidth(this.clientWidth, t);
      }
    });
  }
  connectedCallback() {
    var s;
    console.info("MDGHead connectedCallback."), super.connectedCallback();
    const t = this.parentElement, e = (s = this.parentElement) == null ? void 0 : s.parentElement;
    (t == null ? void 0 : t.tagName) === "E-DGBODY" && (this._body = t), (e == null ? void 0 : e.tagName) === "E-DG" && (this._container = e, this._container.dgHead = this);
  }
  disconnectedCallback() {
    console.info("MDGHead disconnectedCallback."), super.disconnectedCallback(), this._body && (this._body = void 0), this._container && (this._container.dgHead = void 0, this._container = void 0);
  }
  render() {
    return E`
            <div class="content">
                <slot @slotchange=${this.updateWidth}></slot>
            </div>`;
  }
};
Ce.styles = [P`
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
Ce = Tn([
  S("e-dghead")
], Ce);
var Dn = Object.defineProperty, Rn = Object.getOwnPropertyDescriptor, In = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Rn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Dn(e, s, i), i;
};
let Pe = class extends O {
  render() {
    return E`
            <div class="group">
                <div class="content">
                    <slot><slot>
                </div>
            </div>
            <slot name="group"><slot>`;
  }
};
Pe.styles = [P`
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
Pe = In([
  S("e-dgheader-group")
], Pe);
var Ln = Object.defineProperty, Nn = Object.getOwnPropertyDescriptor, Mn = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Nn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Ln(e, s, i), i;
};
let Se = class extends O {
  render() {
    return E`<div class="content"><slot></slot></div>`;
  }
};
Se.styles = [P`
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
Se = Mn([
  S("e-dgheader-cell")
], Se);
var Bn = Object.defineProperty, Un = Object.getOwnPropertyDescriptor, jn = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Un(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Bn(e, s, i), i;
};
let ke = class extends le {
  constructor() {
    super(...arguments), this.getParent = () => {
      const t = this.parentElement;
      return t != null && t.isRowCollection ? t : void 0;
    };
  }
  render() {
    return E`
            <div style="display:flex;">
                <div style="display: inline-flex;position:relative;">
                    <slot></slot>
                </div>
            </div>    
            <slot name="detail"></slot>
            <slot name="child"></slot>`;
  }
};
ke.styles = [P`
    :host{display:contents;}
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }
    `];
ke = jn([
  S("e-dgrow")
], ke);
var Fn = Object.defineProperty, Wn = Object.getOwnPropertyDescriptor, Hn = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Wn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Fn(e, s, i), i;
};
let ze = class extends O {
  render() {
    return E`
            <div style="display: inline-flex;position:relative;">
                <slot></slot>
            </div>`;
  }
};
ze.styles = [P`
    :host{display:flex;}
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }`];
ze = Hn([
  S("e-dgfilter-row")
], ze);
var Xn = Object.defineProperty, Yn = Object.getOwnPropertyDescriptor, Hs = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Yn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Xn(e, s, i), i;
};
let se = class extends O {
  constructor() {
    super(...arguments), this.justify = "center";
  }
  render() {
    return E`
            <div style="display: flex;height: 100%;align-items: center;justify-content:${this.justify};padding:0 0.25rem;overflow:hidden;">
                <slot></slot>
            </div>`;
  }
};
se.styles = [P`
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
Hs([
  p()
], se.prototype, "justify", 2);
se = Hs([
  S("e-dgrow-cell")
], se);
var Kn = Object.defineProperty, Vn = Object.getOwnPropertyDescriptor, Xe = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Vn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Kn(e, s, i), i;
};
let Ut = class extends O {
  constructor() {
    super(...arguments), this.bordered = !1, this.colored = !1;
  }
  render() {
    return E`
            <div style="display: inline-flex;position:relative;">
                <div class="${te({ frozen: !0, colored: this.colored, bordered: this.bordered })}">
                    <div style="padding: 0.5rem;">
                        <slot></slot>
                    </div>
                </div>
                <div style="width: var(--e-dg__scroll-width);">&nbsp;</div>
            </div>
            `;
  }
};
Ut.styles = [P`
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
Xe([
  p({ type: Boolean, reflect: !0 })
], Ut.prototype, "bordered", 2);
Xe([
  p({ type: Boolean, reflect: !0 })
], Ut.prototype, "colored", 2);
Ut = Xe([
  S("e-dgrow-detail")
], Ut);
var Gn = Object.defineProperty, qn = Object.getOwnPropertyDescriptor, Ye = (t, e, s, o) => {
  for (var i = o > 1 ? void 0 : o ? qn(e, s) : e, n = t.length - 1, r; n >= 0; n--)
    (r = t[n]) && (i = (o ? r(e, s, i) : r(i)) || i);
  return o && i && Gn(e, s, i), i;
};
let jt = class extends O {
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
    return E`
        <div class="content">
            <div class="loading"></div>
        </div>`;
  }
};
jt.styles = [P`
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
Ye([
  p({ type: Boolean, reflect: !0 })
], jt.prototype, "loading", 2);
Ye([
  et("loading", { waitUntilFirstUpdate: !0 })
], jt.prototype, "handleOpenChange", 1);
jt = Ye([
  S("e-dgrow-loading")
], jt);
const Ct = /* @__PURE__ */ new Map(), qe = class qe extends HTMLElement {
  constructor() {
    super(...arguments), this.src = null;
  }
  attributeChangedCallback(e, s, o) {
    e === "src" && (this.src = o, this.unregisterPageScriptElement(s), this.registerPageScriptElement(o));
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
    let s = Ct.get(e);
    s ? s.referenceCount++ : (s = { referenceCount: 1, module: null }, Ct.set(e, s), this.initializePageScriptModule(e, s));
  }
  unregisterPageScriptElement(e) {
    if (!e)
      return;
    const s = Ct.get(e);
    s && s.referenceCount--;
  }
  async initializePageScriptModule(e, s) {
    var i, n;
    e.startsWith("./") && (e = new URL(e.substring(2), document.baseURI).toString());
    const o = await import(e);
    s.referenceCount <= 0 || (s.module = o, (i = o.onLoad) == null || i.call(o), (n = o.onUpdate) == null || n.call(o));
  }
};
qe.observedAttributes = ["src"];
let Te = qe;
function Qn() {
  var t, e;
  for (const [s, { module: o, referenceCount: i }] of Ct)
    i <= 0 && ((t = o == null ? void 0 : o.onDispose) == null || t.call(o), Ct.delete(s));
  for (const { module: s } of Ct.values())
    (e = s == null ? void 0 : s.onUpdate) == null || e.call(s);
}
let ce = !1, de = !1;
function ea(t) {
  de || Ke(t, "web");
}
function sa(t) {
  ce || Ve(t);
}
function oa(t) {
  ce || Ve(t);
}
function ia(t) {
  de || Ke(t, "wasm");
}
function ra(t) {
  ce || Ve(t);
}
function na(t) {
  de || Ke(t, "server");
}
function Ke(t, e) {
  t.bindDotNetWithElement = (o, i, n) => {
    const r = document.getElementById(o);
    if (r) {
      const a = r.getBoundingClientRect();
      return r.bindDotNetWithElement && r.bindDotNetWithElement(i, n), console.info("bindDotNetWithElement " + o + ",width:" + a.width), Math.ceil(a.width);
    }
    return -1;
  };
  let s = document.head.querySelector("#EnjoyBlazorCss");
  s || (s = document.createElement("link"), s.id = "EnjoyBlazorCss", s.rel = "stylesheet", s.href = "_content/Enjoy.Blazor/all.css", document.head.insertAdjacentElement("beforeend", s)), t.registerCustomEventType("postbackdrop", {
    browserEventName: "drop",
    createEventArgs: (o) => (console.info(o), {
      tag: o.target.tagName,
      postback: o.target.getAttribute("postback"),
      transferText: o.dataTransfer.getData("text/plain")
    })
  }), [
    "mouseover",
    "mouseout",
    "mouseleave",
    "mouseenter",
    "mousemove",
    "mousedown",
    "mouseup",
    "click",
    "dblclick",
    "wheel",
    "mousewheel",
    "contextmenu"
  ].forEach(
    (o) => t.registerCustomEventType("postback" + o, {
      browserEventName: o,
      createEventArgs: (i) => (console.info(i), {
        postback: i.target.getAttribute("postback")
      })
    })
  ), typeof t.addEventListener == "function" && e === "web" && t.addEventListener("enhancedload", Qn), de = !0;
}
function Ve(t) {
  console.info("Enjoy.Blazor modules init start."), console.info(t), customElements.define("e-page-script", Te), ce = !0;
}
export {
  na as afterServerStarted,
  Ke as afterStarted,
  ia as afterWebAssemblyStarted,
  ea as afterWebStarted,
  ra as beforeServerStart,
  Ve as beforeStart,
  oa as beforeWebAssemblyStart,
  sa as beforeWebStart
};
