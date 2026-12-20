/*!
 * module 1344
 * deps: [1142,933,1345,1154]
 */
export default function __module_1344__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  o = r(d[3]),
  u = n(function (n, u) {
    if (!s(n)) throw new TypeError('\u2018test\u2019 requires a value of type RegExp as its first argument; received ' + o(n));
    return t(n).test(u);
  });
m.exports = u;

}
