/*!
 * module 1251
 * deps: [924,995,1102]
 */
export default function __module_1251__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  f = n(function (n) {
    for (var f = o(n), u = f.length, v = 0, c = {}; v < u;) {
      var h = f[v],
        l = n[h],
        _ = t(l, c) ? c[l] : c[l] = [];
      _[_.length] = h, v += 1;
    }
    return c;
  });
m.exports = f;

}
