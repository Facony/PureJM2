/*!
 * module 1949
 * deps: [1,58,456,55,2,1922,1940]
 */
export default function __module_1949__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = t(r(d[3])),
  o = r(d[4]),
  f = r(d[5]),
  S = t(r(d[6]));
var h = {
    container: {
      flex: 1,
      paddingRight: 0
    },
    inputContainer: {
      flex: 1,
      borderBottomWidth: 0,
      width: null,
      height: null
    },
    input: {
      flex: 1,
      textAlign: 'right',
      width: null,
      height: null
    }
  },
  p = (0, f.withTheme)(function (t) {
    var f = t.inputStyle,
      p = t.inputContainerStyle,
      y = t.containerStyle,
      c = (0, l.default)(t, ["inputStyle", "inputContainerStyle", "containerStyle"]);
    return u.default.createElement(S.default, (0, n.default)({
      renderErrorMessage: !1
    }, c, {
      inputStyle: o.StyleSheet.flatten([h.input, f]),
      inputContainerStyle: o.StyleSheet.flatten([h.inputContainer, p]),
      containerStyle: o.StyleSheet.flatten([h.container, y])
    }));
  }, 'ListItemInput');
e.default = p;
}
