/*!
 * module 1964
 * deps: [1,58,456,55,69,2,1922]
 */
export default function __module_1964__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Divider = void 0;
var l = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  f = r(d[5]),
  c = r(d[6]),
  h = function (t) {
    var u = t.style,
      c = t.theme,
      h = (0, n.default)(t, ["style", "theme"]);
    return o.default.createElement(f.View, (0, l.default)({
      style: f.StyleSheet.flatten([v.container(c), u])
    }, h));
  };
e.Divider = h, h.propTypes = {
  style: u.default.oneOfType([u.default.object, u.default.array]),
  theme: u.default.object
};
var v = {
    container: function (t) {
      return {
        backgroundColor: t.colors.divider,
        height: f.StyleSheet.hairlineWidth
      };
    }
  },
  y = (0, c.withTheme)(h, 'Divider');
e.default = y;
}
