/*!
 * module 708
 * deps: [684,700]
 */
export default function __module_708__(g,r,i,a,m,e,d) {
var n, o;
n = this, o = function (n) {
  return n.pad.Iso97971 = {
    pad: function (o, t) {
      o.concat(n.lib.WordArray.create([2147483648], 1)), n.pad.ZeroPadding.pad(o, t);
    },
    unpad: function (o) {
      n.pad.ZeroPadding.unpad(o), o.sigBytes--;
    }
  }, n.pad.Iso97971;
}, "object" == typeof e ? m.exports = e = o(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], o) : o(n.CryptoJS);

}
