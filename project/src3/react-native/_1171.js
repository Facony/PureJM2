/*!
 * module 1171
 * deps: [929,924,1099,1097,931]
 */
export default function __module_1171__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]),
  f = r(d[3]),
  o = r(d[4]),
  p = t(function (t) {
    var p = o(f, 0, u(function (n) {
      return n[0].length;
    }, t));
    return n(p, function () {
      for (var n = 0; n < t.length;) {
        if (t[n][0].apply(this, arguments)) return t[n][1].apply(this, arguments);
        n += 1;
      }
    });
  });
m.exports = p;

}
