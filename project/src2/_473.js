/*!
 * module 473
 * deps: [1,448,55]
 */
export default function __module_473__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = u.useRef(t);
  u.useEffect(function () {
    c.current = t;
  });
  var f = u.useRef({}),
    o = u.useCallback(function (t) {
      var n = function (n, u) {
        var c = f.current[n] ? f.current[n][t] : void 0;
        if (c) {
          var o = c.indexOf(u);
          c.splice(o, 1);
        }
      };
      return {
        addListener: function (u, c) {
          return f.current[u] = f.current[u] || {}, f.current[u][t] = f.current[u][t] || [], f.current[u][t].push(c), function () {
            return n(u, c);
          };
        },
        removeListener: n
      };
    }, []),
    l = u.useCallback(function (t) {
      var u,
        o,
        l = t.type,
        p = t.data,
        v = t.target,
        s = t.canPreventDefault,
        b = f.current[l] || {},
        y = void 0 !== v ? null == (u = b[v]) ? void 0 : u.slice() : (o = []).concat.apply(o, (0, n.default)(Object.keys(b).map(function (t) {
          return b[t];
        }))).filter(function (t, n, u) {
          return u.lastIndexOf(t) === n;
        }),
        O = {
          get type() {
            return l;
          }
        };
      if (void 0 !== v && Object.defineProperty(O, 'target', {
        enumerable: !0,
        get: function () {
          return v;
        }
      }), void 0 !== p && Object.defineProperty(O, 'data', {
        enumerable: !0,
        get: function () {
          return p;
        }
      }), s) {
        var j = !1;
        Object.defineProperties(O, {
          defaultPrevented: {
            enumerable: !0,
            get: function () {
              return j;
            }
          },
          preventDefault: {
            enumerable: !0,
            value: function () {
              j = !0;
            }
          }
        });
      }
      return null == c.current || c.current(O), null == y || y.forEach(function (t) {
        return t(O);
      }), O;
    }, []);
  return u.useMemo(function () {
    return {
      create: o,
      emit: l
    };
  }, [o, l]);
};
var n = t(r(d[1])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = c(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var p = o ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(f, l, p) : f[l] = t[l];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[2]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (c = function (t) {
    return t ? u : n;
  })(t);
}
}
