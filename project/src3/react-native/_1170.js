/*!
 * module 1170
 * deps: [933,1095]
 */
export default function __module_1170__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = function () {
    function t(t, n) {
      this.xf = n, this.f = t;
    }
    return t.prototype['@@transducer/init'] = n.init, t.prototype['@@transducer/result'] = n.result, t.prototype['@@transducer/step'] = function (t, n) {
      return this.f(n) ? this.xf['@@transducer/step'](t, n) : t;
    }, t;
  }(),
  s = t(function (t, n) {
    return new u(t, n);
  });
m.exports = s;

}
