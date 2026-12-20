/*!
 * module 1155
 * deps: [1156,1100,1164,1165,1102,1166]
 */
export default function __module_1155__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  u = r(d[4]),
  f = r(d[5]);
m.exports = function j(b, s) {
  var l = function (n) {
      var o = s.concat([b]);
      return t(n, o) ? '<Circular>' : j(n, o);
    },
    v = function (t, c) {
      return n(function (n) {
        return o(n) + ': ' + l(t[n]);
      }, c.slice().sort());
    };
  switch (Object.prototype.toString.call(b)) {
    case '[object Arguments]':
      return '(function() { return arguments; }(' + n(l, b).join(', ') + '))';
    case '[object Array]':
      return '[' + n(l, b).concat(v(b, f(function (t) {
        return /^\d+$/.test(t);
      }, u(b)))).join(', ') + ']';
    case '[object Boolean]':
      return 'object' == typeof b ? 'new Boolean(' + l(b.valueOf()) + ')' : b.toString();
    case '[object Date]':
      return 'new Date(' + (isNaN(b.valueOf()) ? l(NaN) : o(c(b))) + ')';
    case '[object Null]':
      return 'null';
    case '[object Number]':
      return 'object' == typeof b ? 'new Number(' + l(b.valueOf()) + ')' : 1 / b == -1 / 0 ? '-0' : b.toString(10);
    case '[object String]':
      return 'object' == typeof b ? 'new String(' + l(b.valueOf()) + ')' : o(b);
    case '[object Undefined]':
      return 'undefined';
    default:
      if ('function' == typeof b.toString) {
        var p = b.toString();
        if ('[object Object]' !== p) return p;
      }
      return '{' + v(b, u(b)).join(', ') + '}';
  }
};

}
