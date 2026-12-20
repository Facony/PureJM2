/*!
 * module 472
 * deps: [1,55,466,465]
 */
export default function __module_472__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = t.key,
    c = t.options,
    f = t.navigation,
    s = n.useRef(c),
    p = n.useRef({}),
    v = n.useContext(l.default).onOptionsChange,
    O = n.useContext(u.default).addOptionsGetter,
    y = n.useCallback(function () {
      var t,
        n,
        u = null == (t = null == f ? void 0 : f.isFocused()) || t,
        l = Object.keys(p.current).length;
      u && !l && v(null != (n = s.current) ? n : {});
    }, [f, v]);
  n.useEffect(function () {
    return s.current = c, y(), null == f ? void 0 : f.addListener('focus', y);
  }, [f, c, y]);
  var b = n.useCallback(function () {
      for (var t in p.current) if (p.current.hasOwnProperty(t)) {
        var n,
          u,
          l = null == (n = (u = p.current)[t]) ? void 0 : n.call(u);
        if (null !== l) return l;
      }
      return null;
    }, []),
    k = n.useCallback(function () {
      var t,
        n = null == (t = null == f ? void 0 : f.isFocused()) || t;
      if (!n) return null;
      var u = b();
      return null !== u ? u : s.current;
    }, [f, b]);
  return n.useEffect(function () {
    return null == O ? void 0 : O(o, k);
  }, [k, O, o]), {
    addOptionsGetter: n.useCallback(function (t, n) {
      return p.current[t] = n, y(), function () {
        delete p.current[t], y();
      };
    }, [y]),
    getCurrentOptions: k
  };
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = o(n);
    if (u && u.has(t)) return u.get(t);
    var l = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, f) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, f, s) : l[f] = t[f];
    }
    l.default = t, u && u.set(t, l);
    return l;
  }(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
}
