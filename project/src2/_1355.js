/*!
 * module 1355
 * deps: [929,1086,933]
 */
export default function __module_1355__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2])(function (u, c) {
    return t(u.length, function () {
      try {
        return u.apply(this, arguments);
      } catch (t) {
        return c.apply(this, n([t], arguments));
      }
    });
  });
m.exports = u;

}
