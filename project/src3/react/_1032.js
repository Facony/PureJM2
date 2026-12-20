/*!
 * module 1032
 * deps: [1,58,55,1033,1383]
 */
export default function __module_1032__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.collapseTopMarginForChild = f, e.default = e.tchildrenRendererDefaultProps = void 0;
var l = n(r(d[1])),
  t = n(r(d[2])),
  o = n(r(d[3])),
  u = n(r(d[4]));
function p(n) {
  return 'block' === n.type || 'phrasing' === n.type;
}
function f(n, l) {
  var t = l[n];
  return p(t) && n > 0 && p(l[n - 1]) ? (0, u.default)(l[n - 1], t) : null;
}
var c = function (n, u, p, c, s, h) {
  var v = p ? null : f(s, h),
    y = (0, l.default)({}, n, {
      collapsedMarginTop: v
    }),
    F = c.nodeIndex,
    P = t.default.createElement(o.default, {
      propsFromParent: y,
      tnode: c,
      key: F,
      renderIndex: s,
      renderLength: h.length
    });
  return 'function' == typeof u ? u({
    key: F,
    childElement: P,
    index: s,
    childTnode: c,
    propsFromParent: y
  }) : P;
};
function s(n) {
  var l = n.tchildren,
    o = n.propsForChildren,
    u = n.disableMarginCollapsing,
    p = n.renderChild,
    f = l.map(c.bind(null, o, p, u));
  return t.default.createElement(t.default.Fragment, null, f);
}
var h = {
  propsForChildren: {}
};
e.tchildrenRendererDefaultProps = h, s.defaultProps = h;
var v = s;
e.default = v;
}
