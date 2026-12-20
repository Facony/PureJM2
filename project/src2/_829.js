/*!
 * module 829
 * deps: [1,2,830,836,838,835]
 */
export default function __module_829__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "registerAnimation", {
  enumerable: !0,
  get: function () {
    return u.registerAnimation;
  }
}), Object.defineProperty(e, "initializeRegistryWithDefinitions", {
  enumerable: !0,
  get: function () {
    return u.initializeRegistryWithDefinitions;
  }
}), Object.defineProperty(e, "createAnimation", {
  enumerable: !0,
  get: function () {
    return l.default;
  }
}), e.Image = e.Text = e.View = e.createAnimatableComponent = void 0;
var n = r(d[1]),
  o = t(r(d[2])),
  u = r(d[3]),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var p = f ? Object.getOwnPropertyDescriptor(t, l) : null;
      p && (p.get || p.set) ? Object.defineProperty(u, l, p) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[4])),
  l = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
(0, u.initializeRegistryWithDefinitions)(f);
var p = o.default;
e.createAnimatableComponent = p;
var s = (0, o.default)(n.View);
e.View = s;
var y = (0, o.default)(n.Text);
e.Text = y;
var b = (0, o.default)(n.Image);
e.Image = b;
}
