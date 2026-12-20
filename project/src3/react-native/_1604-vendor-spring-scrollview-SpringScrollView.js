/*!
 * module 1604
 * deps: [1,58,155,156,157,159,162,55,2,183,1605,1606,1609,1610,1611]
 */
export default function __module_1604__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.SpringScrollView = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  l = t(r(d[4])),
  h = t(r(d[5])),
  c = t(r(d[6])),
  u = H(r(d[7])),
  f = r(d[8]),
  p = H(r(d[9])),
  _ = (r(d[10]), r(d[11])),
  y = r(d[12]),
  v = r(d[13]),
  S = r(d[14]);
function w(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (w = function (t) {
    return t ? o : n;
  })(t);
}
function H(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = w(n);
  if (o && o.has(t)) return o.get(t);
  var s = {},
    l = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var h in t) if ("default" !== h && Object.prototype.hasOwnProperty.call(t, h)) {
    var c = l ? Object.getOwnPropertyDescriptor(t, h) : null;
    c && (c.get || c.set) ? Object.defineProperty(s, h, c) : s[h] = t[h];
  }
  return s.default = t, o && o.set(t, s), s;
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = function (t) {
  (0, l.default)(H, t);
  var _,
    y,
    w = (_ = H, y = b(), function () {
      var t,
        n = (0, c.default)(_);
      if (y) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, h.default)(this, t);
    });
  function H(t) {
    var n;
    return (0, o.default)(this, H), (n = w.call(this, t))._offsetYValue = 0, n._indicatorOpacity = new f.Animated.Value(1), n._refreshStatus = "waiting", n._loadingStatus = "waiting", n._onKeyboardWillShow = function (t) {
      n.props.textInputRefs.every(function (o) {
        return !(0, v.idx)(function () {
          return o.current.isFocused();
        }) || (o.current.measure(function (o, s, l, h, c, u) {
          n._keyboardHeight = u + h - t.endCoordinates.screenY + n.props.inputToolBarHeight, n._keyboardHeight > 0 && n.scroll({
            x: 0,
            y: n._keyboardHeight
          });
        }), !1);
      });
    }, n._onKeyboardWillHide = function () {
      n._keyboardHeight > 0 && (n.scroll({
        x: 0,
        y: -n._keyboardHeight
      }), n._keyboardHeight = 0);
    }, n._onScroll = function (t) {
      var o = t.nativeEvent,
        s = o.contentOffset,
        l = (s.x, s.y),
        h = o.refreshStatus,
        c = o.loadingStatus;
      n._offsetYValue = l, n._refreshStatus !== h && (n._toRefreshStatus(h), n.props.onRefresh && "refreshing" === h && n.props.onRefresh()), n._loadingStatus !== c && (n._toLoadingStatus(c), n.props.onLoading && "loading" === c && n.props.onLoading()), n.props.onScroll && n.props.onScroll(t), n._indicatorAnimation || n._indicatorOpacity.setValue(1);
    }, n._onWrapperLayoutChange = function (t) {
      var o = t.nativeEvent.layout,
        s = (o.x, o.y, o.width),
        l = o.height;
      if (n._height !== l || n._width !== s) {
        if (n.props.onSizeChange && n.props.onSizeChange({
          width: s,
          height: l
        }), n._height = l, n._width = s, !n._contentHeight) return;
        n._contentHeight < n._height && (n._contentHeight = l), n._offsetYValue > n._contentHeight - n._height && n.scrollToEnd(), n.forceUpdate();
      }
    }, n._onContentLayoutChange = function (t) {
      var o = t.nativeEvent.layout,
        s = (o.x, o.y, o.width),
        l = o.height;
      if (n._contentHeight !== l || n._contentWidth !== s) {
        if (n.props.onContentSizeChange && n.props.onContentSizeChange({
          width: s,
          height: l
        }), n._contentHeight = l, n._contentWidth = s, !n._height) return;
        n._contentHeight < n._height && (n._contentHeight = n._height), n._offsetYValue > n._contentHeight - n._height && n.scrollToEnd(!1), n.forceUpdate();
      }
    }, n._onTouchBegin = function () {
      p.currentlyFocusedInput() && p.blurTextInput(p.currentlyFocusedInput()), n.props.tapToHideKeyboard && f.Keyboard.dismiss(), n.props.onTouchBegin && n.props.onTouchBegin();
    }, n._onMomentumScrollEnd = function () {
      n._beginIndicatorDismissAnimation(), n.props.onMomentumScrollEnd && n.props.onMomentumScrollEnd();
    }, n.obtainScrollEvent(t), n._offsetX.setValue(t.initialContentOffset.x), n._offsetY.setValue(t.initialContentOffset.y), n;
  }
  return (0, s.default)(H, [{
    key: "UNSAFE_componentWillReceiveProps",
    value: function (t) {
      t.onNativeContentOffsetExtract !== this.props.onNativeContentOffsetExtract && this.obtainScrollEvent(t);
    }
  }, {
    key: "obtainScrollEvent",
    value: function (t) {
      t || (t = {}), this._nativeOffset = (0, n.default)({
        x: new f.Animated.Value(0),
        y: new f.Animated.Value(0)
      }, t.onNativeContentOffsetExtract), this._offsetY = this._nativeOffset.y, this._offsetX = this._nativeOffset.x, this._event = f.Animated.event([{
        nativeEvent: {
          contentOffset: this._nativeOffset
        }
      }], {
        useNativeDriver: !0,
        listener: this._onScroll
      });
    }
  }, {
    key: "render",
    value: function () {
      var t = this,
        o = this.props,
        s = o.style,
        l = o.inverted,
        h = o.children,
        c = o.onRefresh,
        p = o.onLoading,
        _ = o.refreshHeader,
        y = o.loadingFooter,
        v = f.StyleSheet.flatten([S.styles.wrapperStyle, s, {
          transform: l ? [{
            scaleY: -1
          }] : []
        }]),
        w = u.createElement(V, (0, n.default)({}, this.props, {
          ref: function (n) {
            return t._scrollView = n;
          },
          style: "android" === f.Platform.OS ? v : {
            flex: 1
          },
          onScroll: this._event,
          refreshHeaderHeight: c ? _.height : 0,
          loadingFooterHeight: p ? y.height : 0,
          onLayout: this._onWrapperLayoutChange,
          onTouchBegin: "android" === f.Platform.OS && this._onTouchBegin,
          onTouchStart: "ios" === f.Platform.OS && this._onTouchBegin,
          onMomentumScrollEnd: this._onMomentumScrollEnd,
          scrollEventThrottle: 1,
          onNativeContentOffsetExtract: this._nativeOffset
        }), u.createElement(O, {
          style: this.props.contentStyle,
          collapsable: !1,
          onLayout: this._onContentLayoutChange
        }, this._renderRefreshHeader(), this._renderLoadingFooter(), h), this._renderHorizontalIndicator(), this._renderVerticalIndicator());
      return "android" === f.Platform.OS ? w : u.createElement(f.ScrollView, {
        style: v,
        contentContainerStyle: {
          flex: 1
        },
        keyboardShouldPersistTaps: this.props.keyboardShouldPersistTaps,
        keyboardDismissMode: this.props.keyboardDismissMode,
        scrollEnabled: !1
      }, w);
    }
  }, {
    key: "_renderRefreshHeader",
    value: function () {
      var t = this,
        n = this.props,
        o = n.onRefresh,
        s = n.refreshHeader;
      return void 0 !== this._height && void 0 !== this._contentHeight ? o && u.createElement(f.Animated.View, {
        style: this._getRefreshHeaderStyle()
      }, u.createElement(s, {
        ref: function (n) {
          return t._refreshHeader = n;
        },
        offset: this._offsetY,
        maxHeight: s.height
      })) : null;
    }
  }, {
    key: "_renderLoadingFooter",
    value: function () {
      var t = this,
        n = this.props,
        o = n.onLoading,
        s = n.loadingFooter;
      return void 0 !== this._height && void 0 !== this._contentHeight ? o && u.createElement(f.Animated.View, {
        style: this._getLoadingFooterStyle()
      }, u.createElement(s, {
        ref: function (n) {
          return t._loadingFooter = n;
        },
        offset: this._offsetY,
        maxHeight: s.height,
        bottomOffset: this._contentHeight - this._height
      })) : null;
    }
  }, {
    key: "_renderVerticalIndicator",
    value: function () {
      if ("ios" === f.Platform.OS) return null;
      var t = this.props.showsVerticalScrollIndicator;
      return void 0 !== this._height && void 0 !== this._contentHeight ? t && this._contentHeight > this._height && u.createElement(f.Animated.View, {
        style: this._getVerticalIndicatorStyle()
      }) : null;
    }
  }, {
    key: "_renderHorizontalIndicator",
    value: function () {
      if ("ios" === f.Platform.OS) return null;
      var t = this.props.showsHorizontalScrollIndicator;
      return void 0 !== this._height && void 0 !== this._contentHeight ? t && this._contentWidth > this._width && u.createElement(f.Animated.View, {
        style: this._getHorizontalIndicatorStyle()
      }) : null;
    }
  }, {
    key: "componentDidMount",
    value: function () {
      this._beginIndicatorDismissAnimation(), this._keyboardShowSub = f.Keyboard.addListener("ios" === f.Platform.OS ? "keyboardWillShow" : "keyboardDidShow", this._onKeyboardWillShow), this._keyboardHideSub = f.Keyboard.addListener("ios" === f.Platform.OS ? "keyboardWillHide" : "keyboardDidHide", this._onKeyboardWillHide);
    }
  }, {
    key: "componentDidUpdate",
    value: function () {
      this._beginIndicatorDismissAnimation();
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      this._keyboardShowSub.remove(), this._keyboardHideSub.remove();
    }
  }, {
    key: "scrollTo",
    value: function (t) {
      var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return "ios" === f.Platform.OS ? f.NativeModules.SpringScrollView.scrollTo((0, f.findNodeHandle)(this._scrollView), t.x, t.y, n) : "android" === f.Platform.OS && f.UIManager.dispatchViewManagerCommand((0, f.findNodeHandle)(this._scrollView), 10002, [t.x, t.y, n]), new Promise(function (t, o) {
        n ? setTimeout(t, 500) : t();
      });
    }
  }, {
    key: "scroll",
    value: function (t) {
      var n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      return this.scrollTo({
        x: t.x,
        y: t.y + this._offsetYValue
      }, n);
    }
  }, {
    key: "scrollToBegin",
    value: function (t) {
      return this.scrollTo({
        x: 0,
        y: 0
      }, t);
    }
  }, {
    key: "scrollToEnd",
    value: function () {
      var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
        n = this._contentHeight - this._height;
      return n < 0 && (n = 0), this.scrollTo({
        x: 0,
        y: n
      }, t);
    }
  }, {
    key: "endRefresh",
    value: function () {
      "ios" === f.Platform.OS ? f.NativeModules.SpringScrollView.endRefresh((0, f.findNodeHandle)(this._scrollView)) : "android" === f.Platform.OS && f.UIManager.dispatchViewManagerCommand((0, f.findNodeHandle)(this._scrollView), 1e4, []);
    }
  }, {
    key: "endLoading",
    value: function () {
      "ios" === f.Platform.OS ? f.NativeModules.SpringScrollView.endLoading((0, f.findNodeHandle)(this._scrollView)) : "android" === f.Platform.OS && f.UIManager.dispatchViewManagerCommand((0, f.findNodeHandle)(this._scrollView), 10001, []);
    }
  }, {
    key: "_beginIndicatorDismissAnimation",
    value: function () {
      var t = this;
      this._indicatorOpacity.setValue(1), this._indicatorAnimation && this._indicatorAnimation.stop(), this._indicatorAnimation = f.Animated.timing(this._indicatorOpacity, {
        toValue: 0,
        delay: 500,
        duration: 500,
        useNativeDriver: !0
      }), this._indicatorAnimation.start(function (n) {
        n.finished || t._indicatorOpacity.setValue(1), t._indicatorAnimation = null;
      });
    }
  }, {
    key: "_toRefreshStatus",
    value: function (t) {
      var n = this;
      this._refreshStatus = t, (0, v.idx)(function () {
        return n._refreshHeader.changeToState(t);
      });
    }
  }, {
    key: "_toLoadingStatus",
    value: function (t) {
      var n = this;
      this._loadingStatus = t, (0, v.idx)(function () {
        return n._loadingFooter.changeToState(t);
      });
    }
  }, {
    key: "_getVerticalIndicatorStyle",
    value: function () {
      return {
        position: "absolute",
        top: 0,
        right: 2,
        height: this._height / this._contentHeight * this._height,
        width: 3,
        borderRadius: 3,
        opacity: this._indicatorOpacity,
        backgroundColor: "#A8A8A8",
        transform: [{
          translateY: f.Animated.multiply(this._offsetY, this._height / this._contentHeight)
        }]
      };
    }
  }, {
    key: "_getHorizontalIndicatorStyle",
    value: function () {
      return {
        position: "absolute",
        bottom: 2,
        left: 0,
        height: 3,
        width: this._width / this._contentWidth * this._width,
        borderRadius: 3,
        opacity: this._indicatorOpacity,
        backgroundColor: "#A8A8A8",
        transform: [{
          translateX: f.Animated.multiply(this._offsetX, this._width / this._contentWidth)
        }]
      };
    }
  }, {
    key: "_getRefreshHeaderStyle",
    value: function () {
      var t = this.props.refreshHeader.height,
        n = this.props.refreshHeader.style,
        o = [];
      return "topping" === n ? o = [{
        translateY: this._offsetY.interpolate({
          inputRange: [-t - 1, -t, 0, 1],
          outputRange: [-1, 0, t, t]
        })
      }] : "stickyScrollView" === n ? o = [{
        translateY: this._offsetY.interpolate({
          inputRange: [-t - 1, -t, 0, 1],
          outputRange: [-1, 0, 0, 0]
        })
      }] : "stickyContent" !== n && console.warn("unsupported value: '", n, "' in SpringScrollView, select one in 'topping','stickyScrollView','stickyContent' please"), this.props.inverted && o.push({
        scaleY: -1
      }), {
        position: "absolute",
        top: -t,
        right: 0,
        height: t,
        left: 0,
        transform: o
      };
    }
  }, {
    key: "_getLoadingFooterStyle",
    value: function () {
      var t = this.props.loadingFooter.height,
        n = this._contentHeight - this._height,
        o = this.props.loadingFooter.style,
        s = [];
      return "bottoming" === o ? s = [{
        translateY: this._offsetY.interpolate({
          inputRange: [n - 1, n, n + t, n + t + 1],
          outputRange: [-t, -t, 0, 1]
        })
      }] : "stickyScrollView" === o ? s = [{
        translateY: this._offsetY.interpolate({
          inputRange: [n - 1, n, n + t, n + t + 1],
          outputRange: [0, 0, 0, 1]
        })
      }] : "stickyContent" !== o && console.warn("unsupported value: '", o, "' in SpringScrollView, select one in 'bottoming','stickyScrollView','stickyContent' please"), this.props.inverted && s.push({
        scaleY: -1
      }), {
        position: "absolute",
        right: 0,
        top: this._height > this._contentHeight ? this._height : this._contentHeight,
        height: t,
        left: 0,
        transform: s
      };
    }
  }]), H;
}(u.PureComponent);
e.SpringScrollView = k, k.defaultProps = {
  bounces: !0,
  scrollEnabled: !0,
  refreshHeader: _.NormalHeader,
  loadingFooter: y.NormalFooter,
  textInputRefs: [],
  inputToolBarHeight: 44,
  tapToHideKeyboard: !0,
  initOffset: {
    x: 0,
    y: 0
  },
  keyboardShouldPersistTaps: "always",
  showsVerticalScrollIndicator: !0,
  showsHorizontalScrollIndicator: !0,
  initialContentOffset: {
    x: 0,
    y: 0
  },
  alwaysBounceVertical: !0
};
var V = f.Animated.createAnimatedComponent((0, f.requireNativeComponent)("SpringScrollView", k)),
  O = "ios" === f.Platform.OS ? (0, f.requireNativeComponent)("SpringScrollContentView") : f.View;
}
