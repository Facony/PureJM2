/*!
 * module 739
 * deps: [1,155,156,161,157,159,162,55,2,740,793,796,795]
 */
export default function __module_739__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  c = t(r(d[5])),
  s = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = w(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = u ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(l, c, s) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[7])),
  h = r(d[8]),
  b = t(r(d[9])),
  y = t(r(d[10])),
  p = t(r(d[11])),
  v = t(r(d[12]));
function w(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (w = function (t) {
    return t ? o : n;
  })(t);
}
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
function T(t, n) {
  var o = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(t);
    n && (l = l.filter(function (n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable;
    })), o.push.apply(o, l);
  }
  return o;
}
function O(t) {
  for (var n = 1; n < arguments.length; n++) {
    var o = null != arguments[n] ? arguments[n] : {};
    n % 2 ? T(Object(o), !0).forEach(function (n) {
      W(t, n, o[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : T(Object(o)).forEach(function (n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(o, n));
    });
  }
  return t;
}
function W(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var P = function (t) {
    var n = requestAnimationFrame(function () {
      n = requestAnimationFrame(t);
    });
    return function () {
      return cancelAnimationFrame(n);
    };
  },
  C = function (t) {
    (0, u.default)(C, t);
    var p,
      w,
      T = (p = C, w = S(), function () {
        var t,
          n = (0, s.default)(p);
        if (w) {
          var o = (0, s.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function C() {
      var t;
      (0, n.default)(this, C);
      for (var o = arguments.length, u = new Array(o), c = 0; c < o; c++) u[c] = arguments[c];
      return t = T.call.apply(T, [this].concat(u)), W((0, l.default)(t), "state", {
        layout: {
          width: 0,
          height: 0
        },
        tabWidths: {}
      }), W((0, l.default)(t), "measuredTabWidths", {}), W((0, l.default)(t), "scrollAmount", new b.default.Value(0)), W((0, l.default)(t), "scrollViewRef", f.createRef()), W((0, l.default)(t), "cancelNextFrameCb", void 0), W((0, l.default)(t), "getFlattenedTabWidth", function (t) {
        var n = h.StyleSheet.flatten(t);
        return n ? n.width : void 0;
      }), W((0, l.default)(t), "getComputedTabWidth", function (t, n, o, l, u, c) {
        if ('auto' === c) return u[o[t].key] || 0;
        switch (typeof c) {
          case 'number':
            return c;
          case 'string':
            if (c.endsWith('%')) {
              var s = parseFloat(c);
              if (Number.isFinite(s)) return n.width * (s / 100);
            }
        }
        return l ? n.width / 5 * 2 : n.width / o.length;
      }), W((0, l.default)(t), "getMemoizedTabWidthGettter", (0, v.default)(function (n, o, l, u, c) {
        return function (s) {
          return t.getComputedTabWidth(s, n, o, l, u, c);
        };
      })), W((0, l.default)(t), "getMaxScrollDistance", function (t, n) {
        return t - n;
      }), W((0, l.default)(t), "getTabBarWidth", function (n, o) {
        var l = o.layout,
          u = o.tabWidths,
          c = n.scrollEnabled,
          s = n.tabStyle,
          f = n.navigationState.routes;
        return f.reduce(function (n, o, h) {
          return n + t.getComputedTabWidth(h, l, f, c, u, t.getFlattenedTabWidth(s));
        }, 0);
      }), W((0, l.default)(t), "normalizeScrollValue", function (n, o, l) {
        var u = o.layout,
          c = t.getTabBarWidth(n, o),
          s = t.getMaxScrollDistance(c, u.width),
          f = Math.max(Math.min(l, s), 0);
        return 'android' === h.Platform.OS && h.I18nManager.isRTL ? s - f : f;
      }), W((0, l.default)(t), "getScrollAmount", function (n, o, l) {
        var u = o.layout,
          c = o.tabWidths,
          s = n.scrollEnabled,
          f = n.tabStyle,
          h = n.navigationState.routes,
          b = Array.from({
            length: l + 1
          }).reduce(function (n, o, b) {
            var y = t.getComputedTabWidth(b, u, h, s, c, t.getFlattenedTabWidth(f));
            return n + (l === b ? y / 2 : y);
          }, 0) - u.width / 2;
        return t.normalizeScrollValue(n, o, b);
      }), W((0, l.default)(t), "resetScroll", function (n) {
        if (t.props.scrollEnabled) {
          var o,
            l,
            u = 'function' == typeof (null === (o = t.scrollViewRef.current) || void 0 === o ? void 0 : o.scrollTo) ? t.scrollViewRef.current : null === (l = t.scrollViewRef.current) || void 0 === l ? void 0 : l.getNode();
          null === u || void 0 === u || u.scrollTo({
            x: t.getScrollAmount(t.props, t.state, n),
            animated: !0
          });
        }
      }), W((0, l.default)(t), "handleLayout", function (n) {
        var o,
          u = n.nativeEvent.layout,
          c = u.height,
          s = u.width;
        t.state.layout.width === s && t.state.layout.height === c || (null === (o = t.cancelNextFrameCb) || void 0 === o || o.call((0, l.default)(t)), t.cancelNextFrameCb = P(function () {
          return t.setState({
            layout: {
              height: c,
              width: s
            }
          });
        }));
      }), W((0, l.default)(t), "getTranslateX", (0, v.default)(function (t, n) {
        return b.default.multiply('android' === h.Platform.OS && h.I18nManager.isRTL ? b.default.sub(n, t) : t, h.I18nManager.isRTL ? 1 : -1);
      })), t;
    }
    return (0, o.default)(C, [{
      key: "componentDidUpdate",
      value: function (t, n) {
        var o = this.props.navigationState,
          l = this.state,
          u = l.layout,
          c = l.tabWidths;
        if (t.navigationState.routes.length !== o.routes.length || t.navigationState.index !== o.index || n.layout.width !== u.width || n.tabWidths !== c) {
          if (!('auto' !== this.getFlattenedTabWidth(this.props.tabStyle) || u.width && o.routes.every(function (t) {
            return 'number' == typeof c[t.key];
          }))) return;
          this.resetScroll(o.index);
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        var t;
        null === (t = this.cancelNextFrameCb) || void 0 === t || t.call(this);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          n = this.props,
          o = n.position,
          l = n.navigationState,
          u = n.jumpTo,
          c = n.scrollEnabled,
          s = n.bounces,
          p = n.getAccessibilityLabel,
          v = n.getAccessible,
          w = n.getLabelText,
          S = n.getTestID,
          T = n.renderBadge,
          W = n.renderIcon,
          P = n.renderLabel,
          C = n.renderTabBarItem,
          x = n.activeColor,
          L = n.inactiveColor,
          E = n.pressColor,
          k = n.pressOpacity,
          A = n.onTabPress,
          D = n.onTabLongPress,
          M = n.tabStyle,
          R = n.labelStyle,
          F = n.indicatorStyle,
          I = n.contentContainerStyle,
          V = n.style,
          B = n.indicatorContainerStyle,
          z = this.state,
          N = z.layout,
          _ = z.tabWidths,
          U = l.routes,
          X = 'auto' === this.getFlattenedTabWidth(M),
          q = this.getTabBarWidth(this.props, this.state),
          G = "".concat(40 * U.length, "%"),
          H = this.getTranslateX(this.scrollAmount, this.getMaxScrollDistance(q, N.width));
        return f.createElement(b.default.View, {
          onLayout: this.handleLayout,
          style: [j.tabBar, V]
        }, f.createElement(b.default.View, {
          pointerEvents: "none",
          style: [j.indicatorContainer, c ? {
            transform: [{
              translateX: H
            }]
          } : null, q ? {
            width: q
          } : c ? {
            width: G
          } : null, B]
        }, this.props.renderIndicator({
          position: o,
          layout: N,
          navigationState: l,
          jumpTo: u,
          width: X ? 'auto' : "".concat(100 / U.length, "%"),
          style: F,
          getTabWidth: this.getMemoizedTabWidthGettter(N, U, c, _, this.getFlattenedTabWidth(M))
        })), f.createElement(h.View, {
          style: j.scroll
        }, f.createElement(b.default.ScrollView, {
          horizontal: !0,
          accessibilityRole: "tablist",
          keyboardShouldPersistTaps: "handled",
          scrollEnabled: c,
          bounces: s,
          alwaysBounceHorizontal: !1,
          scrollsToTop: !1,
          showsHorizontalScrollIndicator: !1,
          automaticallyAdjustContentInsets: !1,
          overScrollMode: "never",
          contentContainerStyle: [j.tabContent, c ? {
            width: q || G
          } : j.container, I],
          scrollEventThrottle: 16,
          onScroll: b.default.event([{
            nativeEvent: {
              contentOffset: {
                x: this.scrollAmount
              }
            }
          }]),
          ref: this.scrollViewRef
        }, U.map(function (n) {
          var u = {
            key: n.key,
            position: o,
            route: n,
            navigationState: l,
            getAccessibilityLabel: p,
            getAccessible: v,
            getLabelText: w,
            getTestID: S,
            renderBadge: T,
            renderIcon: W,
            renderLabel: P,
            activeColor: x,
            inactiveColor: L,
            pressColor: E,
            pressOpacity: k,
            onLayout: X ? function (o) {
              t.measuredTabWidths[n.key] = o.nativeEvent.layout.width, U.every(function (n) {
                return 'number' == typeof t.measuredTabWidths[n.key];
              }) && t.setState({
                tabWidths: O({}, t.measuredTabWidths)
              });
            } : void 0,
            onPress: function () {
              var o = {
                route: n,
                defaultPrevented: !1,
                preventDefault: function () {
                  o.defaultPrevented = !0;
                }
              };
              null === A || void 0 === A || A(o), o.defaultPrevented || t.props.jumpTo(n.key);
            },
            onLongPress: function () {
              return null === D || void 0 === D ? void 0 : D({
                route: n
              });
            },
            labelStyle: R,
            style: M
          };
          return C ? C(u) : f.createElement(y.default, u);
        }))));
      }
    }]), C;
  }(f.Component);
e.default = C, W(C, "defaultProps", {
  getLabelText: function (t) {
    var n = t.route;
    return 'string' == typeof n.title ? n.title.toUpperCase() : n.title;
  },
  getAccessible: function (t) {
    var n = t.route;
    return void 0 === n.accessible || n.accessible;
  },
  getAccessibilityLabel: function (t) {
    var n = t.route;
    return 'string' == typeof n.accessibilityLabel ? n.accessibilityLabel : 'string' == typeof n.title ? n.title : void 0;
  },
  getTestID: function (t) {
    return t.route.testID;
  },
  renderIndicator: function (t) {
    return f.createElement(p.default, t);
  }
});
var j = h.StyleSheet.create({
  container: {
    flex: 1
  },
  scroll: {
    overflow: h.Platform.select({
      default: 'scroll',
      web: void 0
    })
  },
  tabBar: {
    backgroundColor: '#2196f3',
    elevation: 4,
    shadowColor: 'black',
    shadowOpacity: .1,
    shadowRadius: h.StyleSheet.hairlineWidth,
    shadowOffset: {
      height: h.StyleSheet.hairlineWidth,
      width: 0
    },
    zIndex: 1
  },
  tabContent: {
    flexDirection: 'row',
    flexWrap: 'nowrap'
  },
  indicatorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  }
});
}
