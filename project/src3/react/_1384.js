/*!
 * module 1384
 * deps: [1,55,2]
 */
export default function __module_1384__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.defaultRenderError = u, e.defaultRenderLoading = f, e.default = void 0;
var n = t(r(d[1])),
  l = r(d[2]),
  o = l.StyleSheet.create({
    alignCenter: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },
    errorText: {
      fontStyle: 'italic',
      fontSize: 16
    }
  });
function u(t) {
  return n.default.createElement(l.View, {
    testID: "loader-error",
    style: o.alignCenter
  }, n.default.createElement(l.Text, {
    style: o.errorText
  }, "Failed to load HTML from ", t.uri));
}
function f() {
  return n.default.createElement(l.View, {
    testID: "loader-loading",
    style: o.alignCenter
  }, n.default.createElement(l.ActivityIndicator, null));
}
var c = n.default.createContext({
  remoteErrorView: u,
  remoteLoadingView: f
});
e.default = c;
}
