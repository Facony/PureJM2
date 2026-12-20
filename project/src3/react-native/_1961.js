/*!
 * module 1961
 * deps: [1,58,456,155,156,157,159,162,69,55,2,1932,1940,1938]
 */
export default function __module_1961__(g,r,i,a,m,e,d) {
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
  p = t(r(d[8])),
  y = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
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
  S = r(d[11]),
  C = t(r(d[12])),
  I = t(r(d[13]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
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
var T = function (t) {
    return {
      type: 'material',
      size: 25,
      color: t.colors.platform.android.grey,
      name: 'search'
    };
  },
  w = function (t) {
    return {
      type: 'material',
      size: 25,
      color: t.colors.platform.android.grey,
      name: 'arrow-back'
    };
  },
  O = function (t) {
    return {
      type: 'material',
      size: 25,
      color: t.colors.platform.android.grey,
      name: 'clear'
    };
  },
  P = function (t) {
    (0, c.default)(B, t);
    var p,
      v,
      P = (p = B, v = b(), function () {
        var t,
          n = (0, s.default)(p);
        if (v) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function B(t) {
      var n;
      (0, l.default)(this, B), (n = P.call(this, t)).focus = function () {
        n.input.focus();
      }, n.blur = function () {
        n.input.blur();
      }, n.clear = function () {
        n.input.clear(), n.onChangeText(''), n.props.onClear();
      }, n.cancel = function () {
        n.blur(), n.props.onCancel();
      }, n.onFocus = function (t) {
        n.props.onFocus(t), n.setState({
          hasFocus: !0,
          isEmpty: '' === n.props.value
        });
      }, n.onBlur = function (t) {
        n.props.onBlur(t), n.setState({
          hasFocus: !1
        });
      }, n.onChangeText = function (t) {
        n.props.onChangeText(t), n.setState({
          isEmpty: '' === t
        });
      };
      var o = t.value;
      return n.state = {
        hasFocus: !1,
        isEmpty: !o || '' === o
      }, n;
    }
    return (0, u.default)(B, [{
      key: "render",
      value: function () {
        var t = this,
          l = this.props,
          u = l.theme,
          c = l.clearIcon,
          f = l.containerStyle,
          s = l.leftIconContainerStyle,
          p = l.rightIconContainerStyle,
          v = l.inputContainerStyle,
          b = l.inputStyle,
          P = l.searchIcon,
          B = l.cancelIcon,
          F = l.showLoading,
          k = l.loadingProps,
          x = (0, o.default)(l, ["theme", "clearIcon", "containerStyle", "leftIconContainerStyle", "rightIconContainerStyle", "inputContainerStyle", "inputStyle", "searchIcon", "cancelIcon", "showLoading", "loadingProps"]),
          E = this.state,
          R = E.hasFocus,
          L = E.isEmpty,
          M = k.style,
          _ = (0, o.default)(k, ["style"]);
        return y.default.createElement(h.View, {
          style: h.StyleSheet.flatten([j.container(u), f])
        }, y.default.createElement(C.default, (0, n.default)({
          testID: "searchInput",
          renderErrorMessage: !1
        }, x, {
          onFocus: this.onFocus,
          onBlur: this.onBlur,
          onChangeText: this.onChangeText,
          ref: function (n) {
            t.input = n;
          },
          containerStyle: {
            paddingHorizontal: 0
          },
          inputStyle: h.StyleSheet.flatten([j.input, b]),
          inputContainerStyle: h.StyleSheet.flatten([j.inputContainer, v]),
          leftIcon: R ? (0, S.renderNode)(I.default, B, (0, n.default)({}, w(u), {
            onPress: this.cancel
          })) : (0, S.renderNode)(I.default, P, T(u)),
          leftIconContainerStyle: h.StyleSheet.flatten([j.leftIconContainerStyle, s]),
          rightIcon: y.default.createElement(h.View, {
            style: {
              flexDirection: 'row'
            }
          }, F && y.default.createElement(h.ActivityIndicator, (0, n.default)({
            key: "loading",
            style: h.StyleSheet.flatten([{
              marginRight: 5
            }, M])
          }, _)), !L && (0, S.renderNode)(I.default, c, (0, n.default)({}, O(u), {
            key: 'cancel',
            onPress: this.clear
          }))),
          rightIconContainerStyle: h.StyleSheet.flatten([j.rightIconContainerStyle, p])
        })));
      }
    }]), B;
  }(y.Component);
P.propTypes = {
  value: p.default.string,
  clearIcon: S.nodeType,
  searchIcon: S.nodeType,
  cancelIcon: S.nodeType,
  loadingProps: p.default.object,
  showLoading: p.default.bool,
  containerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  leftIconContainerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  rightIconContainerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  inputContainerStyle: p.default.oneOfType([p.default.object, p.default.array]),
  inputStyle: p.default.oneOfType([p.default.object, p.default.array]),
  onClear: p.default.func,
  onCancel: p.default.func,
  onFocus: p.default.func,
  onBlur: p.default.func,
  onChangeText: p.default.func
}, P.defaultProps = {
  value: '',
  loadingProps: {},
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
    name: 'search'
  },
  clearIcon: {
    name: 'clear'
  },
  cancelIcon: {
    name: 'arrow-back'
  }
};
var j = {
    container: function (t) {
      return {
        backgroundColor: t.colors.white,
        paddingTop: 8,
        paddingBottom: 8
      };
    },
    input: {
      marginLeft: 24,
      marginRight: 8
    },
    inputContainer: {
      borderBottomWidth: 0,
      width: '100%'
    },
    rightIconContainerStyle: {
      marginRight: 8
    },
    leftIconContainerStyle: {
      marginLeft: 8
    }
  },
  B = P;
e.default = B;
}
