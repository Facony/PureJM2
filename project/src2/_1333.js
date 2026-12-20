/*!
 * module 1333
 * deps: [933,942]
 */
export default function __module_1333__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = t(function (t, o) {
    if (t <= 0) throw new Error('First argument to splitEvery must be a positive integer');
    for (var s = [], u = 0; u < o.length;) s.push(n(u, u += t, o));
    return s;
  });
m.exports = o;

}
