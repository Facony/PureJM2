/*!
 * module 1041
 * deps: [1,55,2]
 */
export default function __module_1041__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = r(d[2]),
  o = {
    testID: 'br'
  },
  s = 'web' === l.Platform.OS;
function u(t) {
  var o = t.styles.nativeTextFlow.lineHeight || 1.4 * t.styles.nativeTextFlow.fontSize;
  return n.default.createElement(l.View, {
    style: {
      height: o
    }
  });
}
var v = function (t) {
  var v = t.renderIndex,
    f = t.renderLength,
    c = t.sharedProps,
    x = t.tnode,
    h = 0 === v,
    b = v === f - 1,
    p = h && b,
    w = c.enableExperimentalBRCollapsing && (h ? b && !s : b);
  return p && w ? u(x) : n.default.createElement(l.Text, o, w ? '' : '\n');
};
v.isNativeInternalTextRenderer = !0;
var f = v;
e.default = f;
}
