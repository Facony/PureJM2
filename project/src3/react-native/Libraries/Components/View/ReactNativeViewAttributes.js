/*!
 * module 84
 * deps: [8,55,85,49,198,205,185]
 */
export default function __module_84__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Commands = e.__INTERNAL_VIEW_CONFIG = void 0;
!function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = o(n);
  if (u && u.has(t)) return u.get(t);
  var f = {},
    p = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
    var l = p ? Object.getOwnPropertyDescriptor(t, s) : null;
    l && (l.get || l.set) ? Object.defineProperty(f, s, l) : f[s] = t[s];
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
r(d[3]);
var u,
  f,
  p = r(d[4]),
  s = r(d[5]),
  l = r(d[6]);
g.RN$Bridgeless ? (f = p, s('RCTView', p), u = 'RCTView') : u = l('RCTView');
var c = f;
e.__INTERNAL_VIEW_CONFIG = c;
var _ = (0, n.default)({
  supportedCommands: ['hotspotUpdate', 'setPressed']
});
e.Commands = _;
var v = u;
e.default = v;
}
