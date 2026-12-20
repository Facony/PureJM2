/*!
 * module 561
 * deps: [1,58,537,551,562,553,559,560]
 */
export default function __module_561__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.firebaseAppModuleProxy = M, e.createFirebaseRoot = w, e.getFirebaseRoot = S, e.createModuleNamespace = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    o = t.namespace,
    u = t.ModuleClass;
  if (!b[o]) {
    if (l.default.__extended__ !== u.__extended__) throw new Error('INTERNAL ERROR: ModuleClass must be an instance of FirebaseModule.');
    b[o] = (0, n.default)({}, t);
  }
  return S()[o];
};
var n = t(r(d[1])),
  o = r(d[2]),
  u = t(r(d[3])),
  p = t(r(d[4])),
  s = r(d[5]),
  l = t(r(d[6])),
  f = r(d[7]),
  c = null,
  b = {},
  A = {},
  E = {},
  h = {};
function _(t, n) {
  if (E[t.name] && E[t.name][n]) return E[t.name][n];
  E[t.name] || (E[t.name] = {});
  var u = b[n],
    p = (u.hasCustomUrlOrRegionSupport, u.hasMultiAppSupport),
    l = u.ModuleClass;
  if (!p && t.name !== s.DEFAULT_APP_NAME) throw new Error(["You attempted to call \"firebase.app('" + t.name + "')." + n + "\" but; " + n + " does not support multiple Firebase Apps.", '', "Ensure you access " + n + " from the default application only."].join('\r\n'));
  return E[t.name][n] = function (u) {
    void 0 !== u && (0, o.isString)(u);
    var p = u ? u + ":" + n : n;
    return A[t.name] || (A[t.name] = {}), A[t.name][p] || (A[t.name][p] = new l(t, b[n], u)), A[t.name][p];
  }, E[t.name][n];
}
function v(t) {
  if (h[t]) return h[t];
  var o = b[t],
    p = o.statics,
    l = o.hasMultiAppSupport,
    c = o.ModuleClass;
  function E(n) {
    var o = n || (0, f.getApp)();
    if (!(o instanceof u.default)) throw new Error(["\"firebase." + t + "(app)\" arg expects a FirebaseApp instance or undefined.", '', 'Ensure the arg provided is a Firebase app instance; or no args to use the default Firebase app.'].join('\r\n'));
    if (!l && o.name !== s.DEFAULT_APP_NAME) throw new Error(["You attempted to call \"firebase." + t + "(app)\" but; " + t + " does not support multiple Firebase Apps.", '', "Ensure the app provided is the default Firebase app only and not the \"" + o.name + "\" app."].join('\r\n'));
    return A[o.name] || (A[o.name] = {}), A[o.name][t] || (A[o.name][t] = new c(o, b[t])), A[o.name][t];
  }
  return (0, n.default)(E, p || {}), Object.freeze(E), h[t] = E, h[t];
}
function N(t, n) {
  if (b[n]) return v(n);
  throw new Error(["You attempted to use 'firebase." + n + "' but this module could not be found.", '', "Ensure you have installed and imported the '@react-native-firebase/" + n + "' package."].join('\r\n'));
}
function M(t, n) {
  if (b[n]) return t._checkDestroyed(), _(t, n);
  throw new Error(["You attempted to use \"firebase.app('" + t.name + "')." + n + "\" but this module could not be found.", '', "Ensure you have installed and imported the '@react-native-firebase/" + n + "' package."].join('\r\n'));
}
function w() {
  c = {
    initializeApp: f.initializeApp,
    get app() {
      return f.getApp;
    },
    get apps() {
      return (0, f.getApps)();
    },
    SDK_VERSION: p.default
  };
  for (var t = 0; t < s.KNOWN_NAMESPACES.length; t++) {
    var n = s.KNOWN_NAMESPACES[t];
    Object.defineProperty(c, n, {
      enumerable: !1,
      get: N.bind(null, c, n)
    });
  }
  return c;
}
function S() {
  return c || w();
}
(0, f.setOnAppCreate)(function (t) {
  for (var n = 0; n < s.KNOWN_NAMESPACES.length; n++) {
    var o = s.KNOWN_NAMESPACES[n];
    Object.defineProperty(t, o, {
      enumerable: !1,
      get: M.bind(null, t, o)
    });
  }
}), (0, f.setOnAppDestroy)(function (t) {
  delete A[t.name], delete E[t.name];
});
}
