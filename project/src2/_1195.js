/*!
 * module 1195
 * deps: [933,1094,1095]
 */
export default function __module_1195__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = function () {
    function t(t, n) {
      this.xf = n, this.n = t, this.i = 0;
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = s.result, t.prototype['@@transducer/step'] = function (t, s) {
      this.i += 1;
      var u = 0 === this.n ? t : this.xf['@@transducer/step'](t, s);
      return this.n >= 0 && this.i >= this.n ? n(u) : u;
    }, t;
  }(),
  o = t(function (t, n) {
    return new u(t, n);
  });
m.exports = o;

}
