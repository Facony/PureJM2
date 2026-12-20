/*!
 * module 1896
 * deps: [1,155,156,161,157,159,162,55,2,69,1897,1877,1879]
 */
export default function __module_1896__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = n(r(d[1])),
  o = n(r(d[2])),
  l = n(r(d[3])),
  c = n(r(d[4])),
  u = n(r(d[5])),
  s = n(r(d[6])),
  f = n(r(d[7])),
  h = r(d[8]),
  p = r(d[9]),
  v = n(r(d[10])),
  y = n(r(d[11])),
  S = r(d[12]);
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (n) {
    return !1;
  }
}
var P = h.StyleSheet.create({
    container: {
      flex: 1
    }
  }),
  k = y.default.deviceWidth,
  E = function (n) {
    (0, c.default)(K, n);
    var p,
      y,
      E = (p = K, y = b(), function () {
        var n,
          t = (0, s.default)(p);
        if (y) {
          var o = (0, s.default)(this).constructor;
          n = Reflect.construct(t, arguments, o);
        } else n = t.apply(this, arguments);
        return (0, u.default)(this, n);
      });
    function K(n) {
      var o;
      (0, t.default)(this, K), (o = E.call(this, n)).scrollOnMountCalled = !1, o.onMomentumScrollBeginAndEnd = function (n) {
        var t = o.state,
          l = t.containerWidth,
          c = t.currentPage,
          u = o.props.swipedPage,
          s = n.nativeEvent.contentOffset.x,
          f = Math.round(s / l);
        c !== f && (u(f), o.onChangeTab(c, f), o.updateSelectedPage(f));
      }, o.updateSelectedPage = function (n) {
        var t = n;
        'object' == typeof t && (t = n.nativeEvent.position), o.updateSceneKeys({
          page: t
        });
      }, o.composeScenes = function () {
        return o.children().map(function (n, t) {
          var l = o.makeSceneKey(n, t),
            c = o.state,
            u = c.currentPage,
            s = c.containerWidth,
            h = c.sceneKeys,
            p = o.props,
            y = p.contentContainerStyles,
            S = p.minScrollHeight;
          return f.default.createElement(v.default, {
            key: n.key,
            shouldUpdated: o.shouldRenderSceneKey(t, u),
            style: [{
              width: s,
              minHeight: S,
              maxHeight: t === u ? null : S
            }, y]
          }, o.keyExists(h, l) ? n : null);
        });
      }, o.makeSceneKey = function (n, t) {
        return n.props.tabLabel + "_" + t;
      }, o.keyExists = function (n, t) {
        return n.find(function (n) {
          return t === n;
        });
      }, o.shouldRenderSceneKey = function (n, t) {
        return n < t + 1 && n > t - 1;
      }, o.polyfillAnimatedValue = function (n) {
        var t = new Set();
        return n.addListener = function (n) {
          t.add(n);
        }, n.removeListener = function (n) {
          t.delete(n);
        }, n.removeAllListeners = function () {
          t.clear();
        }, function (n) {
          return t.forEach(function (t) {
            return t({
              value: n
            });
          });
        };
      }, o.newSceneKeys = function (n) {
        var t = n.previousKeys,
          l = void 0 === t ? [] : t,
          c = n.currentPage,
          u = void 0 === c ? 0 : c,
          s = n.children,
          f = void 0 === s ? o.props.children : s,
          h = [];
        return o.children(f).forEach(function (n, t) {
          var c = o.makeSceneKey(n, t);
          (o.keyExists(l, c) || o.shouldRenderSceneKey(t, u)) && h.push(c);
        }), h;
      }, o.updateSceneKeys = function (n) {
        var t = n.page,
          l = n.children,
          c = void 0 === l ? o.props.children : l,
          u = n.callback,
          s = void 0 === u ? function () {} : u,
          f = o.state.sceneKeys,
          h = o.newSceneKeys({
            previousKeys: f,
            currentPage: t,
            children: c
          });
        o.setState({
          currentPage: t,
          sceneKeys: h
        }, s);
      }, o.goToPage = function (n) {
        var t = n * o.state.containerWidth,
          c = (0, S.getSafelyScrollNode)(o.scrollView);
        c && c.scrollTo({
          x: t,
          y: 0,
          animated: !0
        });
        var u = o.state.currentPage;
        o.updateSceneKeys({
          page: n,
          callback: o.onChangeTab.bind((0, l.default)(o), u, n)
        });
      }, o.onScroll = function (n) {
        0 !== n.nativeEvent.contentOffset.x || o.scrollOnMountCalled || (o.scrollOnMountCalled = !0);
      }, o.handleLayout = function (n) {
        var t = n.nativeEvent.layout.width,
          l = o.state,
          c = l.containerWidth,
          u = l.currentPage;
        !t || t <= 0 || Math.round(t) === Math.round(c) || (o.setState({
          containerWidth: t
        }), requestAnimationFrame(function () {
          o.goToPage(u);
        }));
      }, o.children = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : o.props.children;
        return f.default.Children.map(n, function (n) {
          return n;
        });
      };
      var c = o.props.initialPage,
        u = new h.Animated.Value(c * k),
        s = new h.Animated.Value(k);
      s.__makeNative();
      var p = h.Animated.divide(u, s),
        y = o.polyfillAnimatedValue(p);
      return o.state = {
        currentPage: c,
        scrollXIOS: u,
        containerWidth: k,
        sceneKeys: o.newSceneKeys({
          currentPage: c
        })
      }, u.addListener(function (n) {
        var t = n.value;
        return y(t / k);
      }), o;
    }
    return (0, o.default)(K, [{
      key: "componentDidUpdate",
      value: function (n) {
        var t = this.props,
          o = t.children,
          l = t.page,
          c = this.state.currentPage;
        o !== n.children && this.updateSceneKeys({
          page: c,
          children: o
        }), l !== c && l >= 0 && this.goToPage(l);
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this.state.scrollXIOS.removeAllListeners();
      }
    }, {
      key: "onChangeTab",
      value: function (n, t) {
        var o = this.props.onChangeTab;
        o({
          i: t,
          ref: this.children()[t],
          from: n
        });
      }
    }, {
      key: "renderScrollableContent",
      value: function () {
        var n = this,
          t = this.composeScenes(),
          o = this.props.initialPage,
          l = this.state,
          c = l.containerWidth,
          u = l.scrollXIOS,
          s = this.props,
          p = s.minScrollHeight,
          v = s.keyboardShouldPersistTaps,
          y = s.disableScroll;
        return f.default.createElement(h.Animated.ScrollView, {
          keyboardShouldPersistTaps: v,
          horizontal: !0,
          pagingEnabled: !0,
          contentContainerStyle: {
            minHeight: p
          },
          automaticallyAdjustContentInsets: !1,
          contentOffset: {
            x: o * c
          },
          ref: function (t) {
            n.scrollView = t;
          },
          onScroll: h.Animated.event([{
            nativeEvent: {
              contentOffset: {
                x: u
              }
            }
          }], {
            useNativeDriver: !0,
            listener: this.onScroll
          }),
          onMomentumScrollEnd: this.onMomentumScrollBeginAndEnd,
          scrollEventThrottle: 16,
          scrollsToTop: !1,
          showsHorizontalScrollIndicator: !1,
          scrollEnabled: !y,
          directionalLockEnabled: !0,
          alwaysBounceVertical: !1,
          keyboardDismissMode: "on-drag"
        }, t);
      }
    }, {
      key: "render",
      value: function () {
        return f.default.createElement(h.View, {
          style: P.container,
          onLayout: this.handleLayout
        }, this.renderScrollableContent());
      }
    }]), K;
  }(f.default.Component);
E.propTypes = {
  children: p.node,
  contentContainerStyles: h.ViewPropTypes.style,
  initialPage: p.number,
  page: p.number,
  onChangeTab: p.func,
  swipedPage: p.func,
  minScrollHeight: p.number,
  keyboardShouldPersistTaps: (0, p.oneOf)(['never', 'always', 'handled', !1, !0, void 0]),
  disableScroll: p.bool
}, E.defaultProps = {
  contentContainerStyles: {},
  initialPage: 0,
  page: -1,
  onChangeTab: function () {},
  keyboardShouldPersistTaps: void 0,
  disableScroll: !1
};
var K = E;
e.default = K;
}
