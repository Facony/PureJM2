/*!
 * module 312
 * deps: [8,55,85,185]
 */
export default function __module_312__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Commands = void 0;
!function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = o(n);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
  }
  f.default = t, u && u.set(t, f);
}(r(d[1]));
var n = t(r(d[2]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
var u = r(d[3]),
  f = (0, n.default)({
    supportedCommands: ['setNativeValue']
  });
e.Commands = f;
var c = u('AndroidCheckBox');
e.default = c;
}
