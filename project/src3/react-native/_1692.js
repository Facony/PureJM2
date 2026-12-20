/*!
 * module 1692
 * deps: [1,58,55,1675,1680]
 */
export default function __module_1692__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.extractFont = x, e.setTSpan = function (t) {
  c = t;
}, e.default = function (t, n) {
  var f = t.x,
    u = t.y,
    p = t.dx,
    s = t.dy,
    y = t.rotate,
    S = t.children,
    h = t.inlineSize,
    v = t.baselineShift,
    b = t.verticalAlign,
    w = t.alignmentBaseline,
    j = 'string' == typeof S || 'number' == typeof S ? n ? o.default.createElement(c, null, String(S)) : null : o.Children.count(S) > 1 || Array.isArray(S) ? o.Children.map(S, O) : S;
  return {
    content: null === j ? String(S) : null,
    children: j,
    inlineSize: h,
    baselineShift: v,
    verticalAlign: b,
    alignmentBaseline: w,
    font: x(t),
    x: (0, l.default)(f),
    y: (0, l.default)(u),
    dx: (0, l.default)(p),
    dy: (0, l.default)(s),
    rotate: (0, l.default)(y)
  };
};
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = u(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(l, c, p) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[2])),
  l = t(r(d[3])),
  f = r(d[4]);
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
var c,
  p = /^\s*((?:(?:normal|bold|italic)\s+)*)(?:(\d+(?:\.\d+)?(?:%|px|em|pt|pc|mm|cm|in]))*(?:\s*\/.*?)?\s+)?\s*"?([^"]*)/i,
  s = /^[\s"']*/,
  y = /[\s"']*$/,
  S = /\s*,\s*/g,
  h = {};
function v(t) {
  return t ? t.split(S)[0].replace(s, '').replace(y, '') : null;
}
function b(t) {
  if (h.hasOwnProperty(t)) return h[t];
  var n = p.exec(t);
  if (!n) return h[t] = null, null;
  var o = /bold/.exec(n[1]),
    l = /italic/.exec(n[1]);
  return h[t] = {
    fontSize: n[2] || 12,
    fontWeight: o ? 'bold' : 'normal',
    fontStyle: l ? 'italic' : 'normal',
    fontFamily: v(n[3])
  }, h[t];
}
function x(t) {
  var o = t.fontData,
    l = t.fontStyle,
    u = t.fontVariant,
    c = t.fontWeight,
    p = t.fontStretch,
    s = t.fontSize,
    y = t.fontFamily,
    S = t.textAnchor,
    h = t.textDecoration,
    x = t.letterSpacing,
    O = t.wordSpacing,
    w = t.kerning,
    j = t.fontFeatureSettings,
    P = t.fontVariantLigatures,
    k = t.fontVariationSettings,
    A = t.font,
    D = (0, f.pickNotNil)({
      fontData: o,
      fontStyle: l,
      fontVariant: u,
      fontWeight: c,
      fontStretch: p,
      fontSize: s,
      fontFamily: v(y),
      textAnchor: S,
      textDecoration: h,
      letterSpacing: x,
      wordSpacing: O,
      kerning: w,
      fontFeatureSettings: j,
      fontVariantLigatures: P,
      fontVariationSettings: k
    }),
    F = 'string' == typeof A ? b(A) : A;
  return (0, n.default)({}, F, D);
}
function O(t) {
  return 'string' == typeof t || 'number' == typeof t ? o.default.createElement(c, null, String(t)) : t;
}

}
