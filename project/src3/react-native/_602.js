/*!
 * module 602
 * deps: [1,58,55,2,592]
 */
export default function __module_602__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.FlatList = e.DrawerLayoutAndroid = e.TextInput = e.Switch = e.ScrollView = void 0;
var n = t(r(d[1])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = f(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var p = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, c, p) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[2])),
  u = r(d[3]),
  l = t(r(d[4]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (f = function (t) {
    return t ? o : n;
  })(t);
}
var c = (0, l.default)(u.ScrollView, {
  disallowInterruption: !0,
  shouldCancelWhenOutside: !1
});
e.ScrollView = c;
var p = (0, l.default)(u.Switch, {
  shouldCancelWhenOutside: !1,
  shouldActivateOnStart: !0,
  disallowInterruption: !0
});
e.Switch = p;
var s = (0, l.default)(u.TextInput);
e.TextInput = s;
var w = (0, l.default)(u.DrawerLayoutAndroid, {
  disallowInterruption: !0
});
e.DrawerLayoutAndroid = w, w.positions = {
  Left: 'left',
  Right: 'right'
};
var v = o.forwardRef(function (t, l) {
  return o.createElement(u.FlatList, (0, n.default)({
    ref: l
  }, t, {
    renderScrollComponent: function (t) {
      return o.createElement(c, t);
    }
  }));
});
e.FlatList = v;
}
