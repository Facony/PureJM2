/*!
 * module 1341
 * deps: [933,1094,1095]
 */
export default function __module_1341__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  s = function () {
    function t(t, n) {
      this.xf = n, this.f = t;
    }
    return t.prototype['@@transducer/init'] = u.init, t.prototype['@@transducer/result'] = u.result, t.prototype['@@transducer/step'] = function (t, u) {
      return this.f(u) ? this.xf['@@transducer/step'](t, u) : n(t);
    }, t;
  }(),
  o = t(function (t, n) {
    return new s(t, n);
  });
m.exports = o;

}
