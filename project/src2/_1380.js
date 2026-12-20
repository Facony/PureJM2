/*!
 * module 1380
 * deps: [1,456,55,1030,1036,1381]
 */
export default function __module_1380__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var t = (0, u.useTNodeChildrenRenderer)();
  if (n.sharedProps.bypassAnonymousTPhrasingNodes && null == n.tnode.tagName && n.tnode.children.length <= 1) return l.default.createElement(t, {
    tnode: n.tnode
  });
  if (n.sharedProps.enableExperimentalGhostLinesPrevention && null == n.tnode.tagName && n.tnode.children.every(h)) return null;
  return l.default.createElement(c, n);
}, e.TDefaultPhrasingRenderer = void 0;
var t = n(r(d[1])),
  l = n(r(d[2])),
  u = r(d[3]),
  o = n(r(d[4])),
  s = n(r(d[5])),
  f = function (n) {
    var o = n.children,
      f = (0, t.default)(n, ["children"]),
      c = f.tnode,
      h = f.propsForChildren,
      p = (0, u.useTNodeChildrenRenderer)(),
      v = null != o ? o : l.default.createElement(p, {
        tnode: c,
        propsForChildren: h
      });
    return l.default.createElement(s.default, f, v);
  };
function c(n) {
  var t = (0, o.default)(n, f),
    u = t.assembledProps,
    s = t.Renderer;
  return l.default.createElement(s, u);
}
function h(n) {
  return 'text' === n.type && ('' === n.data || ' ' === n.data) || 'empty' === n.type;
}
e.TDefaultPhrasingRenderer = f;
}
