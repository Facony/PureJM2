/*!
 * module 709
 * deps: [684,700]
 */
export default function __module_709__(g,r,i,a,m,e,d) {
var n, o;
n = this, o = function (n) {
  return n.pad.ZeroPadding = {
    pad: function (n, o) {
      var t = 4 * o;
      n.clamp(), n.sigBytes += t - (n.sigBytes % t || t);
    },
    unpad: function (n) {
      for (var o = n.words, t = n.sigBytes - 1; !(o[t >>> 2] >>> 24 - t % 4 * 8 & 255);) t--;
      n.sigBytes = t + 1;
    }
  }, n.pad.ZeroPadding;
}, "object" == typeof e ? m.exports = e = o(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], o) : o(n.CryptoJS);

}
