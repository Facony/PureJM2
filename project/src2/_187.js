/*!
 * module 187
 * deps: [12,63,45,188,3,189,190,77,191,192,80,5]
 */
export default function __module_187__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  s = r(d[2]),
  o = r(d[3]),
  u = r(d[4]),
  c = r(d[5]),
  l = r(d[6]),
  v = r(d[7]),
  b = r(d[8]),
  p = r(d[9]),
  f = r(d[10]),
  y = r(d[11]);
var C = !1;
function E(n) {
  var t = s.getConstants();
  t.ViewManagerNames || t.LazyViewManagersEnabled ? n = T(n, s.getDefaultEventTypes()) : (n.bubblingEventTypes = T(n.bubblingEventTypes, t.genericBubblingEventTypes), n.directEventTypes = T(n.directEventTypes, t.genericDirectEventTypes));
}
function T(n, t) {
  if (!t) return n;
  if (!n) return t;
  for (var s in t) if (t.hasOwnProperty(s)) {
    var o = t[s];
    if (n.hasOwnProperty(s)) {
      var u = n[s];
      'object' == typeof o && 'object' == typeof u && (o = T(u, o));
    }
    n[s] = o;
  }
  return n;
}
function w(n) {
  switch (n) {
    case 'CATransform3D':
      return c;
    case 'CGPoint':
      return l;
    case 'CGSize':
      return f;
    case 'UIEdgeInsets':
      return o;
  }
  return null;
}
function I(n) {
  switch (n) {
    case 'CGColor':
    case 'UIColor':
      return v;
    case 'CGColorArray':
    case 'UIColorArray':
      return b;
    case 'CGImage':
    case 'UIImage':
    case 'RCTImageSource':
      return p;
    case 'Color':
      return v;
    case 'ColorArray':
      return b;
  }
  return null;
}
m.exports = function (o) {
  var c = s.getViewManagerConfig(o);
  u(null != c && null != c.NativeProps, 'requireNativeComponent: "%s" was not found in the UIManager.', o);
  for (var l = c.baseModuleName, v = c.bubblingEventTypes, b = c.directEventTypes, p = c.NativeProps; l;) {
    var f = s.getViewManagerConfig(l);
    f ? (v = n({}, f.bubblingEventTypes, v), b = n({}, f.directEventTypes, b), p = n({}, f.NativeProps, p), l = f.baseModuleName) : (y(!1, 'Base module "%s" does not exist', l), l = null);
  }
  var T = {};
  for (var N in p) {
    var M = p[N],
      P = w(M),
      h = I(M);
    T[N] = null == P && null == h || {
      diff: P,
      process: h
    };
  }
  return T.style = t, n(c, {
    uiViewClassName: o,
    validAttributes: T,
    bubblingEventTypes: v,
    directEventTypes: b
  }), C || (E(c), C = !0), c;
};

}
