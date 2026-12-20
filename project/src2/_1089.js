/*!
 * module 1089
 * deps: [1086,932]
 */
export default function __module_1089__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1])(function (t, u, f) {
    if (t >= f.length || t < -f.length) return f;
    var h = (t < 0 ? f.length : 0) + t,
      l = n(f);
    return l[h] = u(f[h]), l;
  });
m.exports = t;

}
