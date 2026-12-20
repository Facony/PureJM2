/*!
 * module 1948
 * deps: [1,58,456,55,2,1922,1938]
 */
export default function __module_1948__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  f = r(d[4]),
  u = r(d[5]),
  c = t(r(d[6]));
var S = (0, u.withTheme)(function (t) {
  var u = t.containerStyle,
    S = (0, l.default)(t, ["containerStyle"]);
  return n.default.createElement(c.default, (0, o.default)({
    type: 'ios' === f.Platform.OS ? 'ionicon' : 'material',
    color: "#D1D1D6",
    name: 'ios' === f.Platform.OS ? 'ios-arrow-forward' : 'keyboard-arrow-right',
    size: 16,
    containerStyle: f.StyleSheet.flatten([{
      alignSelf: 'center'
    }, u])
  }, S));
}, 'ListItemChevron');
e.default = S;
}
