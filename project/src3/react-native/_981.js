/*!
 * module 981
 * deps: [1,448,155,156,874,873]
 */
export default function __module_981__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.TStylesMerger = e.emptyProcessedPropsReg = void 0;
var l = t(r(d[1])),
  s = t(r(d[2])),
  n = t(r(d[3])),
  o = function (t, l) {
    if (!l && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var s = c(l);
    if (s && s.has(t)) return s.get(t);
    var n = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var y = o ? Object.getOwnPropertyDescriptor(t, u) : null;
      y && (y.get || y.set) ? Object.defineProperty(n, u, y) : n[u] = t[u];
    }
    n.default = t, s && s.set(t, n);
    return n;
  }(r(d[4])),
  u = r(d[5]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var l = new WeakMap(),
    s = new WeakMap();
  return (c = function (t) {
    return t ? s : l;
  })(t);
}
var y = new o.CSSProcessedProps();
function S(t, l) {
  var s = {};
  for (var n in l) s[n] = t.compileStyleDeclaration(l[n]);
  return s;
}
e.emptyProcessedPropsReg = y;
var p = function () {
  function t(l, n, u) {
    (0, s.default)(this, t), this.processor = new o.default(u), this.modelRegistry = n, this.classesStyles = S(this.processor, l.classesStyles), this.tagsStyles = S(this.processor, l.tagsStyles), this.idsStyles = S(this.processor, l.idsStyles), this.enableCSSInlineProcessing = l.enableCSSInlineProcessing, this.enableUserAgentStyles = l.enableUserAgentStyles;
  }
  return (0, n.default)(t, [{
    key: "compileInlineCSS",
    value: function (t) {
      return this.processor.compileInlineCSS(t);
    }
  }, {
    key: "compileStyleDeclaration",
    value: function (t) {
      return this.processor.compileStyleDeclaration(t);
    }
  }, {
    key: "buildStyles",
    value: function (t, s, n) {
      var o,
        c,
        S,
        p,
        f,
        h = this,
        v = this.enableCSSInlineProcessing && t ? this.compileInlineCSS(t) : null,
        b = n.tagName ? this.modelRegistry.getElementModelFromTagName(n.tagName) : null,
        P = null != (o = this.tagsStyles[n.tagName]) ? o : null,
        A = null != (c = this.idsStyles[n.id]) ? c : null,
        D = n.classes.map(function (t) {
          return h.classesStyles[t] || null;
        }),
        M = this.enableUserAgentStyles && null != (S = null != (p = (null == b ? void 0 : null == b.getUADynamicMixedStyles ? void 0 : b.getUADynamicMixedStyles(n)) || null) ? p : null == b ? void 0 : null == b.getUADerivedStyleFromAttributes ? void 0 : b.getUADerivedStyleFromAttributes(n.attributes, n.markers)) ? S : null,
        O = this.enableUserAgentStyles && null != (f = null == b ? void 0 : b.mixedUAStyles) ? f : null,
        U = y.merge.apply(y, [O && this.processor.compileStyleDeclaration(O), M && this.processor.compileStyleDeclaration(M), P].concat((0, l.default)(D), [A, v]));
      return new u.TStyles(U, s);
    }
  }]), t;
}();
e.TStylesMerger = p;
}
