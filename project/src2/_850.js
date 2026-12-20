/*!
 * module 850
 * deps: [1,481,2,829]
 */
export default function __module_850__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.reversePercentage = e.buildAnimations = e.makeSlideTranslation = e.initializeAnimations = void 0;
var n = t(r(d[1])),
  o = r(d[2]),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = u(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = s ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, f, c) : l[f] = t[f];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[3]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (u = function (t) {
    return t ? o : n;
  })(t);
}
var s = o.Dimensions.get('window'),
  f = s.height,
  c = s.width;
e.initializeAnimations = function () {
  var t = {
    slideInDown: p('translateY', -f, 0),
    slideInUp: p('translateY', f, 0),
    slideInLeft: p('translateX', -c, 0),
    slideInRight: p('translateX', c, 0),
    slideOutDown: p('translateY', 0, f),
    slideOutUp: p('translateY', 0, -f),
    slideOutLeft: p('translateX', 0, -c),
    slideOutRight: p('translateX', 0, c)
  };
  l.initializeRegistryWithDefinitions(t);
};
var p = function (t, o, l) {
  return {
    from: (0, n.default)({}, t, o),
    to: (0, n.default)({}, t, l)
  };
};
e.makeSlideTranslation = p;
e.buildAnimations = function (t) {
  var n,
    o,
    l = t.animationIn,
    u = t.animationOut;
  if (O(l)) {
    var s = JSON.stringify(l);
    v(s, l), n = s;
  } else n = l;
  if (O(u)) {
    var f = JSON.stringify(u);
    v(f, u), o = f;
  } else o = u;
  return {
    animationIn: n,
    animationOut: o
  };
};
e.reversePercentage = function (t) {
  return -(t - 1);
};
var v = function (t, n) {
    l.registerAnimation(t, l.createAnimation(n));
  },
  O = function (t) {
    return null !== t && 'object' == typeof t;
  };
}
