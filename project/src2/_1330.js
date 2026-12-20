/*!
 * module 1330
 * deps: [933]
 */
export default function __module_1330__(g,r,i,a,m,e,d) {
var t = r(d[0])(function (t, n) {
  return Array.prototype.slice.call(n, 0).sort(function (n, o) {
    for (var c = 0, u = 0; 0 === c && u < t.length;) c = t[u](n, o), u += 1;
    return c;
  });
});
m.exports = t;

}
