/*!
 * module 588
 * deps: [1,448,155,156,157,159,162,481,58,55,2,589,590,584]
 */
export default function __module_588__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = t.name,
    o = t.allowedProps,
    h = void 0 === o ? [] : o,
    w = t.config,
    S = void 0 === w ? {} : w,
    N = t.transformProps,
    R = t.customNativeProps,
    b = void 0 === R ? [] : R,
    D = function (t) {
      (0, f.default)(D, t);
      var o,
        w,
        R = (o = D, w = C(), function () {
          var t,
            n = (0, p.default)(o);
          if (w) {
            var u = (0, p.default)(this).constructor;
            t = Reflect.construct(n, arguments, u);
          } else t = n.apply(this, arguments);
          return (0, c.default)(this, t);
        });
      function D(t) {
        var o;
        if ((0, l.default)(this, D), (o = R.call(this, t)).updateEnqueued = null, o.onGestureHandlerEvent = function (t) {
          t.nativeEvent.handlerTag === o.handlerTag ? null == o.props.onGestureEvent || o.props.onGestureEvent(t) : null == o.props.onGestureHandlerEvent || o.props.onGestureHandlerEvent(t);
        }, o.onGestureHandlerStateChange = function (t) {
          if (t.nativeEvent.handlerTag === o.handlerTag) {
            null == o.props.onHandlerStateChange || o.props.onHandlerStateChange(t);
            var n = t.nativeEvent.state,
              u = J[n],
              l = u && o.props[u];
            l && 'function' == typeof l && l(t);
          } else null == o.props.onGestureHandlerStateChange || o.props.onGestureHandlerStateChange(t);
        }, o.refHandler = function (t) {
          o.viewNode = t;
          var n = y.Children.only(o.props.children),
            u = n.ref;
          null !== u && ('function' == typeof u ? u(t) : u.current = t);
        }, o.createGestureHandler = function (t) {
          o.config = t, G.default.createGestureHandler(n, o.handlerTag, t);
        }, o.attachGestureHandler = function (t) {
          o.viewTag = t, 'web' === E.Platform.OS ? G.default.attachGestureHandler(o.handlerTag, t, o.propsRef) : G.default.attachGestureHandler(o.handlerTag, t);
        }, o.updateGestureHandler = function (t) {
          o.config = t, G.default.updateGestureHandler(o.handlerTag, t);
        }, o.handlerTag = _++, o.config = {}, o.propsRef = y.createRef(), t.id) {
          if (void 0 !== j[t.id]) throw new Error("Handler with ID \"" + t.id + "\" already registered");
          j[t.id] = o.handlerTag;
        }
        return o;
      }
      return (0, s.default)(D, [{
        key: "componentDidMount",
        value: function () {
          var t = this,
            n = this.props;
          B(n) && (this.updateEnqueued = setImmediate(function () {
            t.updateEnqueued = null, t.update();
          })), this.createGestureHandler(k(N ? N(this.props) : this.props, [].concat((0, u.default)(h), (0, u.default)(b)), S)), this.attachGestureHandler(T(this.viewNode));
        }
      }, {
        key: "componentDidUpdate",
        value: function () {
          var t = T(this.viewNode);
          this.viewTag !== t && this.attachGestureHandler(t), this.update();
        }
      }, {
        key: "componentWillUnmount",
        value: function () {
          G.default.dropGestureHandler(this.handlerTag), this.updateEnqueued && clearImmediate(this.updateEnqueued);
          var t = this.props.id;
          t && delete j[t];
        }
      }, {
        key: "update",
        value: function () {
          var t = k(N ? N(this.props) : this.props, [].concat((0, u.default)(h), (0, u.default)(b)), S);
          (0, H.default)(this.config, t) || this.updateGestureHandler(t);
        }
      }, {
        key: "setNativeProps",
        value: function (t) {
          var n = (0, v.default)({}, this.props, t),
            o = k(N ? N(n) : n, [].concat((0, u.default)(h), (0, u.default)(b)), S);
          this.updateGestureHandler(o);
        }
      }, {
        key: "render",
        value: function () {
          var t = this.onGestureHandlerEvent,
            n = this.props,
            o = n.onGestureEvent,
            u = n.onGestureHandlerEvent;
          if (o && 'function' != typeof o) {
            if (u) throw new Error('Nesting touch handlers with native animated driver is not supported yet');
            t = o;
          } else if (u && 'function' != typeof u) throw new Error('Nesting touch handlers with native animated driver is not supported yet');
          var l = this.onGestureHandlerStateChange,
            s = this.props,
            f = s.onHandlerStateChange,
            c = s.onGestureHandlerStateChange;
          if (f && 'function' != typeof f) {
            if (c) throw new Error('Nesting touch handlers with native animated driver is not supported yet');
            l = f;
          } else if (c && 'function' != typeof c) throw new Error('Nesting touch handlers with native animated driver is not supported yet');
          var p = {
            onGestureHandlerEvent: t,
            onGestureHandlerStateChange: l
          };
          this.propsRef.current = p;
          var h = y.Children.only(this.props.children),
            H = h.props.children;
          return E.Touchable.TOUCH_TARGET_DEBUG && h.type && ('RNGestureHandlerButton' === h.type || 'View' === h.type.name || 'View' === h.type.displayName) && (H = y.Children.toArray(H)).push(E.Touchable.renderDebugView({
            color: 'mediumspringgreen',
            hitSlop: h.props.hitSlop
          })), y.cloneElement(h, (0, v.default)({
            ref: this.refHandler,
            collapsable: !1
          }, p), H);
        }
      }]), D;
    }(y.Component);
  return D.displayName = n, D;
};
var n,
  o,
  u = t(r(d[1])),
  l = t(r(d[2])),
  s = t(r(d[3])),
  f = t(r(d[4])),
  c = t(r(d[5])),
  p = t(r(d[6])),
  h = t(r(d[7])),
  v = t(r(d[8])),
  y = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = S(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var f = l ? Object.getOwnPropertyDescriptor(t, s) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, s, f) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[9])),
  E = r(d[10]),
  H = t(r(d[11])),
  G = t(r(d[12])),
  w = r(d[13]);
