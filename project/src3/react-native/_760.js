/*!
 * module 760
 * deps: [1,459,761,227,746,743,763]
 */
export default function __module_760__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, n) {
  var l = n.inputRange,
    f = n.outputRange,
    c = n.extrapolate,
    p = void 0 === c ? b.EXTEND : c,
    h = n.extrapolateLeft,
    v = n.extrapolateRight;
  T('inputRange', l), E('inputRange', l), T('outputRange', f), E('outputRange', f), A('inputRange', l), (0, u.default)(l.length === f.length, 'inputRange and outputRange must be the same length.'), C(f);
  var I = h || p,
    R = v || p,
    N = y(t, l, f);
  I === b.EXTEND || (I === b.CLAMP ? N = (0, s.createAnimatedCond)((0, o.lessThan)(t, l[0]), f[0], N) : I === b.IDENTITY && (N = (0, s.createAnimatedCond)((0, o.lessThan)(t, l[0]), t, N)));
  R === b.EXTEND || (R === b.CLAMP ? N = (0, s.createAnimatedCond)((0, o.greaterThan)(t, l[l.length - 1]), f[f.length - 1], N) : R === b.IDENTITY && (N = (0, s.createAnimatedCond)((0, o.greaterThan)(t, l[l.length - 1]), t, N)));
  return N;
}, e.Extrapolate = void 0;
var n = t(r(d[1])),
  o = r(d[2]),
  u = t(r(d[3])),
  l = t(r(d[4])),
  s = r(d[5]);
function f(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = c(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var u = 0;
    return function () {
      return u >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[u++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function c(t, n) {
  if (t) {
    if ("string" == typeof t) return p(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? p(t, n) : void 0;
  }
}
function p(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var h = (0, r(d[6]).createAnimatedFunction)(function (t, n, u, l, f) {
  var c = (0, o.divide)((0, o.sub)(t, n), (0, o.sub)(u, n)),
    p = (0, o.add)(l, (0, o.multiply)(c, (0, o.sub)(f, l)));
  return (0, s.createAnimatedCond)((0, o.eq)(n, u), (0, s.createAnimatedCond)((0, o.lessOrEq)(t, n), l, f), p);
});
function v(t, n, o, u) {
  var l = n[u],
    s = n[u + 1],
    f = o[u],
    c = o[u + 1];
  return h(t, l, s, f, c);
}
function y(t, n, u) {
  var l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
  return n.length - l == 2 ? v(t, n, u, l) : (0, s.createAnimatedCond)((0, o.lessThan)(t, n[l + 1]), v(t, n, u, l), y(t, n, u, l + 1));
}
var b = {
  EXTEND: 'extend',
  CLAMP: 'clamp',
  IDENTITY: 'identity'
};
function A(t, n) {
  for (var o = 1; o < n.length; ++o) n[o] instanceof l.default || n[o - 1] instanceof l.default || (0, u.default)(n[o] >= n[o - 1], '%s must be monotonically non-decreasing. (%s)', t, n);
}
function T(t, n) {
  (0, u.default)(n.length >= 2, '%s must have at least 2 elements. (%s)', t, n);
}
function E(t, n) {
  for (var o = 0; o < n.length; o++) n[o] instanceof l.default || 'number' != typeof n[o] || (0, u.default)(Number.isFinite(n[o]), '%s cannot include %s. (%s)', t, n[o], n);
}
function C(t) {
  for (var o, u = f(t.entries()); !(o = u()).done;) {
    var l = o.value,
      s = (0, n.default)(l, 2),
      c = s[0],
      p = s[1];
    'string' == typeof p && p.endsWith('deg') ? t[c] = parseFloat(p) * (Math.PI / 180) : 'string' == typeof p && p.endsWith('rad') && (t[c] = parseFloat(p));
  }
}
e.Extrapolate = b;
}
