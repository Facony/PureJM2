/*!
 * module 1219
 * deps: [933,1095]
 */
export default function __module_1219__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = function () {
    function t(t, n) {
      this.xf = n, this.f = t;
    }
    return t.prototype['@@transducer/init'] = n.init, t.prototype['@@transducer/result'] = function (t) {
      return this.xf['@@transducer/result'](this.xf['@@transducer/step'](t, this.last));
    }, t.prototype['@@transducer/step'] = function (t, n) {
      return this.f(n) && (this.last = n), t;
    }, t;
  }(),
  u = t(function (t, n) {
    return new s(t, n);
  });
m.exports = u;

}
