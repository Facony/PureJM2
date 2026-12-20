/*!
 * module 1951
 * deps: [1,58,456,55,69,2,1946,1952,1922]
 */
export default function __module_1951__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.CheckBox = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  c = t(r(d[4])),
  f = r(d[5]),
  u = t(r(d[6])),
  s = t(r(d[7])),
  h = r(d[8]),
  y = function (t) {
    var c = t.theme,
      h = (0, o.default)(t, ["theme"]),
      y = h.Component,
      b = h.checked,
      k = h.iconRight,
      C = h.title,
      S = h.titleProps,
      P = h.center,
      T = h.right,
      x = h.containerStyle,
      w = h.textStyle,
      R = h.wrapperStyle,
      j = h.onPress,
      v = h.onLongPress,
      E = h.checkedTitle,
      L = h.fontFamily,
      O = h.checkedColor,
      I = void 0 === O ? c.colors.primary : O,
      F = (0, o.default)(h, ["Component", "checked", "iconRight", "title", "titleProps", "center", "right", "containerStyle", "textStyle", "wrapperStyle", "onPress", "onLongPress", "checkedTitle", "fontFamily", "checkedColor"]),
      _ = {
        checked: !!b
      };
    return n.default.createElement(y, (0, l.default)({
      accessibilityRole: "checkbox",
      accessibilityState: _,
      testID: "checkbox"
    }, F, {
      onLongPress: v,
      onPress: j,
      style: f.StyleSheet.flatten([p.container, C && p.containerHasTitle, x && x])
    }), n.default.createElement(f.View, {
      style: f.StyleSheet.flatten([p.wrapper, T && {
        justifyContent: 'flex-end'
      }, P && {
        justifyContent: 'center'
      }, R && R])
    }, !k && n.default.createElement(s.default, (0, l.default)({}, t, {
      checkedColor: I
    })), n.default.isValidElement(C) ? C : '' !== C && C && n.default.createElement(u.default, (0, l.default)({
      testID: "checkboxTitle",
      style: f.StyleSheet.flatten([p.text(c), w && w, L && {
        fontFamily: L
      }])
    }, S), b && E || C), k && n.default.createElement(s.default, (0, l.default)({}, t, {
      checkedColor: I
    }))));
  };
e.CheckBox = y, y.propTypes = (0, l.default)({}, s.default.propTypes, {
  Component: c.default.elementType,
  iconRight: c.default.bool,
  title: c.default.oneOfType([c.default.string, c.default.element]),
  titleProps: c.default.object,
  center: c.default.bool,
  right: c.default.bool,
  containerStyle: c.default.oneOfType([c.default.object, c.default.array]),
  wrapperStyle: c.default.oneOfType([c.default.object, c.default.array]),
  textStyle: c.default.oneOfType([c.default.object, c.default.array]),
  onPress: c.default.func,
  onLongPress: c.default.func,
  checkedTitle: c.default.string,
  fontFamily: c.default.string
}), y.defaultProps = {
  checked: !1,
  iconRight: !1,
  right: !1,
  center: !1,
  uncheckedColor: '#bfbfbf',
  checkedIcon: 'check-square-o',
  uncheckedIcon: 'square-o',
  size: 24,
  Component: f.TouchableOpacity,
  titleProps: {}
};
var p = {
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    container: {
      margin: 5,
      marginLeft: 10,
      marginRight: 10,
      padding: 10
    },
    containerHasTitle: {
      borderWidth: 1,
      borderRadius: 3,
      backgroundColor: '#fafafa',
      borderColor: '#ededed'
    },
    text: function (t) {
      return (0, l.default)({
        marginLeft: 10,
        marginRight: 10,
        color: t.colors.grey1
      }, f.Platform.select({
        android: (0, l.default)({}, h.fonts.android.bold),
        default: {
          fontWeight: 'bold'
        }
      }));
    }
  },
  b = (0, h.withTheme)(y, 'CheckBox');
e.default = b;
}
