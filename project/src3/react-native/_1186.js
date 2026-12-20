/*!
 * module 1186
 * deps: [933,1107,936,1124,1185,1187,1188]
 */
export default function __module_1186__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  c = r(d[2]),
  l = r(d[3]),
  u = r(d[4]),
  o = r(d[5]),
  s = r(d[6]),
  f = t(function t(f, p) {
    switch (f.length) {
      case 0:
        return p;
      case 1:
        return n(f[0]) && c(p) ? o(f[0], 1, p) : u(f[0], p);
      default:
        var h = f[0],
          v = Array.prototype.slice.call(f, 1);
        return null == p[h] ? p : n(h) && c(p) ? s(h, t(v, p[h]), p) : l(h, t(v, p[h]), p);
    }
  });
m.exports = f;

}
