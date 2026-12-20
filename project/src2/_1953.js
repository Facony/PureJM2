/*!
 * module 1953
 * deps: [1,58,456,55,2,1922,1954]
 */
export default function __module_1953__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = r(d[4]),
  f = r(d[5]),
  c = t(r(d[6]));
var v = {
    container: {
      flex: 1,
      marginHorizontal: 0,
      marginVertical: 0
    }
  },
  y = (0, f.withTheme)(function (t) {
    var f = t.containerStyle,
      y = (0, l.default)(t, ["containerStyle"]);
    return o.default.createElement(c.default, (0, n.default)({}, y, {
      containerStyle: u.StyleSheet.flatten([v.container, f])
    }));
  }, 'ListItemButtonGroup');
e.default = y;
}
