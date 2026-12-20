/*!
 * module 1120
 * deps: [924,1119,1087,1097,1098,931,1102,1121]
 */
export default function __module_1120__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]),
  o = r(d[3]),
  c = r(d[4]),
  f = r(d[5]),
  v = r(d[6]),
  p = r(d[7]);
function _(n, t) {
  return v(t).reduce(function (u, o) {
    return u[o] = n(t[o]), u;
  }, {});
}
var h = n(function n(v) {
  return v = _(function (t) {
    return 'function' == typeof t ? t : n(t);
  }, v), u(f(o, 0, c('length', p(v))), function () {
    var n = arguments;
    return _(function (u) {
      return t(u, n);
    }, v);
  });
});
m.exports = h;

}
