/*!
 * module 1435
 * deps: [1,155,156,1436]
 */
export default function __module_1435__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = l(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, s) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, s, c) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
var f = function () {
  function t() {
    (0, n.default)(this, t), this.normalizers = {}, this.createNormalizers('margin', [u.HORIZONTAL, u.VERTICAL, u.SIDES]), this.createNormalizers('padding', [u.HORIZONTAL, u.VERTICAL, u.SIDES]), this.createNormalizers('border', [u.SIDES], 'Width');
  }
  return (0, o.default)(t, [{
    key: "createNormalizers",
    value: function (t, n) {
      var o = this,
        l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : '';
      n.forEach(function (n) {
        var f = t + n.type + l;
        if (o.normalizerExists(f)) throw Error("Normalizer for '" + f + "' shorthand already exists");
        o.normalizers[f] = u.default.createNormalizer(t, n, l);
      });
    }
  }, {
    key: "normalizerExists",
    value: function (t) {
      return !!this.normalizers[t];
    }
  }, {
    key: "canNormalize",
    value: function (t) {
      return this.normalizerExists(t);
    }
  }, {
    key: "normalize",
    value: function (t, n) {
      return this.normalizers[t](n);
    }
  }]), t;
}();
e.default = f;
}
