/*!
 * module 424
 * deps: [1,425,426]
 */
export default function __module_424__(g,r,i,a,m,e,d) {
"use strict";

var o = r(d[0]);
e.__esModule = !0, e.whenMapDispatchToPropsIsFunction = p, e.whenMapDispatchToPropsIsMissing = s, e.whenMapDispatchToPropsIsObject = u, e.default = void 0;
var t = o(r(d[1])),
  n = r(d[2]);
function p(o) {
  return 'function' == typeof o ? (0, n.wrapMapToPropsFunc)(o, 'mapDispatchToProps') : void 0;
}
function s(o) {
  return o ? void 0 : (0, n.wrapMapToPropsConstant)(function (o) {
    return {
      dispatch: o
    };
  });
}
function u(o) {
  return o && 'object' == typeof o ? (0, n.wrapMapToPropsConstant)(function (n) {
    return (0, t.default)(o, n);
  }) : void 0;
}
var c = [p, s, u];
e.default = c;
}
