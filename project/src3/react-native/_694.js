/*!
 * module 694
 * deps: [684,685,693]
 */
export default function __module_694__(g,r,i,a,m,e,d) {
var n, t;
n = this, t = function (n) {
  var t, o, c, f, s, w, H;
  return o = (t = n).x64, c = o.Word, f = o.WordArray, s = t.algo, w = s.SHA512, H = s.SHA384 = w.extend({
    _doReset: function () {
      this._hash = new f.init([new c.init(3418070365, 3238371032), new c.init(1654270250, 914150663), new c.init(2438529370, 812702999), new c.init(355462360, 4144912697), new c.init(1731405415, 4290775857), new c.init(2394180231, 1750603025), new c.init(3675008525, 1694076839), new c.init(1203062813, 3204075428)]);
    },
    _doFinalize: function () {
      var n = w._doFinalize.call(this);
      return n.sigBytes -= 16, n;
    }
  }), t.SHA384 = w._createHelper(H), t.HmacSHA384 = w._createHmacHelper(H), n.SHA384;
}, "object" == typeof e ? m.exports = e = t(r(d[0]), r(d[1]), r(d[2])) : "function" == typeof define && define.amd ? define(["./core", "./x64-core", "./sha512"], t) : t(n.CryptoJS);

}
