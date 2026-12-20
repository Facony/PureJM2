/*!
 * module 701
 * deps: [684,700]
 */
export default function __module_701__(g,r,i,a,m,e,d) {
var c, o;
c = this, o = function (c) {
  return c.mode.CFB = function () {
    var o = c.lib.BlockCipherMode.extend();
    function t(c, o, t, n) {
      var s = this._iv;
      if (s) {
        var l = s.slice(0);
        this._iv = void 0;
      } else l = this._prevBlock;
      n.encryptBlock(l, 0);
      for (var p = 0; p < t; p++) c[o + p] ^= l[p];
    }
    return o.Encryptor = o.extend({
      processBlock: function (c, o) {
        var n = this._cipher,
          s = n.blockSize;
        t.call(this, c, o, s, n), this._prevBlock = c.slice(o, o + s);
      }
    }), o.Decryptor = o.extend({
      processBlock: function (c, o) {
        var n = this._cipher,
          s = n.blockSize,
          l = c.slice(o, o + s);
        t.call(this, c, o, s, n), this._prevBlock = l;
      }
    }), o;
  }(), c.mode.CFB;
}, "object" == typeof e ? m.exports = e = o(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], o) : o(c.CryptoJS);
}
