/*!
 * module 1950
 * deps: [1,58,456,55,2,1922,1951]
 */
export default function __module_1950__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  f = t(r(d[3])),
  o = r(d[4]),
  u = r(d[5]),
  c = t(r(d[6]));
var v = {
    container: {
      margin: 0,
      marginRight: 0,
      marginLeft: 0,
      padding: 0
    }
  },
  h = (0, u.withTheme)(function (t) {
    var u = t.containerStyle,
      h = (0, l.default)(t, ["containerStyle"]);
    return f.default.createElement(c.default, (0, n.default)({}, h, {
      containerStyle: o.StyleSheet.flatten([v.container, u])
    }));
  }, 'ListItemCheckBox');
e.default = h;
}
