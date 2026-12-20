/*!
 * module 1982
 * deps: [1983,1984,1986]
 */
export default function __module_1982__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  f = r(d[2]),
  o = 9007199254740991,
  u = 4294967295,
  v = Math.min;
m.exports = function (c, _) {
  if ((c = f(c)) < 1 || c > o) return [];
  var h = u,
    p = v(c, u);
  _ = t(_), c -= u;
  for (var s = n(p, _); ++h < c;) _(h);
  return s;
};

}
