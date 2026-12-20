/*!
 * module 206
 * deps: [8,197,187]
 */
export default function __module_206__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.lefthandObjectDiff = u, e.getConfigWithoutViewProps = function (t, f) {
  if (!t[f]) return {};
  return Object.keys(t[f]).filter(function (t) {
    return !n.default[f][t];
  }).reduce(function (n, o) {
    return n[o] = t[f][o], n;
  }, {});
}, e.stringifyViewConfig = function (t) {
  return JSON.stringify(t, function (t, n) {
    return 'function' == typeof n ? "\u0192 " + n.name : n;
  }, 2);
}, e.default = void 0;
var n = t(r(d[1])),
  f = r(d[2]),
  o = ['transform', 'hitSlop'];
function u(t, n) {
  var f = {};
  function c(t, n, o) {
    if (typeof t == typeof n || null == t) {
      if ('object' != typeof t) t === n || (f[o] = n);else {
        var c = u(t, n);
        Object.keys(c).length > 1 && (f[o] = c);
      }
    } else f[o] = n;
  }
  for (var s in t) o.includes(s) || (n ? t.hasOwnProperty(s) && c(t[s], n[s], s) : f[s] = {});
  return f;
}
var c = function (t, n) {
  if (!g.RN$Bridgeless) {
    var o = f(t);
    ['validAttributes', 'bubblingEventTypes', 'directEventTypes'].forEach(function (f) {
      var c = Object.keys(u(o[f], n[f]));
      c.length && console.error(t + " generated view config for " + f + " does not match native, missing: " + c.join(' '));
    });
  }
};
e.default = c;
}
