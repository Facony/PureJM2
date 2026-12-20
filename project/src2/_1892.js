/*!
 * module 1892
 * deps: [1,58,155,156,157,159,162,55,69,2,1893,1875,1899,1879]
 */
export default function __module_1892__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  c = t(r(d[5])),
  u = t(r(d[6])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = T(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var u = s ? Object.getOwnPropertyDescriptor(t, c) : null;
      u && (u.get || u.set) ? Object.defineProperty(l, c, u) : l[c] = t[c];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[7])),
  p = r(d[8]),
  h = r(d[9]),
  b = r(d[10]),
  y = r(d[11]),
  v = t(r(d[12])),
  S = r(d[13]);
function T(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (T = function (t) {
    return t ? o : n;
  })(t);
}
function C() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = h.Animated.divide,
  P = h.Animated.Value,
  w = h.Animated.createAnimatedComponent,
  x = h.Animated.event,
  E = h.Animated.timing,
  V = h.Animated.ValueXY,
  A = w(h.ScrollView),
  H = function (t) {
    (0, s.default)(R, t);
    var p,
      T,
      H = (p = R, T = C(), function () {
        var t,
          n = (0, u.default)(p);
        if (T) {
          var o = (0, u.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function R(t) {
      var l;
      (0, o.default)(this, R), (l = H.call(this, t)).spring = function () {
        var t = (0, S.getSafelyScrollNode)(l.scroll);
        return t.scrollTo({
          x: 0,
          y: 40,
          animated: !0
        }), setTimeout(function () {
          setTimeout(function () {
            t.scrollTo({
              x: 0,
              y: 25,
              animated: !0
            });
          }, 200), t.scrollTo({
            x: 0,
            y: 0,
            animated: !0
          });
        }, 300);
      }, l.onScrollEndSnapToEdge = function (t) {
        var n = l.props,
          o = n.snapStartThreshold,
          s = n.snapStopThreshold,
          c = n.snapValue,
          u = s || t,
          f = c || t,
          p = l.props,
          b = p.snapToEdge,
          v = p.refreshControl,
          T = (0, S.getSafelyScrollNode)(l.scroll),
          C = l.scrollY.__getValue(),
          k = C.y,
          P = new V(C),
          w = o || t / 2,
          x = P.addListener(function (t) {
            T.scrollTo({
              x: 0,
              y: t.y,
              animated: !1
            });
          });
        if (k < -20 && !y.constants.isAndroid && !v && l.spring(k), b) {
          if (k > 0 && k < w) return y.constants.isAndroid ? l.setState({
            isFolded: !1
          }, T.scrollTo({
            x: 0,
            y: 0,
            animated: !0
          })) : E(P, {
            toValue: {
              x: 0,
              y: 0
            },
            duration: 400,
            easing: h.Easing.out(h.Easing.cubic),
            useNativeDriver: !0
          }).start(function () {
            P.removeListener(x), l.setState({
              isFolded: !1
            });
          });
          if (k >= w && k < u) return y.constants.isAndroid ? l.setState({
            isFolded: !0
          }, T.scrollTo({
            x: 0,
            y: u,
            animated: !0
          })) : E(P, {
            toValue: {
              x: 0,
              y: f
            },
            duration: 400,
            easing: h.Easing.out(h.Easing.cubic),
            useNativeDriver: !0
          }).start(function () {
            P.removeListener(x), l.setState({
              isFolded: !0
            });
          });
        }
        return null;
      }, l.onChangeTabHandler = function (t) {
        var n = l.props.onChangeTab;
        return n && n(t);
      }, l.onLayout = function (t) {
        var n = t.nativeEvent.layout,
          o = n.x,
          s = n.y,
          c = n.width,
          u = n.height;
        (0, l.props.headerSize)({
          x: o,
          y: s,
          width: c,
          height: u
        });
      }, l.goToPage = function (t) {
        var n = l.state,
          o = t * n.containerWidth;
        n.currentPage !== t && l.setState({
          currentPage: t
        }), l.scrollView && l.scrollView.scrollTo({
          x: o,
          y: 0,
          animated: !0
        });
      }, l.isCloseToBottom = function (t) {
        var n = t.layoutMeasurement,
          o = t.contentOffset,
          s = t.contentSize,
          c = l.props.onEndReached;
        return n.height + o.y >= s.height - 20 ? c && c() : null;
      }, l.isCloseToTop = function (t) {
        var n = t.contentOffset,
          o = l.props.onTopReached;
        return n.y <= 0 ? o && o() : null;
      }, l.renderHeader = function () {
        var t = l.props,
          o = t.header,
          s = t.headerHeight,
          c = t.backgroundColor,
          u = t.transparentHeader,
          p = o.props.style,
          b = Array.isArray(p),
          y = {};
        return b && p.map(function (t) {
          return (0, n.default)(y, t);
        }), f.default.createElement(h.View, {
          style: (v.default.toolbarWrapper, (0, n.default)({
            height: s,
            backgroundColor: b ? y.backgroundColor : c || (null == p ? void 0 : p.backgroundColor)
          }, u && v.default.transparentHeader))
        }, o);
      }, l.renderImageBackground = function (t) {
        var n = l.props,
          o = n.backgroundImage,
          s = n.background,
          c = w(h.ImageBackground);
        return f.default.createElement(c, {
          style: [v.default.headerStyle, {
            height: t
          }],
          source: o
        }, s);
      }, l.renderPlainBackground = function (t) {
        var n = l.props.background;
        return f.default.createElement(h.View, {
          style: [v.default.headerStyle, {
            height: t
          }]
        }, n);
      }, l.renderForeground = function (t) {
        var o = l.props,
          s = o.foreground,
          c = o.tabsContainerBackgroundColor,
          u = o.backgroundImage;
        return f.default.createElement(h.View, {
          style: (0, n.default)({
            height: t,
            backgroundColor: c
          }, u && v.default.transparentBackground)
        }, s);
      }, l.renderTabs = function () {
        var t = l.props,
          n = t.tabs,
          o = t.tabTextStyle,
          s = t.tabTextActiveStyle,
          c = t.tabTextContainerStyle,
          u = t.tabTextContainerActiveStyle,
          p = t.tabsContainerBackgroundColor,
          h = t.tabWrapperStyle,
          y = t.tabsContainerStyle,
          v = l.state,
          S = v.scrollValue,
          T = {
            activeTab: v.currentPage,
            containerWidth: v.containerWidth,
            goToPage: l.goToPage,
            scrollValue: S,
            tabTextActiveStyle: s,
            tabTextContainerActiveStyle: u,
            tabTextContainerStyle: c,
            tabTextStyle: o,
            tabsContainerBackgroundColor: p,
            tabs: n,
            tabWrapperStyle: h,
            tabsContainerStyle: y
          };
        return f.default.createElement(b.ScrollableTabBar, T);
      };
      var s = l.props.initialPage,
        c = h.Dimensions.get('window').width,
        u = new P(s * c),
        p = new P(c);
      l.tabsScrollPosition = [], p.__makeNative();
      var T = k(u, p);
      return l.state = {
        scrollValue: T,
        containerWidth: c,
        currentPage: s,
        isFolded: !1
      }, l.scrollY = new V(), l;
    }
    return (0, l.default)(R, [{
      key: "componentDidMount",
      value: function () {
        var t,
          n,
          o = this;
        this.scrollY.addListener(function (t) {
          var n = t.value;
          return o._value = n;
        }), null == (t = (n = this.props).onRef) || t.call(n, this);
      }
    }, {
      key: "componentDidUpdate",
      value: function (t, n) {
        var o = this,
          l = this.props,
          s = l.headerHeight,
          c = l.parallaxHeight,
          u = l.tabs,
          f = l.rememberTabScrollPosition,
          p = n.currentPage,
          h = this.state,
          b = h.currentPage,
          y = h.isFolded;
        if (u && u.length > 0 && p !== b && y) {
          var v = this.scrollY.__getValue().y,
            T = Math.max(c, 2 * s);
          this.tabsScrollPosition[p] = v, setTimeout(function () {
            var t = f && o.tabsScrollPosition[b] ? o.tabsScrollPosition[b] : T;
            (0, S.getSafelyScrollNode)(o.scroll).scrollTo({
              y: t,
              duration: 1e3
            });
          }, 250);
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        var t, n;
        this.scrollY.removeAllListeners(), null == (t = (n = this.props).onRef) || t.call(n, null);
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          o = this.props,
          l = o.backgroundImage,
          s = o.children,
          c = o.contentContainerStyles,
          u = o.header,
          p = o.headerHeight,
          y = o.initialPage,
          T = o.parallaxHeight,
          C = o.tabs,
          k = o.bounces,
          P = o.scrollEvent,
          w = o.keyboardShouldPersistTaps,
          E = o.scrollRef,
          V = o.refreshControl,
          H = o.disableScroll,
          R = this.state,
          O = R.currentPage,
          B = R.isFolded,
          W = Math.max(T, 2 * p),
          _ = u.props.style,
          D = Array.isArray(_),
          F = {};
        D && _.map(function (t) {
          return (0, n.default)(F, t);
        });
        var I = h.Dimensions.get('window').height + T - p,
          L = h.Dimensions.get('window').height - p - T,
          M = C && C.length > 0,
          j = c && c.backgroundColor;
        return f.default.createElement(h.View, {
          style: v.default.container
        }, u && this.renderHeader(), f.default.createElement(A, {
          bounces: k,
          overScrollMode: "never",
          refreshControl: V,
          bouncesZoom: !0,
          decelerationRate: "fast",
          nestedScrollEnabled: !0,
          ref: function (n) {
            t.scroll = n, (0, S.setRef)(E, n);
          },
          contentContainerStyle: {
            minHeight: I,
            backgroundColor: j
          },
          onScrollEndDrag: function () {
            return t.onScrollEndSnapToEdge(W);
          },
          scrollEventThrottle: 1,
          stickyHeaderIndices: M ? [1] : [],
          showsVerticalScrollIndicator: !1,
          keyboardShouldPersistTaps: w,
          onScroll: x([{
            nativeEvent: {
              contentOffset: {
                y: this.scrollY.y
              }
            }
          }], {
            useNativeDriver: !0,
            listener: function (n) {
              t.isCloseToBottom(n.nativeEvent), t.isCloseToTop(n.nativeEvent), P(n);
            }
          })
        }, f.default.createElement(h.View, {
          style: {
            height: T
          },
          onLayout: function (n) {
            return t.onLayout(n);
          }
        }, f.default.createElement(h.View, {
          style: [v.default.overScrollPadding, {
            backgroundColor: D ? F.backgroundColor : null == _ ? void 0 : _.backgroundColor
          }]
        }), l ? this.renderImageBackground(W) : this.renderPlainBackground(W), this.renderForeground(W)), M && this.renderTabs(), f.default.createElement(b.ScrollableTabView, {
          contentContainerStyles: c,
          initialPage: y,
          onChangeTab: function (n) {
            return t.onChangeTabHandler(n);
          },
          tabs: C,
          page: O,
          swipedPage: this.goToPage,
          scrollRef: this.scroll,
          scrollHeight: W,
          isHeaderFolded: B,
          minScrollHeight: L,
          keyboardShouldPersistTaps: w,
          disableScroll: H
        }, !C && s, C && C.map(function (n, o) {
          return f.default.createElement(h.View, {
            tabLabel: n.title,
            key: n.title + o,
            onLayout: t.setContentHeight,
            ref: function (n) {
              t.tab = n;
            }
          }, n.content);
        }))));
      }
    }]), R;
  }(f.Component);
H.propTypes = {
  background: p.node,
  backgroundColor: p.string,
  backgroundImage: h.Image.propTypes.source,
  bounces: p.bool,
  children: p.node,
  contentContainerStyles: h.ViewPropTypes.style,
  foreground: p.node,
  header: p.node,
  headerHeight: p.number,
  headerSize: p.func.isRequired,
  initialPage: p.number,
  onChangeTab: p.func,
  onEndReached: p.func,
  parallaxHeight: p.number,
  rememberTabScrollPosition: p.bool,
  scrollEvent: p.func,
  snapToEdge: p.bool,
  tabTextActiveStyle: (0, p.shape)({}),
  tabTextContainerActiveStyle: (0, p.shape)({}),
  tabTextContainerStyle: (0, p.shape)({}),
  tabTextStyle: (0, p.shape)({}),
  tabs: b.ScrollableTabBar.propTypes.tabs,
  tabsContainerBackgroundColor: p.string,
  tabWrapperStyle: h.ViewPropTypes.style,
  tabsContainerStyle: h.ViewPropTypes.style,
  snapStartThreshold: (0, p.oneOfType)([p.bool, p.number]),
  snapStopThreshold: (0, p.oneOfType)([p.bool, p.number]),
  snapValue: (0, p.oneOfType)([p.bool, p.number]),
  transparentHeader: p.bool,
  onRef: p.func,
  onTopReached: p.func,
  scrollRef: (0, p.oneOfType)([p.func, (0, p.shape)({
    current: (0, p.instanceOf)(h.ScrollView)
  })]),
  keyboardShouldPersistTaps: (0, p.oneOf)(['never', 'always', 'handled', !1, !0, void 0]),
  refreshControl: p.element,
  disableScroll: p.bool
}, H.defaultProps = {
  bounces: !0,
  contentContainerStyles: {},
  headerHeight: 92,
  backgroundColor: '',
  initialPage: 0,
  parallaxHeight: 0,
  snapToEdge: !0,
  tabTextActiveStyle: {},
  tabTextContainerActiveStyle: {},
  tabTextContainerStyle: {},
  tabTextStyle: {},
  tabWrapperStyle: {},
  rememberTabScrollPosition: !1,
  snapStartThreshold: !1,
  snapStopThreshold: !1,
  snapValue: !1,
  transparentHeader: !1,
  onRef: null,
  scrollRef: null,
  keyboardShouldPersistTaps: void 0,
  refreshControl: void 0,
  disableScroll: !1
};
var R = H;
e.default = R;
}
