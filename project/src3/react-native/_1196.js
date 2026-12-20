/*!
 * module 1196
 * deps: [933,1095]
 */
export default function __module_1196__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  s = r(d[1]),
  n = function () {
    function t(t, s) {
      this.xf = s, this.pos = 0, this.full = !1, this.acc = new Array(t);
    }
    return t.prototype['@@transducer/init'] = s.init, t.prototype['@@transducer/result'] = function (t) {
      return this.acc = null, this.xf['@@transducer/result'](t);
    }, t.prototype['@@transducer/step'] = function (t, s) {
      return this.full && (t = this.xf['@@transducer/step'](t, this.acc[this.pos])), this.store(s), t;
    }, t.prototype.store = function (t) {
      this.acc[this.pos] = t, this.pos += 1, this.pos === this.acc.length && (this.pos = 0, this.full = !0);
    }, t;
  }(),
  o = t(function (t, s) {
    return new n(t, s);
  });
m.exports = o;

}
