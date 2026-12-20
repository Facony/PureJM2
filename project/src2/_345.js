/*!
 * module 345
 * deps: [8,55,85,210]
 */
export default function __module_345__(g,r,i,a,m,e,d) {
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
  var o = u(n);
  if (o && o.has(t)) return o.get(t);
  var f = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
    var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
    p && (p.get || p.set) ? Object.defineProperty(f, c, p) : f[c] = t[c];
  }
  f.default = t, o && o.set(t, f);
}(r(d[1]));
var n = t(r(d[2])),
  o = t(r(d[3]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
var f = (0, n.default)({
  supportedCommands: ['setNativeValue']
});
e.Commands = f;
var l = (0, o.default)('AndroidSwitch', {
  interfaceOnly: !0
});
e.default = l;
}
