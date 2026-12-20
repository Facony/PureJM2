/*!
 * module 1669
 * deps: [1,448,58,1670,1674,1676,1679,1673,1680]
 */
export default function __module_1669__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.propsAndStyles = k, e.default = h, e.extract = function (t, n) {
  return h(k(n), t);
}, e.withoutXY = function (t, n) {
  return h((0, o.default)({}, k(n), {
    x: null,
    y: null
  }), t);
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = r(d[5]),
  p = t(r(d[6])),
  f = t(r(d[7])),
  s = r(d[8]),
  v = {
    evenodd: 0,
    nonzero: 1
  };
function k(t) {
  var l = t.style;
  return l ? (0, o.default)({}, Array.isArray(l) ? Object.assign.apply(Object, [{}].concat((0, n.default)(l))) : l, t) : t;
}
function y(t) {
  if (t) {
    var n = t.match(s.idPattern);
    return n ? n[1] : void 0;
  }
}
function h(t, n) {
  var o = t.id,
    k = t.opacity,
    h = t.onLayout,
    P = t.clipPath,
    x = t.clipRule,
    b = t.display,
    M = t.mask,
    S = t.marker,
    _ = t.markerStart,
    j = void 0 === _ ? S : _,
    w = t.markerMid,
    A = void 0 === w ? S : w,
    L = t.markerEnd,
    O = void 0 === L ? S : L,
    E = t.transform,
    I = {},
    R = [];
  (0, p.default)(I, t, n), (0, l.default)(I, t, R), (0, u.default)(I, t, R), R.length && (I.propList = R);
  var z = (0, c.props2transform)(t),
    T = (0, c.transformToMatrix)(z, E);
  if (null !== T && (I.matrix = T), null != k && (I.opacity = (0, f.default)(k)), null != b && (I.display = 'none' === b ? 'none' : void 0), h && (I.onLayout = h), j && (I.markerStart = y(j)), A && (I.markerMid = y(A)), O && (I.markerEnd = y(O)), o && (I.name = String(o)), x && (I.clipRule = 0 === v[x] ? 0 : 1), P) {
    var X = P.match(s.idPattern);
    X ? I.clipPath = X[1] : console.warn('Invalid `clipPath` prop, expected a clipPath like "#id", but got: "' + P + '"');
  }
  if (M) {
    var Y = M.match(s.idPattern);
    Y ? I.mask = Y[1] : console.warn('Invalid `mask` prop, expected a mask like "#id", but got: "' + M + '"');
  }
  return I;
}
}
