/*!
 * module 2149
 * deps: [1,58,456,441,55,2,327,607,2150]
 */
export default function __module_2149__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var p = t.state,
    b = t.navigation,
    S = t.descriptors,
    O = p.key,
    P = p.routes,
    E = (0, o.useTheme)().colors;
  return c.createElement(l.ScreenStack, {
    style: v.container
  }, P.map(function (t) {
    var l = S[t.key],
      p = l.options,
      P = l.render,
      h = p.gestureEnabled,
      j = p.replaceAnimation,
      A = void 0 === j ? 'pop' : j,
      w = p.stackPresentation,
      M = void 0 === w ? 'push' : w,
      _ = p.stackAnimation,
      D = p.contentStyle,
      W = [v.container, 'transparentModal' !== M && {
        backgroundColor: E.background
      }, D];
    return c.createElement(f, {
      key: t.key,
      style: s.StyleSheet.absoluteFill,
      gestureEnabled: !y && h,
      replaceAnimation: A,
      stackPresentation: M,
      stackAnimation: _,
      onWillAppear: function () {
        b.emit({
          type: 'transitionStart',
          data: {
            closing: !1
          },
          target: t.key
        });
      },
      onWillDisappear: function () {
        b.emit({
          type: 'transitionStart',
          data: {
            closing: !0
          },
          target: t.key
        });
      },
      onAppear: function () {
        b.emit({
          type: 'appear',
          target: t.key
        }), b.emit({
          type: 'transitionEnd',
          data: {
            closing: !1
          },
          target: t.key
        });
      },
      onDisappear: function () {
        b.emit({
          type: 'transitionEnd',
          data: {
            closing: !0
          },
          target: t.key
        });
      },
      onDismissed: function () {
        b.emit({
          type: 'dismiss',
          target: t.key
        }), b.dispatch((0, n.default)({}, o.StackActions.pop(), {
          source: t.key,
          target: O
        }));
      }
    }, c.createElement(u.default, (0, n.default)({}, p, {
      route: t
    })), c.createElement(k, {
      style: W,
      stackPresentation: M
    }, P()));
  }));
};
var n = t(r(d[1])),
  o = (t(r(d[2])), r(d[3])),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = p(n);
    if (o && o.has(t)) return o.get(t);
    var c = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var u = s ? Object.getOwnPropertyDescriptor(t, l) : null;
      u && (u.get || u.set) ? Object.defineProperty(c, l, u) : c[l] = t[l];
    }
    c.default = t, o && o.set(t, c);
    return c;
  }(r(d[4])),
  s = r(d[5]),
  l = (t(r(d[6])), r(d[7])),
  u = t(r(d[8]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (p = function (t) {
    return t ? o : n;
  })(t);
}
var f = l.Screen,
  y = 'android' === s.Platform.OS,
  k = s.View;
var v = s.StyleSheet.create({
  container: {
    flex: 1
  }
});
}
