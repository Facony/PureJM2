/*!
 * module 1381
 * deps: [1,58,55,2]
 */
export default function __module_1381__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  n = t(r(d[2])),
  s = r(d[3]),
  o = function (t) {
    var o = t.tnode,
      u = t.style,
      f = t.children,
      v = t.textProps,
      c = t.onPress,
      y = null != v && v.style ? [u, v.style] : u;
    return n.default.createElement(s.Text, (0, l.default)({}, v, {
      onPress: c,
      style: y,
      testID: o.tagName || void 0
    }), f);
  };
e.default = o;
}
