/*!
 * module 725
 * deps: [1,58,155,156,157,159,162,55,2,726]
 */
export default function __module_725__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = y(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[7])),
  p = r(d[8]),
  v = t(r(d[9]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (y = function (t) {
    return t ? o : n;
  })(t);
}
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var O = function (t) {
  (0, l.default)(_, t);
  var y,
    O,
    P = (y = _, O = h(), function () {
      var t,
        n = (0, s.default)(y);
      if (O) {
        var o = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function _(t) {
    var n;
    return (0, o.default)(this, _), (n = P.call(this, t)).state = {
      animColor: new p.Animated.Value(0),
      animOpacity: new p.Animated.Value(0),
      animTransform: new p.Animated.Value(0)
    }, n;
  }
  return (0, u.default)(_, [{
    key: "componentDidMount",
    value: function () {
      this.props.active && this._animate(1);
    }
  }, {
    key: "componentDidUpdate",
    value: function (t) {
      t.active !== this.props.active && this._animate(this.props.active ? 1 : 0);
    }
  }, {
    key: "_animate",
    value: function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        o = this.state,
        u = o.animColor,
        l = o.animOpacity,
        c = o.animTransform,
        s = this.props,
        f = s.animatedDuration,
        v = s.animatedFriction,
        y = s.animatedTension,
        h = {
          toValue: t,
          isInteraction: !1,
          useNativeDriver: !this._shouldAnimateColor
        },
        O = [p.Animated.timing(l, (0, n.default)({
          easing: p.Easing.linear,
          duration: f
        }, h)), p.Animated.spring(c, (0, n.default)({
          friction: v,
          tension: y
        }, h))];
      this._shouldAnimateColor && O.push(p.Animated.timing(u, (0, n.default)({
        easing: p.Easing.linear
      }, h))), p.Animated.parallel(O).start();
    }
  }, {
    key: "_shouldAnimateColor",
    get: function () {
      var t = this.props,
        n = t.color,
        o = t.inactiveColor;
      return n && o;
    }
  }, {
    key: "render",
    value: function () {
      var t = this.state,
        n = t.animColor,
        o = t.animOpacity,
        u = t.animTransform,
        l = this.props,
        c = l.active,
        s = l.activeOpacity,
        y = l.carouselRef,
        h = l.color,
        O = l.containerStyle,
        P = l.inactiveColor,
        _ = l.inactiveStyle,
        C = l.inactiveOpacity,
        R = l.inactiveScale,
        b = l.index,
        A = l.style,
        w = l.tappable,
        k = l.delayPressInDot,
        D = {
          opacity: o.interpolate({
            inputRange: [0, 1],
            outputRange: [C, 1]
          }),
          transform: [{
            scale: u.interpolate({
              inputRange: [0, 1],
              outputRange: [R, 1]
            })
          }]
        },
        j = this._shouldAnimateColor && P && h ? {
          backgroundColor: n.interpolate({
            inputRange: [0, 1],
            outputRange: [P, h]
          })
        } : {},
        M = [v.default.sliderPaginationDotContainer, O || {}],
        T = [v.default.sliderPaginationDot, A || {}, !c && _ || {}, D, j],
        I = w && (b || 0 === b) ? function () {
          try {
            var t = y && 'current' in y ? y.current : y;
            t._snapToItem(t._getPositionIndex(b));
          } catch (t) {
            console.warn("react-native-snap-carousel | Pagination: `carouselRef` has to be a Carousel ref.\n" + t);
          }
        } : void 0;
      return f.default.createElement(p.TouchableOpacity, {
        accessible: !1,
        style: M,
        activeOpacity: w ? s : 1,
        onPress: I,
        delayPressIn: k
      }, f.default.createElement(p.Animated.View, {
        style: T
      }));
    }
  }]), _;
}(f.PureComponent);
e.default = O;
}
