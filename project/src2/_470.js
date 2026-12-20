/*!
 * module 470
 * deps: [55]
 */
export default function __module_470__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function () {
  var n = t.useRef({
      action: [],
      focus: []
    }).current,
    u = t.useCallback(function (t, u) {
      return n[t].push(u), function () {
        var f = n[t].indexOf(u);
        n[t].splice(f, 1);
      };
    }, [n]);
  return {
    listeners: n,
    addListener: u
  };
};
var t = function (t, u) {
  if (!u && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var f = n(u);
  if (f && f.has(t)) return f.get(t);
  var o = {},
    c = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var p = c ? Object.getOwnPropertyDescriptor(t, l) : null;
    p && (p.get || p.set) ? Object.defineProperty(o, l, p) : o[l] = t[l];
  }
  o.default = t, f && f.set(t, o);
  return o;
}(r(d[0]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var u = new WeakMap(),
    f = new WeakMap();
  return (n = function (t) {
    return t ? f : u;
  })(t);
}

}
