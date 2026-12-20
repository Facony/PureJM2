/*!
 * module 253
 * deps: [12,25,26,33,36,38,35,238,241,254,242,86,3]
 */
export default function __module_253__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  o = r(d[3]),
  _ = r(d[4]),
  c = r(d[5]),
  v = r(d[6]);
function u() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var l = r(d[7]).AnimatedEvent,
  h = r(d[8]),
  f = r(d[9]),
  p = r(d[10]),
  y = r(d[11]),
  N = r(d[12]),
  V = function (V) {
    _(b, h);
    var k,
      w,
      A = (k = b, w = u(), function () {
        var t,
          n = v(k);
        if (w) {
          var s = v(this).constructor;
          t = Reflect.construct(n, arguments, s);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function b(s, o) {
      var _;
      return n(this, b), _ = A.call(this), s.style && (s = t({}, s, {
        style: new f(s.style)
      })), _._props = s, _._callback = o, _.__attach(), _;
    }
    return s(b, [{
      key: "__getValue",
      value: function () {
        var t = {};
        for (var n in this._props) {
          var s = this._props[n];
          s instanceof h ? (!s.__isNative || s instanceof f) && (t[n] = s.__getValue()) : t[n] = s instanceof l ? s.__getHandler() : s;
        }
        return t;
      }
    }, {
      key: "__getAnimatedValue",
      value: function () {
        var t = {};
        for (var n in this._props) {
          var s = this._props[n];
          s instanceof h && (t[n] = s.__getAnimatedValue());
        }
        return t;
      }
    }, {
      key: "__attach",
      value: function () {
        for (var t in this._props) {
          var n = this._props[t];
          n instanceof h && n.__addChild(this);
        }
      }
    }, {
      key: "__detach",
      value: function () {
        for (var t in this.__isNative && this._animatedView && this.__disconnectAnimatedView(), this._props) {
          var n = this._props[t];
          n instanceof h && n.__removeChild(this);
        }
        o(v(b.prototype), "__detach", this).call(this);
      }
    }, {
      key: "update",
      value: function () {
        this._callback();
      }
    }, {
      key: "__makeNative",
      value: function () {
        if (!this.__isNative) {
          for (var t in this.__isNative = !0, this._props) {
            var n = this._props[t];
            n instanceof h && n.__makeNative();
          }
          this._animatedView && this.__connectAnimatedView();
        }
      }
    }, {
      key: "setNativeView",
      value: function (t) {
        this._animatedView !== t && (this._animatedView = t, this.__isNative && this.__connectAnimatedView());
      }
    }, {
      key: "__connectAnimatedView",
      value: function () {
        N(this.__isNative, 'Expected node to be marked as "native"');
        var t = y.findNodeHandle(this._animatedView);
        N(null != t, 'Unable to locate attached view in the native tree'), p.API.connectAnimatedNodeToView(this.__getNativeTag(), t);
      }
    }, {
      key: "__disconnectAnimatedView",
      value: function () {
        N(this.__isNative, 'Expected node to be marked as "native"');
        var t = y.findNodeHandle(this._animatedView);
        N(null != t, 'Unable to locate attached view in the native tree'), p.API.disconnectAnimatedNodeFromView(this.__getNativeTag(), t);
      }
    }, {
      key: "__restoreDefaultValues",
      value: function () {
        this.__isNative && p.API.restoreDefaultValues(this.__getNativeTag());
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        var t = {};
        for (var n in this._props) {
          var s = this._props[n];
          s instanceof h && (s.__makeNative(), t[n] = s.__getNativeTag());
        }
        return {
          type: 'props',
          props: t
        };
      }
    }]), b;
  }();
m.exports = V;

}
