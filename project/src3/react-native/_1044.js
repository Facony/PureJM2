/*!
 * module 1044
 * deps: [1,58,55,1045,1046,1047,990]
 */
export default function __module_1044__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useAElementProps = v, e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  s = t(r(d[4])),
  f = r(d[5]),
  c = r(d[6]);
function l(t, n) {
  var u = t.attributes.href,
    o = (0, s.default)(u),
    c = (0, f.useDocumentMetadata)().baseTarget;
  return 'a' === t.tagName && 'string' == typeof o && 'function' == typeof n ? function (u) {
    return n(u, o, t.attributes, t.attributes.target || c);
  } : void 0;
}
function v(t) {
  var u = l(t.tnode, (0, c.useRendererProps)('a').onPress);
  if ('function' != typeof u) return t;
  var o = {
    accessible: !0,
    accessibilityRole: 'link'
  };
  return (0, n.default)({}, t, {
    onPress: u,
    textProps: o,
    viewProps: o
  });
}
var p = function (t) {
  return u.default.createElement(o.default, v(t));
};
e.default = p;
}
