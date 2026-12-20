/*!
 * module 1096
 * deps: [924,1087,1097,1098,931]
 */
export default function __module_1096__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]),
  f = r(d[3]),
  o = r(d[4]),
  c = n(function (n) {
    return t(o(u, 0, f('length', n)), function () {
      for (var t = 0, u = n.length; t < u;) {
        if (!n[t].apply(this, arguments)) return !1;
        t += 1;
      }
      return !0;
    });
  });
m.exports = c;

}
