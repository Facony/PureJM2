/*!
 * module 1674
 * deps: [1,1671,1673,1675]
 */
export default function __module_1674__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, f, h) {
  var c = f.stroke,
    p = f.strokeOpacity,
    v = f.strokeLinecap,
    y = f.strokeLinejoin,
    D = f.strokeDasharray,
    L = f.strokeWidth,
    b = f.strokeDashoffset,
    j = f.strokeMiterlimit,
    M = f.vectorEffect;
  null != c && (h.push('stroke'), t.stroke = (0, o.default)(c));
  null != L && (h.push('strokeWidth'), t.strokeWidth = L);
  null != p && (h.push('strokeOpacity'), t.strokeOpacity = (0, s.default)(p));
  if (null != D) {
    h.push('strokeDasharray');
    var O = D && 'none' !== D ? (0, n.default)(D) : null;
    t.strokeDasharray = O && O.length % 2 == 1 ? O.concat(O) : O;
  }
  null != b && (h.push('strokeDashoffset'), t.strokeDashoffset = D && b ? +b || 0 : null);
  null != v && (h.push('strokeLinecap'), t.strokeLinecap = v && l[v] || 0);
  null != y && (h.push('strokeLinejoin'), t.strokeLinejoin = y && u[y] || 0);
  null != j && (h.push('strokeMiterlimit'), t.strokeMiterlimit = (j && 'number' != typeof j ? parseFloat(j) : j) || 4);
  null != M && (t.vectorEffect = M && k[M] || 0);
};
var o = t(r(d[1])),
  s = t(r(d[2])),
  n = t(r(d[3])),
  l = {
    butt: 0,
    square: 2,
    round: 1
  },
  u = {
    miter: 0,
    bevel: 2,
    round: 1
  },
  k = {
    none: 0,
    default: 0,
    nonScalingStroke: 1,
    'non-scaling-stroke': 1,
    inherit: 2,
    uri: 3
  };

}
