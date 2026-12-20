/*!
 * module 575
 * deps: [1,58,459,55,2,576]
 */
export default function __module_575__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.SafeAreaProvider = function (t) {
  var n,
    s,
    h,
    y,
    S,
    w = t.children,
    C = t.initialMetrics,
    x = t.initialSafeAreaInsets,
    A = t.style,
    b = u.useContext(c),
    P = u.useContext(v),
    O = u.useState(null != (n = null != (s = null != (h = null == C ? void 0 : C.insets) ? h : x) ? s : b) ? n : null),
    E = (0, o.default)(O, 2),
    M = E[0],
    j = E[1],
    I = u.useState(null != (y = null != (S = null == C ? void 0 : C.frame) ? S : P) ? y : {
      x: 0,
      y: 0,
      width: l.Dimensions.get('window').width,
      height: l.Dimensions.get('window').height
    }),
    k = (0, o.default)(I, 2),
    _ = k[0],
    D = k[1],
    F = u.useCallback(function (t) {
      var n = t.nativeEvent,
        o = n.frame,
        u = n.insets;
      !o || o.height === _.height && o.width === _.width && o.x === _.x && o.y === _.y || D(o), M && u.bottom === M.bottom && u.left === M.left && u.right === M.right && u.top === M.top || j(u);
    }, [_, M]);
  return u.createElement(f.default, {
    style: [p.fill, A],
    onInsetsChange: F
  }, null != M ? u.createElement(v.Provider, {
    value: _
  }, u.createElement(c.Provider, {
    value: M
  }, w)) : null);
}, e.useSafeAreaInsets = h, e.useSafeAreaFrame = function () {
  var t = u.useContext(v);
  if (null == t) throw new Error('No safe area frame value available. Make sure you are rendering `<SafeAreaProvider>` at the top of your app.');
  return t;
}, e.withSafeAreaInsets = function (t) {
  return u.forwardRef(function (o, l) {
    return u.createElement(y, null, function (f) {
      return u.createElement(t, (0, n.default)({}, o, {
        insets: f,
        ref: l
      }));
    });
  });
}, e.useSafeArea = function () {
  return h();
}, e.SafeAreaContext = e.SafeAreaConsumer = e.SafeAreaFrameContext = e.SafeAreaInsetsContext = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = s(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = l ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, f, c) : u[f] = t[f];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3])),
  l = r(d[4]),
  f = t(r(d[5]));
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (s = function (t) {
    return t ? o : n;
  })(t);
}
var c = u.createContext(null);
e.SafeAreaInsetsContext = c, c.displayName = 'SafeAreaInsetsContext';
var v = u.createContext(null);
e.SafeAreaFrameContext = v, v.displayName = 'SafeAreaFrameContext';
var p = l.StyleSheet.create({
  fill: {
    flex: 1
  }
});
function h() {
  var t = u.useContext(c);
  if (null == t) throw new Error('No safe area insets value available. Make sure you are rendering `<SafeAreaProvider>` at the top of your app.');
  return t;
}
var y = c.Consumer;
e.SafeAreaConsumer = y;
var S = c;
e.SafeAreaContext = S;
}
