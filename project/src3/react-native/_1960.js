/*!
 * module 1960
 * deps: [1,58,456,155,156,157,159,162,69,55,2,1940,1938,1932]
 */
export default function __module_1960__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  y = t(r(d[8])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = T(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var f = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      f && (f.get || f.set) ? Object.defineProperty(l, c, f) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[9])),
  h = r(d[10]),
  S = t(r(d[11])),
  b = t(r(d[12])),
  C = r(d[13]);
function T(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (T = function (t) {
    return t ? o : n;
  })(t);
}
function I() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = function (t) {
    return {
      type: 'ionicon',
      size: 20,
      name: 'ios-search',
      color: t.colors.platform.ios.grey
    };
  },
  x = function (t) {
    return {
      type: 'ionicon',
      name: 'ios-close-circle',
      size: 20,
      color: t.colors.platform.ios.grey
    };
  },
  B = function (t) {
    (0, c.default)(O, t);
    var y,
      T,
      B = (y = O, T = I(), function () {
        var t,
          n = (0, s.default)(y);
        if (T) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function O(t) {
      var n;
      (0, l.default)(this, O), (n = B.call(this, t)).focus = function () {
        n.input.focus();
      }, n.blur = function () {
        n.input.blur();
      }, n.clear = function () {
        n.input.clear(), n.onChangeText(''), n.props.onClear();
      }, n.cancel = function () {
        n.onChangeText(''), n.props.showCancel && (h.UIManager.configureNextLayoutAnimation && h.LayoutAnimation.easeInEaseOut(), n.setState({
          hasFocus: !1
        })), setTimeout(function () {
          n.blur(), n.props.onCancel();
        }, 0);
      }, n.onFocus = function (t) {
        n.props.onFocus(t), h.UIManager.configureNextLayoutAnimation && h.LayoutAnimation.easeInEaseOut(), n.setState({
          hasFocus: !0,
          isEmpty: '' === n.props.value
        });
      }, n.onBlur = function (t) {
        n.props.onBlur(t), n.props.showCancel || (h.UIManager.configureNextLayoutAnimation && h.LayoutAnimation.easeInEaseOut(), n.setState({
          hasFocus: !1
        }));
      }, n.onChangeText = function (t) {
        n.props.onChangeText(t), n.setState({
          isEmpty: '' === t
        });
      };
      var o = t.value;
      return n.state = {
        hasFocus: !1,
        isEmpty: !o || '' === o,
        cancelButtonWidth: null
      }, n;
    }
    return (0, u.default)(O, [{
      key: "render",
      value: function () {
        var t = this,
          l = this.props,
          u = l.theme,
          c = l.cancelButtonProps,
          f = l.cancelButtonTitle,
          s = l.clearIcon,
          y = l.containerStyle,
          T = l.leftIconContainerStyle,
          I = l.rightIconContainerStyle,
          B = l.inputContainerStyle,
          O = l.inputStyle,
          P = l.placeholderTextColor,
          E = l.showLoading,
          j = l.loadingProps,
          L = l.searchIcon,
          D = (l.showCancel, (0, o.default)(l, ["theme", "cancelButtonProps", "cancelButtonTitle", "clearIcon", "containerStyle", "leftIconContainerStyle", "rightIconContainerStyle", "inputContainerStyle", "inputStyle", "placeholderTextColor", "showLoading", "loadingProps", "searchIcon", "showCancel"])),
          F = this.state,
          R = F.hasFocus,
          M = F.isEmpty,
          W = j.style,
          k = (0, o.default)(j, ["style"]),
          A = c.buttonStyle,
          _ = c.buttonTextStyle,
          N = c.color,
          z = c.disabled,
          V = c.buttonDisabledStyle,
          U = c.buttonDisabledTextStyle,
          H = (0, o.default)(c, ["buttonStyle", "buttonTextStyle", "color", "disabled", "buttonDisabledStyle", "buttonDisabledTextStyle"]);
        return p.default.createElement(h.View, {
          style: h.StyleSheet.flatten([w.container(u), y])
        }, p.default.createElement(S.default, (0, n.default)({
          testID: "searchInput",
          renderErrorMessage: !1
        }, D, {
          onFocus: this.onFocus,
          onBlur: this.onBlur,
          onChangeText: this.onChangeText,
          ref: function (n) {
            t.input = n;
          },
          inputStyle: h.StyleSheet.flatten([w.input, O]),
          containerStyle: {
            paddingHorizontal: 0
          },
          inputContainerStyle: h.StyleSheet.flatten([w.inputContainer(u), R && {
            marginRight: this.state.cancelButtonWidth
          }, B]),
          leftIcon: (0, C.renderNode)(b.default, L, v(u)),
          leftIconContainerStyle: h.StyleSheet.flatten([w.leftIconContainerStyle, T]),
          placeholderTextColor: P || u.colors.platform.ios.grey,
          rightIcon: p.default.createElement(h.View, {
            style: {
              flexDirection: 'row'
            }
          }, E && p.default.createElement(h.ActivityIndicator, (0, n.default)({
            key: "loading",
            style: h.StyleSheet.flatten([{
              marginRight: 5
            }, W])
          }, k)), !M && (0, C.renderNode)(b.default, s, (0, n.default)({}, x(u), {
            key: 'cancel',
            onPress: this.clear
          }))),
          rightIconContainerStyle: h.StyleSheet.flatten([w.rightIconContainerStyle, I])
        })), p.default.createElement(h.View, {
          style: h.StyleSheet.flatten([w.cancelButtonContainer, {
            opacity: null === this.state.cancelButtonWidth ? 0 : 1,
            right: R ? 0 : -this.state.cancelButtonWidth
          }]),
          onLayout: function (n) {
            return t.setState({
              cancelButtonWidth: n.nativeEvent.layout.width
            });
          }
        }, p.default.createElement(h.TouchableOpacity, (0, n.default)({
          accessibilityRole: "button",
          onPress: this.cancel,
          disabled: z
        }, H), p.default.createElement(h.View, {
          style: [A, z && V]
        }, p.default.createElement(h.Text, {
          style: [w.buttonTextStyle, N && {
            color: N
          }, _, z && (U || w.buttonTextDisabled)],
          disabled: z
        }, f)))));
      }
    }]), O;
  }(p.Component);
B.propTypes = {
  value: y.default.string,
  cancelButtonProps: y.default.object,
  cancelButtonTitle: y.default.string,
  clearIcon: C.nodeType,
  searchIcon: C.nodeType,
  loadingProps: y.default.object,
  showLoading: y.default.bool,
  onClear: y.default.func,
  onCancel: y.default.func,
  onFocus: y.default.func,
  onBlur: y.default.func,
  onChangeText: y.default.func,
  containerStyle: y.default.oneOfType([y.default.object, y.default.array]),
  leftIconContainerStyle: y.default.oneOfType([y.default.object, y.default.array]),
  rightIconContainerStyle: y.default.oneOfType([y.default.object, y.default.array]),
  inputContainerStyle: y.default.oneOfType([y.default.object, y.default.array]),
  inputStyle: y.default.oneOfType([y.default.object, y.default.array]),
  placeholderTextColor: y.default.string,
  showCancel: y.default.bool
}, B.defaultProps = {
  value: '',
  cancelButtonTitle: 'Cancel',
  loadingProps: {},
  cancelButtonProps: {},
  showLoading: !1,
  onClear: function () {
    return null;
  },
  onCancel: function () {
    return null;
  },
  onFocus: function () {
    return null;
  },
  onBlur: function () {
    return null;
  },
  onChangeText: function () {
    return null;
  },
  searchIcon: {
    name: 'ios-search'
  },
  clearIcon: {
    name: 'ios-close-circle'
  },
  showCancel: !1
};
var w = {
    container: function (t) {
      return {
        backgroundColor: t.colors.white,
        paddingBottom: 13,
        paddingTop: 13,
        flexDirection: 'row',
        overflow: 'hidden',
        alignItems: 'center'
      };
    },
    input: {
      marginLeft: 6,
      overflow: 'hidden'
    },
    inputContainer: function (t) {
      return {
        borderBottomWidth: 0,
        backgroundColor: t.colors.platform.ios.searchBg,
        borderRadius: 9,
        minHeight: 36,
        marginLeft: 8,
        marginRight: 8
      };
    },
    rightIconContainerStyle: {
      marginRight: 8
    },
    leftIconContainerStyle: {
      marginLeft: 8
    },
    buttonTextStyle: {
      color: '#007aff',
      textAlign: 'center',
      padding: 8,
      fontSize: 18
    },
    buttonTextDisabled: {
      color: '#cdcdcd'
    },
    cancelButtonContainer: {
      position: 'absolute'
    }
  },
  O = B;
e.default = O;
}
