/*!
 * module 249
 * deps: [25,26,33,36,38,35,240,241,244]
 */
export default function __module_249__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  u = r(d[2]),
  _ = r(d[3]),
  l = r(d[4]),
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
var o = r(d[6]),
  h = (r(d[7]), r(d[8])),
  f = function (f) {
    _(k, h);
    var v,
      p,
      y = (v = k, p = s(), function () {
        var t,
          n = c(v);
        if (p) {
          var u = c(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return l(this, t);
      });
    function k(n, u, _) {
      var l;
      return t(this, k), (l = y.call(this))._a = n, l._min = u, l._max = _, l._value = l._lastValue = l._a.__getValue(), l;
    }
    return n(k, [{
      key: "__makeNative",
      value: function () {
        this._a.__makeNative(), u(c(k.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "interpolate",
      value: function (t) {
        return new o(this, t);
      }
    }, {
      key: "__getValue",
      value: function () {
        var t = this._a.__getValue(),
          n = t - this._lastValue;
        return this._lastValue = t, this._value = Math.min(Math.max(this._value + n, this._min), this._max), this._value;
      }
    }, {
      key: "__attach",
      value: function () {
        this._a.__addChild(this);
      }
    }, {
      key: "__detach",
      value: function () {
        this._a.__removeChild(this), u(c(k.prototype), "__detach", this).call(this);
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        return {
          type: 'diffclamp',
          input: this._a.__getNativeTag(),
          min: this._min,
          max: this._max
        };
      }
    }]), k;
  }();
m.exports = f;

}
