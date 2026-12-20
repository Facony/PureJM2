/*!
 * module 704
 * deps: [684,700]
 */
export default function __module_704__(g,r,i,a,m,e,d) {
var o, t;
o = this, t = function (o) {
  var t, c;
  return o.mode.OFB = (t = o.lib.BlockCipherMode.extend(), c = t.Encryptor = t.extend({
    processBlock: function (o, t) {
      var c = this._cipher,
        n = c.blockSize,
        s = this._iv,
        p = this._keystream;
      s && (p = this._keystream = s.slice(0), this._iv = void 0), c.encryptBlock(p, 0);
      for (var f = 0; f < n; f++) o[t + f] ^= p[f];
    }
  }), t.Decryptor = c, t), o.mode.OFB;
}, "object" == typeof e ? m.exports = e = t(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], t) : t(o.CryptoJS);
}
