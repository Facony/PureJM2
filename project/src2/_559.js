/*!
 * module 559
 * deps: [1,58,155,156,552,558]
 */
export default function __module_559__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = r(d[4]),
  _ = t(r(d[5])),
  f = null,
  s = function () {
    function t(o, l, _) {
      (0, u.default)(this, t), this._app = o, this._nativeModule = null, this._customUrlOrRegion = _, this._config = (0, n.default)({}, l);
    }
    return (0, o.default)(t, [{
      key: "app",
      get: function () {
        return this._app;
      }
    }, {
      key: "firebaseJson",
      get: function () {
        return f || (f = JSON.parse((0, l.getAppModule)().FIREBASE_RAW_JSON));
      }
    }, {
      key: "emitter",
      get: function () {
        return _.default;
      }
    }, {
      key: "eventNameForApp",
      value: function () {
        for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
        return this.app.name + "-" + n.join('-');
      }
    }, {
      key: "native",
      get: function () {
        return this._nativeModule ? this._nativeModule : (this._nativeModule = (0, l.getNativeModule)(this), this._nativeModule);
      }
    }]), t;
  }();
e.default = s, s.__extended__ = {};
}
