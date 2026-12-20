/*!
 * module 594
 * deps: [1,58,456,155,156,157,159,162,55,2,592,595,584]
 */
export default function __module_594__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "PureNativeButton", {
  enumerable: !0,
  get: function () {
    return y.default;
  }
}), e.BorderlessButton = e.RectButton = e.BaseButton = e.RawButton = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  p = t(r(d[7])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = S(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[8])),
  v = r(d[9]),
  h = t(r(d[10])),
  y = t(r(d[11])),
  C = r(d[12]);
function S(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (S = function (t) {
    return t ? o : n;
  })(t);
}
function A(t) {
  var n = b();
  return function () {
    var o,
      u = (0, p.default)(t);
    if (n) {
      var l = (0, p.default)(this).constructor;
      o = Reflect.construct(u, arguments, l);
    } else o = u.apply(this, arguments);
    return (0, s.default)(this, o);
  };
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = (0, h.default)(y.default, {
  shouldCancelWhenOutside: !1,
  shouldActivateOnStart: !1
});
e.RawButton = R;
var O = function (t) {
  (0, c.default)(p, t);
  var s = A(p);
  function p(t) {
    var n;
    return (0, u.default)(this, p), (n = s.call(this, t)).handleEvent = function (t) {
      var o = t.nativeEvent,
        u = o.state,
        l = o.oldState,
        c = o.pointerInside && u === C.State.ACTIVE;
      c !== n.lastActive && n.props.onActiveStateChange && n.props.onActiveStateChange(c), l === C.State.ACTIVE && u !== C.State.CANCELLED && n.lastActive && n.props.onPress && n.props.onPress(c), n.lastActive = c;
    }, n.onHandlerStateChange = function (t) {
      null == n.props.onHandlerStateChange || n.props.onHandlerStateChange(t), n.handleEvent(t);
    }, n.onGestureEvent = function (t) {
      null == n.props.onGestureEvent || n.props.onGestureEvent(t), n.handleEvent(t);
    }, n.lastActive = !1, n;
  }
  return (0, l.default)(p, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.rippleColor,
        l = (0, o.default)(t, ["rippleColor"]);
      return f.createElement(R, (0, n.default)({
        rippleColor: (0, v.processColor)(u)
      }, l, {
        onGestureEvent: this.onGestureEvent,
        onHandlerStateChange: this.onHandlerStateChange
      }));
    }
  }]), p;
}(f.Component);
e.BaseButton = O;
var B = v.Animated.createAnimatedComponent(O),
  E = v.StyleSheet.create({
    underlay: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      top: 0
    }
  }),
  P = function (t) {
    (0, c.default)(p, t);
    var s = A(p);
    function p(t) {
      var n;
      return (0, u.default)(this, p), (n = s.call(this, t)).onActiveStateChange = function (t) {
        'android' !== v.Platform.OS && n.opacity.setValue(t ? n.props.activeOpacity : 0), null == n.props.onActiveStateChange || n.props.onActiveStateChange(t);
      }, n.opacity = new v.Animated.Value(0), n;
    }
    return (0, l.default)(p, [{
      key: "render",
      value: function () {
        var t = this.props,
          u = t.children,
          l = t.style,
          c = (0, o.default)(t, ["children", "style"]),
          s = v.StyleSheet.flatten(null != l ? l : {});
        return f.createElement(O, (0, n.default)({}, c, {
          style: s,
          onActiveStateChange: this.onActiveStateChange
        }), f.createElement(v.Animated.View, {
          style: [E.underlay, {
            opacity: this.opacity,
            backgroundColor: this.props.underlayColor,
            borderRadius: s.borderRadius,
            borderTopLeftRadius: s.borderTopLeftRadius,
            borderTopRightRadius: s.borderTopRightRadius,
            borderBottomLeftRadius: s.borderBottomLeftRadius,
            borderBottomRightRadius: s.borderBottomRightRadius
          }]
        }), u);
      }
    }]), p;
  }(f.Component);
e.RectButton = P, P.defaultProps = {
  activeOpacity: .105,
  underlayColor: 'black'
};
var w = function (t) {
  (0, c.default)(p, t);
  var s = A(p);
  function p(t) {
    var n;
    return (0, u.default)(this, p), (n = s.call(this, t)).onActiveStateChange = function (t) {
      'android' !== v.Platform.OS && n.opacity.setValue(t ? n.props.activeOpacity : 1), null == n.props.onActiveStateChange || n.props.onActiveStateChange(t);
    }, n.opacity = new v.Animated.Value(1), n;
  }
  return (0, l.default)(p, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.children,
        l = t.style,
        c = (0, o.default)(t, ["children", "style"]);
      return f.createElement(B, (0, n.default)({}, c, {
        onActiveStateChange: this.onActiveStateChange,
        style: [l, 'ios' === v.Platform.OS && {
          opacity: this.opacity
        }]
      }), u);
    }
  }]), p;
}(f.Component);
e.BorderlessButton = w, w.defaultProps = {
  activeOpacity: .3,
  borderless: !0
};
}
