/*!
 * module 1945
 * deps: [1,58,456,55,69,2,1922,1932]
 */
export default function __module_1945__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Badge = void 0;
var l = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  f = r(d[5]),
  s = r(d[6]),
  y = r(d[7]),
  c = function (t) {
    var u = t.containerStyle,
      s = t.textStyle,
      c = t.textProps,
      h = t.badgeStyle,
      S = t.onPress,
      b = t.Component,
      v = void 0 === b ? S ? f.TouchableOpacity : f.View : b,
      x = t.value,
      P = t.theme,
      T = t.status,
      j = (0, n.default)(t, ["containerStyle", "textStyle", "textProps", "badgeStyle", "onPress", "Component", "value", "theme", "status"]),
      C = (0, y.renderNode)(f.Text, x, (0, l.default)({
        style: f.StyleSheet.flatten([p.text, s && s])
      }, c));
    return o.default.createElement(f.View, {
      style: f.StyleSheet.flatten([u && u])
    }, o.default.createElement(v, (0, l.default)({}, j, {
      style: f.StyleSheet.flatten([p.badge(P, T), !C && p.miniBadge, h && h]),
      onPress: S
    }), C));
  };
e.Badge = c, c.propTypes = {
  containerStyle: u.default.oneOfType([u.default.object, u.default.array]),
  badgeStyle: u.default.oneOfType([u.default.object, u.default.array]),
  textProps: u.default.object,
  textStyle: u.default.oneOfType([u.default.object, u.default.array]),
  value: u.default.node,
  onPress: u.default.func,
  Component: u.default.elementType,
  theme: u.default.object,
  status: u.default.oneOf(['primary', 'success', 'warning', 'error'])
}, c.defaultProps = {
  status: 'primary'
};
var p = {
    badge: function (t, l) {
      return {
        alignSelf: 'center',
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: t.colors[l],
        borderWidth: f.StyleSheet.hairlineWidth,
        borderColor: '#fff'
      };
    },
    miniBadge: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      minWidth: 8,
      height: 8,
      borderRadius: 4
    },
    text: {
      fontSize: 12,
      color: 'white',
      paddingHorizontal: 4
    }
  },
  h = (0, s.withTheme)(c, 'Badge');
e.default = h;
}
