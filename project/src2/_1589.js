/*!
 * module 1589
 * deps: [69,1578,1433,1562,55,2,1590,1592,1594]
 */
export default function __module_1589__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var s in o) Object.prototype.hasOwnProperty.call(o, s) && (t[s] = o[s]);
    }
    return t;
  },
  n = 'src/basic/Tabs/index.js',
  o = u(r(d[0])),
  s = u(r(d[1])),
  l = u(r(d[2])),
  c = r(d[3]);
function u(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function p(t, n, o) {
  return n in t ? Object.defineProperty(t, n, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = o, t;
}
var h = r(d[4]),
  b = (h.Component, r(d[5])),
  f = b.Dimensions,
  y = b.View,
  S = b.Animated,
  v = b.ScrollView,
  T = b.StyleSheet,
  _ = (b.Platform, r(d[6])),
  P = r(d[7]).DefaultTabBar,
  B = r(d[8]).ScrollableTabBar,
  C = (0, s.default)({
    displayName: 'ScrollableTabView',
    statics: {
      DefaultTabBar: P,
      ScrollableTabBar: B
    },
    propTypes: {
      tabBarPosition: o.default.oneOf(['top', 'bottom', 'overlayTop', 'overlayBottom']),
      initialPage: o.default.number,
      page: o.default.number,
      onChangeTab: o.default.func,
      onScroll: o.default.func,
      renderTabBar: o.default.any,
      style: c.ViewPropTypes.style,
      contentProps: o.default.object,
      scrollWithoutAnimation: o.default.bool,
      locked: o.default.bool,
      prerenderingSiblingsNumber: o.default.number
    },
    getDefaultProps: function () {
      return {
        tabBarPosition: 'top',
        initialPage: 0,
        page: -1,
        onChangeTab: function () {},
        onScroll: function () {},
        contentProps: {},
        scrollWithoutAnimation: !1,
        locked: !1,
        prerenderingSiblingsNumber: 0
      };
    },
    getInitialState: function () {
      return {
        currentPage: this.props.initialPage,
        scrollValue: new S.Value(this.props.initialPage),
        containerWidth: f.get('window').width,
        sceneKeys: this.newSceneKeys({
          currentPage: this.props.initialPage
        })
      };
    },
    componentDidMount: function () {
      var t = this;
      c.InteractionManager.runAfterInteractions(function () {
        t.scrollView && t.state.scrollValue.setValue(t.props.initialPage);
      }), this.scrollToTimer = setTimeout(function () {
        t.scrollView && t.scrollView.scrollTo({
          x: t.props.initialPage * t.state.containerWidth,
          animated: !1
        });
      });
    },
    componentWillUnmount: function () {
      this.scrollToTimer && clearTimeout(this.scrollToTimer);
    },
    UNSAFE_componentWillReceiveProps: function (t) {
      t.children !== this.props.children && this.updateSceneKeys({
        page: this.state.currentPage,
        children: t.children
      }), t.page >= 0 && t.page !== this.state.currentPage && this.goToPage(t.page);
    },
    goToPage: function (t) {
      var n = t * this.state.containerWidth;
      this.scrollView && this.scrollView.scrollTo({
        x: n,
        y: 0,
        animated: !this.props.scrollWithoutAnimation
      });
      var o = this.state.currentPage;
      this.updateSceneKeys({
        page: t,
        callback: this._onChangeTab.bind(this, o, t)
      });
    },
    renderTabBar: function (o) {
      return !1 === this.props.renderTabBar ? null : this.props.renderTabBar ? h.cloneElement(this.props.renderTabBar(o), o) : h.createElement(P, t({}, o, {
        __source: {
          fileName: n,
          lineNumber: 129
        }
      }));
    },
    updateSceneKeys: function (t) {
      var n = t.page,
        o = t.children,
        s = void 0 === o ? this.props.children : o,
        l = t.callback,
        c = void 0 === l ? function () {} : l,
        u = this.newSceneKeys({
          previousKeys: this.state.sceneKeys,
          currentPage: n,
          children: s
        });
      this.setState({
        currentPage: n,
        sceneKeys: u
      }, c);
    },
    newSceneKeys: function (t) {
      var n = this,
        o = t.previousKeys,
        s = void 0 === o ? [] : o,
        l = t.currentPage,
        c = void 0 === l ? 0 : l,
        u = t.children,
        p = void 0 === u ? this.props.children : u,
        h = [];
      return this._children(p).forEach(function (t, o) {
        var l = n._makeSceneKey(t, o);
        (n._keyExists(s, l) || n._shouldRenderSceneKey(o, c)) && h.push(l);
      }), h;
    },
    _shouldRenderSceneKey: function (t, n) {
      var o = this.props.prerenderingSiblingsNumber;
      return t < n + o + 1 && t > n - o - 1;
    },
    _keyExists: function (t, n) {
      return t.find(function (t) {
        return n === t;
      });
    },
    _makeSceneKey: function (t, n) {
      return t.props.heading + '_' + n;
    },
    renderScrollableContent: function () {
      var o = this,
        s = this._composeScenes();
      return h.createElement(v, t({
        horizontal: !0,
        pagingEnabled: !0,
        automaticallyAdjustContentInsets: !1,
        keyboardShouldPersistTaps: 'handled',
        contentOffset: {
          x: this.props.initialPage * this.state.containerWidth
        },
        ref: function (t) {
          o.scrollView = t;
        },
        onScroll: function (t) {
          var n = t.nativeEvent.contentOffset.x;
          o._updateScrollValue(n / o.state.containerWidth);
        },
        onMomentumScrollBegin: this._onMomentumScrollBeginAndEnd,
        onMomentumScrollEnd: this._onMomentumScrollBeginAndEnd,
        scrollEventThrottle: 16,
        scrollsToTop: !1,
        showsHorizontalScrollIndicator: !1,
        scrollEnabled: !this.props.locked,
        directionalLockEnabled: !0,
        alwaysBounceVertical: !1,
        keyboardDismissMode: 'on-drag'
      }, this.props.contentProps, {
        __source: {
          fileName: n,
          lineNumber: 182
        }
      }), s);
    },
    _composeScenes: function () {
      var t = this;
      return this._children().map(function (o, s) {
        var l = t._makeSceneKey(o, s);
        return h.createElement(_, {
          key: o.key,
          shouldUpdated: t._shouldRenderSceneKey(s, t.state.currentPage),
          style: {
            width: t.state.containerWidth
          },
          __source: {
            fileName: n,
            lineNumber: 217
          }
        }, t._keyExists(t.state.sceneKeys, l) ? o : h.createElement(y, {
          heading: o.props.heading,
          __source: {
            fileName: n,
            lineNumber: 228
          }
        }));
      });
    },
    _onMomentumScrollBeginAndEnd: function (t) {
      var n = t.nativeEvent.contentOffset.x,
        o = Math.round(n / this.state.containerWidth);
      this.state.currentPage !== o && this._updateSelectedPage(o);
    },
    _updateSelectedPage: function (t) {
      var n = t;
      'object' == typeof n && (n = t.nativeEvent.position);
      var o = this.state.currentPage;
      this.updateSceneKeys({
        page: n,
        callback: this._onChangeTab.bind(this, o, n)
      });
    },
    _onChangeTab: function (t, n) {
      this.props.onChangeTab({
        i: n,
        ref: this._children()[n],
        from: t
      });
    },
    _updateScrollValue: function (t) {
      this.state.scrollValue.setValue(t), this.props.onScroll(t);
    },
    _handleLayout: function (t) {
      var n = this,
        o = t.nativeEvent.layout.width;
      !o || o <= 0 || Math.round(o) === Math.round(this.state.containerWidth) || (this.setState({
        containerWidth: o
      }), this.requestAnimationFrame(function () {
        n.goToPage(n.state.currentPage);
      }));
    },
    _children: function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props.children;
      return h.Children.map(t, function (t) {
        return t;
      });
    },
    render: function () {
      var t,
        o = 'overlayTop' === this.props.tabBarPosition || 'overlayBottom' === this.props.tabBarPosition,
        s = {
          goToPage: this.goToPage,
          tabs: this._children().map(function (t) {
            return t.props.heading;
          }),
          tabStyle: this._children().map(function (t) {
            return t.props.tabStyle;
          }),
          activeTabStyle: this._children().map(function (t) {
            return t.props.activeTabStyle;
          }),
          textStyle: this._children().map(function (t) {
            return t.props.textStyle;
          }),
          activeTextStyle: this._children().map(function (t) {
            return t.props.activeTextStyle;
          }),
          tabHeaderStyle: this._children().map(function (t) {
            return l.default.get(t.props.heading.props, 'style', void 0);
          }),
          disabled: this._children().map(function (t) {
            return t.props.disabled;
          }),
          accessible: this._children().map(function (t) {
            return 0 != t.props.accessible;
          }),
          accessibilityLabel: this._children().map(function (t) {
            return t.props.accessibilityLabel;
          }),
          activeTab: this.state.currentPage,
          scrollValue: this.state.scrollValue,
          containerWidth: this.state.containerWidth
        };
      (this.props.tabBarBackgroundColor && (s.backgroundColor = this.props.tabBarBackgroundColor), this.props.tabBarActiveTextColor && (s.activeTextColor = this.props.tabBarActiveTextColor), this.props.tabBarInactiveTextColor && (s.inactiveTextColor = this.props.tabBarInactiveTextColor), this.props.tabBarTextStyle && (s.textStyle = this.props.tabBarTextStyle), this.props.tabBarUnderlineStyle && (s.underlineStyle = this.props.tabBarUnderlineStyle), this.props.tabContainerStyle && (s.tabContainerStyle = this.props.tabContainerStyle), o) && (s.style = (p(t = {
        position: 'absolute',
        left: 0,
        right: 0
      }, 'overlayTop' === this.props.tabBarPosition ? 'top' : 'bottom', 0), p(t, 'backgroundColor', 'rgba(255, 255, 255, 0.7)'), t));
      return h.createElement(y, {
        style: [x.container, this.props.style],
        onLayout: this._handleLayout,
        __source: {
          fileName: n,
          lineNumber: 342
        }
      }, ('top' === this.props.tabBarPosition || 'overlayTop' === this.props.tabBarPosition) && this.renderTabBar(s), this.renderScrollableContent(), ('bottom' === this.props.tabBarPosition || 'overlayBottom' === this.props.tabBarPosition) && this.renderTabBar(s));
    }
  });
e.default = C;
var x = T.create({
  container: {
    flex: 1
  },
  scrollableContentAndroid: {
    flex: 1
  }
});
}
