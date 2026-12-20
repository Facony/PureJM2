/*!
 * module 515
 * deps: [1,459,58,456,55,442,516,518,519,520,521,524,525]
 */
export default function __module_515__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = j(n);
    if (u && u.has(t)) return u.get(t);
    var l = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var o in t) if ("default" !== o && Object.prototype.hasOwnProperty.call(t, o)) {
      var c = f ? Object.getOwnPropertyDescriptor(t, o) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, o, c) : l[o] = t[o];
    }
    l.default = t, u && u.set(t, l);
    return l;
  }(r(d[4])),
  o = r(d[5]),
  c = t(r(d[6])),
  v = t(r(d[7])),
  p = t(r(d[8])),
  s = t(r(d[9])),
  y = t(r(d[10])),
  b = t(r(d[11])),
  O = t(r(d[12]));
function j(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (j = function (t) {
    return t ? u : n;
  })(t);
}
var k = f.forwardRef(function (t, j) {
  var k = t.theme,
    P = void 0 === k ? v.default : k,
    w = t.linking,
    M = t.fallback,
    _ = void 0 === M ? null : M,
    E = t.documentTitle,
    R = t.onReady,
    S = (0, l.default)(t, ["theme", "linking", "fallback", "documentTitle", "onReady"]),
    h = !!w && !1 !== w.enabled,
    W = f.useRef(null);
  (0, O.default)(W), (0, b.default)(W, E);
  var D = (0, y.default)(W, (0, u.default)({
      enabled: h,
      prefixes: []
    }, w)).getInitialState,
    I = (0, s.default)(D),
    T = (0, n.default)(I, 2),
    x = T[0],
    B = T[1];
  f.useImperativeHandle(j, function () {
    return W.current;
  });
  var C = f.useMemo(function () {
      return {
        options: w
      };
    }, [w]),
    H = null != S.initialState || !h || x,
    N = f.useRef(R);
  return f.useEffect(function () {
    N.current = R;
  }), f.useEffect(function () {
    H && (null == N.current || N.current());
  }, [H]), H ? f.createElement(p.default.Provider, {
    value: C
  }, f.createElement(c.default, {
    value: P
  }, f.createElement(o.BaseNavigationContainer, (0, u.default)({}, S, {
    initialState: null == S.initialState ? B : S.initialState,
    ref: W
  })))) : _;
});
e.default = k;
}
