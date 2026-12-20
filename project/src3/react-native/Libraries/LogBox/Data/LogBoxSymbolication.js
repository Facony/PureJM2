/*!
 * module 101
 * deps: [8,102]
 */
export default function __module_101__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.deleteStack = function (t) {
  u.delete(t);
}, e.symbolicate = function (t) {
  var o = u.get(t);
  null == o && (o = (0, n.default)(t).then(f), u.set(t, o));
  return o;
};
var n = t(r(d[1]));
function o(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = l(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var c = 0;
    return function () {
      return c >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[c++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function l(t, n) {
  if (t) {
    if ("string" == typeof t) return c(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? c(t, n) : void 0;
  }
}
function c(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, l = new Array(n); o < n; o++) l[o] = t[o];
  return l;
}
var u = new Map(),
  f = function (t) {
    var n = t.stack,
      l = t.codeFrame;
    if (!Array.isArray(n)) throw new Error('Expected stack to be an array.');
    for (var c, u = [], f = o(n); !(c = f()).done;) {
      var s = c.value,
        p = !1;
      if ('collapse' in s) {
        if ('boolean' != typeof s.collapse) throw new Error('Expected stack frame `collapse` to be a boolean.');
        p = s.collapse;
      }
      u.push({
        column: s.column,
        file: s.file,
        lineNumber: s.lineNumber,
        methodName: s.methodName,
        collapse: p
      });
    }
    return {
      stack: u,
      codeFrame: l
    };
  };
}
