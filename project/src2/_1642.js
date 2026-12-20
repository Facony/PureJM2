/*!
 * module 1642
 * deps: [1,459,55,2]
 */
export default function __module_1642__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var f = l ? Object.getOwnPropertyDescriptor(t, s) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, s, f) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
var l = u.StyleSheet.create({
    container: {
      paddingHorizontal: 12,
      paddingVertical: 12,
      borderRadius: 5,
      marginVertical: 5,
      flexDirection: "row",
      alignItems: "center"
    },
    message: {
      color: "#fff",
      fontWeight: "500"
    },
    iconContainer: {
      marginRight: 5
    }
  }),
  s = function (t) {
    var c = t.id,
      s = t.onClose,
      f = t.icon,
      p = t.type,
      v = void 0 === p ? "normal" : p,
      b = t.message,
      y = t.duration,
      w = void 0 === y ? 3e3 : y,
      k = t.style,
      h = t.textStyle,
      C = t.successIcon,
      O = t.dangerIcon,
      P = t.warningIcon,
      V = t.successColor,
      j = t.dangerColor,
      E = t.warningColor,
      _ = t.normalColor,
      D = t.placement,
      M = t.onPress,
      R = (0, o.useRef)(null),
      W = (0, o.useState)(new u.Animated.Value(0)),
      A = (0, n.default)(W, 1)[0];
    if ((0, o.useEffect)(function () {
      u.Animated.timing(A, {
        toValue: 1,
        useNativeDriver: !0,
        duration: 250
      }).start();
      var t = null;
      return 0 !== w && "number" == typeof w && (t = setTimeout(function () {
        u.Animated.timing(A, {
          toValue: 0,
          useNativeDriver: !0,
          duration: 250
        }).start(function () {
          return s();
        });
      }, w)), function () {
        t && clearTimeout(t);
      };
    }, []), void 0 === f) switch (v) {
      case "success":
        C && (f = C);
        break;
      case "danger":
        O && (f = O);
        break;
      case "warning":
        P && (f = P);
    }
    var I = {
        opacity: A,
        transform: [{
          translateY: A.interpolate({
            inputRange: [0, 1],
            outputRange: "bottom" === D ? [20, 0] : [0, 20]
          })
        }]
      },
      S = "";
    switch (v) {
      case "success":
        S = V || "#00C851";
        break;
      case "danger":
        S = j || "#ff4444";
        break;
      case "warning":
        S = E || "#ffbb33";
        break;
      default:
        S = _ || "#333";
    }
    var T = function () {
      return o.default.createElement(u.Animated.View, {
        ref: R,
        style: [l.container, I, {
          backgroundColor: S
        }, k]
      }, f ? o.default.createElement(u.View, {
        style: l.iconContainer
      }, f) : null, o.default.isValidElement(b) ? b : o.default.createElement(u.Text, {
        style: [l.message, h]
      }, b));
    };
    return M ? o.default.createElement(u.TouchableWithoutFeedback, {
      onPress: function () {
        return M(c);
      }
    }, T()) : T();
  };
e.default = s;
}
