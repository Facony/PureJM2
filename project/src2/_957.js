/*!
 * module 957
 * deps: []
 */
export default function __module_957__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]),
  t = String.fromCodePoint || function (n) {
    var t = "";
    return n > 65535 && (n -= 65536, t += String.fromCharCode(n >>> 10 & 1023 | 55296), n = 56320 | 1023 & n), t += String.fromCharCode(n);
  };
e.default = function (o) {
  var u;
  return o >= 55296 && o <= 57343 || o > 1114111 ? "\ufffd" : t(null !== (u = n.get(o)) && void 0 !== u ? u : o);
};
}
