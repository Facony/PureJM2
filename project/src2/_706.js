/*!
 * module 706
 * deps: [684,700]
 */
export default function __module_706__(g,r,i,a,m,e,d) {
var n, t;
n = this, t = function (n) {
  return n.pad.AnsiX923 = {
    pad: function (n, t) {
      var o = n.sigBytes,
        s = 4 * t,
        c = s - o % s,
        f = o + c - 1;
      n.clamp(), n.words[f >>> 2] |= c << 24 - f % 4 * 8, n.sigBytes += c;
    },
    unpad: function (n) {
      var t = 255 & n.words[n.sigBytes - 1 >>> 2];
      n.sigBytes -= t;
    }
  }, n.pad.Ansix923;
}, "object" == typeof e ? m.exports = e = t(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], t) : t(n.CryptoJS);

}
