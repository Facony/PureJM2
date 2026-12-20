/*!
 * module 1318
 * deps: [933,1261]
 */
export default function __module_1318__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = n(function (n, o) {
    if (!t(n) || !t(o)) throw new TypeError('Both arguments to range must be numbers');
    for (var u = [], s = n; s < o;) u.push(s), s += 1;
    return u;
  });
m.exports = o;

}
