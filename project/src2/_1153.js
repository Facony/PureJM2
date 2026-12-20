/*!
 * module 1153
 * deps: [933,936,1129,937,1154]
 */
export default function __module_1153__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  f = r(d[4]),
  s = n(function (n, s) {
    if (t(n)) {
      if (t(s)) return n.concat(s);
      throw new TypeError(f(s) + ' is not an array');
    }
    if (c(n)) {
      if (c(s)) return n + s;
      throw new TypeError(f(s) + ' is not a string');
    }
    if (null != n && o(n['fantasy-land/concat'])) return n['fantasy-land/concat'](s);
    if (null != n && o(n.concat)) return n.concat(s);
    throw new TypeError(f(n) + ' does not have a method named "concat" or "fantasy-land/concat"');
  });
m.exports = s;

}
