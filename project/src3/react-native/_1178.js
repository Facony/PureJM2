/*!
 * module 1178
 * deps: [1088,995,1095]
 */
export default function __module_1178__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = function () {
    function t(t, n, s, u) {
      this.valueFn = t, this.valueAcc = n, this.keyFn = s, this.xf = u, this.inputs = {};
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = function (t) {
      var s;
      for (s in this.inputs) if (n(s, this.inputs) && (t = this.xf['@@transducer/step'](t, this.inputs[s]))['@@transducer/reduced']) {
        t = t['@@transducer/value'];
        break;
      }
      return this.inputs = null, this.xf['@@transducer/result'](t);
    }, t.prototype['@@transducer/step'] = function (t, n) {
      var s = this.keyFn(n);
      return this.inputs[s] = this.inputs[s] || [s, this.valueAcc], this.inputs[s][1] = this.valueFn(this.inputs[s][1], n), t;
    }, t;
  }(),
  c = t(4, [], function (t, n, s, c) {
    return new u(t, n, s, c);
  });
m.exports = c;

}
