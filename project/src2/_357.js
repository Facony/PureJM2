/*!
 * module 357
 * deps: [10]
 */
export default function __module_357__(g,r,i,a,m,e,d) {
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
    p = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in n) if ("default" !== c && Object.prototype.hasOwnProperty.call(n, c)) {
    var l = p ? Object.getOwnPropertyDescriptor(n, c) : null;
    l && (l.get || l.set) ? Object.defineProperty(f, c, l) : f[c] = n[c];
  }
  f.default = n, o && o.set(n, f);
  return f;
}(r(d[0])).get('HeadlessJsTaskSupport');
e.default = n;
}
