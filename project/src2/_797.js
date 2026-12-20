/*!
 * module 797
 * deps: [1,155,156,161,157,159,162,55,2,582,740,739,798,799]
 */
export default function __module_797__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = O(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(u, c, s) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[7])),
  p = r(d[8]),
  y = r(d[9]),
  v = t(r(d[10])),
  h = t(r(d[11])),
  b = t(r(d[12])),
  w = t(r(d[13]));
function O(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (O = function (t) {
    return t ? o : n;
  })(t);
}
function P() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function j() {
  return (j = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (t[u] = o[u]);
    }
    return t;
  }).apply(this, arguments);
}
function S(t, n) {
  var o = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(t);
    n && (u = u.filter(function (n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable;
    })), o.push.apply(o, u);
  }
  return o;
}
function C(t) {
  for (var n = 1; n < arguments.length; n++) {
    var o = null != arguments[n] ? arguments[n] : {};
    n % 2 ? S(Object(o), !0).forEach(function (n) {
      E(t, n, o[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : S(Object(o)).forEach(function (n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(o, n));
    });
  }
  return t;
}
function E(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var D = null !== y.GestureHandlerRootView && void 0 !== y.GestureHandlerRootView ? y.GestureHandlerRootView : p.View,
  k = function (t) {
    (0, l.default)(w, t);
    var p,
      y,
      h = (p = w, y = P(), function () {
        var t,
          n = (0, s.default)(p);
        if (y) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function w() {
      var t;
      (0, n.default)(this, w);
      for (var o = arguments.length, l = new Array(o), c = 0; c < o; c++) l[c] = arguments[c];
      return t = h.call.apply(h, [this].concat(l)), E((0, u.default)(t), "state", {
        layout: C({
          width: 0,
          height: 0
        }, t.props.initialLayout)
      }), E((0, u.default)(t), "jumpToIndex", function (n) {
        n !== t.props.navigationState.index && t.props.onIndexChange(n);
      }), E((0, u.default)(t), "handleLayout", function (n) {
        var o = n.nativeEvent.layout,
          u = o.height,
          l = o.width;
        t.state.layout.width === l && t.state.layout.height === u || t.setState({
          layout: {
            height: u,
            width: l
          }
        });
      }), t;
    }
    return (0, o.default)(w, [{
      key: "render",
      value: function () {
        var t = this.props,
          n = t.position,
          o = t.onSwipeStart,
          u = t.onSwipeEnd,
          l = t.navigationState,
          c = t.lazy,
          s = t.lazyPreloadDistance,
          p = t.removeClippedSubviews,
          y = t.keyboardDismissMode,
          h = t.swipeEnabled,
          w = t.swipeVelocityImpact,
          O = t.timingConfig,
          P = t.springConfig,
          S = t.tabBarPosition,
          E = t.renderTabBar,
          k = t.renderScene,
          x = t.renderLazyPlaceholder,
          z = t.sceneContainerStyle,
          M = t.style,
          R = t.gestureHandlerProps,
          V = t.springVelocityScale,
          B = t.renderPager,
          H = this.state.layout;
        return f.createElement(D, {
          onLayout: this.handleLayout,
          style: [L.pager, M]
        }, B({
          navigationState: l,
          layout: H,
          keyboardDismissMode: y,
          swipeEnabled: h,
          swipeVelocityImpact: w,
          timingConfig: O,
          springConfig: P,
          onSwipeStart: o,
          onSwipeEnd: u,
          onIndexChange: this.jumpToIndex,
          springVelocityScale: V,
          removeClippedSubviews: p,
          gestureHandlerProps: R,
          children: function (t) {
            var o = t.position,
              u = t.render,
              p = t.addListener,
              y = t.removeListener,
              h = t.jumpTo,
              w = {
                position: o,
                layout: H,
                jumpTo: h
              };
            return f.createElement(f.Fragment, null, n ? f.createElement(v.default.Code, {
              exec: v.default.set(n, o)
            }) : null, 'top' === S && E(C(C({}, w), {}, {
              navigationState: l
            })), u(l.routes.map(function (t, n) {
              return f.createElement(b.default, j({}, w, {
                addListener: p,
                removeListener: y,
                key: t.key,
                index: n,
                lazy: 'function' == typeof c ? c({
                  route: t
                }) : c,
                lazyPreloadDistance: s,
                navigationState: l,
                style: z
              }), function (n) {
                return n.loading ? x({
                  route: t
                }) : k(C(C({}, w), {}, {
                  route: t
                }));
              });
            })), 'bottom' === S && E(C(C({}, w), {}, {
              navigationState: l
            })));
          }
        }));
      }
    }]), w;
  }(f.Component);
e.default = k, E(k, "defaultProps", {
  tabBarPosition: 'top',
  renderTabBar: function (t) {
    return f.createElement(h.default, t);
  },
  renderLazyPlaceholder: function () {
    return null;
  },
  keyboardDismissMode: 'auto',
  swipeEnabled: !0,
  lazy: !1,
  lazyPreloadDistance: 0,
  removeClippedSubviews: !1,
  springConfig: {},
  timingConfig: {},
  gestureHandlerProps: {},
  renderPager: function (t) {
    return f.createElement(w.default, t);
  }
});
var L = p.StyleSheet.create({
  pager: {
    flex: 1,
    overflow: 'hidden'
  }
});
}
