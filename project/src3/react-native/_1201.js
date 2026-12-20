/*!
 * module 1201
 * deps: [933,1095]
 */
export default function __module_1201__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  s = r(d[1]),
  n = function () {
    function t(t, s) {
      this.xf = s, this.pred = t, this.lastValue = void 0, this.seenFirstValue = !1;
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = s.result, t.prototype['@@transducer/step'] = function (t, s) {
      var n = !1;
      return this.seenFirstValue ? this.pred(this.lastValue, s) && (n = !0) : this.seenFirstValue = !0, this.lastValue = s, n ? t : this.xf['@@transducer/step'](t, s);
    }, t;
  }(),
  u = t(function (t, s) {
    return new n(t, s);
  });
m.exports = u;
}
