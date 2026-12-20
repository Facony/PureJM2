/*!
 * module 11
 * deps: [12,13,19,3,31]
 */
export default function __module_11__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  u = r(d[3]);
function l(o, l) {
  if (!o) return null;
  var f = t(o, 5),
    v = f[0],
    h = f[1],
    y = f[2],
    C = f[3],
    M = f[4];
  if (u(!v.startsWith('RCT') && !v.startsWith('RK'), "Module name prefixes should've been stripped by the native side but wasn't for " + v), !h && !y) return {
    name: v
  };
  var b = {};
  return y && y.forEach(function (n, t) {
    var o = C && c(C, t),
      f = M && c(M, t);
    u(!o || !f, 'Cannot have a method that is both async and a sync hook');
    var v = o ? 'promise' : f ? 'sync' : 'async';
    b[n] = s(l, t, v);
  }), n(b, h), null == b.getConstants ? b.getConstants = function () {
    return h || Object.freeze({});
  } : console.warn("Unable to define method 'getConstants()' on NativeModule '" + v + "'. NativeModule '" + v + "' already has a constant or method called 'getConstants'. Please remove it."), {
    name: v,
    module: b
  };
}
function f(n, t) {
  u(g.nativeRequireModuleConfig, "Can't lazily create module without nativeRequireModuleConfig");
  var o = l(g.nativeRequireModuleConfig(n), t);
  return o && o.module;
}
function s(n, t, l) {
  var f = null;
  return (f = 'promise' === l ? function () {
    for (var u = arguments.length, l = new Array(u), f = 0; f < u; f++) l[f] = arguments[f];
    var s = new Error();
    return new Promise(function (u, f) {
      o.enqueueNativeCall(n, t, l, function (n) {
        return u(n);
      }, function (n) {
        return f(v(n, s));
      });
    });
  } : function () {
    for (var f = arguments.length, s = new Array(f), c = 0; c < f; c++) s[c] = arguments[c];
    var v = s.length > 0 ? s[s.length - 1] : null,
      h = s.length > 1 ? s[s.length - 2] : null,
      y = 'function' == typeof v,
      C = 'function' == typeof h;
    C && u(y, 'Cannot have a non-function arg after a function arg.');
    var M = y ? v : null,
      b = C ? h : null,
      p = y + C;
    if (s = s.slice(0, s.length - p), 'sync' === l) return o.callNativeSyncHook(n, t, s, b, M);
    o.enqueueNativeCall(n, t, s, b, M);
  }).type = l, f;
}
function c(n, t) {
  return -1 !== n.indexOf(t);
}
function v(t, o) {
  return n(o, t || {});
}
g.__fbGenNativeModule = l;
var h = {};
if (g.nativeModuleProxy) h = g.nativeModuleProxy;else if (!g.nativeExtensions) {
  var y = g.__fbBatchedBridgeConfig;
  u(y, '__fbBatchedBridgeConfig is not set, cannot invoke native modules');
  var C = r(d[4]);
  (y.remoteModuleConfig || []).forEach(function (n, t) {
    var o = l(n, t);
    o && (o.module ? h[o.name] = o.module : C(h, o.name, {
      get: function () {
        return f(o.name, t);
      }
    }));
  });
}
m.exports = h;

}
