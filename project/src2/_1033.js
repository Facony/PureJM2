/*!
 * module 1033
 * deps: [1,58,55,1034,1380,1382,997]
 */
export default function __module_1033__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = c(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      p && (p.get || p.set) ? Object.defineProperty(o, f, p) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  p = r(d[6]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (c = function (t) {
    return t ? u : n;
  })(t);
}
var s = (0, u.memo)(function (t) {
  var c = t.tnode,
    s = (0, p.useSharedProps)(),
    y = (0, n.default)({}, t, {
      sharedProps: s
    });
  return 'block' === c.type || 'document' === c.type ? u.default.createElement(o.default, y) : 'phrasing' === c.type ? u.default.createElement(l.default, y) : 'text' === c.type ? u.default.createElement(f.default, y) : (c.type, null);
});
s.defaultProps = {
  propsFromParent: {
    collapsedMarginTop: null
  }
};
var y = s;
e.default = y;
}
