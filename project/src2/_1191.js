/*!
 * module 1191
 * deps: [933,1095]
 */
export default function __module_1191__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = function () {
    function t(t, n) {
      this.xf = n, this.n = t;
    }
    return t.prototype['@@transducer/init'] = n.init, t.prototype['@@transducer/result'] = n.result, t.prototype['@@transducer/step'] = function (t, n) {
      return this.n > 0 ? (this.n -= 1, t) : this.xf['@@transducer/step'](t, n);
    }, t;
  }(),
  u = t(function (t, n) {
    return new s(t, n);
  });
m.exports = u;

}
