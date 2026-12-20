/*!
 * module 1277
 * deps: [929,933,995]
 */
export default function __module_1277__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  p = r(d[2]),
  u = t(function (t, u) {
    var o = {};
    return n(u.length, function () {
      var n = t.apply(this, arguments);
      return p(n, o) || (o[n] = u.apply(this, arguments)), o[n];
    });
  });
m.exports = u;

}
