/*!
 * module 707
 * deps: [684,700]
 */
export default function __module_707__(g,r,i,a,m,e,d) {
var o, n;
o = this, n = function (o) {
  return o.pad.Iso10126 = {
    pad: function (n, t) {
      var c = 4 * t,
        s = c - n.sigBytes % c;
      n.concat(o.lib.WordArray.random(s - 1)).concat(o.lib.WordArray.create([s << 24], 1));
    },
    unpad: function (o) {
      var n = 255 & o.words[o.sigBytes - 1 >>> 2];
      o.sigBytes -= n;
    }
  }, o.pad.Iso10126;
}, "object" == typeof e ? m.exports = e = n(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], n) : n(o.CryptoJS);

}
