/*!
 * module 720
 * deps: [1,58,456,448,459,155,156,161,157,159,162,55,2,721,723]
 */
export default function __module_720__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Carousel = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  s = t(r(d[3])),
  l = t(r(d[4])),
  u = t(r(d[5])),
  h = t(r(d[6])),
  p = t(r(d[7])),
  c = t(r(d[8])),
  _ = t(r(d[9])),
  f = t(r(d[10])),
  v = t(r(d[11])),
  y = r(d[12]),
  S = t(r(d[13])),
  I = r(d[14]);
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = 'android' === y.Platform.OS,
  A = y.I18nManager.isRTL,
  C = function (t) {
    (0, c.default)(b, t);
    var C,
      L,
      E = (C = b, L = T(), function () {
        var t,
          o = (0, f.default)(C);
        if (L) {
          var n = (0, f.default)(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return (0, _.default)(this, t);
      });
    function b(t) {
      var o;
      (0, u.default)(this, b), (o = E.call(this, t))._carouselRef = null, o.state = {
        hideCarousel: !!t.apparitionDelay,
        interpolators: []
      };
      var n = o._getFirstItem(t.firstItem);
      return o._activeItem = n, o._onScrollActiveItem = n, o._previousFirstItem = n, o._previousItemsLength = n, o._mounted = !1, o._positions = [], o._currentScrollOffset = 0, o._scrollEnabled = !1 !== t.scrollEnabled, o._getCellRendererComponent = o._getCellRendererComponent.bind((0, p.default)(o)), o._getItemLayout = o._getItemLayout.bind((0, p.default)(o)), o._getKeyExtractor = o._getKeyExtractor.bind((0, p.default)(o)), o._onLayout = o._onLayout.bind((0, p.default)(o)), o._onScroll = o._onScroll.bind((0, p.default)(o)), o._onMomentumScrollEnd = o._onMomentumScrollEnd.bind((0, p.default)(o)), o._onTouchStart = o._onTouchStart.bind((0, p.default)(o)), o._onTouchEnd = o._onTouchEnd.bind((0, p.default)(o)), o._renderItem = o._renderItem.bind((0, p.default)(o)), o._setScrollHandler(t), o._displayWarnings(t), o;
    }
    return (0, h.default)(b, [{
      key: "componentDidMount",
      value: function () {
        var t = this,
          o = this.props,
          n = o.apparitionDelay,
          s = o.autoplay,
          l = o.firstItem;
        this._mounted = !0, this._initPositionsAndInterpolators(), this._initTimeout = setTimeout(function () {
          if (t._mounted) {
            var o = function () {
              n && t.setState({
                hideCarousel: !1
              }), s && t.startAutoplay();
            };
            if (t._needsScrollView()) {
              var u = t._getFirstItem(l);
              t._snapToItem(u, !1, !1, !0);
            }
            n ? t._apparitionTimeout = setTimeout(function () {
              o();
            }, n) : o();
          }
        }, 1);
      }
    }, {
      key: "shouldComponentUpdate",
      value: function (t, o) {
        return !1 === this.props.shouldOptimizeUpdates || (0, S.default)(this, t, o);
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        var o = this.state.interpolators,
          n = this.props,
          s = n.firstItem,
          l = n.scrollEnabled,
          u = this._getCustomDataLength(this.props);
        if (u) {
          var h = this._getFirstItem(s, this.props),
            p = void 0 !== this._activeItem ? this._activeItem : h,
            c = this.props.vertical !== t.vertical || this.props.vertical && t.vertical && (t.itemHeight !== this.props.itemHeight || t.sliderHeight !== this.props.sliderHeight) || !this.props.vertical && !t.vertical && (t.itemWidth !== this.props.itemWidth || t.sliderWidth !== this.props.sliderWidth);
          p > u - 1 && (p = u - 1), l !== t.scrollEnabled && this._setScrollEnabled(l), o.length !== u || c ? (this._activeItem = p, this._previousItemsLength = u, this._initPositionsAndInterpolators(this.props), this._previousItemsLength > u && this._hackActiveSlideAnimation(p), c && this._snapToItem(p, !1, !1, !0)) : h !== this._previousFirstItem && h !== this._activeItem && (this._activeItem = h, this._previousFirstItem = h, this._snapToItem(h, !1, !0, !0)), this.props.onScroll !== t.onScroll && this._setScrollHandler(this.props);
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this._mounted = !1, this.stopAutoplay(), clearTimeout(this._initTimeout), clearTimeout(this._apparitionTimeout), clearTimeout(this._hackSlideAnimationTimeout), clearTimeout(this._enableAutoplayTimeout), clearTimeout(this._autoplayTimeout), clearTimeout(this._snapNoMomentumTimeout), clearTimeout(this._androidRepositioningTimeout);
      }
    }, {
      key: "realIndex",
      get: function () {
        return this._activeItem;
      }
    }, {
      key: "currentIndex",
      get: function () {
        return this._getDataIndex(this._activeItem);
      }
    }, {
      key: "currentScrollPosition",
      get: function () {
        return this._currentScrollOffset;
      }
    }, {
      key: "_setScrollHandler",
      value: function (t) {
        var o = {
          listener: this._onScroll,
          useNativeDriver: !0
        };
        this._scrollPos = new y.Animated.Value(0);
        var n = t.vertical ? [{
          nativeEvent: {
            contentOffset: {
              y: this._scrollPos
            }
          }
        }] : [{
          nativeEvent: {
            contentOffset: {
              x: this._scrollPos
            }
          }
        }];
        if (t.onScroll && Array.isArray(t.onScroll._argMapping)) {
          n.pop();
          var u = (0, l.default)(t.onScroll._argMapping, 1)[0];
          u && u.nativeEvent && u.nativeEvent.contentOffset && (this._scrollPos = u.nativeEvent.contentOffset.x || u.nativeEvent.contentOffset.y || this._scrollPos), n.push.apply(n, (0, s.default)(t.onScroll._argMapping));
        }
        this._onScrollHandler = y.Animated.event(n, o);
      }
    }, {
      key: "_displayWarnings",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props;
        t.vertical || t.sliderWidth && t.itemWidth || console.error("react-native-snap-carousel: You need to specify both 'sliderWidth' and 'itemWidth' for horizontal carousels"), !t.vertical || t.sliderHeight && t.itemHeight || console.error("react-native-snap-carousel: You need to specify both 'sliderHeight' and 'itemHeight' for vertical carousels"), ['activeAnimationType', 'activeAnimationOptions', 'enableMomentum', 'lockScrollTimeoutDuration', 'lockScrollWhileSnapping', 'onBeforeSnapToItem', 'swipeThreshold'].forEach(function (o) {
          o in t && console.warn("react-native-snap-carousel: Prop " + o + " has been removed in version 4 of the plugin");
        });
      }
    }, {
      key: "_needsScrollView",
      value: function () {
        var t = this.props.useScrollView;
        return k ? t || !y.Animated.FlatList || this._shouldUseStackLayout() || this._shouldUseTinderLayout() : t || !y.Animated.FlatList;
      }
    }, {
      key: "_needsRTLAdaptations",
      value: function () {
        var t = this.props.vertical;
        return A && k && !t;
      }
    }, {
      key: "_enableLoop",
      value: function () {
        var t = this.props,
          o = t.data,
          n = t.enableSnap,
          s = t.loop;
        return n && s && o && o.length && o.length > 1;
      }
    }, {
      key: "_shouldAnimateSlides",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props,
          o = t.inactiveSlideOpacity,
          n = t.inactiveSlideScale,
          s = t.scrollInterpolator,
          l = t.slideInterpolatedStyle;
        return o < 1 || n < 1 || !!s || !!l || this._shouldUseShiftLayout() || this._shouldUseStackLayout() || this._shouldUseTinderLayout();
      }
    }, {
      key: "_shouldUseShiftLayout",
      value: function () {
        var t = this.props,
          o = t.inactiveSlideShift;
        return 'default' === t.layout && 0 !== o;
      }
    }, {
      key: "_shouldUseStackLayout",
      value: function () {
        return 'stack' === this.props.layout;
      }
    }, {
      key: "_shouldUseTinderLayout",
      value: function () {
        return 'tinder' === this.props.layout;
      }
    }, {
      key: "_shouldRepositionScroll",
      value: function (t) {
        var o = this.props,
          n = o.data,
          s = o.enableSnap,
          l = o.loopClonesPerSide,
          u = n && n.length;
        return !(!(s && u && this._enableLoop()) || t >= l && t < u + l);
      }
    }, {
      key: "_roundNumber",
      value: function (t) {
        var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          n = Math.pow(10, o);
        return Math.round((t + Number.EPSILON) * n) / n;
      }
    }, {
      key: "_isMultiple",
      value: function (t, o) {
        return Math.round(Math.round(t / o) / (1 / o)) === Math.round(t);
      }
    }, {
      key: "_getCustomData",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props,
          o = t.data,
          n = t.loopClonesPerSide,
          l = o && o.length;
        if (!l) return [];
        if (!this._enableLoop()) return o;
        var u = [],
          h = [];
        if (n > l) {
          for (var p, c, _ = Math.floor(n / l), f = n % l, v = 0; v < _; v++) {
            var y, S;
            (y = u).push.apply(y, (0, s.default)(o)), (S = h).push.apply(S, (0, s.default)(o));
          }
          (p = u).unshift.apply(p, (0, s.default)(o.slice(-f))), (c = h).push.apply(c, (0, s.default)(o.slice(0, f)));
        } else u = o.slice(-n), h = o.slice(0, n);
        return u.concat(o, h);
      }
    }, {
      key: "_getCustomDataLength",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props,
          o = t.data,
          n = t.loopClonesPerSide,
          s = o && o.length;
        return s ? this._enableLoop() ? s + 2 * n : s : 0;
      }
    }, {
      key: "_getCustomIndex",
      value: function (t) {
        var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.props,
          n = this._getCustomDataLength(o);
        return n && void 0 !== t ? this._needsRTLAdaptations() ? n - t - 1 : t : 0;
      }
    }, {
      key: "_getDataIndex",
      value: function (t) {
        var o = this.props,
          n = o.data,
          l = o.loopClonesPerSide,
          u = n && n.length;
        if (!this._enableLoop() || !u) return t;
        if (t >= u + l) return l > u ? (t - l) % u : t - u - l;
        if (t < l) {
          if (l > u) {
            for (var h = [], p = [], c = Math.floor(l / u), _ = l % u, f = 0; f < u; f++) h.push(f);
            for (var v = 0; v < c; v++) p.push.apply(p, h);
            return p.unshift.apply(p, (0, s.default)(h.slice(-_))), p[t];
          }
          return t + u - l;
        }
        return t - l;
      }
    }, {
      key: "_getPositionIndex",
      value: function (t) {
        var o = this.props,
          n = o.loop,
          s = o.loopClonesPerSide;
        return n ? t + s : t;
      }
    }, {
      key: "_getSnapOffsets",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props,
          o = this._getItemMainDimension();
        return (0, s.default)(Array(this._getCustomDataLength(t))).map(function (t, n) {
          return n * o;
        });
      }
    }, {
      key: "_getFirstItem",
      value: function (t) {
        var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.props,
          n = o.loopClonesPerSide,
          s = this._getCustomDataLength(o);
        return !s || t > s - 1 || t < 0 ? 0 : this._enableLoop() ? t + n : t;
      }
    }, {
      key: "_getWrappedRef",
      value: function () {
        return this._carouselRef && (this._needsScrollView() && this._carouselRef.scrollTo || !this._needsScrollView() && this._carouselRef.scrollToOffset) ? this._carouselRef : this._carouselRef && this._carouselRef.getNode && this._carouselRef.getNode();
      }
    }, {
      key: "_getScrollEnabled",
      value: function () {
        return this._scrollEnabled;
      }
    }, {
      key: "_setScrollEnabled",
      value: function () {
        var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          o = this._getWrappedRef();
        o && o.setNativeProps && (o.setNativeProps({
          scrollEnabled: t
        }), this._scrollEnabled = t);
      }
    }, {
      key: "_getItemMainDimension",
      value: function () {
        return this.props.vertical ? this.props.itemHeight : this.props.itemWidth;
      }
    }, {
      key: "_getItemScrollOffset",
      value: function (t) {
        return this._positions && this._positions[t] && this._positions[t].start;
      }
    }, {
      key: "_getItemLayout",
      value: function (t, o) {
        var n = this._getItemMainDimension();
        return {
          index: o,
          length: n,
          offset: n * o
        };
      }
    }, {
      key: "_getCellRendererComponent",
      value: function (t) {
        var s = t.children,
          l = t.index,
          u = t.style,
          h = (0, n.default)(t, ["children", "index", "style"]),
          p = [u, k ? {} : {
            zIndex: this._getCustomDataLength() - l
          }];
        return v.default.createElement(y.View, (0, o.default)({
          style: p,
          key: l
        }, h), s);
      }
    }, {
      key: "_getKeyExtractor",
      value: function (t, o) {
        return this._needsScrollView() ? "scrollview-item-" + o : "flatlist-item-" + o;
      }
    }, {
      key: "_getScrollOffset",
      value: function (t) {
        var o = this.props.vertical;
        return t && t.nativeEvent && t.nativeEvent.contentOffset && t.nativeEvent.contentOffset[o ? 'y' : 'x'] || 0;
      }
    }, {
      key: "_getContainerInnerMargin",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          o = this.props.activeSlideAlignment;
        return 'start' === o && !t || 'end' === o && t ? 0 : 'end' === o && !t || 'start' === o && t ? this.props.vertical ? this.props.sliderHeight - this.props.itemHeight : this.props.sliderWidth - this.props.itemWidth : this.props.vertical ? (this.props.sliderHeight - this.props.itemHeight) / 2 : (this.props.sliderWidth - this.props.itemWidth) / 2;
      }
    }, {
      key: "_getActiveSlideOffset",
      value: function () {
        var t = this.props.activeSlideOffset;
        return this._getItemMainDimension() / 2 - t >= 10 ? t : 10;
      }
    }, {
      key: "_getActiveItem",
      value: function (t) {
        var o,
          n = t + this._getItemMainDimension() / 2,
          s = this._getActiveSlideOffset(),
          l = this._positions.length - 1;
        if (t <= 0) return 0;
        if (this._positions[l] && t >= this._positions[l].start) return l;
        for (var u = 0; u < this._positions.length; u++) {
          var h = this._positions[u],
            p = h.start,
            c = h.end;
          if (n + s >= p && n - s <= c) {
            o = u;
            break;
          }
        }
        return o || 0;
      }
    }, {
      key: "_getSlideInterpolatedStyle",
      value: function (t, o) {
        var n = this.props,
          s = n.layoutCardOffset,
          l = n.slideInterpolatedStyle;
        return l ? l(t, o, this.props) : this._shouldUseTinderLayout() ? (0, I.tinderAnimatedStyles)(t, o, this.props, s) : this._shouldUseStackLayout() ? (0, I.stackAnimatedStyles)(t, o, this.props, s) : this._shouldUseShiftLayout() ? (0, I.shiftAnimatedStyles)(t, o, this.props) : (0, I.defaultAnimatedStyles)(t, o, this.props);
      }
    }, {
      key: "_initPositionsAndInterpolators",
      value: function () {
        var t = this,
          n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props,
          s = n.data,
          l = n.scrollInterpolator,
          u = this._getItemMainDimension();
        if (s && s.length) {
          var h = [];
          this._positions = [], this._getCustomData(n).forEach(function (s, p) {
            var c,
              _,
              f = t._getCustomIndex(p, n);
            (t._positions[p] = {
              start: p * u,
              end: p * u + u
            }, t._shouldAnimateSlides(n) && t._scrollPos) ? (l ? _ = l(f, n) : t._shouldUseStackLayout() ? _ = (0, I.stackScrollInterpolator)(f, n) : t._shouldUseTinderLayout() && (_ = (0, I.tinderScrollInterpolator)(f, n)), _ && _.inputRange && _.outputRange || (_ = (0, I.defaultScrollInterpolator)(f, n)), c = t._scrollPos.interpolate((0, o.default)({}, _, {
              extrapolate: 'clamp'
            }))) : c = new y.Animated.Value(1);
            h.push(c);
          }), this.setState({
            interpolators: h
          });
        }
      }
    }, {
      key: "_hackActiveSlideAnimation",
      value: function (t) {
        var o = this,
          n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          s = this._getItemScrollOffset(t);
        if (this._mounted && this._carouselRef && void 0 !== s) {
          var l = n * (0 === this._currentScrollOffset ? 1 : -1);
          this._scrollTo({
            offset: s + l,
            animated: !1
          }), clearTimeout(this._hackSlideAnimationTimeout), this._hackSlideAnimationTimeout = setTimeout(function () {
            o._scrollTo({
              offset: s,
              animated: !1
            });
          }, 1);
        }
      }
    }, {
      key: "_repositionScroll",
      value: function (t) {
        var o = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          n = this.props,
          s = n.data,
          l = n.loopClonesPerSide,
          u = s && s.length;
        if (void 0 !== t && this._shouldRepositionScroll(t)) {
          var h = t;
          t >= u + l ? h = t - u : t < l && (h = t + u), this._snapToItem(h, o, !1);
        }
      }
    }, {
      key: "_scrollTo",
      value: function (t) {
        var o = t.offset,
          n = t.index,
          s = t.animated,
          l = void 0 === s || s,
          u = this.props.vertical,
          h = this._getWrappedRef();
        if (this._mounted && h && (void 0 !== o || void 0 !== n) && void 0 !== (void 0 !== n ? this._getItemScrollOffset(n) : o)) {
          var p = this._needsScrollView() ? {
            x: u ? 0 : o,
            y: u ? o : 0,
            animated: l
          } : {
            offset: o,
            animated: l
          };
          this._needsScrollView() ? h.scrollTo(p) : h.scrollToOffset(p);
        }
      }
    }, {
      key: "_onTouchStart",
      value: function (t) {
        var o = this.props.onTouchStart;
        !1 !== this._getScrollEnabled() && this._autoplaying && this.pauseAutoPlay(), o && o(t);
      }
    }, {
      key: "_onTouchEnd",
      value: function (t) {
        var o = this.props.onTouchEnd;
        !1 !== this._getScrollEnabled() && this._autoplay && !this._autoplaying && this.startAutoplay(), o && o(t);
      }
    }, {
      key: "_onScroll",
      value: function (t) {
        var o = this.props,
          n = o.onScroll,
          s = o.onScrollIndexChanged,
          l = t ? this._getScrollOffset(t) : this._currentScrollOffset,
          u = this._getActiveItem(l);
        this._currentScrollOffset = l, u !== this._onScrollActiveItem && (this._onScrollActiveItem = u, s && s(this._getDataIndex(u))), 'function' == typeof n && t && n(t);
      }
    }, {
      key: "_onMomentumScrollEnd",
      value: function (t) {
        var o = this,
          n = this.props,
          s = n.autoplayDelay,
          l = n.onMomentumScrollEnd,
          u = n.onSnapToItem,
          h = t ? this._getScrollOffset(t) : this._currentScrollOffset,
          p = this._getActiveItem(h),
          c = this._isMultiple(h, this.props.vertical ? this.props.itemHeight : this.props.itemWidth);
        p !== this._activeItem && (this._activeItem = p, u && u(this._getDataIndex(p)), c && this._repositionScroll(p)), l && l(t), k && this._autoplay && !this._autoplaying && (clearTimeout(this._enableAutoplayTimeout), this._enableAutoplayTimeout = setTimeout(function () {
          o.startAutoplay();
        }, s));
      }
    }, {
      key: "_onLayout",
      value: function (t) {
        var o = this.props.onLayout;
        this._onLayoutInitDone ? (this._initPositionsAndInterpolators(), this._snapToItem(this._activeItem, !1, !1, !0)) : this._onLayoutInitDone = !0, o && o(t);
      }
    }, {
      key: "_snapToItem",
      value: function (t) {
        var o = this,
          n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          s = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          l = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          u = this.props.onSnapToItem,
          h = this._getCustomDataLength(),
          p = this._getWrappedRef();
        if (h && p && (!t || t < 0 ? t = 0 : h > 0 && t >= h && (t = h - 1), t !== this._activeItem || l)) {
          var c = this._getItemScrollOffset(t);
          if (void 0 !== c) this._scrollTo({
            offset: c,
            animated: n
          }), (!n || k) && (this._activeItem = t, s && u && u(this._getDataIndex(t)), k && this._shouldRepositionScroll(t) && (n ? this._androidRepositioningTimeout = setTimeout(function () {
            o._repositionScroll(t, !0);
          }, 400) : this._repositionScroll(t)));
        }
      }
    }, {
      key: "startAutoplay",
      value: function () {
        var t = this,
          o = this.props,
          n = o.autoplayInterval,
          s = o.autoplayDelay;
        this._autoplay = !0, this._autoplaying || (clearTimeout(this._autoplayTimeout), this._autoplayTimeout = setTimeout(function () {
          t._autoplaying = !0, t._autoplayInterval = setInterval(function () {
            t._autoplaying && t.snapToNext();
          }, n);
        }, s));
      }
    }, {
      key: "pauseAutoPlay",
      value: function () {
        this._autoplaying = !1, clearTimeout(this._autoplayTimeout), clearTimeout(this._enableAutoplayTimeout), clearInterval(this._autoplayInterval);
      }
    }, {
      key: "stopAutoplay",
      value: function () {
        this._autoplay = !1, this.pauseAutoPlay();
      }
    }, {
      key: "snapToItem",
      value: function (t) {
        var o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          n = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        (!t || t < 0) && (t = 0);
        var s = this._getPositionIndex(t);
        s !== this._activeItem && this._snapToItem(s, o, n);
      }
    }, {
      key: "snapToNext",
      value: function () {
        var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          n = this._getCustomDataLength(),
          s = this._activeItem + 1;
        s > n - 1 && (s = 0), this._snapToItem(s, t, o);
      }
    }, {
      key: "snapToPrev",
      value: function () {
        var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          o = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          n = this._getCustomDataLength(),
          s = this._activeItem - 1;
        s < 0 && (s = n - 1), this._snapToItem(s, t, o);
      }
    }, {
      key: "triggerRenderingHack",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._hackActiveSlideAnimation(this._activeItem, t);
      }
    }, {
      key: "_renderItem",
      value: function (t) {
        var n = t.item,
          s = t.index,
          l = this.state.interpolators,
          u = this.props,
          h = u.keyExtractor,
          p = u.slideStyle,
          c = l && l[s];
        if (void 0 === c) return null;
        var _ = this._shouldAnimateSlides(),
          f = _ ? y.Animated.View : y.View,
          S = _ ? this._getSlideInterpolatedStyle(s, c) : {},
          I = this._getDataIndex(s),
          T = this.props.vertical ? {
            height: this.props.itemHeight
          } : {
            width: this.props.itemWidth
          },
          k = this._needsScrollView() ? {
            key: h ? h(n, s) : this._getKeyExtractor(n, s)
          } : {};
        return v.default.createElement(f, (0, o.default)({
          style: [T, p, S],
          pointerEvents: "box-none"
        }, k), this.props.vertical ? this.props.renderItem({
          item: n,
          index: s,
          dataIndex: I
        }, {
          scrollPosition: this._scrollPos,
          carouselRef: this._carouselRef,
          vertical: this.props.vertical,
          sliderHeight: this.props.sliderHeight,
          itemHeight: this.props.itemHeight
        }) : this.props.renderItem({
          item: n,
          index: s,
          dataIndex: I
        }, {
          scrollPosition: this._scrollPos,
          carouselRef: this._carouselRef,
          vertical: !!this.props.vertical,
          sliderWidth: this.props.sliderWidth,
          itemWidth: this.props.itemWidth
        }));
      }
    }, {
      key: "_getComponentOverridableProps",
      value: function () {
        var t = this.state.hideCarousel,
          n = this.props.loopClonesPerSide,
          s = Math.ceil(this.props.vertical ? this.props.sliderHeight / this.props.itemHeight : this.props.sliderWidth / this.props.itemWidth) + 1,
          l = this._enableLoop() ? n : 2,
          u = s + 2 * l,
          h = u + 2 * l,
          p = h,
          c = this._needsScrollView() ? {} : {
            initialNumToRender: u,
            maxToRenderPerBatch: h,
            windowSize: p
          };
        return (0, o.default)({}, c, {
          automaticallyAdjustContentInsets: !1,
          decelerationRate: 'fast',
          directionalLockEnabled: !0,
          disableScrollViewPanResponder: !1,
          inverted: this._needsRTLAdaptations(),
          overScrollMode: 'never',
          pinchGestureEnabled: !1,
          pointerEvents: t ? 'none' : 'auto',
          scrollsToTop: !1,
          showsHorizontalScrollIndicator: !1,
          showsVerticalScrollIndicator: !1
        });
      }
    }, {
      key: "_getComponentStaticProps",
      value: function () {
        var t = this,
          n = this.state.hideCarousel,
          s = this.props,
          l = s.activeSlideAlignment,
          u = s.CellRendererComponent,
          h = s.containerCustomStyle,
          p = s.contentContainerCustomStyle,
          c = s.firstItem,
          _ = s.getItemLayout,
          f = s.keyExtractor,
          v = s.style,
          y = s.useExperimentalSnap,
          S = [h || v || {}, n ? {
            opacity: 0
          } : {}, this.props.vertical ? {
            height: this.props.sliderHeight,
            flexDirection: 'column'
          } : {
            width: this.props.sliderWidth,
            flexDirection: this._needsRTLAdaptations() ? 'row-reverse' : 'row'
          }],
          I = this.props.vertical ? {
            paddingTop: this._getContainerInnerMargin(),
            paddingBottom: this._getContainerInnerMargin(!0)
          } : {
            paddingLeft: this._getContainerInnerMargin(),
            paddingRight: this._getContainerInnerMargin(!0)
          },
          T = [y ? {} : I, p || {}],
          k = y ? {
            snapToAlignment: l,
            snapToInterval: this._getItemMainDimension()
          } : {
            snapToOffsets: this._getSnapOffsets()
          },
          A = this._needsScrollView() ? {} : {
            CellRendererComponent: u || this._getCellRendererComponent,
            getItemLayout: _ || this._getItemLayout,
            initialScrollIndex: this._getFirstItem(c),
            keyExtractor: f || this._getKeyExtractor,
            numColumns: 1,
            renderItem: this._renderItem
          };
        return (0, o.default)({}, A, k, {
          ref: function (o) {
            t._carouselRef = o;
          },
          contentContainerStyle: T,
          data: this._getCustomData(),
          horizontal: !this.props.vertical,
          scrollEventThrottle: 1,
          style: S,
          onLayout: this._onLayout,
          onMomentumScrollEnd: this._onMomentumScrollEnd,
          onScroll: this._onScrollHandler,
          onTouchStart: this._onTouchStart,
          onTouchEnd: this._onTouchEnd
        });
      }
    }, {
      key: "render",
      value: function () {
        var t = this,
          n = this.props,
          s = n.data,
          l = n.renderItem,
          u = n.useScrollView;
        if (!s || !l) return null;
        var h = (0, o.default)({}, this._getComponentOverridableProps(), this.props, this._getComponentStaticProps()),
          p = 'function' == typeof u ? u : y.Animated.ScrollView;
        return this._needsScrollView() || !y.Animated.FlatList ? v.default.createElement(p, h, this._getCustomData().map(function (o, n) {
          return t._renderItem({
            item: o,
            index: n
          });
        })) : v.default.createElement(y.Animated.FlatList, h);
      }
    }]), b;
  }(v.default.Component);
e.Carousel = C, C.defaultProps = {
  activeSlideAlignment: 'center',
  activeSlideOffset: 20,
  apparitionDelay: 0,
  autoplay: !1,
  autoplayDelay: 1e3,
  autoplayInterval: 3e3,
  callbackOffsetMargin: 5,
  containerCustomStyle: {},
  contentContainerCustomStyle: {},
  enableSnap: !0,
  firstItem: 0,
  hasParallaxImages: !1,
  inactiveSlideOpacity: .7,
  inactiveSlideScale: .9,
  inactiveSlideShift: 0,
  layout: 'default',
  loop: !1,
  loopClonesPerSide: 3,
  scrollEnabled: !0,
  slideStyle: {},
  shouldOptimizeUpdates: !0,
  useExperimentalSnap: !1,
  useScrollView: !y.Animated.FlatList
};
var L = C;
e.default = L;
}
