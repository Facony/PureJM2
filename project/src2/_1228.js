/*!
 * module 1228
 * deps: [933]
 */
export default function __module_1228__(g,r,i,a,m,e,d) {
var n = r(d[0])(function (n, o) {
  for (var t = [], f = 0, u = o.length; f < u;) {
    for (var c = f + 1; c < u && n(o[c - 1], o[c]);) c += 1;
    t.push(o.slice(f, c)), f = c;
  }
  return t;
});
m.exports = n;

}
