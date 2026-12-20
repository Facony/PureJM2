/*!
 * module 1036
 * deps: [1,58,1037,1038,997]
 */
export default function __module_1036__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, p) {
  var u,
    f = n.tnode,
    P = n.propsFromParent,
    h = n.sharedProps,
    v = n.renderIndex,
    y = n.renderLength,
    c = (0, l.useRendererConfig)(f),
    x = c.Default,
    C = c.Custom,
    R = (0, s.useDefaultContainerProps)();
  return {
    assembledProps: (0, t.default)({
      tnode: f,
      propsFromParent: P,
      sharedProps: h,
      TDefaultRenderer: p,
      style: (0, o.default)(null == P ? void 0 : P.collapsedMarginTop, f.getNativeStyles()),
      type: 'text' === f.type || 'phrasing' === f.type ? 'text' : 'block',
      propsForChildren: f.tagName ? {} : P,
      InternalRenderer: x || p,
      renderIndex: v,
      renderLength: y
    }, R),
    Renderer: null != (u = null != C ? C : x) ? u : p
  };
};
var t = n(r(d[1])),
  o = n(r(d[2])),
  l = r(d[3]),
  s = r(d[4]);
}
