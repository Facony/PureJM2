/*!
 * module 385
 * deps: [8,10,49]
 */
export default function __module_385__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var f = o(n);
  if (f && f.has(t)) return f.get(t);
  var u = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(u, l, p) : u[l] = t[l];
  }
  u.default = t, f && f.set(t, u);
  return u;
}(r(d[1]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    f = new WeakMap();
  return (o = function (t) {
    return t ? f : n;
  })(t);
}
var f = 'android' === t(r(d[2])).default.OS ? n.getEnforcing('IntentAndroid') : n.getEnforcing('LinkingManager');
e.default = f;
}
