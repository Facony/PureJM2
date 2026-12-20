/*!
 * module 1114
 * deps: [1086,933,934,1099]
 */
export default function __module_1114__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  f = r(d[2]),
  o = r(d[3]),
  u = t(function (t, u) {
    return 'function' == typeof u['fantasy-land/ap'] ? u['fantasy-land/ap'](t) : 'function' == typeof t.ap ? t.ap(u) : 'function' == typeof t ? function (n) {
      return t(n)(u(n));
    } : f(function (t, f) {
      return n(t, o(f, u));
    }, [], t);
  });
m.exports = u;

}
