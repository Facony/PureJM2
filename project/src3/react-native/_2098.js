/*!
 * module 2098
 * deps: []
 */
export default function __module_2098__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = function () {
  function n() {}
  return n.scrollNow = function (n, t, o, u, c, f) {
    return void 0 === f && (f = 1), new Promise(function (l) {
      n.scrollToOffset(t, o, !1);
      var s = .1 * f,
        v = Date.now(),
        M = t,
        h = o;
      !function t() {
        requestAnimationFrame(function () {
          var o = Date.now(),
            f = s * (o - v);
          M += f, h += f, n.scrollToOffset(Math.min(u, M), Math.min(c, h), !1), v = o, Math.min(u, M) === u && Math.min(c, h) === c ? l() : t();
        });
      }();
    });
  }, n;
}();
e.AutoScroll = n;
}
