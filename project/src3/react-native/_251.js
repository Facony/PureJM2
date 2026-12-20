/*!
 * module 251
 * deps: [25,26,33,36,38,35,240,241,244]
 */
export default function __module_251__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  u = r(d[1]),
  n = r(d[2]),
  o = r(d[3]),
  c = r(d[4]),
  s = r(d[5]);
function _() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var l = r(d[6]),
  h = (r(d[7]), r(d[8])),
  f = function (f) {
    o(k, h);
    var v,
      y,
      p = (v = k, y = _(), function () {
        var t,
          u = s(v);
        if (y) {
          var n = s(this).constructor;
          t = Reflect.construct(u, arguments, n);
        } else t = u.apply(this, arguments);
        return c(this, t);
      });
    function k(u, n) {
      var o;
      return t(this, k), (o = p.call(this))._a = u, o._modulus = n, o;
    }
    return u(k, [{
      key: "__makeNative",
      value: function () {
        this._a.__makeNative(), n(s(k.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "__getValue",
      value: function () {
        return (this._a.__getValue() % this._modulus + this._modulus) % this._modulus;
      }
    }, {
      key: "interpolate",
      value: function (t) {
        return new l(this, t);
      }
    }, {
      key: "__attach",
      value: function () {
        this._a.__addChild(this);
      }
    }, {
      key: "__detach",
      value: function () {
        this._a.__removeChild(this), n(s(k.prototype), "__detach", this).call(this);
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        return {
          type: 'modulus',
          input: this._a.__getNativeTag(),
          modulus: this._modulus
        };
      }
    }]), k;
  }();
m.exports = f;

}
