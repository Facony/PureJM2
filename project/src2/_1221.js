/*!
 * module 1221
 * deps: [933,1095]
 */
export default function __module_1221__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = function () {
    function t(t, n) {
      this.xf = n, this.f = t, this.idx = -1, this.lastIdx = -1;
    }
    return t.prototype['@@transducer/init'] = n.init, t.prototype['@@transducer/result'] = function (t) {
      return this.xf['@@transducer/result'](this.xf['@@transducer/step'](t, this.lastIdx));
    }, t.prototype['@@transducer/step'] = function (t, n) {
      return this.idx += 1, this.f(n) && (this.lastIdx = this.idx), t;
    }, t;
  }(),
  u = t(function (t, n) {
    return new s(t, n);
  });
m.exports = u;

}
