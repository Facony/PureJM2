/*!
 * module 493
 * deps: [1,55,468]
 */
export default function __module_493__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = t.state,
    f = t.emitter,
    c = n.useContext(u.default),
    l = n.useRef(),
    s = o.routes[o.index].key;
  n.useEffect(function () {
    return null == c ? void 0 : c.addListener('focus', function () {
      l.current = s, f.emit({
        type: 'focus',
        target: s
      });
    });
  }, [s, f, c]), n.useEffect(function () {
    return null == c ? void 0 : c.addListener('blur', function () {
      l.current = void 0, f.emit({
        type: 'blur',
        target: s
      });
    });
  }, [s, f, c]), n.useEffect(function () {
    var t = l.current;
    l.current = s, void 0 !== t || c || f.emit({
      type: 'focus',
      target: s
    }), t === s || c && !c.isFocused() || void 0 !== t && (f.emit({
      type: 'blur',
      target: t
    }), f.emit({
      type: 'focus',
      target: s
    }));
  }, [s, f, c]);
};
var n = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = o(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var s = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      s && (s.get || s.set) ? Object.defineProperty(f, l, s) : f[l] = t[l];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[1])),
  u = t(r(d[2]));
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (o = function (t) {
    return t ? u : n;
  })(t);
}
}
