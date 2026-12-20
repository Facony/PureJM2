/*!
 * module 318
 * deps: [10]
 */
export default function __module_318__(g,r,i,a,m,e,d) {
'use strict';

function t(n) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    o = new WeakMap();
  return (t = function (t) {
    return t ? o : u;
  })(n);
}
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = function (n, u) {
  if (!u && n && n.__esModule) return n;
  if (null === n || "object" != typeof n && "function" != typeof n) return {
    default: n
  };
  var o = t(u);
  if (o && o.has(n)) return o.get(n);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in n) if ("default" !== l && Object.prototype.hasOwnProperty.call(n, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(n, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = n[l];
  }
  f.default = n, o && o.set(n, f);
  return f;
}(r(d[0])).getEnforcing('StatusBarManager');
e.default = n;
}
