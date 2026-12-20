/*!
 * module 1034
 * deps: [1,58,55,2,1030,1035,1036]
 */
export default function __module_1034__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.TDefaultBlockRenderer = void 0;
var l = t(r(d[1])),
  n = t(r(d[2])),
  u = r(d[3]),
  o = r(d[4]),
  f = t(r(d[5])),
  s = t(r(d[6])),
  c = function (t) {
    var s = t.tnode,
      c = t.children,
      p = t.style,
      v = t.onPress,
      y = t.viewProps,
      P = t.propsForChildren,
      h = (0, o.useTNodeChildrenRenderer)(),
      E = null != c ? c : n.default.createElement(h, {
        tnode: s,
        propsForChildren: P
      }),
      R = (0, l.default)({}, y, {
        style: null != y && y.style ? [p, y.style] : p,
        testID: s.tagName
      });
    return 'function' == typeof v ? n.default.createElement(f.default, (0, l.default)({
      onPress: v
    }, R), E) : n.default.createElement(u.View, R, E);
  };
e.TDefaultBlockRenderer = c;
var p = function (t) {
  var l = (0, s.default)(t, c),
    u = l.assembledProps,
    o = l.Renderer;
  return n.default.createElement(o, u);
};
e.default = p;
}
