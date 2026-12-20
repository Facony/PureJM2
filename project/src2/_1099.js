/*!
 * module 1099
 * deps: [933,1091,1100,934,1101,1087,1102]
 */
export default function __module_1099__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  c = r(d[2]),
  o = r(d[3]),
  u = r(d[4]),
  l = r(d[5]),
  p = r(d[6]),
  s = t(n(['fantasy-land/map', 'map'], u, function (t, n) {
    switch (Object.prototype.toString.call(n)) {
      case '[object Function]':
        return l(n.length, function () {
          return t.call(this, n.apply(this, arguments));
        });
      case '[object Object]':
        return o(function (c, o) {
          return c[o] = t(n[o]), c;
        }, {}, p(n));
      default:
        return c(t, n);
    }
  }));
m.exports = s;

}
