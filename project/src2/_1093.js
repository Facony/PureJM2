/*!
 * module 1093
 * deps: [933,1094,1095]
 */
export default function __module_1093__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = function () {
    function t(t, n) {
      this.xf = n, this.f = t, this.all = !0;
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = function (t) {
      return this.all && (t = this.xf['@@transducer/step'](t, !0)), this.xf['@@transducer/result'](t);
    }, t.prototype['@@transducer/step'] = function (t, s) {
      return this.f(s) || (this.all = !1, t = n(this.xf['@@transducer/step'](t, !1))), t;
    }, t;
  }(),
  o = t(function (t, n) {
    return new u(t, n);
  });
m.exports = o;

}
