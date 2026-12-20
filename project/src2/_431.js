/*!
 * module 431
 * deps: [1,58,427]
 */
export default function __module_431__(g,r,i,a,m,e,d) {
"use strict";

var n = r(d[0]);
e.__esModule = !0, e.defaultMergeProps = u, e.wrapMergePropsFunc = o, e.whenMergePropsIsFunction = f, e.whenMergePropsIsOmitted = c, e.default = void 0;
var t = n(r(d[1]));
n(r(d[2]));
function u(n, u, o) {
  return (0, t.default)({}, o, n, u);
}
function o(n) {
  return function (t, u) {
    u.displayName;
    var o,
      f = u.pure,
      c = u.areMergedPropsEqual,
      s = !1;
    return function (t, u, p) {
      var v = n(t, u, p);
      return s ? f && c(v, o) || (o = v) : (s = !0, o = v), o;
    };
  };
}
function f(n) {
  return 'function' == typeof n ? o(n) : void 0;
}
function c(n) {
  return n ? void 0 : function () {
    return u;
  };
}
var s = [f, c];
e.default = s;
}
