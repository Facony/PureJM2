/*!
 * module 115
 * deps: [10,49]
 */
export default function __module_115__(g,r,i,a,m,e,d) {
'use strict';

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = function (t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var p = o(n);
  if (p && p.has(t)) return p.get(t);
  var c = {},
    f = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
    var s = f ? Object.getOwnPropertyDescriptor(t, u) : null;
    s && (s.get || s.set) ? Object.defineProperty(c, u, s) : c[u] = t[u];
  }
  c.default = t, p && p.set(t, c);
  return c;
}(r(d[0]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    p = new WeakMap();
  return (o = function (t) {
    return t ? p : n;
  })(t);
}
r(d[1]);
var n = t.getEnforcing('ExceptionsManager'),
  p = {
    reportFatalException: function (t, o, p) {
      n.reportFatalException(t, o, p);
    },
    reportSoftException: function (t, o, p) {
      n.reportSoftException(t, o, p);
    },
    updateExceptionMessage: function (t, o, p) {
      n.updateExceptionMessage(t, o, p);
    },
    dismissRedbox: function () {
      n.dismissRedbox && n.dismissRedbox();
    },
    reportException: function (t) {
      n.reportException ? n.reportException(t) : t.isFatal ? p.reportFatalException(t.message, t.stack, t.id) : p.reportSoftException(t.message, t.stack, t.id);
    }
  },
  c = p;
e.default = c;
}
