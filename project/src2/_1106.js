/*!
 * module 1106
 * deps: [933,1107,1108]
 */
export default function __module_1106__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]),
  f = n(function (n, f) {
    return n.map(function (n) {
      for (var o, c = f, l = 0; l < n.length;) {
        if (null == c) return;
        o = n[l], c = t(o) ? u(o, c) : c[o], l += 1;
      }
      return c;
    });
  });
m.exports = f;

}
