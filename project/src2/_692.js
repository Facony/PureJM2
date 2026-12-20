/*!
 * module 692
 * deps: [684,691]
 */
export default function __module_692__(g,r,i,a,m,e,d) {
var t, n;
t = this, n = function (t) {
  var n, o, c, f, s;
  return o = (n = t).lib.WordArray, c = n.algo, f = c.SHA256, s = c.SHA224 = f.extend({
    _doReset: function () {
      this._hash = new o.init([3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428]);
    },
    _doFinalize: function () {
      var t = f._doFinalize.call(this);
      return t.sigBytes -= 4, t;
    }
  }), n.SHA224 = f._createHelper(s), n.HmacSHA224 = f._createHmacHelper(s), t.SHA224;
}, "object" == typeof e ? m.exports = e = n(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./sha256"], n) : n(t.CryptoJS);

}
