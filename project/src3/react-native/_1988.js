/*!
 * module 1988
 * deps: [1989,1991,1992]
 */
export default function __module_1988__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  f = r(d[1]),
  n = r(d[2]),
  u = NaN,
  o = /^[-+]0x[0-9a-f]+$/i,
  s = /^0b[01]+$/i,
  p = /^0o[0-7]+$/i,
  v = parseInt;
m.exports = function (c) {
  if ('number' == typeof c) return c;
  if (n(c)) return u;
  if (f(c)) {
    var l = 'function' == typeof c.valueOf ? c.valueOf() : c;
    c = f(l) ? l + '' : l;
  }
  if ('string' != typeof c) return 0 === c ? c : +c;
  c = t(c);
  var y = s.test(c);
  return y || p.test(c) ? v(c.slice(2), y ? 2 : 8) : o.test(c) ? u : +c;
};

}
