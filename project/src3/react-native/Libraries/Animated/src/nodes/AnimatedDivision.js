/*!
 * module 250
 * deps: [25,26,33,36,38,35,240,241,239,244]
 */
export default function __module_250__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  _ = r(d[2]),
  o = r(d[3]),
  u = r(d[4]),
  c = r(d[5]);
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = r(d[6]),
  l = (r(d[7]), r(d[8])),
  f = r(d[9]),
  v = function (v) {
    o(b, f);
    var y,
      p,
      k = (y = b, p = s(), function () {
        var t,
          n = c(y);
        if (p) {
          var _ = c(this).constructor;
          t = Reflect.construct(n, arguments, _);
        } else t = n.apply(this, arguments);
        return u(this, t);
      });
    function b(n, _) {
      var o;
      return t(this, b), (o = k.call(this))._a = 'number' == typeof n ? new l(n) : n, o._b = 'number' == typeof _ ? new l(_) : _, o;
    }
    return n(b, [{
      key: "__makeNative",
      value: function () {
        this._a.__makeNative(), this._b.__makeNative(), _(c(b.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "__getValue",
      value: function () {
        var t = this._a.__getValue(),
          n = this._b.__getValue();
        return 0 === n && console.error('Detected division by zero in AnimatedDivision'), t / n;
      }
    }, {
      key: "interpolate",
      value: function (t) {
        return new h(this, t);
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
          type: 'division',
          input: [this._a.__getNativeTag(), this._b.__getNativeTag()]
        };
      }
    }]), b;
  }();
m.exports = v;

}
