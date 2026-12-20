/*!
 * module 1117
 * deps: [1086,933,1095]
 */
export default function __module_1117__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  s = r(d[1]),
  o = r(d[2]),
  n = function () {
    function s(t, s) {
      this.xf = s, this.pos = 0, this.full = !1, this.acc = new Array(t);
    }
    return s.prototype['@@transducer/init'] = o.init, s.prototype['@@transducer/result'] = function (t) {
      return this.acc = null, this.xf['@@transducer/result'](t);
    }, s.prototype['@@transducer/step'] = function (t, s) {
      return this.store(s), this.full ? this.xf['@@transducer/step'](t, this.getCopy()) : t;
    }, s.prototype.store = function (t) {
      this.acc[this.pos] = t, this.pos += 1, this.pos === this.acc.length && (this.pos = 0, this.full = !0);
    }, s.prototype.getCopy = function () {
      return t(Array.prototype.slice.call(this.acc, this.pos), Array.prototype.slice.call(this.acc, 0, this.pos));
    }, s;
  }(),
  c = s(function (t, s) {
    return new n(t, s);
  });
m.exports = c;

}
