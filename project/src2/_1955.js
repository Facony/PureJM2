/*!
 * module 1955
 * deps: [1,58,456,55,2,1922,1946]
 */
export default function __module_1955__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  f = t(r(d[2])),
  n = t(r(d[3])),
  o = r(d[4]),
  u = r(d[5]),
  s = t(r(d[6]));
var c = {
    title: (0, l.default)({
      backgroundColor: 'transparent'
    }, o.Platform.select({
      ios: {
        fontSize: 17
      },
      default: {
        fontSize: 16
      }
    })),
    rightTitle: {
      color: 'rgba(0, 0, 0, 0.54)'
    }
  },
  h = (0, u.withTheme)(function (t) {
    var u = t.style,
      h = t.right,
      v = t.children,
      y = (0, f.default)(t, ["style", "right", "children"]);
    return n.default.createElement(s.default, (0, l.default)({
      testID: "listItemTitle",
      style: o.StyleSheet.flatten([c.title, h && c.rightTitle, u])
    }, y), v);
  }, 'ListItemTitle');
e.default = h;
}
