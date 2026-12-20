/*!
 * module 492
 * deps: [1,481,58,55,465,467]
 */
export default function __module_492__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = t.getState,
    o = t.emitter,
    c = t.beforeRemoveListeners,
    v = u.useContext(f.default).addKeyedListener,
    y = u.useContext(l.default),
    s = null == y ? void 0 : y.key;
  u.useEffect(function () {
    if (s) return null == v ? void 0 : v('beforeRemove', s, function (t) {
      var u = n();
      return b(o, c, u.routes, [], t);
    });
  }, [v, c, o, n, s]);
}, e.shouldPreventRemove = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var v = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      v && (v.get || v.set) ? Object.defineProperty(u, l, v) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
function v(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = y(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var u = 0;
    return function () {
      return u >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[u++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function y(t, n) {
  if (t) {
    if ("string" == typeof t) return s(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? s(t, n) : void 0;
  }
}
function s(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var p = Symbol('VISITED_ROUTE_KEYS'),
  b = function (t, u, f, l, c) {
    for (var y, s, b = l.map(function (t) {
        return t.key;
      }), h = f.filter(function (t) {
        return !b.includes(t.key);
      }).reverse(), O = null != (y = c[p]) ? y : new Set(), j = (0, o.default)({}, c, (0, n.default)({}, p, O)), k = v(h); !(s = k()).done;) {
      var P,
        S = s.value;
      if (!O.has(S.key)) {
        if (null == (P = u[S.key]) ? void 0 : P.call(u, j)) return !0;
        if (O.add(S.key), t.emit({
          type: 'beforeRemove',
          target: S.key,
          data: {
            action: j
          },
          canPreventDefault: !0
        }).defaultPrevented) return !0;
      }
    }
    return !1;
  };
e.shouldPreventRemove = b;
}
