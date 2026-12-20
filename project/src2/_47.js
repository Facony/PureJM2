/*!
 * module 47
 * deps: [8,12,48,11,49,51,31]
 */
export default function __module_47__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]),
  t = n(r(d[1])),
  o = n(r(d[2])),
  f = r(d[3]),
  u = (r(d[4]), r(d[5])),
  c = r(d[6]),
  s = {},
  l = new Set(),
  w = {},
  C = !1;
function M() {
  return C || (w = o.default.getConstants(), C = !0), w;
}
var v = (0, t.default)({}, o.default, {
  getConstants: function () {
    return M();
  },
  getViewManagerConfig: function (n) {
    if (void 0 === s[n] && o.default.getConstantsForViewManager) try {
      s[n] = o.default.getConstantsForViewManager(n);
    } catch (t) {
      s[n] = null;
    }
    var t = s[n];
    if (t) return t;
    if (!g.nativeCallSyncHook) return t;
    if (o.default.lazilyLoadView && !l.has(n)) {
      var f = o.default.lazilyLoadView(n);
      l.add(n), f.viewConfig && (M()[n] = f.viewConfig, V(n));
    }
    return s[n];
  }
});
function V(n) {
  var t = M()[n];
  s[n] = t, t.Manager && (c(t, 'Constants', {
    get: function () {
      var n = f[t.Manager],
        o = {};
      return n && Object.keys(n).forEach(function (t) {
        var f = n[t];
        'function' != typeof f && (o[t] = f);
      }), o;
    }
  }), c(t, 'Commands', {
    get: function () {
      var n = f[t.Manager],
        o = {},
        u = 0;
      return n && Object.keys(n).forEach(function (t) {
        'function' == typeof n[t] && (o[t] = u++);
      }), o;
    }
  }));
}
o.default.getViewManagerConfig = v.getViewManagerConfig, M().ViewManagerNames && o.default.getConstants().ViewManagerNames.forEach(function (n) {
  c(o.default, n, {
    get: function () {
      return o.default.getConstantsForViewManager(n);
    }
  });
}), g.nativeCallSyncHook || Object.keys(M()).forEach(function (n) {
  u.includes(n) || (s[n] || (s[n] = M()[n]), c(o.default, n, {
    get: function () {
      return console.warn("Accessing view manager configs directly off UIManager via UIManager['" + n + "'] is no longer supported. Use UIManager.getViewManagerConfig('" + n + "') instead."), v.getViewManagerConfig(n);
    }
  }));
}), m.exports = v;
}
