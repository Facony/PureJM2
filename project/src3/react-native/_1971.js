/*!
 * module 1971
 * deps: [1,58,456,55,2,1935,1922,1946]
 */
export default function __module_1971__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = r(d[4]),
  n = t(r(d[5])),
  c = r(d[6]),
  h = t(r(d[7])),
  s = {
    featuredSubtitle: function (t) {
      return (0, l.default)({
        fontSize: (0, n.default)(13),
        marginBottom: 8,
        color: t.colors.white
      }, o.Platform.select({
        android: (0, l.default)({}, c.fonts.android.black),
        default: {
          fontWeight: '400'
        }
      }));
    }
  },
  S = (0, c.withTheme)(function (t) {
    var n = t.theme,
      c = t.style,
      S = (0, u.default)(t, ["theme", "style"]);
    return f.default.createElement(h.default, (0, l.default)({
      style: o.StyleSheet.flatten([s.featuredSubtitle(n), c])
    }, S));
  }, 'CardFeaturedSubtitle');
e.default = S;
}
