/*!
 * module 705
 * deps: [684,700]
 */
export default function __module_705__(g,r,i,a,m,e,d) {
var o, c;
o = this, c = function (o) {
  var c;
  return o.mode.ECB = ((c = o.lib.BlockCipherMode.extend()).Encryptor = c.extend({
    processBlock: function (o, c) {
      this._cipher.encryptBlock(o, c);
    }
  }), c.Decryptor = c.extend({
    processBlock: function (o, c) {
      this._cipher.decryptBlock(o, c);
    }
  }), c), o.mode.ECB;
}, "object" == typeof e ? m.exports = e = c(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], c) : c(o.CryptoJS);

}
