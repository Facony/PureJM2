/*!
 * module 199
 * deps: [8,185,85,55,200,182]
 */
export default function __module_199__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Commands = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = (function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = f(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, p) : null;
      c && (c.get || c.set) ? Object.defineProperty(o, p, c) : o[p] = t[p];
    }
    o.default = t, u && u.set(t, o);
  }(r(d[3])), t(r(d[4])));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (f = function (t) {
    return t ? u : n;
  })(t);
}
var l,
  p = r(d[5]),
  c = (0, u.default)({
    supportedCommands: ['focus', 'blur', 'setTextAndSelection']
  });
e.Commands = c, g.RN$Bridgeless ? (p.register('RCTSinglelineTextInputView', function () {
  return o.default;
}), l = 'RCTSinglelineTextInputView') : l = (0, n.default)('RCTSinglelineTextInputView');
var s = l;
e.default = s;
}
