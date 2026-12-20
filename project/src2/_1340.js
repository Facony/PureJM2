/*!
 * module 1340
 * deps: [933,1091,1341,942]
 */
export default function __module_1340__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  f = r(d[3]),
  u = n(t(['takeWhile'], o, function (n, t) {
    for (var o = 0, u = t.length; o < u && n(t[o]);) o += 1;
    return f(0, o, t);
  }));
m.exports = u;

}
