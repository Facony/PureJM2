/*!
 * module 1128
 * deps: [933,1129,1110,1130]
 */
export default function __module_1128__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  p = r(d[2]),
  u = r(d[3]),
  o = n(function (n, o) {
    return t(n) ? function () {
      return n.apply(this, arguments) && o.apply(this, arguments);
    } : u(p)(n, o);
  });
m.exports = o;

}
