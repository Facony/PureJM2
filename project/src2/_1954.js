/*!
 * module 1954
 * deps: [1,58,448,456,55,69,2,1922,1932,1946]
 */
export default function __module_1954__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.ButtonGroup = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  f = r(d[6]),
  y = r(d[7]),
  s = r(d[8]),
  b = t(r(d[9])),
  S = function (t) {
    var c = t.theme,
      y = (0, n.default)(t, ["theme"]),
      s = y.Component,
      S = y.buttons,
      T = y.onPress,
      h = y.selectedIndex,
      x = y.selectedIndexes,
      C = y.selectMultiple,
      O = y.containerStyle,
      v = y.innerBorderStyle,
      j = y.buttonStyle,
      w = y.buttonContainerStyle,
      I = y.textStyle,
      B = y.selectedTextStyle,
      P = y.selectedButtonStyle,
      U = y.underlayColor,
      k = void 0 === U ? c.colors.primary : U,
      E = y.activeOpacity,
      G = y.onHideUnderlay,
      H = y.onShowUnderlay,
      M = y.setOpacityTo,
      D = y.disabled,
      V = y.disabledStyle,
      W = y.disabledTextStyle,
      _ = y.disabledSelectedStyle,
      z = y.disabledSelectedTextStyle,
      R = y.vertical,
      A = (0, n.default)(y, ["Component", "buttons", "onPress", "selectedIndex", "selectedIndexes", "selectMultiple", "containerStyle", "innerBorderStyle", "buttonStyle", "buttonContainerStyle", "textStyle", "selectedTextStyle", "selectedButtonStyle", "underlayColor", "activeOpacity", "onHideUnderlay", "onShowUnderlay", "setOpacityTo", "disabled", "disabledStyle", "disabledTextStyle", "disabledSelectedStyle", "disabledSelectedTextStyle", "vertical"]),
      F = 1;
    return v && Object.prototype.hasOwnProperty.call(v, 'width') && (F = v.width), u.default.createElement(f.View, (0, l.default)({}, A, {
      style: f.StyleSheet.flatten([p.container, R && p.verticalContainer, O && O])
    }), S.map(function (t, l) {
      var n = h === l || x.includes(l),
        y = !0 === D || Array.isArray(D) && D.includes(l);
      return u.default.createElement(f.View, {
        key: l,
        style: f.StyleSheet.flatten([p.button, R && p.verticalComponent, l !== S.length - 1 && (R ? {
          borderBottomWidth: F,
          borderBottomColor: v && v.color || c.colors.grey4
        } : {
          borderRightWidth: F,
          borderRightColor: v && v.color || c.colors.grey4
        }), w])
      }, u.default.createElement(s, {
        testID: "buttonGroupItem",
        activeOpacity: E,
        setOpacityTo: M,
        onHideUnderlay: G,
        onShowUnderlay: H,
        underlayColor: k,
        disabled: y,
        onPress: function () {
          C ? x.includes(l) ? T(x.filter(function (t) {
            return t !== l;
          })) : T([].concat((0, o.default)(x), [l])) : T(l);
        },
        style: p.button
      }, u.default.createElement(f.View, {
        style: f.StyleSheet.flatten([p.textContainer, j && j, n && {
          backgroundColor: c.colors.primary
        }, n && P && P, y && p.disabled, y && V, y && n && p.disabledSelected(c), y && n && _])
      }, t.element ? u.default.createElement(t.element, null) : u.default.createElement(b.default, {
        testID: "buttonGroupItemText",
        style: f.StyleSheet.flatten([p.buttonText(c), I && I, n && {
          color: '#fff'
        }, n && B, y && p.disabledText(c), y && W, y && n && z])
      }, t))));
    }));
  };
e.ButtonGroup = S;
var p = {
  button: {
    flex: 1
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    marginHorizontal: 10,
    marginVertical: 5,
    borderColor: '#e3e3e3',
    borderWidth: 1,
    flexDirection: 'row',
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: '#fff',
    height: 40
  },
  verticalContainer: {
    flexDirection: 'column',
    height: null
  },
  verticalComponent: {
    height: 40
  },
  buttonText: function (t) {
    return (0, l.default)({
      fontSize: (0, s.normalizeText)(13),
      color: t.colors.grey2
    }, f.Platform.select({
      android: {},
      default: {
        fontWeight: '500'
      }
    }));
  },
  disabled: {
    backgroundColor: 'transparent'
  },
  disabledText: function (t) {
    return {
      color: (0, s.color)(t.colors.disabled).darken(.3).toString()
    };
  },
  disabledSelected: function (t) {
    return {
      backgroundColor: t.colors.disabled
    };
  }
};
S.propTypes = {
  button: c.default.object,
  Component: c.default.elementType,
  onPress: c.default.func,
  buttons: c.default.array,
  containerStyle: c.default.oneOfType([c.default.object, c.default.array]),
  textStyle: c.default.oneOfType([c.default.object, c.default.array]),
  selectedTextStyle: c.default.oneOfType([c.default.object, c.default.array]),
  selectedButtonStyle: c.default.oneOfType([c.default.object, c.default.array]),
  underlayColor: c.default.string,
  selectedIndex: c.default.number,
  selectedIndexes: c.default.arrayOf(c.default.number),
  activeOpacity: c.default.number,
  onHideUnderlay: c.default.func,
  onShowUnderlay: c.default.func,
  setOpacityTo: c.default.func,
  innerBorderStyle: c.default.shape({
    color: c.default.string,
    width: c.default.number
  }),
  buttonStyle: c.default.oneOfType([c.default.object, c.default.array]),
  buttonContainerStyle: c.default.oneOfType([c.default.object, c.default.array]),
  selectMultiple: c.default.bool,
  theme: c.default.object,
  disabled: c.default.oneOfType([c.default.bool, c.default.arrayOf(c.default.number)]),
  disabledStyle: c.default.oneOfType([c.default.object, c.default.array]),
  disabledTextStyle: c.default.oneOfType([c.default.object, c.default.array]),
  disabledSelectedStyle: c.default.oneOfType([c.default.object, c.default.array]),
  disabledSelectedTextStyle: c.default.oneOfType([c.default.object, c.default.array]),
  vertical: c.default.bool
}, S.defaultProps = {
  selectedIndex: null,
  selectedIndexes: [],
  selectMultiple: !1,
  disabled: !1,
  Component: f.Platform.select({
    android: f.TouchableNativeFeedback,
    default: f.TouchableOpacity
  }),
  onPress: function () {
    return null;
  },
  vertical: !1
};
var T = (0, y.withTheme)(S, 'ButtonGroup');
e.default = T;
}
