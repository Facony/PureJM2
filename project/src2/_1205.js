/*!
 * module 1205
 * deps: [933,1095]
 */
export default function __module_1205__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = function () {
    function t(t, n) {
      this.xf = n, this.f = t;
    }
    return t.prototype['@@transducer/init'] = n.init, t.prototype['@@transducer/result'] = n.result, t.prototype['@@transducer/step'] = function (t, n) {
      if (this.f) {
        if (this.f(n)) return t;
        this.f = null;
      }
      return this.xf['@@transducer/step'](t, n);
    }, t;
  }(),
  s = t(function (t, n) {
    return new u(t, n);
  });
m.exports = s;

}
