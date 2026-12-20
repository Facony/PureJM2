/*!
 * module 1938
 * deps: [1,58,456,55,69,2,623,1934,1939,1922]
 */
export default function __module_1938__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Icon = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  s = t(r(d[4])),
  u = r(d[5]),
  f = t(r(d[6])),
  c = t(r(d[7])),
  b = t(r(d[8])),
  y = r(d[9]),
  h = function (t) {
    var s = t.type,
      y = t.name,
      h = t.size,
      v = t.color,
      S = t.iconStyle,
      C = t.iconProps,
      w = t.underlayColor,
      P = t.reverse,
      T = t.raised,
      k = t.containerStyle,
      O = t.reverseColor,
      I = t.disabled,
      R = t.disabledStyle,
      j = t.onPress,
      z = t.Component,
      D = void 0 === z ? j ? u.Platform.select({
        android: u.TouchableNativeFeedback,
        default: u.TouchableHighlight
      }) : u.View : z,
      E = t.solid,
      V = t.brand,
      _ = t.theme,
      F = (0, o.default)(t, ["type", "name", "size", "color", "iconStyle", "iconProps", "underlayColor", "reverse", "raised", "containerStyle", "reverseColor", "disabled", "disabledStyle", "onPress", "Component", "solid", "brand", "theme"]),
      N = v || _.colors.black,
      H = O || _.colors.white,
      M = (0, c.default)(s),
      q = (0, b.default)(s, {
        solid: E,
        brand: V
      }),
      x = {
        borderRadius: h + 4,
        height: 2 * h + 4,
        width: 2 * h + 4
      };
    return 'android' !== u.Platform.OS || F.background || u.Platform.Version >= 21 && (F.background = u.TouchableNativeFeedback.Ripple((0, f.default)(N).alpha(.2).rgb().string(), !0)), n.default.createElement(u.View, {
      style: u.StyleSheet.flatten([p.container, (P || T) && p.button, (P || T) && x, T && p.raised, S && S.borderRadius ? {
        borderRadius: S.borderRadius
      } : {}, k && k])
    }, n.default.createElement(D, (0, l.default)({}, F, j && {
      onPress: j,
      disabled: I,
      underlayColor: P ? N : w,
      activeOpacity: .3
    }), n.default.createElement(u.View, {
      style: u.StyleSheet.flatten([(P || T) && x, {
        backgroundColor: P ? N : T ? _.colors.white : 'transparent',
        alignItems: 'center',
        justifyContent: 'center'
      }, I && p.disabled, I && R])
    }, n.default.createElement(M, (0, l.default)({
      testID: "iconIcon",
      style: u.StyleSheet.flatten([{
        backgroundColor: 'transparent'
      }, S && S]),
      size: h,
      name: y,
      color: P ? H : N
    }, q, C)))));
  };
e.Icon = h, h.propTypes = {
  type: s.default.string,
  name: s.default.string,
  size: s.default.number,
  color: s.default.string,
  Component: s.default.elementType,
  underlayColor: s.default.string,
  reverse: s.default.bool,
  raised: s.default.bool,
  containerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  iconStyle: s.default.oneOfType([s.default.object, s.default.array]),
  onPress: s.default.func,
  reverseColor: s.default.string,
  disabled: s.default.bool,
  disabledStyle: s.default.oneOfType([s.default.object, s.default.array]),
  solid: s.default.bool,
  brand: s.default.bool
}, h.defaultProps = {
  underlayColor: 'transparent',
  reverse: !1,
  raised: !1,
  size: 24,
  disabled: !1,
  type: 'material',
  solid: !1,
  brand: !1
};
var p = u.StyleSheet.create({
    container: {
      overflow: 'hidden'
    },
    button: {
      margin: 7
    },
    raised: (0, l.default)({}, u.Platform.select({
      android: {
        elevation: 2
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
    })),
    disabled: {
      backgroundColor: '#D1D5D8'
    }
  }),
  v = (0, y.withTheme)(h, 'Icon');
e.default = v;
}
