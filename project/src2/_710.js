/*!
 * module 710
 * deps: [684,700]
 */
export default function __module_710__(g,r,i,a,m,e,d) {
var n, o;
n = this, o = function (n) {
  return n.pad.NoPadding = {
    pad: function () {},
    unpad: function () {}
  }, n.pad.NoPadding;
}, "object" == typeof e ? m.exports = e = o(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./cipher-core"], o) : o(n.CryptoJS);

}
