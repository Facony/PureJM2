/*!
 * module 703
 * deps: [684,700]
 */
export default function __module_703__(g,r,i,a,m,e,d) {
var n, t;
n = this, t = function (n) {
  return n.mode.CTRGladman = function () {
    var t = n.lib.BlockCipherMode.extend();
    function o(n) {
      if (255 == (n >> 24 & 255)) {
        var t = n >> 16 & 255,
          o = n >> 8 & 255,
          c = 255 & n;
        255 === t ? (t = 0, 255 === o ? (o = 0, 255 === c ? c = 0 : ++c) : ++o) : ++t, n = 0, n += t << 16, n += o << 8, n += c;
      } else n += 16777216;
      return n;
    }
    function c(n) {
      return 0 === (n[0] = o(n[0])) && (n[1] = o(n[1])), n;
    }
    var f = t.Encryptor = t.extend({
      processBlock: function (n, t) {
        var o = this._cipher,
          f = o.blockSize,
          u = this._iv,
          s = this._counter;
        u && (s = this._counter = u.slice(0), this._iv = void 0), c(s);
        var p = s.slice(0);
        o.encryptBlock(p, 0);
        for (var l = 0; l < f; l++) n[t + l] ^= p[l];
      }
    });
    return t.Decryptor = f, t;
  }(), n.mode.CTRGladman;
}, "object" == typeof e ? m.exports = e = t(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], t) : t(n.CryptoJS);
}
