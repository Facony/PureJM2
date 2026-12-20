/*!
 * module 1969
 * deps: [1,58,456,55,2,1922,1943]
 */
export default function __module_1969__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  n = r(d[4]),
  h = r(d[5]),
  o = t(r(d[6])),
  v = {
    image: {
      width: null,
      height: 150
    }
  },
  y = (0, h.withTheme)(function (t) {
    var h = t.style,
      y = (0, u.default)(t, ["style"]);
    return f.default.createElement(o.default, (0, l.default)({
      style: n.StyleSheet.flatten([v.image, h])
    }, y));
  }, 'CardImage');
e.default = y;
}
