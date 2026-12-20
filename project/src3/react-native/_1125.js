/*!
 * module 1125
 * deps: [932,995,936,1107,1124,923]
 */
export default function __module_1125__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  c = r(d[2]),
  o = r(d[3]),
  f = r(d[4]),
  l = r(d[5]),
  u = t(function t(u, v, p) {
    if (0 === u.length) return v;
    var h = u[0];
    if (u.length > 1) {
      var s = !l(p) && n(h, p) ? p[h] : o(u[1]) ? [] : {};
      v = t(Array.prototype.slice.call(u, 1), v, s);
    }
    if (o(h) && c(p)) {
      var y = [].concat(p);
      return y[h] = v, y;
    }
    return f(h, v, p);
  });
m.exports = u;

}
