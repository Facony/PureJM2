/*!
 * module 1031
 * deps: [1,55,997,1032]
 */
export default function __module_1031__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useTNodeChildrenProps = p, e.default = void 0;
var n = t(r(d[1])),
  o = r(d[2]),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = u(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var p in t) if ("default" !== p && Object.prototype.hasOwnProperty.call(t, p)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, p) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, p, c) : l[p] = t[p];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[3]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
function f(t) {
  return 'block' === t.type || 'phrasing' === t.type;
}
function p(t) {
  var n = t.tnode,
    l = t.propsForChildren,
    u = t.disableMarginCollapsing,
    p = void 0 !== u && u,
    c = t.renderChild;
  return {
    propsForChildren: l,
    disableMarginCollapsing: !((0, o.useSharedProps)().enableExperimentalMarginCollapsing && !p && f(n)),
    tchildren: n.children,
    renderChild: c
  };
}
var c = function (t) {
  return n.default.createElement(l.default, p(t));
};
function s(t) {
  return 'text' === t.tnode.type ? t.tnode.data : n.default.createElement(c, t);
}
s.defaultProps = l.tchildrenRendererDefaultProps;
var v = s;
e.default = v;
}
