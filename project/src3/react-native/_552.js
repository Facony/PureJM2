/*!
 * module 552
 * deps: [1,58,448,2,553,554,555,558]
 */
export default function __module_552__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getNativeModule = function (t) {
  var n = h(t);
  if (p[n]) return p[n];
  return _(t);
}, e.getAppModule = function () {
  if (p[l.APP_NATIVE_MODULE]) return p[l.APP_NATIVE_MODULE];
  var t = u.NativeModules[l.APP_NATIVE_MODULE];
  if (!t) throw new Error(E("app"));
  return p[l.APP_NATIVE_MODULE] = P("app", t, []), p[l.APP_NATIVE_MODULE];
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = r(d[3]),
  l = r(d[4]),
  s = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  p = {},
  v = {};
function h(t) {
  return (t._customUrlOrRegion || '') + ":" + t.app.name + ":" + t._config.namespace;
}
function A(t, n, u) {
  return function () {
    for (var l = arguments.length, f = new Array(l), c = 0; c < l; c++) f[c] = arguments[c];
    var p = n.apply(void 0, [].concat((0, o.default)(u), f));
    if (p && p.then) {
      var v = new Error().stack;
      return p.catch(function (n) {
        return Promise.reject(new s.default(n, v, t));
      });
    }
    return p;
  };
}
function P(t, n, o) {
  var u = {};
  if (!n) return n;
  for (var l = Object.keys(n), s = 0, f = l.length; s < f; s++) {
    var c = l[s];
    'function' == typeof n[c] ? u[c] = A(t, n[c], o) : u[c] = n[c];
  }
  return u;
}
function _(t) {
  for (var o = t._config, l = h(t), s = o.namespace, f = o.nativeEvents, c = o.nativeModuleName, v = o.hasMultiAppSupport, A = o.hasCustomUrlOrRegionSupport, _ = o.disablePrependCustomUrlOrRegion, N = {}, O = Array.isArray(c), M = O ? c : [c], b = 0; b < M.length; b++) {
    var U = u.NativeModules[M[b]];
    if (!O && !U) throw new Error(E(s));
    O && (N[M[b]] = !!U);
    var j = [];
    v && j.push(t.app.name), A && !_ && j.push(t._customUrlOrRegion), (0, n.default)(N, P(s, U, j));
  }
  if (f && f.length) for (var k = 0, w = f.length; k < w; k++) y(f[k]);
  return Object.freeze(N), p[l] = N, p[l];
}
function y(t) {
  v[t] || (f.default.addListener(t, function (n) {
    n.appName ? c.default.emit(n.appName + "-" + t, n) : c.default.emit(t, n);
  }), v[t] = !0);
}
function E(t) {
  var n = "firebase." + t + "()",
    o = t.charAt(0).toUpperCase() + t.slice(1);
  return 'ios' === u.Platform.OS ? "You attempted to use a firebase module that's not installed natively on your iOS project by calling " + n + ".\r\n\r\nEnsure you have either linked the module or added it to your projects Podfile.\r\n\r\nSee http://invertase.link/ios for full setup instructions." : "You attempted to use a firebase module that's not installed on your Android project by calling " + n + ".\r\n\r\nEnsure you have:\r\n\r\n1) imported the " + ("'io.invertase.firebase." + t + ".ReactNativeFirebase" + o + "Package'") + " module in your 'MainApplication.java' file.\r\n\r\n2) Added the " + ("'new ReactNativeFirebase" + o + "Package()'") + " line inside of the RN 'getPackages()' method list.\r\n\r\nSee http://invertase.link/android for full setup instructions.";
}
}
