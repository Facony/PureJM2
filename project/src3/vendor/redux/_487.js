/*!
 * module 487
 * deps: [1,481,456,58,55,443]
 */
export default function __module_487__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var s = t.state,
    l = t.getState,
    p = t.navigation,
    y = t.setOptions,
    v = t.router,
    k = t.emitter,
    O = c.useMemo(function () {
      return {
        current: {}
      };
    }, [l, p, y, v, k]),
    b = (0, o.default)({}, v.actionCreators, f.CommonActions);
  return O.current = s.routes.reduce(function (t, c) {
    var f = O.current[c.key];
    if (f) t[c.key] = f;else {
      p.emit;
      var s = (0, u.default)(p, ["emit"]),
        v = function (t) {
          var n = 'function' == typeof t ? t(l()) : t;
          p.dispatch('object' == typeof n && null != n ? (0, o.default)({
            source: c.key
          }, n) : n);
        },
        j = Object.keys(b).reduce(function (t, n) {
          return t[n] = function () {
            return v(b[n].apply(b, arguments));
          }, t;
        }, {});
      t[c.key] = (0, o.default)({}, s, j, k.create(c.key), {
        dispatch: v,
        setOptions: function (t) {
          return y(function (u) {
            return (0, o.default)({}, u, (0, n.default)({}, c.key, (0, o.default)({}, u[c.key], t)));
          });
        },
        isFocused: function () {
          var t = l();
          return t.routes[t.index].key === c.key && (!p || p.isFocused());
        }
      });
    }
    return t;
  }, {}), O.current;
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = s(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var l = c ? Object.getOwnPropertyDescriptor(t, f) : null;
      l && (l.get || l.set) ? Object.defineProperty(o, f, l) : o[f] = t[f];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[4])),
  f = r(d[5]);
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (s = function (t) {
    return t ? u : n;
  })(t);
}

}
