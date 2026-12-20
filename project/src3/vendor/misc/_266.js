/*!
 * module 266
 * deps: [12,25,26,36,38,35,238,253,55,3,267]
 */
export default function __module_266__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  l = r(d[3]),
  c = r(d[4]),
  s = r(d[5]);
function p() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var u = r(d[6]).AnimatedEvent,
  _ = r(d[7]),
  v = r(d[8]),
  f = r(d[9]),
  h = r(d[10]);
m.exports = function (N) {
  f('function' != typeof N || N.prototype && N.prototype.isReactComponent, "`createAnimatedComponent` does not support stateless functional components; use a class component instead.");
  var y = function (f) {
    l(k, f);
    var y,
      R,
      A = (y = k, R = p(), function () {
        var t,
          n = s(y);
        if (R) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function k() {
      var t;
      n(this, k);
      for (var o = arguments.length, l = new Array(o), c = 0; c < o; c++) l[c] = arguments[c];
      return (t = A.call.apply(A, [this].concat(l)))._invokeAnimatedPropsCallbackOnMount = !1, t._eventDetachers = [], t._animatedPropsCallback = function () {
        var n, o, l, c, s, p;
        if (null == t._component) t._invokeAnimatedPropsCallbackOnMount = !0;else if ('function' != typeof t._component.setNativeProps || null != (null == (n = t._component._internalInstanceHandle) ? void 0 : null == (o = n.stateNode) ? void 0 : o.canonical) || null != t._component.getNativeScrollRef && null != t._component.getNativeScrollRef() && null != (null == (l = t._component.getNativeScrollRef()._internalInstanceHandle) ? void 0 : null == (c = l.stateNode) ? void 0 : c.canonical) || null != t._component.getScrollResponder && null != t._component.getScrollResponder().getNativeScrollRef && null != t._component.getScrollResponder().getNativeScrollRef() && null != (null == (s = t._component.getScrollResponder().getNativeScrollRef()._internalInstanceHandle) ? void 0 : null == (p = s.stateNode) ? void 0 : p.canonical)) t.forceUpdate();else {
          if (t._propsAnimated.__isNative) throw new Error("Attempting to run JS driven animation on animated node that has been moved to \"native\" earlier by starting an animation with `useNativeDriver: true`");
          t._component.setNativeProps(t._propsAnimated.__getAnimatedValue());
        }
      }, t._setComponentRef = h({
        getForwardedRef: function () {
          return t.props.forwardedRef;
        },
        setLocalRef: function (n) {
          t._prevComponent = t._component, t._component = n, null != n && null == n.getNode && (n.getNode = function () {
            var t;
            return console.warn("%s: Calling `getNode()` on the ref of an Animated component is no longer necessary. You can now directly use the ref instead. This method will be removed in a future release.", null != (t = n.constructor.name) ? t : '<<anonymous>>'), n;
          });
        }
      }), t;
    }
    return o(k, [{
      key: "_attachNativeEvents",
      value: function () {
        var t,
          n = this,
          o = null != (t = this._component) && t.getScrollableNode ? this._component.getScrollableNode() : this._component,
          l = function (t) {
            var l = n.props[t];
            l instanceof u && l.__isNative && (l.__attach(o, t), n._eventDetachers.push(function () {
              return l.__detach(o, t);
            }));
          };
        for (var c in this.props) l(c);
      }
    }, {
      key: "_detachNativeEvents",
      value: function () {
        this._eventDetachers.forEach(function (t) {
          return t();
        }), this._eventDetachers = [];
      }
    }, {
      key: "_attachProps",
      value: function (t) {
        var n = this._propsAnimated;
        this._propsAnimated = new _(t, this._animatedPropsCallback), n && (n.__restoreDefaultValues(), n.__detach());
      }
    }, {
      key: "render",
      value: function () {
        var n = this._propsAnimated.__getValue();
        return v.createElement(N, t({}, n, {
          ref: this._setComponentRef,
          collapsable: !this._propsAnimated.__isNative && n.collapsable
        }));
      }
    }, {
      key: "UNSAFE_componentWillMount",
      value: function () {
        this._attachProps(this.props);
      }
    }, {
      key: "componentDidMount",
      value: function () {
        this._invokeAnimatedPropsCallbackOnMount && (this._invokeAnimatedPropsCallbackOnMount = !1, this._animatedPropsCallback()), this._propsAnimated.setNativeView(this._component), this._attachNativeEvents();
      }
    }, {
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        this._attachProps(t);
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        this._component !== this._prevComponent && this._propsAnimated.setNativeView(this._component), this._component === this._prevComponent && t === this.props || (this._detachNativeEvents(), this._attachNativeEvents());
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this._propsAnimated && this._propsAnimated.__detach(), this._detachNativeEvents();
      }
    }]), k;
  }(v.Component);
  return v.forwardRef(function (n, o) {
    return v.createElement(y, t({}, n, null == o ? null : {
      forwardedRef: o
    }));
  });
};
}
