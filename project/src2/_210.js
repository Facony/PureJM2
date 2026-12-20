/*!
 * module 210
 * deps: [8,185,45]
 */
export default function __module_210__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = n(r(d[1])),
  o = n(r(d[2]));
var p = function (n, p) {
  var f = p && p.paperComponentName ? p.paperComponentName : n;
  if (null != p && null != p.paperComponentNameDeprecated) if (o.default.getViewManagerConfig(n)) f = n;else {
    if (null == p.paperComponentNameDeprecated || !o.default.getViewManagerConfig(p.paperComponentNameDeprecated)) throw new Error("Failed to find native component for either " + n + " or " + (p.paperComponentNameDeprecated || '(unknown)'));
    f = p.paperComponentNameDeprecated;
  }
  return (0, t.default)(f);
};
e.default = p;
}
