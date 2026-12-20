/*!
 * module 513
 * deps: [1,459,58]
 */
export default function __module_513__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, t) {
  var o,
    s,
    v = t ? u(t) : {},
    c = null != n.index ? n.routes.slice(0, n.index + 1) : n.routes;
  if (0 === c.length) return;
  if (!(1 === c.length && void 0 === c[0].key || 2 === c.length && void 0 === c[0].key && c[0].name === (null == v ? void 0 : v.initialRouteName) && void 0 === c[1].key)) return {
    type: 'RESET',
    payload: n
  };
  var f = n.routes[null != (o = n.index) ? o : n.routes.length - 1],
    p = null == f ? void 0 : f.state,
    y = null == v ? void 0 : null == (s = v.screens) ? void 0 : s[null == f ? void 0 : f.name],
    h = (0, l.default)({}, f.params),
    k = f ? {
      name: f.name,
      params: h
    } : void 0;
  for (; p;) {
    var x, N, R;
    if (0 === p.routes.length) return;
    var b = null != p.index ? p.routes.slice(0, p.index + 1) : p.routes,
      _ = b[b.length - 1];
    if ((0, l.default)(h, {
      initial: void 0,
      screen: void 0,
      params: void 0,
      state: void 0
    }), 1 === b.length && void 0 === b[0].key) h.initial = !0, h.screen = _.name;else {
      if (2 !== b.length || void 0 !== b[0].key || b[0].name !== (null == (x = y) ? void 0 : x.initialRouteName) || void 0 !== b[1].key) {
        h.state = p;
        break;
      }
      h.initial = !1, h.screen = _.name;
    }
    _.state ? (h.params = (0, l.default)({}, _.params), h = h.params) : h.params = _.params, p = _.state, y = null == (N = y) ? void 0 : null == (R = N.screens) ? void 0 : R[_.name];
  }
  if (!k) return;
  return {
    type: 'NAVIGATE',
    payload: k
  };
};
var t = n(r(d[1])),
  l = n(r(d[2]));
var u = function (n) {
    return 'object' == typeof n && null != n ? {
      initialRouteName: n.initialRouteName,
      screens: null != n.screens ? o(n.screens) : void 0
    } : {};
  },
  o = function (n) {
    return Object.entries(n).reduce(function (n, l) {
      var o = (0, t.default)(l, 2),
        s = o[0],
        v = o[1];
      return n[s] = u(v), n;
    }, {});
  };
}
