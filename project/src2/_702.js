/*!
 * module 702
 * deps: [684,700]
 */
export default function __module_702__(g,r,i,a,m,e,d) {
var o, t;
o = this, t = function (o) {
  var t, c;
  return o.mode.CTR = (t = o.lib.BlockCipherMode.extend(), c = t.Encryptor = t.extend({
    processBlock: function (o, t) {
      var c = this._cipher,
        n = c.blockSize,
        p = this._iv,
        s = this._counter;
      p && (s = this._counter = p.slice(0), this._iv = void 0);
      var f = s.slice(0);
      c.encryptBlock(f, 0), s[n - 1] = s[n - 1] + 1 | 0;
      for (var h = 0; h < n; h++) o[t + h] ^= f[h];
    }
  }), t.Decryptor = c, t), o.mode.CTR;
}, "object" == typeof e ? m.exports = e = t(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], t) : t(o.CryptoJS);
}
