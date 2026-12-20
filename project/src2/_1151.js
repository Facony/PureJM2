/*!
 * module 1151
 * deps: [929,933,1152,934,940,986]
 */
export default function __module_1151__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]),
  c = r(d[3]),
  f = r(d[4]),
  l = r(d[5]),
  o = t(function (t, o) {
    if (o.length <= 0) return l;
    var h = u(o),
      p = f(o);
    return n(h.length, function () {
      return c(function (n, u) {
        return t.call(this, u, n);
      }, h.apply(this, arguments), p);
    });
  });
m.exports = o;

}
