/*!
 * module 1382
 * deps: [1,456,55,1038,1036,1381]
 */
export default function __module_1382__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = (0, u.useInternalTextRenderer)(t.tnode);
  if (n) return l.default.createElement(n, t);
  if ('' === t.tnode.data && t.sharedProps.enableExperimentalGhostLinesPrevention) return null;
  return l.default.createElement(s, t);
}, e.TDefaultTextRenderer = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = r(d[3]),
  f = t(r(d[4])),
  o = t(r(d[5])),
  c = function (t) {
    var u = t.children,
      f = (0, n.default)(t, ["children"]),
      c = f.tnode;
    return l.default.createElement(o.default, f, null != u ? u : c.data);
  };
function s(t) {
  var n = (0, f.default)(t, c),
    u = n.assembledProps,
    o = n.Renderer;
  return l.default.createElement(o, u);
}
e.TDefaultTextRenderer = c;
}
