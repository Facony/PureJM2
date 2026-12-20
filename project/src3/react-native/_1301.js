/*!
 * module 1301
 * deps: [929,933]
 */
export default function __module_1301__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]);
m.exports = function (u) {
  return t(function (t, o) {
    return n(Math.max(0, t.length - o.length), function () {
      return t.apply(this, u(o, arguments));
    });
  });
};

}
