/*!
 * module 810
 * deps: [1,811,823,824]
 */
export default function __module_810__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "FA5Style", {
  enumerable: !0,
  get: function () {
    return u.FA5Style;
  }
}), e.getImageSourceSync = e.getImageSource = e.TabBarItemIOS = e.TabBarItem = e.Button = e.default = void 0;
var u = r(d[1]),
  o = t(r(d[2])),
  c = t(r(d[3])),
  n = (0, u.createFA5iconSet)(o.default, c.default, !1),
  I = n;
e.default = I;
var S = n.Button,
  b = n.TabBarItem,
  l = n.TabBarItemIOS,
  B = n.getImageSource,
  f = n.getImageSourceSync;
e.getImageSourceSync = f, e.getImageSource = B, e.TabBarItemIOS = l, e.TabBarItem = b, e.Button = S;
}
