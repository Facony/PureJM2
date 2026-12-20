/*!
 * module 430
 * deps: [426]
 */
export default function __module_430__(g,r,i,a,m,e,d) {
"use strict";

e.__esModule = !0, e.whenMapStateToPropsIsFunction = t, e.whenMapStateToPropsIsMissing = n, e.default = void 0;
var o = r(d[0]);
function t(t) {
  return 'function' == typeof t ? (0, o.wrapMapToPropsFunc)(t, 'mapStateToProps') : void 0;
}
function n(t) {
  return t ? void 0 : (0, o.wrapMapToPropsConstant)(function () {
    return {};
  });
}
var u = [t, n];
e.default = u;
}
