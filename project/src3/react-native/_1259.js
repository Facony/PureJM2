/*!
 * module 1259
 * deps: [933,936,1158]
 */
export default function __module_1259__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  f = r(d[2]),
  o = n(function (n, o) {
    if ('function' != typeof o.lastIndexOf || t(o)) {
      for (var u = o.length - 1; u >= 0;) {
        if (f(o[u], n)) return u;
        u -= 1;
      }
      return -1;
    }
    return o.lastIndexOf(n);
  });
m.exports = o;

}
