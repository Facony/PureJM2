/*!
 * module 1215
 * deps: [933,1094,1095]
 */
export default function __module_1215__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = function () {
    function t(t, n) {
      this.xf = n, this.f = t, this.found = !1;
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = function (t) {
      return this.found || (t = this.xf['@@transducer/step'](t, void 0)), this.xf['@@transducer/result'](t);
    }, t.prototype['@@transducer/step'] = function (t, s) {
      return this.f(s) && (this.found = !0, t = n(this.xf['@@transducer/step'](t, s))), t;
    }, t;
  }(),
  o = t(function (t, n) {
    return new u(t, n);
  });
m.exports = o;
}
