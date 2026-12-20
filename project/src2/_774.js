/*!
 * module 774
 * deps: [1,2,742,746]
 */
export default function __module_774__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, f, c) {
  var p = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
  if ('web' === t.Platform.OS) return (0, u.concat)('rgba(', n, ',', f, ',', c, ',', p, ')');
  p = p instanceof o.default ? (0, u.round)((0, u.multiply)(p, 255)) : Math.round(255 * p);
  return l(n, f, c, p);
};
var t = r(d[1]),
  u = r(d[2]),
  o = n(r(d[3])),
  l = (0, u.proc)(function (n, o, l, f) {
    var c = (0, u.add)((0, u.multiply)(f, 16777216), (0, u.multiply)((0, u.round)(n), 65536), (0, u.multiply)((0, u.round)(o), 256), (0, u.round)(l));
    return 'android' === t.Platform.OS ? (0, u.cond)((0, u.lessThan)(c, 2147483648), c, (0, u.sub)(c, Math.pow(2, 32))) : c;
  });
}
