/*!
 * module 346
 * deps: [8,55,210,85]
 */
export default function __module_346__(g,r,i,a,m,e,d) {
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
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, p) : null;
    c && (c.get || c.set) ? Object.defineProperty(f, p, c) : f[p] = t[p];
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
var u = (0, t(r(d[3])).default)({
  supportedCommands: ['setValue']
});
e.Commands = u;
var f = (0, n.default)('Switch', {
  paperComponentName: 'RCTSwitch',
  excludedPlatform: 'android'
});
e.default = f;
}
