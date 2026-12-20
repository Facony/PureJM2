/*!
 * module 934
 * deps: [935,938,939]
 */
export default function __module_934__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]);
function c(t, n, u) {
  for (var c = 0, f = u.length; c < f;) {
    if ((n = t['@@transducer/step'](n, u[c])) && n['@@transducer/reduced']) {
      n = n['@@transducer/value'];
      break;
    }
    c += 1;
  }
  return t['@@transducer/result'](n);
}
function f(t, n, u) {
  for (var c = u.next(); !c.done;) {
    if ((n = t['@@transducer/step'](n, c.value)) && n['@@transducer/reduced']) {
      n = n['@@transducer/value'];
      break;
    }
    c = u.next();
  }
  return t['@@transducer/result'](n);
}
function o(t, n, c, f) {
  return t['@@transducer/result'](c[f](u(t['@@transducer/step'], t), n));
}
var s = 'undefined' != typeof Symbol ? Symbol.iterator : '@@iterator';
m.exports = function (u, l, y) {
  if ('function' == typeof u && (u = n(u)), t(y)) return c(u, l, y);
  if ('function' == typeof y['fantasy-land/reduce']) return o(u, l, y, 'fantasy-land/reduce');
  if (null != y[s]) return f(u, l, y[s]());
  if ('function' == typeof y.next) return f(u, l, y);
  if ('function' == typeof y.reduce) return o(u, l, y, 'reduce');
  throw new TypeError('reduce: list must be array or iterable');
};

}
