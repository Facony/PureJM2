/*!
 * module 777
 * deps: [1,2,742,774,760]
 */
export default function __module_777__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, f) {
  var P = f.inputRange,
    R = f.outputColorRange.map(n.processColor),
    v = (0, u.round)((0, p.default)(t, {
      inputRange: P,
      outputRange: R.map(l),
      extrapolate: p.Extrapolate.CLAMP
    })),
    M = (0, u.round)((0, p.default)(t, {
      inputRange: P,
      outputRange: R.map(c),
      extrapolate: p.Extrapolate.CLAMP
    })),
    O = (0, u.round)((0, p.default)(t, {
      inputRange: P,
      outputRange: R.map(s),
      extrapolate: p.Extrapolate.CLAMP
    })),
    x = (0, p.default)(t, {
      inputRange: P,
      outputRange: R.map(y),
      extrapolate: p.Extrapolate.CLAMP
    });
  return (0, o.default)(v, M, O, x);
};
var n = r(d[1]),
  u = r(d[2]),
  o = t(r(d[3])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = f(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      p = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = p ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, l, c) : o[l] = t[l];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[4]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (f = function (t) {
    return t ? u : n;
  })(t);
}
function l(t) {
  return t >> 16 & 255;
}
function c(t) {
  return t >> 8 & 255;
}
function s(t) {
  return 255 & t;
}
function y(t) {
  return (t >> 24 & 255) / 255;
}

}
