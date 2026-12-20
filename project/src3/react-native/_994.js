/*!
 * module 994
 * deps: [932,995]
 */
export default function __module_994__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  o = r(d[1]),
  f = n(function (n, f, t) {
    var u,
      c = {};
    for (u in f) o(u, f) && (c[u] = o(u, t) ? n(u, f[u], t[u]) : f[u]);
    for (u in t) o(u, t) && !o(u, c) && (c[u] = t[u]);
    return c;
  });
m.exports = f;

}
