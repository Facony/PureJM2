/*!
 * module 1865
 * deps: [1853]
 */
export default function __module_1865__(g,r,i,a,m,e,d) {
m.exports = function (n) {
  var f = n[0],
    c = n[1] - 1;
  if (c < 0 && f <= 0) return t;
  if (-1 === f) return function (n) {
    return n <= c;
  };
  if (0 === f) return function (n) {
    return n === c;
  };
  if (1 === f) return c < 0 ? u : function (n) {
    return n >= c;
  };
  var o = c % f;
  o < 0 && (o += f);
  if (f > 1) return function (n) {
    return n >= c && n % f === o;
  };
  return f *= -1, function (n) {
    return n <= c && n % f === o;
  };
};
var n = r(d[0]),
  u = n.trueFunc,
  t = n.falseFunc;

}
