/*!
 * module 252
 * deps: [25,26,33,36,38,35,240,241,239,244]
 */
export default function __module_252__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  _ = r(d[2]),
  u = r(d[3]),
  o = r(d[4]),
  c = r(d[5]);
function l() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var s = r(d[6]),
  h = (r(d[7]), r(d[8])),
  f = r(d[9]),
  v = function (v) {
    u(b, f);
    var p,
      y,
      k = (p = b, y = l(), function () {
        var t,
          n = c(p);
        if (y) {
          var _ = c(this).constructor;
          t = Reflect.construct(n, arguments, _);
        } else t = n.apply(this, arguments);
        return o(this, t);
      });
    function b(n, _) {
      var u;
      return t(this, b), (u = k.call(this))._a = 'number' == typeof n ? new h(n) : n, u._b = 'number' == typeof _ ? new h(_) : _, u;
    }
    return n(b, [{
      key: "__makeNative",
      value: function () {
        this._a.__makeNative(), this._b.__makeNative(), _(c(b.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "__getValue",
      value: function () {
        return this._a.__getValue() * this._b.__getValue();
      }
    }, {
      key: "interpolate",
      value: function (t) {
        return new s(this, t);
      }
    }, {
      key: "__attach",
      value: function () {
        this._a.__addChild(this), this._b.__addChild(this);
      }
    }, {
      key: "__detach",
      value: function () {
        this._a.__removeChild(this), this._b.__removeChild(this), _(c(b.prototype), "__detach", this).call(this);
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        return {
          type: 'multiplication',
          input: [this._a.__getNativeTag(), this._b.__getNativeTag()]
        };
      }
    }]), b;
  }();
m.exports = v;

}
