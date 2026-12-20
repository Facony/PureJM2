/*!
 * module 1235
 * deps: [932,1087]
 */
export default function __module_1235__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  h = t(function (t, h, p) {
    return n(Math.max(t.length, h.length, p.length), function () {
      return t.apply(this, arguments) ? h.apply(this, arguments) : p.apply(this, arguments);
    });
  });
m.exports = h;

}
