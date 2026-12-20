/*!
 * module 1206
 * deps: [933,1129,1130,1207]
 */
export default function __module_1206__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  p = r(d[2]),
  u = r(d[3]),
  o = n(function (n, o) {
    return t(n) ? function () {
      return n.apply(this, arguments) || o.apply(this, arguments);
    } : p(u)(n, o);
  });
m.exports = o;

}
