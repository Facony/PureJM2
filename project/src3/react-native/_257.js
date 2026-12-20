/*!
 * module 257
 * deps: [12,25,26,33,36,38,35,239,241,242]
 */
export default function __module_257__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  _ = r(d[2]),
  o = r(d[3]),
  u = r(d[4]),
  s = r(d[5]),
  l = r(d[6]);
function c() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[7]);
var h = r(d[8]),
  v = r(d[9]),
  f = v.generateNewAnimationId,
  p = v.shouldUseNativeDriver,
  y = function (v) {
    u(C, h);
    var y,
      k,
      N = (y = C, k = c(), function () {
        var t,
          n = l(y);
        if (k) {
          var _ = l(this).constructor;
          t = Reflect.construct(n, arguments, _);
        } else t = n.apply(this, arguments);
        return s(this, t);
      });
    function C(t, _, o, u, s) {
      var l;
      return n(this, C), (l = N.call(this))._value = t, l._parent = _, l._animationClass = o, l._animationConfig = u, l._useNativeDriver = p(u), l._callback = s, l.__attach(), l;
    }
    return _(C, [{
      key: "__makeNative",
      value: function () {
        this.__isNative = !0, this._parent.__makeNative(), o(l(C.prototype), "__makeNative", this).call(this), this._value.__makeNative();
      }
    }, {
      key: "__getValue",
      value: function () {
        return this._parent.__getValue();
      }
    }, {
      key: "__attach",
      value: function () {
        this._parent.__addChild(this), this._useNativeDriver && this.__makeNative();
      }
    }, {
      key: "__detach",
      value: function () {
        this._parent.__removeChild(this), o(l(C.prototype), "__detach", this).call(this);
      }
    }, {
      key: "update",
      value: function () {
        this._value.animate(new this._animationClass(t({}, this._animationConfig, {
          toValue: this._animationConfig.toValue.__getValue()
        })), this._callback);
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        var n = new this._animationClass(t({}, this._animationConfig, {
          toValue: void 0
        })).__getNativeAnimationConfig();
        return {
          type: 'tracking',
          animationId: f(),
          animationConfig: n,
          toValue: this._parent.__getNativeTag(),
          value: this._value.__getNativeTag()
        };
      }
    }]), C;
  }();
m.exports = y;
}
