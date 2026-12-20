/*!
 * module 1940
 * deps: [1,456,155,156,161,157,159,162,58,55,69,2,1932,1922,1938]
 */
export default function __module_1940__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Input = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  y = t(r(d[8])),
  p = t(r(d[9])),
  h = t(r(d[10])),
  b = r(d[11]),
  S = r(d[12]),
  I = r(d[13]),
  v = t(r(d[14]));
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
var T = function (t, n, l) {
    return (0, S.renderNode)(b.Text, t, (0, y.default)({}, n, {
      style: b.StyleSheet.flatten([l, n && n.style])
    }));
  },
  j = function (t) {
    (0, f.default)(E, t);
    var h,
      I,
      j = (h = E, I = C(), function () {
        var t,
          n = (0, s.default)(h);
        if (I) {
          var l = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, l);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function E() {
      var t;
      (0, l.default)(this, E);
      for (var n = arguments.length, o = new Array(n), f = 0; f < n; f++) o[f] = arguments[f];
      return (t = j.call.apply(j, [this].concat(o))).shakeAnimationValue = new b.Animated.Value(0), t.shake = function () {
        var n = (0, u.default)(t).shakeAnimationValue;
        n.setValue(0), b.Animated.timing(n, {
          duration: 375,
          toValue: 3,
          ease: b.Easing.bounce,
          useNativeDriver: !0
        }).start();
      }, t;
    }
    return (0, o.default)(E, [{
      key: "focus",
      value: function () {
        this.input.focus();
      }
    }, {
      key: "blur",
      value: function () {
        this.input.blur();
      }
    }, {
      key: "clear",
      value: function () {
        this.input.clear();
      }
    }, {
      key: "isFocused",
      value: function () {
        return this.input.isFocused();
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        this.input.setNativeProps(t);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          l = this.props,
          o = l.containerStyle,
          u = l.disabled,
          f = l.disabledInputStyle,
          c = l.inputContainerStyle,
          s = l.leftIcon,
          h = l.leftIconContainerStyle,
          I = l.rightIcon,
          C = l.rightIconContainerStyle,
          j = l.InputComponent,
          E = l.inputStyle,
          k = l.errorProps,
          V = l.errorStyle,
          O = l.errorMessage,
          w = l.label,
          R = l.labelStyle,
          x = l.labelProps,
          A = l.theme,
          M = l.renderErrorMessage,
          _ = l.style,
          N = (0, n.default)(l, ["containerStyle", "disabled", "disabledInputStyle", "inputContainerStyle", "leftIcon", "leftIconContainerStyle", "rightIcon", "rightIconContainerStyle", "InputComponent", "inputStyle", "errorProps", "errorStyle", "errorMessage", "label", "labelStyle", "labelProps", "theme", "renderErrorMessage", "style"]),
          z = this.shakeAnimationValue.interpolate({
            inputRange: [0, .5, 1, 1.5, 2, 2.5, 3],
            outputRange: [0, -15, 0, 15, 0, -15, 0]
          }),
          B = !M && !O;
        return p.default.createElement(b.View, {
          style: b.StyleSheet.flatten([P.container, o])
        }, T(w, (0, y.default)({
          style: R
        }, x), P.label(A)), p.default.createElement(b.Animated.View, {
          style: b.StyleSheet.flatten([P.inputContainer(A), c, {
            transform: [{
              translateX: z
            }]
          }])
        }, s && p.default.createElement(b.View, {
          style: b.StyleSheet.flatten([P.iconContainer, h])
        }, (0, S.renderNode)(v.default, s)), p.default.createElement(j, (0, y.default)({
          testID: "RNE__Input__text-input",
          underlineColorAndroid: "transparent",
          editable: !u,
          ref: function (n) {
            t.input = n;
          },
          style: b.StyleSheet.flatten([P.input(A), E, u && P.disabledInput, u && f, _]),
          placeholderTextColor: A.colors.grey3
        }, (0, S.patchWebProps)(N))), I && p.default.createElement(b.View, {
          style: b.StyleSheet.flatten([P.iconContainer, C])
        }, (0, S.renderNode)(v.default, I))), p.default.createElement(b.Text, (0, y.default)({}, k, {
          style: b.StyleSheet.flatten([P.error(A), V && V, B && {
            height: 0,
            margin: 0,
            padding: 0
          }])
        }), O));
      }
    }]), E;
  }(p.default.Component);
e.Input = j, j.propTypes = {
  containerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  disabled: h.default.bool,
  disabledInputStyle: h.default.oneOfType([h.default.object, h.default.array]),
  inputContainerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  leftIcon: S.nodeType,
  leftIconContainerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  rightIcon: S.nodeType,
  rightIconContainerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  inputStyle: h.default.oneOfType([h.default.object, h.default.array]),
  InputComponent: h.default.elementType,
  errorProps: h.default.object,
  errorStyle: h.default.oneOfType([h.default.object, h.default.array]),
  errorMessage: h.default.string,
  label: h.default.node,
  labelStyle: h.default.oneOfType([h.default.object, h.default.array]),
  labelProps: h.default.object,
  theme: h.default.object,
  renderErrorMessage: h.default.bool
}, j.defaultProps = {
  InputComponent: b.TextInput,
  renderErrorMessage: !0
};
var P = {
    container: {
      width: '100%',
      paddingHorizontal: 10
    },
    disabledInput: {
      opacity: .5
    },
    inputContainer: function (t) {
      return {
        flexDirection: 'row',
        borderBottomWidth: 1,
        alignItems: 'center',
        borderColor: t.colors.grey3
      };
    },
    iconContainer: {
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      paddingRight: 4,
      marginVertical: 4
    },
    input: function (t) {
      return {
        alignSelf: 'center',
        color: t.colors.black,
        fontSize: 18,
        flex: 1,
        minHeight: 40
      };
    },
    error: function (t) {
      return {
        margin: 5,
        fontSize: 12,
        color: t.colors.error
      };
    },
    label: function (t) {
      return (0, y.default)({
        fontSize: 16,
        color: t.colors.grey3
      }, b.Platform.select({
        android: (0, y.default)({}, I.fonts.android.bold),
        default: {
          fontWeight: 'bold'
        }
      }));
    }
  },
  E = (0, I.withTheme)(j, 'Input');
e.default = E;
}
