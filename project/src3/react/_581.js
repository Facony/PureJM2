/*!
 * module 581
 * deps: [1,58,55,582,605]
 */
export default function __module_581__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.PanGestureHandler = function (t) {
  var l = u.useRef(null);
  return u.createElement(f.default.Provider, {
    value: l
  }, u.createElement(o.PanGestureHandler, (0, n.default)({}, t, {
    ref: l
  })));
}, Object.defineProperty(e, "GestureHandlerRootView", {
  enumerable: !0,
  get: function () {
    return o.GestureHandlerRootView;
  }
}), Object.defineProperty(e, "GestureState", {
  enumerable: !0,
  get: function () {
    return o.State;
  }
}), Object.defineProperty(e, "PanGestureHandlerGestureEvent", {
  enumerable: !0,
  get: function () {
    return o.PanGestureHandlerGestureEvent;
  }
});
var n = t(r(d[1])),
  u = function (t, n) {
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
  }(r(d[2])),
  o = r(d[3]),
  f = t(r(d[4]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (l = function (t) {
    return t ? u : n;
  })(t);
}

}
