/*!
 * module 1962
 * deps: [1,58,456,155,156,157,159,162,55,69,2,1932,1940,1938]
 */
export default function __module_1962__(g,r,i,a,m,e,d) {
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
  p = t(r(d[9])),
  h = r(d[10]),
  C = r(d[11]),
  S = t(r(d[12])),
  b = t(r(d[13]));
function T() {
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
      type: 'material',
      size: 18,
      name: 'search',
      color: t.colors.grey3
    };
  },
  I = function (t) {
    return {
      type: 'material',
      size: 18,
      name: 'clear',
      color: t.colors.grey3
    };
  },
  x = function (t) {
    (0, c.default)(E, t);
    var p,
      x,
      L = (p = E, x = T(), function () {
        var t,
          n = (0, s.default)(p);
        if (x) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function E(t) {
      var n;
      (0, l.default)(this, E), (n = L.call(this, t)).focus = function () {
        n.input.focus();
      }, n.blur = function () {
        n.input.blur();
      }, n.clear = function () {
        n.input.clear(), n.onChangeText(''), n.props.onClear();
      }, n.onFocus = function (t) {
        n.props.onFocus(t), n.setState({
          isEmpty: '' === n.props.value
        });
      }, n.onBlur = function (t) {
        n.props.onBlur(t);
      }, n.onChangeText = function (t) {
        n.props.onChangeText(t), n.setState({
          isEmpty: '' === t
        });
      };
      var o = t.value;
      return n.state = {
        isEmpty: !o || '' === o
      }, n;
    }
    return (0, u.default)(E, [{
      key: "render",
      value: function () {
        var t = this,
          l = this.props,
          u = l.theme,
          c = (0, o.default)(l, ["theme"]),
          f = c.lightTheme,
          s = c.round,
          p = c.clearIcon,
          T = void 0 === p ? I(u) : p,
          x = c.containerStyle,
          L = c.searchIcon,
          E = void 0 === L ? v(u) : L,
          R = c.leftIconContainerStyle,
          j = c.rightIconContainerStyle,
          w = c.inputContainerStyle,
          P = c.inputStyle,
          k = c.showLoading,
          O = c.loadingProps,
          F = c.placeholderTextColor,
          _ = void 0 === F ? u.colors.grey3 : F,
          z = (0, o.default)(c, ["lightTheme", "round", "clearIcon", "containerStyle", "searchIcon", "leftIconContainerStyle", "rightIconContainerStyle", "inputContainerStyle", "inputStyle", "showLoading", "loadingProps", "placeholderTextColor"]),
          W = this.state.isEmpty,
          D = O.style,
          H = (0, o.default)(O, ["style"]);
        return y.default.createElement(h.View, {
          style: h.StyleSheet.flatten([B.container(u), f && B.containerLight(u), x])
        }, y.default.createElement(S.default, (0, n.default)({
          testID: "searchInput",
          renderErrorMessage: !1
        }, z, {
          onFocus: this.onFocus,
          onBlur: this.onBlur,
          onChangeText: this.onChangeText,
          ref: function (n) {
            t.input = n;
          },
          placeholderTextColor: _,
          inputStyle: h.StyleSheet.flatten([B.inputStyle(u), P]),
          inputContainerStyle: h.StyleSheet.flatten([B.inputContentContainer(u), f && B.inputContentContainerLight(u), s && B.round, w]),
          containerStyle: B.inputContainer,
          leftIcon: (0, C.renderNode)(b.default, E, v(u)),
          leftIconContainerStyle: h.StyleSheet.flatten([B.leftIconContainerStyle, R]),
          rightIcon: y.default.createElement(h.View, {
            style: {
              flexDirection: 'row'
            }
          }, k && y.default.createElement(h.ActivityIndicator, (0, n.default)({
            key: "loading",
            style: h.StyleSheet.flatten([{
              marginRight: 5
            }, D])
          }, H)), !W && (0, C.renderNode)(b.default, T, (0, n.default)({}, I(u), {
            key: 'cancel',
            onPress: this.clear
          }))),
          rightIconContainerStyle: h.StyleSheet.flatten([B.rightIconContainerStyle, j])
        })));
      }
    }]), E;
  }(y.default.Component);
x.propTypes = {
  value: p.default.string,
  clearIcon: C.nodeType,
  searchIcon: C.nodeType,
  loadingProps: p.default.object,
  showLoading: p.default.bool,
  containerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  leftIconContainerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  rightIconContainerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  inputContainerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  inputStyle: p.default.oneOfType([p.default.object, p.default.array]),
  onClear: p.default.func,
  onFocus: p.default.func,
  onBlur: p.default.func,
  onChangeText: p.default.func,
  placeholderTextColor: p.default.string,
  lightTheme: p.default.bool,
  round: p.default.bool,
  theme: p.default.object
}, x.defaultProps = {
  value: '',
  loadingProps: {},
  showLoading: !1,
  lightTheme: !1,
  round: !1,
  onClear: function () {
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
  }
};
var B = {
    container: function (t) {
      return {
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderBottomColor: '#000',
        borderTopColor: '#000',
        padding: 8,
        backgroundColor: t.colors.grey0
      };
    },
    rightIconContainerStyle: {
      marginRight: 8
    },
    leftIconContainerStyle: {
      marginLeft: 8
    },
    containerLight: function (t) {
      return {
        borderTopColor: '#e1e1e1',
        borderBottomColor: '#e1e1e1',
        backgroundColor: t.colors.grey5
      };
    },
    inputContainer: {
      paddingHorizontal: 0
    },
    inputStyle: function (t) {
      return {
        color: t.colors.grey3,
        marginLeft: 10
      };
    },
    inputContentContainer: function (t) {
      return {
        borderBottomWidth: 0,
        borderRadius: 3,
        overflow: 'hidden',
        minHeight: 30,
        backgroundColor: t.colors.searchBg
      };
    },
    inputContentContainerLight: function (t) {
      return {
        backgroundColor: t.colors.grey4
      };
    },
    round: {
      borderRadius: 15
    }
  },
  L = x;
e.default = L;
}
