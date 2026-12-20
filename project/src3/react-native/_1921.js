/*!
 * module 1921
 * deps: [1,58,456,155,156,157,159,162,69,55,2,623,1922,1932,1938]
 */
export default function __module_1921__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Button = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  y = t(r(d[8])),
  p = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = T(o);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var f = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, c, f) : l[c] = t[c];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[9])),
  b = r(d[10]),
  h = t(r(d[11])),
  S = r(d[12]),
  P = r(d[13]),
  v = t(r(d[14]));
function T(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (T = function (t) {
    return t ? n : o;
  })(t);
}
function w() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var O = function (t, o) {
    return {
      color: 'solid' === t ? 'white' : o.colors.primary,
      size: 'small'
    };
  },
  C = function (t) {
    (0, c.default)(C, t);
    var y,
      S,
      T = (y = C, S = w(), function () {
        var t,
          o = (0, s.default)(y);
        if (S) {
          var n = (0, s.default)(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function C() {
      var t;
      (0, l.default)(this, C);
      for (var o = arguments.length, n = new Array(o), u = 0; u < o; u++) n[u] = arguments[u];
      return (t = T.call.apply(T, [this].concat(n))).handleOnPress = function () {
        var o = t.props,
          n = o.loading,
          l = o.onPress;
        n || l();
      }, t;
    }
    return (0, u.default)(C, [{
      key: "componentDidMount",
      value: function () {
        var t = this.props,
          o = t.linearGradientProps,
          n = t.ViewComponent;
        !o || g.Expo || n || console.error("You need to pass a ViewComponent to use linearGradientProps !\nExample: ViewComponent={require('react-native-linear-gradient')}");
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          l = t.TouchableComponent,
          u = t.containerStyle,
          c = (t.onPress, t.buttonStyle),
          f = t.type,
          s = t.loading,
          y = t.loadingStyle,
          S = t.loadingProps,
          T = t.title,
          w = t.titleProps,
          C = t.titleStyle,
          R = t.icon,
          k = t.iconContainerStyle,
          V = t.iconRight,
          E = t.disabled,
          x = t.disabledStyle,
          z = t.disabledTitleStyle,
          B = t.raised,
          G = t.linearGradientProps,
          M = t.ViewComponent,
          _ = void 0 === M ? !E && G && g.Expo ? g.Expo.LinearGradient : b.View : M,
          W = t.theme,
          D = (0, n.default)(t, ["TouchableComponent", "containerStyle", "onPress", "buttonStyle", "type", "loading", "loadingStyle", "loadingProps", "title", "titleProps", "titleStyle", "icon", "iconContainerStyle", "iconRight", "disabled", "disabledStyle", "disabledTitleStyle", "raised", "linearGradientProps", "ViewComponent", "theme"]),
          N = b.StyleSheet.flatten([j.title(f, W), C, E && j.disabledTitle(W), E && z]),
          A = 'android' === b.Platform.OS && b.Platform.Version >= 21 ? b.TouchableNativeFeedback.Ripple((0, h.default)(N.color).alpha(.32).rgb().string(), !1) : void 0,
          F = (0, o.default)({}, O(f, W), S),
          I = {
            disabled: !!E,
            busy: !!s
          };
        return p.default.createElement(b.View, {
          style: b.StyleSheet.flatten([j.container, {
            borderRadius: c.borderRadius || j.container.borderRadius
          }, u, B && !E && j.raised(f)])
        }, p.default.createElement(l, (0, o.default)({
          onPress: this.handleOnPress,
          delayPressIn: 0,
          activeOpacity: .3,
          accessibilityRole: "button",
          accessibilityState: I,
          disabled: E,
          background: A
        }, D), p.default.createElement(_, (0, o.default)({}, G, {
          style: b.StyleSheet.flatten([j.button(f, W), c, E && j.disabled(f, W), E && x])
        }), s && p.default.createElement(b.ActivityIndicator, (0, o.default)({
          style: b.StyleSheet.flatten([j.loading, y]),
          color: F.color,
          size: F.size
        }, F)), !s && R && !V && (0, P.renderNode)(v.default, R, {
          containerStyle: b.StyleSheet.flatten([j.iconContainer, k])
        }), !s && !!T && p.default.createElement(b.Text, (0, o.default)({
          style: N
        }, w), T), !s && R && V && (0, P.renderNode)(v.default, R, {
          containerStyle: b.StyleSheet.flatten([j.iconContainer, k])
        }))));
      }
    }]), C;
  }(p.Component);
e.Button = C, C.propTypes = {
  title: y.default.string,
  titleStyle: y.default.oneOfType([y.default.object, y.default.array]),
  titleProps: y.default.object,
  buttonStyle: y.default.oneOfType([y.default.object, y.default.array]),
  type: y.default.oneOf(['solid', 'clear', 'outline']),
  loading: y.default.bool,
  loadingStyle: y.default.oneOfType([y.default.object, y.default.array]),
  loadingProps: y.default.object,
  onPress: y.default.func,
  containerStyle: y.default.oneOfType([y.default.object, y.default.array]),
  icon: P.nodeType,
  iconContainerStyle: y.default.oneOfType([y.default.object, y.default.array]),
  iconRight: y.default.bool,
  linearGradientProps: y.default.object,
  TouchableComponent: y.default.elementType,
  ViewComponent: y.default.elementType,
  disabled: y.default.bool,
  disabledStyle: y.default.oneOfType([y.default.object, y.default.array]),
  disabledTitleStyle: y.default.oneOfType([y.default.object, y.default.array]),
  raised: y.default.bool,
  theme: y.default.object
}, C.defaultProps = {
  title: '',
  iconRight: !1,
  TouchableComponent: b.Platform.select({
    android: b.TouchableNativeFeedback,
    default: b.TouchableOpacity
  }),
  onPress: function () {
    return console.log('Please attach a method to this component');
  },
  type: 'solid',
  buttonStyle: {
    borderRadius: 3
  },
  disabled: !1,
  raised: !1,
  loading: !1
};
var j = {
    button: function (t, o) {
      return {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 3,
        backgroundColor: 'solid' === t ? o.colors.primary : 'transparent',
        padding: 8,
        borderWidth: 'outline' === t ? b.StyleSheet.hairlineWidth : 0,
        borderColor: o.colors.primary
      };
    },
    container: {
      overflow: 'hidden',
      borderRadius: 3
    },
    disabled: function (t, n) {
      return (0, o.default)({}, (0, P.conditionalStyle)('solid' === t, {
        backgroundColor: n.colors.disabled
      }), (0, P.conditionalStyle)('outline' === t, {
        borderColor: (0, P.color)(n.colors.disabled).darken(.3).string()
      }));
    },
    disabledTitle: function (t) {
      return {
        color: (0, P.color)(t.colors.disabled).darken(.3).string()
      };
    },
    title: function (t, n) {
      return (0, o.default)({
        color: 'solid' === t ? 'white' : n.colors.primary,
        fontSize: 16,
        textAlign: 'center',
        paddingTop: 2,
        paddingBottom: 1
      }, b.Platform.select({
        android: {
          fontFamily: 'sans-serif-medium'
        },
        default: {
          fontSize: 18
        }
      }));
    },
    iconContainer: {
      marginHorizontal: 5
    },
    raised: function (t) {
      return 'clear' !== t && (0, o.default)({
        backgroundColor: '#fff',
        overflow: 'visible'
      }, b.Platform.select({
        android: {
          elevation: 4
        },
        default: {
          shadowColor: 'rgba(0,0,0, .4)',
          shadowOffset: {
            height: 1,
            width: 1
          },
          shadowOpacity: 1,
          shadowRadius: 1
        }
      }));
    },
    loading: {
      marginVertical: 2
    }
  },
  R = (0, S.withTheme)(C, 'Button');
e.default = R;
}
