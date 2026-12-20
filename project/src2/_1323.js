/*!
 * module 1323
 * deps: [933]
 */
export default function __module_1323__(g,r,i,a,m,e,d) {
var n = r(d[0])(function (n, o) {
  var t,
    u = Number(o),
    f = 0;
  if (u < 0 || isNaN(u)) throw new RangeError('n must be a non-negative number');
  for (t = new Array(u); f < u;) t[f] = n(f), f += 1;
  return t;
});
m.exports = n;

}
