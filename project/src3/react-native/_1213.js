/*!
 * module 1213
 * deps: [933]
 */
export default function __module_1213__(g,r,i,a,m,e,d) {
var n = r(d[0])(function n(o, t) {
  var f,
    c,
    u,
    p = t instanceof Array ? [] : {};
  for (c in t) u = typeof (f = o[c]), p[c] = 'function' === u ? f(t[c]) : f && 'object' === u ? n(f, t[c]) : t[c];
  return p;
});
m.exports = n;

}
