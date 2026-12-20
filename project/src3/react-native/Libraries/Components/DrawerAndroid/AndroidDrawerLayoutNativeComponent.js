/*!
 * module 315
 * deps: [8,85,210,55]
 */
export default function __module_315__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Commands = void 0;
var n = t(r(d[1])),
  o = t(r(d[2]));
!function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = u(n);
  if (o && o.has(t)) return o.get(t);
  var f = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, p) : null;
    c && (c.get || c.set) ? Object.defineProperty(f, p, c) : f[p] = t[p];
  }
  f.default = t, o && o.set(t, f);
}(r(d[3]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
var f = (0, n.default)({
  supportedCommands: ['openDrawer', 'closeDrawer']
});
e.Commands = f;
var l = (0, o.default)('AndroidDrawerLayout');
e.default = l;
}
