/*!
 * module 1199
 * deps: [933,934,1095]
 */
export default function __module_1199__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = function () {
    function t(t, n) {
      this.f = t, this.retained = [], this.xf = n;
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = function (t) {
      return this.retained = null, this.xf['@@transducer/result'](t);
    }, t.prototype['@@transducer/step'] = function (t, n) {
      return this.f(n) ? this.retain(t, n) : this.flush(t, n);
    }, t.prototype.flush = function (t, s) {
      return t = n(this.xf['@@transducer/step'], t, this.retained), this.retained = [], this.xf['@@transducer/step'](t, s);
    }, t.prototype.retain = function (t, n) {
      return this.retained.push(n), t;
    }, t;
  }(),
  o = t(function (t, n) {
    return new u(t, n);
  });
m.exports = o;

}
