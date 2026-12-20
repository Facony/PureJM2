/*!
 * module 1967
 * deps: [1,58,456,55,2,1935,1922,1946]
 */
export default function __module_1967__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  f = r(d[4]),
  u = t(r(d[5])),
  c = r(d[6]),
  s = t(r(d[7])),
  h = {
    cardTitle: function (t) {
      return (0, l.default)({
        fontSize: (0, u.default)(14),
        color: t.colors.grey1
      }, f.Platform.select({
        android: (0, l.default)({}, c.fonts.android.black),
        default: {
          fontWeight: 'bold'
        }
      }), {
        textAlign: 'center',
        marginBottom: 15
      });
    },
    imageCardTitle: {
      marginTop: 15
    },
    overlayContainer: {
      flex: 1,
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.2)',
      alignSelf: 'stretch',
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0
    }
  },
  y = (0, c.withTheme)(function (t) {
    var u = t.style,
      c = t.theme,
      y = (0, o.default)(t, ["style", "theme"]);
    return n.default.createElement(s.default, (0, l.default)({
      testID: "cardTitle",
      style: f.StyleSheet.flatten([h.cardTitle(c), u])
    }, y));
  }, 'CardTitle');
e.default = y;
}
