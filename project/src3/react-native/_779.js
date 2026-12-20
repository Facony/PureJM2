/*!
 * module 779
 * deps: [1,58,155,156,157,159,162,55,2,757,758,746,759,780,227]
 */
export default function __module_779__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  (0, N.default)('function' != typeof t || t.prototype && t.prototype.isReactComponent, "`createAnimatedComponent` does not support stateless functional components; use a class component instead.");
  var R = function (N) {
    (0, p.default)(V, N);
    var R,
      b,
      w = (R = V, b = P(), function () {
        var t,
          n = (0, u.default)(R);
        if (b) {
          var o = (0, u.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function V(t) {
      var n;
      return (0, o.default)(this, V), (n = w.call(this, t))._invokeAnimatedPropsCallbackOnMount = !1, n._animatedPropsCallback = function () {
        null == n._component ? n._invokeAnimatedPropsCallbackOnMount = !0 : 'function' != typeof n._component.setNativeProps ? n.forceUpdate() : n._component.setNativeProps(n._propsAnimated.__getValue());
      }, n._setComponentRef = function (t) {
        t !== n._component && (n._component = t);
      }, n._attachProps(n.props), n;
    }
    return (0, s.default)(V, [{
      key: "componentWillUnmount",
      value: function () {
        this._detachPropUpdater(), this._propsAnimated && this._propsAnimated.__detach(), this._detachNativeEvents();
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        this._component.setNativeProps(t);
      }
    }, {
      key: "componentDidMount",
      value: function () {
        this._invokeAnimatedPropsCallbackOnMount && (this._invokeAnimatedPropsCallbackOnMount = !1, this._animatedPropsCallback()), this._propsAnimated.setNativeView(this._component), this._attachNativeEvents(), this._attachPropUpdater();
      }
    }, {
      key: "_getEventViewRef",
      value: function () {
        return this._component.getScrollableNode ? this._component.getScrollableNode() : this._component;
      }
    }, {
      key: "_attachNativeEvents",
      value: function () {
        var t = this._getEventViewRef();
        for (var n in this.props) {
          var o = this.props[n];
          o instanceof h.default && o.attachEvent(t, n);
        }
      }
    }, {
      key: "_detachNativeEvents",
      value: function () {
        var t = this._getEventViewRef();
        for (var n in this.props) {
          var o = this.props[n];
          o instanceof h.default && o.detachEvent(t, n);
        }
      }
    }, {
      key: "_reattachNativeEvents",
      value: function (t) {
        var n = this._getEventViewRef(),
          o = new Set(),
          s = new Set();
        for (var p in this.props) {
          var c = this.props[p];
          c instanceof h.default && s.add(c.__nodeID);
        }
        for (var u in t) {
          var l = this.props[u];
          l instanceof h.default && (s.has(l.__nodeID) ? o.add(l.__nodeID) : l.detachEvent(n, u));
        }
        for (var f in this.props) {
          var v = this.props[f];
          v instanceof h.default && !o.has(v.__nodeID) && v.attachEvent(n, f);
        }
      }
    }, {
      key: "_attachProps",
      value: function (t) {
        var n = this._propsAnimated;
        this._propsAnimated = (0, k.createOrReusePropsNode)(t, this._animatedPropsCallback, n), n !== this._propsAnimated && n && n.__detach();
      }
    }, {
      key: "_updateFromNative",
      value: function (t) {
        this._component.setNativeProps(t);
      }
    }, {
      key: "_attachPropUpdater",
      value: function () {
        var t = (0, f.findNodeHandle)(this);
        A.set(t, this), 1 === A.size && v.default.addListener('onReanimatedPropsChange', C);
      }
    }, {
      key: "_detachPropUpdater",
      value: function () {
        var t = (0, f.findNodeHandle)(this);
        A.delete(t), 0 === A.size && v.default.removeAllListeners('onReanimatedPropsChange');
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        this._attachProps(this.props), this._reattachNativeEvents(t), this._propsAnimated.setNativeView(this._component);
      }
    }, {
      key: "_filterNonAnimatedStyle",
      value: function (t) {
        var n = {};
        for (var o in t) {
          var s = t[o];
          'transform' !== o && (s instanceof y.default ? n[o] = s._startingValue : s instanceof _.default || (n[o] = s));
        }
        return n;
      }
    }, {
      key: "_filterNonAnimatedProps",
      value: function (t) {
        var n = {};
        for (var o in t) {
          var s = t[o];
          'style' === o ? n[o] = this._filterNonAnimatedStyle(f.StyleSheet.flatten(s)) : s instanceof h.default ? n[o] = E : s instanceof y.default ? n[o] = s._startingValue : s instanceof _.default || (n[o] = s);
        }
        return n;
      }
    }, {
      key: "render",
      value: function () {
        var o = this._filterNonAnimatedProps(this.props),
          s = f.Platform.select({
            web: {},
            default: {
              collapsable: !1
            }
          });
        return l.default.createElement(t, (0, n.default)({}, o, {
          ref: this._setComponentRef
        }, s));
      }
    }, {
      key: "getNode",
      value: function () {
        return this._component;
      }
    }]), V;
  }(l.default.Component);
  return R.displayName = "AnimatedComponent(" + (t.displayName || t.name || 'Component') + ")", R;
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  p = t(r(d[4])),
  c = t(r(d[5])),
  u = t(r(d[6])),
  l = t(r(d[7])),
  f = r(d[8]),
  v = t(r(d[9])),
  h = t(r(d[10])),
  _ = t(r(d[11])),
  y = t(r(d[12])),
  k = r(d[13]),
  N = t(r(d[14]));
function P() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var A = new Map();
function C(t) {
  var n = A.get(t.viewTag);
  n && n._updateFromNative(t.props);
}
function E() {}

}
