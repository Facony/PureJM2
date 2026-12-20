/*!
 * module 592
 * deps: [1,58,448,55,593]
 */
export default function __module_592__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    l = f.forwardRef(function (l, p) {
      var s = Object.keys(l).reduce(function (t, n) {
          var u = c;
          return u.includes(n) && (t[n] = l[n]), t;
        }, (0, n.default)({}, u)),
        v = (0, f.useRef)(),
        y = (0, f.useRef)();
      return (0, f.useImperativeHandle)(p, function () {
        var t = y.current;
        return v.current && t ? (v.current.handlerTag = t.handlerTag, v.current) : null;
      }, [v, y]), f.createElement(o.NativeViewGestureHandler, (0, n.default)({}, s, {
        ref: y
      }), f.createElement(t, (0, n.default)({}, l, {
        ref: v
      })));
    });
  return l.displayName = t.displayName || 'ComponentWrapper', l;
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = l(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = o ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(f, c, p) : f[c] = t[c];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[3])),
  o = r(d[4]);
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (l = function (t) {
    return t ? u : n;
  })(t);
}
var c = [].concat((0, u.default)(o.nativeViewProps), ['onGestureHandlerEvent', 'onGestureHandlerStateChange']);
}
