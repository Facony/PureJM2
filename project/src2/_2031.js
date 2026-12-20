/*!
 * module 2031
 * deps: [55,2]
 */
export default function __module_2031__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n) {
  var u = {
    testID: n.testID,
    progress: n.progress,
    progressTintColor: n.progressTintColor,
    trackTintColor: n.trackTintColor,
    isIndeterminate: n.isIndeterminate,
    style: [{
      height: 20
    }, n.style]
  };
  return t.createElement(o, u);
};
var t = function (t, o) {
  if (!o && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var u = n(o);
  if (u && u.has(t)) return u.get(t);
  var s = {},
    f = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
    var c = f ? Object.getOwnPropertyDescriptor(t, l) : null;
    c && (c.get || c.set) ? Object.defineProperty(s, l, c) : s[l] = t[l];
  }
  s.default = t, u && u.set(t, s);
  return s;
}(r(d[0]));
function n(t) {
  if ("function" != typeof WeakMap) return null;
  var o = new WeakMap(),
    u = new WeakMap();
  return (n = function (t) {
    return t ? u : o;
  })(t);
}
var o = (0, r(d[1]).requireNativeComponent)('RNCProgressView');

}
