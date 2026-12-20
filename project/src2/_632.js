/*!
 * module 632
 * deps: [1,58,459,456,55,2]
 */
export default function __module_632__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var y = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      y && (y.get || y.set) ? Object.defineProperty(u, l, y) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[4])),
  l = r(d[5]);
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
var y = f.forwardRef(function (t, c) {
  var y = t.enabled,
    v = t.layout,
    h = t.style,
    s = (0, u.default)(t, ["enabled", "layout", "style"]),
    b = f.useState(!1),
    w = (0, o.default)(b, 2),
    O = w[0],
    j = w[1];
  return f.useEffect(function () {
    if ('undefined' != typeof document && document.body) {
      var t = document.body.clientWidth,
        n = document.body.clientHeight;
      j(t === v.width && n === v.height);
    }
  }, [v.height, v.width]), f.createElement(l.View, (0, n.default)({}, s, {
    ref: c,
    style: [y && O ? p.page : p.card, h]
  }));
});
e.default = y;
var p = l.StyleSheet.create({
  page: {
    minHeight: '100%'
  },
  card: {
    flex: 1,
    overflow: 'hidden'
  }
});
}