function S(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (S = function (t) {
    return t ? o : n;
  })(t);
}
function C() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function T(t) {
  return 'web' === E.Platform.OS ? t : (0, E.findNodeHandle)(t);
}
var N = E.NativeModules.UIManager,
  R = void 0 === N ? {} : N,
  b = {
    onGestureHandlerEvent: {
      registrationName: 'onGestureHandlerEvent'
    },
    onGestureHandlerStateChange: {
      registrationName: 'onGestureHandlerStateChange'
    }
  };
R.genericDirectEventTypes = (0, v.default)({}, R.genericDirectEventTypes, b);
var D = null != (n = null == R.getViewManagerConfig ? void 0 : R.getViewManagerConfig('getConstants')) ? n : null == R.getConstants ? void 0 : R.getConstants();
D && (D.genericDirectEventTypes = (0, v.default)({}, D.genericDirectEventTypes, b));
var O = R.setJSResponder,
  P = void 0 === O ? function () {} : O,
  A = R.clearJSResponder,
  M = void 0 === A ? function () {} : A;
R.setJSResponder = function (t, n) {
  G.default.handleSetJSResponder(t, n), P(t, n);
}, R.clearJSResponder = function () {
  G.default.handleClearJSResponder(), M();
};
var _ = 1,
  j = {};
function k(t, n) {
  var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    u = (0, v.default)({}, o);
  return n.forEach(function (n) {
    var o,
      l,
      s = t[n];
    if (l = n, !(void 0 === (o = s) || o === Object(o) && '__isNative' in o || 'onHandlerStateChange' === l || 'onGestureEvent' === l)) {
      var f = t[n];
      'simultaneousHandlers' === n || 'waitFor' === n ? f = I(t[n]) : 'hitSlop' === n && 'object' != typeof f && (f = {
        top: f,
        left: f,
        bottom: f,
        right: f
      }), u[n] = f;
    }
  }), u;
}
function I(t) {
  return Array.isArray(t) || (t = [t]), 'web' === E.Platform.OS ? t.map(function (t) {
    return t.current;
  }).filter(function (t) {
    return t;
  }) : t.map(function (t) {
    var n;
    return j[t] || (null == (n = t.current) ? void 0 : n.handlerTag) || -1;
  }).filter(function (t) {
    return t > 0;
  });
}
function B(t) {
  var n = function (t) {
    return Array.isArray(t) ? t.some(function (t) {
      return t && null === t.current;
    }) : t && null === t.current;
  };
  return n(t.simultaneousHandlers) || n(t.waitFor);
}
var J = (o = {}, (0, h.default)(o, w.State.UNDETERMINED, void 0), (0, h.default)(o, w.State.BEGAN, 'onBegan'), (0, h.default)(o, w.State.FAILED, 'onFailed'), (0, h.default)(o, w.State.CANCELLED, 'onCancelled'), (0, h.default)(o, w.State.ACTIVE, 'onActivated'), (0, h.default)(o, w.State.END, 'onEnded'), o);
}
