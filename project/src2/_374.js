/*!
 * module 374
 * deps: [10]
 */
export default function __module_374__(g,r,i,a,m,e,d) {
'use strict';

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = function (t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = n(o);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
  }
  f.default = t, u && u.set(t, f);
  return f;
}(r(d[0]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    u = new WeakMap();
  return (n = function (t) {
    return t ? u : o;
  })(t);
}
var o = t.get('AsyncSQLiteDBStorage') || t.get('AsyncLocalStorage');
e.default = o;
}
