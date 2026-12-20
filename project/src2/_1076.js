/*!
 * module 1076
 * deps: [1,58,55,2,1077]
 */
export default function __module_1076__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var l = t.counterRenderer,
    f = t.startIndex,
    s = void 0 === f ? 1 : f,
    M = t.lineStyle,
    k = t.rtlLineReversed,
    y = void 0 !== k && k,
    x = t.rtlMarkerReversed,
    O = void 0 !== x && x,
    S = t.markerTextStyle,
    b = t.markerBoxStyle,
    h = t.dynamicMarkerBoxWidth,
    R = void 0 === h || h,
    j = t.length,
    w = void 0 === j ? 0 : j,
    P = t.renderMarker,
    W = void 0 === P ? c : P,
    _ = t.enableMarkerClipping,
    B = void 0 !== _ && _,
    I = t.computeMarkerBoxWidth,
    L = void 0 === I ? v : I,
    T = (0, o.useMemo)(function () {
      return l.maxMarkerLenInRange(s, s + w - 1);
    }, [l, w, s]),
    z = !u.I18nManager.isRTL && y,
    C = (0, o.useMemo)(function () {
      var t;
      return R && L(T, null != (t = null == S ? void 0 : S.fontSize) ? t : p);
    }, [L, null == S ? void 0 : S.fontSize, T, R]),
    D = (0, o.useMemo)(function () {
      return O ? l.withRtl(!0 === O ? void 0 : O) : l;
    }, [l, O]),
    A = (0, o.useMemo)(function () {
      return (0, n.default)({
        flexGrow: 0,
        flexShrink: 0,
        fontSize: p,
        textAlign: z ? 'left' : 'right',
        alignSelf: z ? 'flex-start' : 'flex-end'
      }, S);
    }, [S, z]);
  return {
    maxNumOfCodepoints: T,
    rtlMarkerReversed: O,
    markerTextWidth: C,
    renderMarker: W,
    startIndex: s,
    rtlLineReversed: z,
    markerTextStyle: A,
    markerBoxStyle: b,
    counterRenderer: D,
    style: M,
    enableMarkerClipping: B
  };
};
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = f(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var v = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      v && (v.get || v.set) ? Object.defineProperty(u, c, v) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  l = t(r(d[4]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (f = function (t) {
    return t ? o : n;
  })(t);
}
var c = function (t) {
    return o.default.createElement(l.default, t);
  },
  v = function (t, n) {
    return t * n * .6;
  },
  p = 14;
}
