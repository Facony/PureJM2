/*!
 * module 533
 * deps: [1,55,442,534]
 */
export default function __module_533__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = f(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var v = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      v && (v.get || v.set) ? Object.defineProperty(u, l, v) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[1])),
  o = r(d[2]),
  u = t(r(d[3]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (f = function (t) {
    return t ? o : n;
  })(t);
}
var c = n.forwardRef(function (t, f) {
  var c = t.children,
    l = t.location;
  n.useEffect(function () {
    console.error("'ServerContainer' should only be used on the server with 'react-dom/server' for SSR.");
  }, []);
  var v = {};
  if (f) {
    var p = {
      getCurrentOptions: function () {
        return v.options;
      }
    };
    'function' == typeof f ? f(p) : f.current = p;
  }
  return n.createElement(u.default.Provider, {
    value: {
      location: l
    }
  }, n.createElement(o.CurrentRenderContext.Provider, {
    value: v
  }, c));
});
e.default = c;
}
