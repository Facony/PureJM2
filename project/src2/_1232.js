/*!
 * module 1232
 * deps: [933,995,923]
 */
export default function __module_1232__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  f = r(d[2]),
  u = n(function (n, u) {
    if (0 === n.length || f(u)) return !1;
    for (var o = u, c = 0; c < n.length;) {
      if (f(o) || !t(n[c], o)) return !1;
      o = o[n[c]], c += 1;
    }
    return !0;
  });
m.exports = u;

}
