/*!
 * module 1968
 * deps: [1,58,456,55,2,1922,1964]
 */
export default function __module_1968__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  n = r(d[4]),
  v = r(d[5]),
  o = t(r(d[6])),
  y = {
    divider: {
      marginBottom: 15
    }
  },
  c = (0, v.withTheme)(function (t) {
    var v = t.style,
      c = (0, u.default)(t, ["style"]);
    return f.default.createElement(o.default, (0, l.default)({
      style: n.StyleSheet.flatten([y.divider, v])
    }, c));
  }, 'CardDivider');
e.default = c;
}
