/*!
 * module 640
 * deps: [1,58,55,441,609,641,642]
 */
export default function __module_640__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  n = function (t, o) {
    if (!o && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = p(o);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, f, c) : l[f] = t[f];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[2])),
  l = r(d[3]),
  u = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    n = new WeakMap();
  return (p = function (t) {
    return t ? n : o;
  })(t);
}
var s = n.memo(function (t) {
  var p,
    s = t.scene,
    v = t.previous,
    y = t.layout,
    h = t.insets,
    k = t.navigation,
    T = t.styleInterpolator,
    b = s.descriptor.options,
    O = 'function' != typeof b.headerTitle && void 0 !== b.headerTitle ? b.headerTitle : void 0 !== b.title ? b.title : s.route.name;
  if (void 0 !== b.headerBackTitle) p = b.headerBackTitle;else if (v) {
    var j = v.descriptor.options;
    p = 'function' != typeof j.headerTitle && void 0 !== j.headerTitle ? j.headerTitle : void 0 !== j.title ? j.title : v.route.name;
  }
  var P = n.useCallback((0, c.default)(function () {
    k.isFocused() && k.canGoBack() && k.dispatch((0, o.default)({}, l.StackActions.pop(), {
      source: s.route.key
    }));
  }, 50), [k, s.route.key]);
  return n.createElement(u.default, (0, o.default)({}, b, {
    insets: h,
    layout: y,
    scene: s,
    title: O,
    leftLabel: p,
    headerTitle: 'function' != typeof b.headerTitle ? function (t) {
      return n.createElement(f.default, t);
    } : b.headerTitle,
    onGoBack: v ? P : void 0,
    styleInterpolator: T
  }));
});
e.default = s;
}
