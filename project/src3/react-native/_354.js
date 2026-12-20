/*!
 * module 354
 * deps: [10]
 */
export default function __module_354__(g,r,i,a,m,e,d) {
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
  for (var p in n) if ("default" !== p && Object.prototype.hasOwnProperty.call(n, p)) {
    var l = c ? Object.getOwnPropertyDescriptor(n, p) : null;
    l && (l.get || l.set) ? Object.defineProperty(f, p, l) : f[p] = n[p];
  }
  f.default = n, o && o.set(n, f);
  return f;
}(r(d[0])).get('Appearance');
e.default = n;
}
