/*!
 * module 277
 * deps: [8,25,26,40,36,38,35,12,278,280,281,282,247,49,55,86,283,291,59,83,290,82,3,292,192,293,267]
 */
export default function __module_277__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  c = t(r(d[5])),
  u = t(r(d[6])),
  p = t(r(d[7])),
  h = t(r(d[8])),
  f = (t(r(d[9])), t(r(d[10]))),
  R = t(r(d[11]));
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = r(d[12]),
  _ = (r(d[13]), r(d[14])),
  S = r(d[15]);
r(d[15]);
var w,
  H,
  V,
  E = r(d[16]),
  T = r(d[17]),
  k = r(d[18]),
  C = r(d[19]),
  x = r(d[20]),
  A = r(d[21]),
  I = r(d[22]),
  N = r(d[23]),
  M = r(d[24]),
  b = r(d[25]),
  z = r(d[26]);
function L(t) {
  var n = (0, p.default)({}, E.Mixin);
  for (var o in n) 'function' == typeof n[o] && (n[o] = n[o].bind(t));
  return n;
}
w = h.default, V = f.default, H = R.default;
var B = _.createContext(null),
  D = Object.freeze({
    horizontal: !0
  }),
  O = Object.freeze({
    horizontal: !1
  }),
  F = function (t) {
    (0, s.default)(k, t);
    var h,
      f,
      R = (h = k, f = y(), function () {
        var t,
          n = (0, u.default)(h);
        if (f) {
          var o = (0, u.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, c.default)(this, t);
      });
    function k(t) {
      var o;
      for (var s in (0, n.default)(this, k), (o = R.call(this, t))._scrollResponder = L((0, l.default)(o)), o._scrollAnimatedValue = new v.Value(0), o._scrollAnimatedValueAttachment = null, o._stickyHeaderRefs = new Map(), o._headerLayoutYs = new Map(), o.state = (0, p.default)({
        layoutHeight: null
      }, E.Mixin.scrollResponderMixinGetInitialState()), o._setNativeRef = z({
        getForwardedRef: function () {
          return o.props.scrollViewRef;
        },
        setLocalRef: function (t) {
          o._scrollViewRef = t, t && (t.getScrollResponder = o.getScrollResponder, t.getScrollableNode = o.getScrollableNode, t.getInnerViewNode = o.getInnerViewNode, t.getInnerViewRef = o.getInnerViewRef, t.getNativeScrollRef = o.getNativeScrollRef, t.scrollTo = o.scrollTo, t.scrollToEnd = o.scrollToEnd, t.flashScrollIndicators = o.flashScrollIndicators, t.scrollResponderZoomTo = o.scrollResponderZoomTo, t.scrollResponderScrollNativeHandleToKeyboard = o.scrollResponderScrollNativeHandleToKeyboard);
        }
      }), o.getScrollResponder = function () {
        return (0, l.default)(o);
      }, o.getScrollableNode = function () {
        return S.findNodeHandle(o._scrollViewRef);
      }, o.getNativeScrollRef = function () {
        return o._scrollViewRef;
      }, o.scrollTo = function (t, n, l) {
        var s, c, u;
        'number' == typeof t ? (console.warn("`scrollTo(y, x, animated)` is deprecated. Use `scrollTo({x: 5, y: 5, animated: true})` instead."), c = t, s = n, u = l) : t && (c = t.y, s = t.x, u = t.animated), o._scrollResponder.scrollResponderScrollTo({
          x: s || 0,
          y: c || 0,
          animated: !1 !== u
        });
      }, o.scrollToEnd = function (t) {
        var n = !1 !== (t && t.animated);
        o._scrollResponder.scrollResponderScrollToEnd({
          animated: n
        });
      }, o.flashScrollIndicators = function () {
        o._scrollResponder.scrollResponderFlashScrollIndicators();
      }, o._handleScroll = function (t) {
        'on-drag' === o.props.keyboardDismissMode && o.state.isTouching && x(), o._scrollResponder.scrollResponderHandleScroll(t);
      }, o._handleLayout = function (t) {
        !0 === o.props.invertStickyHeaders && o.setState({
          layoutHeight: t.nativeEvent.layout.height
        }), o.props.onLayout && o.props.onLayout(t);
      }, o._handleContentOnLayout = function (t) {
        var n = t.nativeEvent.layout,
          l = n.width,
          s = n.height;
        o.props.onContentSizeChange && o.props.onContentSizeChange(l, s);
      }, o._scrollViewRef = null, o._innerViewRef = null, o._setInnerViewRef = z({
        getForwardedRef: function () {
          return o.props.innerViewRef;
        },
        setLocalRef: function (t) {
          o._innerViewRef = t;
        }
      }), E.Mixin) 'function' == typeof E.Mixin[s] && s.startsWith('scrollResponder') && ((0, l.default)(o)[s] = E.Mixin[s].bind((0, l.default)(o)));
      return Object.keys(E.Mixin).filter(function (t) {
        return 'function' != typeof E.Mixin[t];
      }).forEach(function (t) {
        (0, l.default)(o)[t] = E.Mixin[t];
      }), o;
    }
    return (0, o.default)(k, [{
      key: "UNSAFE_componentWillMount",
      value: function () {
        var t, n, o, l;
        this._scrollResponder.UNSAFE_componentWillMount(), this._scrollAnimatedValue = new v.Value(null != (t = null == (n = this.props.contentOffset) ? void 0 : n.y) ? t : 0), this._scrollAnimatedValue.setOffset(null != (o = null == (l = this.props.contentInset) ? void 0 : l.top) ? o : 0), this._stickyHeaderRefs = new Map(), this._headerLayoutYs = new Map();
      }
    }, {
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        var n = this.props.contentInset ? this.props.contentInset.top : 0,
          o = t.contentInset ? t.contentInset.top : 0;
        n !== o && this._scrollAnimatedValue.setOffset(o || 0);
      }
    }, {
      key: "componentDidMount",
      value: function () {
        this._updateAnimatedNodeAttachment();
      }
    }, {
      key: "componentDidUpdate",
      value: function () {
        this._updateAnimatedNodeAttachment();
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this._scrollResponder.componentWillUnmount(), this._scrollAnimatedValueAttachment && this._scrollAnimatedValueAttachment.detach();
      }
    }, {
      key: "getInnerViewNode",
      value: function () {
        return S.findNodeHandle(this._innerViewRef);
      }
    }, {
      key: "getInnerViewRef",
      value: function () {
        return this._innerViewRef;
      }
    }, {
      key: "_getKeyForIndex",
      value: function (t, n) {
        var o = n[t];
        return o && o.key;
      }
    }, {
      key: "_updateAnimatedNodeAttachment",
      value: function () {
        this._scrollAnimatedValueAttachment && this._scrollAnimatedValueAttachment.detach(), this.props.stickyHeaderIndices && this.props.stickyHeaderIndices.length > 0 && (this._scrollAnimatedValueAttachment = v.attachNativeEvent(this._scrollViewRef, 'onScroll', [{
          nativeEvent: {
            contentOffset: {
              y: this._scrollAnimatedValue
            }
          }
        }]));
      }
    }, {
      key: "_setStickyHeaderRef",
      value: function (t, n) {
        n ? this._stickyHeaderRefs.set(t, n) : this._stickyHeaderRefs.delete(t);
      }
    }, {
      key: "_onStickyHeaderLayout",
      value: function (t, n, o) {
        var l = this.props.stickyHeaderIndices;
        if (l) {
          var s = _.Children.toArray(this.props.children);
          if (o === this._getKeyForIndex(t, s)) {
            var c = n.nativeEvent.layout.y;
            this._headerLayoutYs.set(o, c);
            var u = l[l.indexOf(t) - 1];
            if (null != u) {
              var p = this._stickyHeaderRefs.get(this._getKeyForIndex(u, s));
              p && p.setNextHeaderY && p.setNextHeaderY(c);
            }
          }
        }
      }
    }, {
      key: "render",
      value: function () {
        var t,
          n,
          o = this;
        !0 === this.props.horizontal ? (t = V, n = H) : (t = w, n = C), I(void 0 !== t, 'ScrollViewClass must not be undefined'), I(void 0 !== n, 'ScrollContentContainerViewClass must not be undefined');
        var l = [!0 === this.props.horizontal && U.contentContainerHorizontal, this.props.contentContainerStyle],
          s = {};
        this.props.onContentSizeChange && (s = {
          onLayout: this._handleContentOnLayout
        });
        var c = this.props.stickyHeaderIndices,
          u = this.props.children;
        if (null != c && c.length > 0) {
          var h = _.Children.toArray(this.props.children);
          u = h.map(function (t, n) {
            var l = t ? c.indexOf(n) : -1;
            if (l > -1) {
              var s = t.key,
                u = c[l + 1],
                p = o.props.StickyHeaderComponent || T;
              return _.createElement(p, {
                key: s,
                ref: function (t) {
                  return o._setStickyHeaderRef(s, t);
                },
                nextHeaderLayoutY: o._headerLayoutYs.get(o._getKeyForIndex(u, h)),
                onLayout: function (t) {
                  return o._onStickyHeaderLayout(n, t, s);
                },
                scrollAnimatedValue: o._scrollAnimatedValue,
                inverted: o.props.invertStickyHeaders,
                scrollViewHeight: o.state.layoutHeight
              }, t);
            }
            return t;
          });
        }
        u = _.createElement(B.Provider, {
          value: !0 === this.props.horizontal ? D : O
        }, u);
        var f = Array.isArray(c) && c.length > 0,
          R = _.createElement(n, (0, p.default)({}, s, {
            ref: this._setInnerViewRef,
            style: l,
            removeClippedSubviews: !f && this.props.removeClippedSubviews,
            collapsable: !1
          }), u),
          y = void 0 !== this.props.alwaysBounceHorizontal ? this.props.alwaysBounceHorizontal : this.props.horizontal,
          v = void 0 !== this.props.alwaysBounceVertical ? this.props.alwaysBounceVertical : !this.props.horizontal,
          S = !!this.props.DEPRECATED_sendUpdatedChildFrames,
          E = !0 === this.props.horizontal ? U.baseHorizontal : U.baseVertical,
          k = (0, p.default)({}, this.props, {
            alwaysBounceHorizontal: y,
            alwaysBounceVertical: v,
            style: [E, this.props.style],
            onContentSizeChange: null,
            onLayout: this._handleLayout,
            onMomentumScrollBegin: this._scrollResponder.scrollResponderHandleMomentumScrollBegin,
            onMomentumScrollEnd: this._scrollResponder.scrollResponderHandleMomentumScrollEnd,
            onResponderGrant: this._scrollResponder.scrollResponderHandleResponderGrant,
            onResponderReject: this._scrollResponder.scrollResponderHandleResponderReject,
            onResponderRelease: this._scrollResponder.scrollResponderHandleResponderRelease,
            onResponderTerminationRequest: this._scrollResponder.scrollResponderHandleTerminationRequest,
            onScrollBeginDrag: this._scrollResponder.scrollResponderHandleScrollBeginDrag,
            onScrollEndDrag: this._scrollResponder.scrollResponderHandleScrollEndDrag,
            onScrollShouldSetResponder: this._scrollResponder.scrollResponderHandleScrollShouldSetResponder,
            onStartShouldSetResponder: this._scrollResponder.scrollResponderHandleStartShouldSetResponder,
            onStartShouldSetResponderCapture: this._scrollResponder.scrollResponderHandleStartShouldSetResponderCapture,
            onTouchEnd: this._scrollResponder.scrollResponderHandleTouchEnd,
            onTouchMove: this._scrollResponder.scrollResponderHandleTouchMove,
            onTouchStart: this._scrollResponder.scrollResponderHandleTouchStart,
            onTouchCancel: this._scrollResponder.scrollResponderHandleTouchCancel,
            onScroll: this._handleScroll,
            scrollBarThumbImage: M(this.props.scrollBarThumbImage),
            scrollEventThrottle: f ? 1 : this.props.scrollEventThrottle,
            sendMomentumEvents: !(!this.props.onMomentumScrollBegin && !this.props.onMomentumScrollEnd),
            DEPRECATED_sendUpdatedChildFrames: S,
            snapToStart: !1 !== this.props.snapToStart,
            snapToEnd: !1 !== this.props.snapToEnd,
            pagingEnabled: !0 === this.props.pagingEnabled || null != this.props.snapToInterval || null != this.props.snapToOffsets
          }),
          x = this.props.decelerationRate;
        null != x && (k.decelerationRate = N(x));
        var z = this.props.refreshControl;
        if (z) {
          var L = b(A(k.style)),
            F = L.outer,
            Y = L.inner;
          return _.cloneElement(z, {
            style: [E, F]
          }, _.createElement(t, (0, p.default)({}, k, {
            style: [E, Y],
            ref: this._setNativeRef
          }), R));
        }
        return _.createElement(t, (0, p.default)({}, k, {
          ref: this._setNativeRef
        }), R);
      }
    }]), k;
  }(_.Component);
F.Context = B;
var U = k.create({
  baseVertical: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'column',
    overflow: 'scroll'
  },
  baseHorizontal: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'row',
    overflow: 'scroll'
  },
  contentContainerHorizontal: {
    flexDirection: 'row'
  }
});
function Y(t, n) {
  return _.createElement(F, (0, p.default)({}, t, {
    scrollViewRef: n
  }));
}
Y.displayName = 'ScrollView';
var K = _.forwardRef(Y);
K.Context = B, K.displayName = 'ScrollView', m.exports = K;
}
