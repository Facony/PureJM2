/*!
 * module 496
 * deps: [1,58,55,465,467,497]
 */
export default function __module_496__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.getState,
    s = t.getStateListeners,
    p = u.useContext(o.default).addKeyedListener,
    v = u.useContext(f.default),
    y = v ? v.key : 'root',
    O = u.useCallback(function () {
      var t = c(),
        u = t.routes.map(function (t) {
          var u,
            o = null == (u = s[t.key]) ? void 0 : u.call(s);
          return t.state === o ? t : (0, n.default)({}, t, {
            state: o
          });
        });
      return (0, l.default)(t.routes, u) ? t : (0, n.default)({}, t, {
        routes: u
      });
    }, [c, s]);
  u.useEffect(function () {
    return null == p ? void 0 : p('getState', y, O);
  }, [p, O, y]);
};
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = c(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(o, l, s) : o[l] = t[l];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (c = function (t) {
    return t ? u : n;
  })(t);
}
}
