/*!
 * module 1956
 * deps: [1,58,456,55,2,1922,1946]
 */
export default function __module_1956__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = r(d[4]),
  n = r(d[5]),
  s = t(r(d[6]));
var c = {
    subtitle: (0, l.default)({
      backgroundColor: 'transparent'
    }, f.Platform.select({
      ios: {
        fontSize: 15
      },
      default: {
        color: "rgba(0, 0, 0, 0.54)",
        fontSize: 14
      }
    })),
    rightSubtitle: {
      color: "rgba(0, 0, 0, 0.54)"
    }
  },
  b = (0, n.withTheme)(function (t) {
    var n = t.style,
      b = t.right,
      h = t.children,
      S = (0, u.default)(t, ["style", "right", "children"]);
    return o.default.createElement(s.default, (0, l.default)({
      testID: "listItemTitle",
      style: f.StyleSheet.flatten([c.subtitle, b && c.rightSubtitle, n])
    }, S), h);
  }, 'ListItemSubtitle');
e.default = b;
}
