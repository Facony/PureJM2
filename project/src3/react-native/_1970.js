/*!
 * module 1970
 * deps: [1,58,456,55,2,1935,1922,1946]
 */
export default function __module_1970__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  f = t(r(d[2])),
  u = t(r(d[3])),
  o = r(d[4]),
  n = t(r(d[5])),
  c = r(d[6]),
  h = t(r(d[7])),
  s = {
    featuredTitle: function (t) {
      return (0, l.default)({
        fontSize: (0, n.default)(18),
        marginBottom: 8,
        color: t.colors.white
      }, o.Platform.select({
        android: (0, l.default)({}, c.fonts.android.black),
        default: {
          fontWeight: '800'
        }
      }));
    }
  },
  v = (0, c.withTheme)(function (t) {
    var n = t.theme,
      c = t.style,
      v = (0, f.default)(t, ["theme", "style"]);
    return u.default.createElement(h.default, (0, l.default)({
      style: o.StyleSheet.flatten([s.featuredTitle(n), c])
    }, v));
  }, 'CardFeaturedTitle');
e.default = v;
}
