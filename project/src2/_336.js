/*!
 * module 336
 * deps: [8,12,13,53,55,337,233,338,232,83]
 */
export default function __module_336__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = n(r(d[1])),
  s = n(r(d[2])),
  o = n(r(d[3])),
  l = function (n, t) {
    if (!t && n && n.__esModule) return n;
    if (null === n || "object" != typeof n && "function" != typeof n) return {
      default: n
    };
    var s = P(t);
    if (s && s.has(n)) return s.get(n);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in n) if ("default" !== u && Object.prototype.hasOwnProperty.call(n, u)) {
      var f = l ? Object.getOwnPropertyDescriptor(n, u) : null;
      f && (f.get || f.set) ? Object.defineProperty(o, u, f) : o[u] = n[u];
    }
    o.default = n, s && s.set(n, o);
    return o;
  }(r(d[4])),
  u = n(r(d[5])),
  f = (r(d[6]), n(r(d[7]))),
  c = r(d[8]),
  p = n(r(d[9]));
function P(n) {
  if ("function" != typeof WeakMap) return null;
  var t = new WeakMap(),
    s = new WeakMap();
  return (P = function (n) {
    return n ? s : t;
  })(n);
}
function y(n) {
  var t = (0, l.useState)(!1),
    o = (0, s.default)(t, 2),
    u = o[0],
    f = o[1];
  return [u || n, f];
}
var b = l.memo(l.forwardRef(function (n, P) {
  var b = n.accessible,
    v = n.android_disableSound,
    O = n.android_ripple,
    _ = n.children,
    M = n.delayLongPress,
    h = n.disabled,
    j = n.focusable,
    w = n.onLongPress,
    S = n.onPress,
    L = n.onPressIn,
    R = n.onPressOut,
    I = n.pressRetentionOffset,
    k = n.style,
    W = n.testOnly_pressed,
    D = (0, o.default)(n, ["accessible", "android_disableSound", "android_ripple", "children", "delayLongPress", "disabled", "focusable", "onLongPress", "onPress", "onPressIn", "onPressOut", "pressRetentionOffset", "style", "testOnly_pressed"]),
    z = (0, l.useRef)(null);
  (0, l.useImperativeHandle)(P, function () {
    return z.current;
  });
  var E = (0, u.default)(O, z),
    H = y(!0 === W),
    N = (0, s.default)(H, 2),
    q = N[0],
    x = N[1],
    A = (0, c.normalizeRect)(n.hitSlop),
    B = (0, l.useMemo)(function () {
      return {
        disabled: h,
        hitSlop: A,
        pressRectOffset: I,
        android_disableSound: v,
        delayLongPress: M,
        onLongPress: w,
        onPress: S,
        onPressIn: function (n) {
          null != E && E.onPressIn(n), x(!0), null != L && L(n);
        },
        onPressMove: null == E ? void 0 : E.onPressMove,
        onPressOut: function (n) {
          null != E && E.onPressOut(n), x(!1), null != R && R(n);
        }
      };
    }, [v, E, M, h, A, w, S, L, R, I, x]),
    C = (0, f.default)(B);
  return l.createElement(p.default, (0, t.default)({}, D, C, null == E ? void 0 : E.viewProps, {
    accessible: !1 !== b,
    focusable: !1 !== j,
    hitSlop: A,
    ref: z,
    style: 'function' == typeof k ? k({
      pressed: q
    }) : k
  }), 'function' == typeof _ ? _({
    pressed: q
  }) : _, null);
}));
b.displayName = 'Pressable';
var v = b;
e.default = v;
}
