/*!
 * module 1946
 * deps: [1,58,456,55,69,2,1922,1932,1935]
 */
export default function __module_1946__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.TextElement = void 0;
var l = t(r(d[1])),
  f = t(r(d[2])),
  o = t(r(d[3])),
  h = t(r(d[4])),
  u = r(d[5]),
  y = r(d[6]),
  n = r(d[7]),
  S = t(r(d[8])),
  c = function (t) {
    var h = t.style,
      y = t.theme,
      c = t.children,
      s = t.h1,
      p = t.h2,
      T = t.h3,
      j = t.h4,
      v = t.h1Style,
      x = t.h2Style,
      O = t.h3Style,
      P = t.h4Style,
      z = (0, f.default)(t, ["style", "theme", "children", "h1", "h2", "h3", "h4", "h1Style", "h2Style", "h3Style", "h4Style"]);
    return o.default.createElement(u.Text, (0, l.default)({
      style: u.StyleSheet.flatten([b.text(y), h, (s || p || T || j) && b.bold, s && u.StyleSheet.flatten([{
        fontSize: (0, S.default)(40)
      }, v]), p && u.StyleSheet.flatten([{
        fontSize: (0, S.default)(34)
      }, x]), T && u.StyleSheet.flatten([{
        fontSize: (0, S.default)(28)
      }, O]), j && u.StyleSheet.flatten([{
        fontSize: (0, S.default)(22)
      }, P])])
    }, (0, n.patchWebProps)(z)), c);
  };
e.TextElement = c, c.propTypes = {
  style: h.default.oneOfType([h.default.object, h.default.array]),
  h1: h.default.bool,
  h2: h.default.bool,
  h3: h.default.bool,
  h4: h.default.bool,
  h1Style: h.default.oneOfType([h.default.object, h.default.array]),
  h2Style: h.default.oneOfType([h.default.object, h.default.array]),
  h3Style: h.default.oneOfType([h.default.object, h.default.array]),
  h4Style: h.default.oneOfType([h.default.object, h.default.array]),
  children: h.default.node
}, c.defaultProps = {
  h1: !1,
  h2: !1,
  h3: !1,
  h4: !1,
  style: {},
  h1Style: {},
  h2Style: {},
  h3Style: {},
  h4Style: {},
  children: ''
};
var b = {
    text: function (t) {
      return (0, l.default)({}, u.Platform.select({
        android: (0, l.default)({}, y.fonts.android.regular)
      }), {
        color: t.colors.black
      });
    },
    bold: (0, l.default)({}, u.Platform.select({
      android: (0, l.default)({}, y.fonts.android.bold)
    }))
  },
  s = (0, y.withTheme)(c, 'Text');
e.default = s;
}
