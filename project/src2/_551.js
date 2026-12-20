/*!
 * module 551
 * deps: [1,58,155,156,552]
 */
export default function __module_551__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = r(d[4]),
  s = function () {
    function t(l, u, s, c) {
      (0, o.default)(this, t);
      var h = u.name,
        _ = u.automaticDataCollectionEnabled;
      this._name = h, this._deleted = !1, this._deleteApp = c, this._options = (0, n.default)({}, l), this._automaticDataCollectionEnabled = !!_, s ? (this._initialized = !0, this._nativeInitialized = !0) : (this._initialized = !1, this._nativeInitialized = !1);
    }
    return (0, l.default)(t, [{
      key: "name",
      get: function () {
        return this._name;
      }
    }, {
      key: "options",
      get: function () {
        return (0, n.default)({}, this._options);
      }
    }, {
      key: "automaticDataCollectionEnabled",
      get: function () {
        return this._automaticDataCollectionEnabled;
      },
      set: function (t) {
        this._checkDestroyed(), (0, u.getAppModule)().setAutomaticDataCollectionEnabled(this.name, t), this._automaticDataCollectionEnabled = t;
      }
    }, {
      key: "_checkDestroyed",
      value: function () {
        if (this._deleted) throw new Error("Firebase App named '" + this._name + "' already deleted");
      }
    }, {
      key: "extendApp",
      value: function (t) {
        this._checkDestroyed(), (0, n.default)(this, t);
      }
    }, {
      key: "delete",
      value: function () {
        return this._checkDestroyed(), this._deleteApp();
      }
    }, {
      key: "toString",
      value: function () {
        return this.name;
      }
    }]), t;
  }();
e.default = s;
}
