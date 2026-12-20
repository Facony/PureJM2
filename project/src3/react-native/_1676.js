/*!
 * module 1676
 * deps: [1677,1678]
 */
export default function __module_1676__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.props2transform = o, e.transformToMatrix = u, e.default = function (l) {
  if (Array.isArray(l)) return l;
  if ('string' == typeof l) try {
    var s = (0, t.parse)(l);
    return [s[0], s[3], s[1], s[4], s[2], s[5]];
  } catch (t) {
    return console.error(t), n.identity;
  }
  return u(o(l), l.transform);
};
var n = r(d[0]),
  t = r(d[1]);
function l(t) {
  var l = t.x,
    s = t.y,
    o = t.originX,
    u = t.originY,
    y = t.scaleX,
    f = t.scaleY,
    c = t.rotation,
    p = t.skewX,
    A = t.skewY;
  (0, n.appendTransform)(l + o, s + u, y, f, c, p, A, o, u);
}
function s(n, t, l, s) {
  var o, u;
  if ('number' == typeof n) o = u = n;else if ('string' == typeof n) {
    var y = n.split(/\s*,\s*/);
    2 === y.length ? (o = +y[0], u = +y[1]) : 1 === y.length && (o = u = +y[0]);
  } else Array.isArray(n) && (2 === n.length ? (o = +n[0], u = +n[1]) : 1 === n.length && (o = u = +n[0]));
  return t = +t, isNaN(t) || (o = t), l = +l, isNaN(l) || (u = l), [o || s || 0, u || s || 0];
}
function o(n) {
  var t = n.rotation,
    l = n.translate,
    o = n.translateX,
    u = n.translateY,
    y = n.origin,
    f = n.originX,
    c = n.originY,
    p = n.scale,
    A = n.scaleX,
    v = n.scaleY,
    X = n.skew,
    Y = n.skewX,
    h = n.skewY,
    w = n.x,
    k = n.y;
  if (null == t && null == l && null == o && null == u && null == y && null == f && null == c && null == p && null == A && null == v && null == X && null == Y && null == h && null == w && null == k) return null;
  (Array.isArray(w) || Array.isArray(k)) && console.warn('Passing SvgLengthList to x or y attribute where SvgLength expected');
  var x = s(l, o || (Array.isArray(w) ? w[0] : w), u || (Array.isArray(k) ? k[0] : k)),
    b = s(y, f, c),
    N = s(p, A, v, 1),
    _ = s(X, Y, h);
  return {
    rotation: null == t ? 0 : +t || 0,
    originX: b[0],
    originY: b[1],
    scaleX: N[0],
    scaleY: N[1],
    skewX: _[0],
    skewY: _[1],
    x: x[0],
    y: x[1]
  };
}
function u(s, u) {
  if (!s && !u) return null;
  if ((0, n.reset)(), s && l(s), u) if (Array.isArray(u)) 'number' == typeof u[0] && (0, n.append)(u[0], u[1], u[2], u[3], u[4], u[5]);else if ('string' == typeof u) try {
    var y = (0, t.parse)(u);
    (0, n.append)(y[0], y[3], y[1], y[4], y[2], y[5]);
  } catch (n) {
    console.error(n);
  } else {
    var f = o(u);
    f && l(f);
  }
  return (0, n.toArray)();
}

}
