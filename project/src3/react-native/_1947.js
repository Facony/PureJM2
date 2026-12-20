/*!
 * module 1947
 * deps: [1,58,456,55,2,1922]
 */
export default function __module_1947__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  f = t(r(d[3])),
  o = r(d[4]);
var u = {
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'flex-start'
    },
    rightContainer: {
      flex: .5,
      justifyContent: 'center',
      alignItems: 'flex-end'
    }
  },
  c = (0, r(d[5]).withTheme)(function (t) {
    var c = t.style,
      s = t.right,
      h = t.children,
      y = (0, l.default)(t, ["style", "right", "children"]),
      v = s ? u.rightContainer : u.container;
    return f.default.createElement(o.View, (0, n.default)({
      style: o.StyleSheet.flatten([v, c])
    }, y), h);
  }, 'ListItemContent');
e.default = c;
}
