/*!
 * module 1701
 * deps: [1,55,1672,1673,1676,1702]
 */
export default function __module_1701__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, p) {
  var s = t.id,
    y = t.children,
    b = t.gradientTransform,
    h = t.transform,
    O = t.gradientUnits;
  if (!s) return null;
  for (var _ = [], j = y ? n.Children.map(y, function (t) {
      return n.default.cloneElement(t, {
        parent: p
      });
    }) : [], w = j.length, M = 0; M < w; M++) {
    var P = j[M].props,
      k = P.style,
      C = P.offset,
      W = void 0 === C ? k && k.offset : C,
      A = P.stopColor,
      D = void 0 === A ? k && k.stopColor || '#000' : A,
      E = P.stopOpacity,
      N = void 0 === E ? k && k.stopOpacity : E,
      T = c(W || 0),
      U = D && (0, o.default)(D);
    if ('number' != typeof U || isNaN(T)) console.warn("\"" + D + "\" is not a valid color or \"" + W + "\" is not a valid offset");else {
      var V = Math.round(255 * (0, f.default)(N));
      _.push([T, 16777215 & U | V << 24]);
    }
  }
  _.sort(v);
  for (var $ = [], q = _.length, x = 0; x < q; x++) {
    var z = _[x];
    $.push(z[0], z[1]);
  }
  return {
    name: s,
    gradient: $,
    children: j,
    gradientUnits: O && l.default[O] || 0,
    gradientTransform: (0, u.default)(b || h || t)
  };
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var f = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(f, l, s) : f[l] = t[l];
    }
    f.default = t, o && o.set(t, f);
    return f;
  }(r(d[1])),
  o = t(r(d[2])),
  f = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (p = function (t) {
    return t ? o : n;
  })(t);
}
var s = /^([+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)(%?)$/;
function c(t) {
  if ('number' == typeof t) return t;
  if ('object' == typeof t && 'function' == typeof t.__getAnimatedValue) return t.__getAnimatedValue();
  var n = 'string' == typeof t && t.match(s);
  return n ? n[2] ? +n[1] / 100 : +n[1] : (console.warn("\"" + t + "\" is not a valid number or percentage string."), 0);
}
var v = function (t, n) {
  return t[0] - n[0];
};
}
