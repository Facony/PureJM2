/*!
 * module 585
 * deps: [1,55,2,419,586]
 */
export default function __module_585__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, u) {
  function l(o) {
    return n.createElement(f.default, {
      style: [c.container, u]
    }, n.createElement(t, o));
  }
  return l.displayName = "gestureHandlerRootHOC(" + (t.displayName || t.name) + ")", (0, o.default)(l, t), l;
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = l(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(o, c, p) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[1])),
  u = r(d[2]),
  o = t(r(d[3])),
  f = t(r(d[4]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (l = function (t) {
    return t ? u : n;
  })(t);
}
var c = u.StyleSheet.create({
  container: {
    flex: 1
  }
});

}
