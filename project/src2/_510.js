/*!
 * module 510
 * deps: []
 */
export default function __module_510__(g,r,i,a,m,e,d) {
m.exports = function (t, n) {
  for (var s = {}, c = Object.keys(t), f = Array.isArray(n), o = 0; o < c.length; o++) {
    var u = c[o],
      y = t[u];
    (f ? -1 !== n.indexOf(u) : n(u, y, t)) && (s[u] = y);
  }
  return s;
};

}
