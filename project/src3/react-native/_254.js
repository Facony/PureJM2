/*!
 * module 254
 * deps: [12,25,26,33,36,38,35,241,255,244,242,82]
 */
export default function __module_254__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  l = r(d[3]),
  o = r(d[4]),
  u = r(d[5]),
  _ = r(d[6]);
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
var f = r(d[7]),
  y = r(d[8]),
  v = r(d[9]),
  h = r(d[10]),
  k = r(d[11]),
  A = function (A) {
    o(N, v);
    var p,
      V,
      w = (p = N, V = c(), function () {
        var t,
          n = _(p);
        if (V) {
          var s = _(this).constructor;
          t = Reflect.construct(n, arguments, s);
        } else t = n.apply(this, arguments);
        return u(this, t);
      });
    function N(s) {
      var l;
      return n(this, N), l = w.call(this), (s = k(s) || {}).transform && (s = t({}, s, {
        transform: new y(s.transform)
      })), l._style = s, l;
    }
    return s(N, [{
      key: "_walkStyleAndGetValues",
      value: function (t) {
        var n = {};
        for (var s in t) {
          var l = t[s];
          l instanceof f ? l.__isNative || (n[s] = l.__getValue()) : l && !Array.isArray(l) && 'object' == typeof l ? n[s] = this._walkStyleAndGetValues(l) : n[s] = l;
        }
        return n;
      }
    }, {
      key: "__getValue",
      value: function () {
        return this._walkStyleAndGetValues(this._style);
      }
    }, {
      key: "_walkStyleAndGetAnimatedValues",
      value: function (t) {
        var n = {};
        for (var s in t) {
          var l = t[s];
          l instanceof f ? n[s] = l.__getAnimatedValue() : l && !Array.isArray(l) && 'object' == typeof l && (n[s] = this._walkStyleAndGetAnimatedValues(l));
        }
        return n;
      }
    }, {
      key: "__getAnimatedValue",
      value: function () {
        return this._walkStyleAndGetAnimatedValues(this._style);
      }
    }, {
      key: "__attach",
      value: function () {
        for (var t in this._style) {
          var n = this._style[t];
          n instanceof f && n.__addChild(this);
        }
      }
    }, {
      key: "__detach",
      value: function () {
        for (var t in this._style) {
          var n = this._style[t];
          n instanceof f && n.__removeChild(this);
        }
        l(_(N.prototype), "__detach", this).call(this);
      }
    }, {
      key: "__makeNative",
      value: function () {
        for (var t in this._style) {
          var n = this._style[t];
          n instanceof f && n.__makeNative();
        }
        l(_(N.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        var t = {};
        for (var n in this._style) if (this._style[n] instanceof f) {
          var s = this._style[n];
          s.__makeNative(), t[n] = s.__getNativeTag();
        }
        return h.validateStyles(t), {
          type: 'style',
          style: t
        };
      }
    }]), N;
  }();
m.exports = A;

}
