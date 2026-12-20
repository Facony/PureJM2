/*!
 * module 1102
 * deps: [924,995,1103]
 */
export default function __module_1102__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  u = !{
    toString: null
  }.propertyIsEnumerable('toString'),
  f = ['constructor', 'valueOf', 'isPrototypeOf', 'toString', 'propertyIsEnumerable', 'hasOwnProperty', 'toLocaleString'],
  c = function () {
    'use strict';

    return arguments.propertyIsEnumerable('length');
  }(),
  l = function (t, n) {
    for (var o = 0; o < t.length;) {
      if (t[o] === n) return !0;
      o += 1;
    }
    return !1;
  },
  s = 'function' != typeof Object.keys || c ? t(function (t) {
    if (Object(t) !== t) return [];
    var s,
      p,
      y = [],
      b = c && o(t);
    for (s in t) !n(s, t) || b && 'length' === s || (y[y.length] = s);
    if (u) for (p = f.length - 1; p >= 0;) n(s = f[p], t) && !l(y, s) && (y[y.length] = s), p -= 1;
    return y;
  }) : t(function (t) {
    return Object(t) !== t ? [] : Object.keys(t);
  });
m.exports = s;

}
