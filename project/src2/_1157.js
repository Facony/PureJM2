/*!
 * module 1157
 * deps: [1158]
 */
export default function __module_1157__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = function (t, f, u) {
  var o, c;
  if ('function' == typeof t.indexOf) switch (typeof f) {
    case 'number':
      if (0 === f) {
        for (o = 1 / f; u < t.length;) {
          if (0 === (c = t[u]) && 1 / c === o) return u;
          u += 1;
        }
        return -1;
      }
      if (f != f) {
        for (; u < t.length;) {
          if ('number' == typeof (c = t[u]) && c != c) return u;
          u += 1;
        }
        return -1;
      }
      return t.indexOf(f, u);
    case 'string':
    case 'boolean':
    case 'function':
    case 'undefined':
      return t.indexOf(f, u);
    case 'object':
      if (null === f) return t.indexOf(f, u);
  }
  for (; u < t.length;) {
    if (n(t[u], f)) return u;
    u += 1;
  }
  return -1;
};

}
