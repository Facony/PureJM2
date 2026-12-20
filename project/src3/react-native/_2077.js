/*!
 * module 2077
 * deps: [2078,2079,55,2069,2067,2068,2072,2074,2083,2084,2085,2086,2091,2092,2093,2095,2]
 */
export default function __module_2077__(g,r,i,a,m,e,d) {
"use strict";

var t,
  n = this && this.__extends || (t = function (n, o) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var o in n) n.hasOwnProperty(o) && (t[o] = n[o]);
    })(n, o);
  }, function (n, o) {
    function s() {
      this.constructor = n;
    }
    t(n, o), n.prototype = null === o ? Object.create(o) : (s.prototype = o.prototype, new s());
  }),
  o = this && this.__assign || function () {
    return (o = Object.assign || function (t) {
      for (var n, o = 1, s = arguments.length; o < s; o++) for (var l in n = arguments[o]) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
      return t;
    }).apply(this, arguments);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = r(d[0]),
  l = r(d[1]),
  h = r(d[2]),
  u = r(d[3]),
  c = r(d[4]),
  p = r(d[5]),
  f = r(d[6]),
  _ = r(d[7]),
  y = r(d[8]),
  v = r(d[9]),
  R = r(d[10]),
  C = r(d[11]),
  O = r(d[12]),
  S = r(d[13]),
  P = r(d[14]),
  I = r(d[15]),
  w = r(d[16]),
  x = !w.Platform || "web" === w.Platform.OS,
  b = function (t) {
    function l(n, o) {
      var l = t.call(this, n, o) || this;
      return l.refreshRequestDebouncer = s(function (t) {
        t();
      }), l._onEndReachedCalled = !1, l._initComplete = !1, l._relayoutReqIndex = -1, l._params = {
        initialOffset: 0,
        initialRenderIndex: 0,
        isHorizontal: !1,
        itemCount: 0,
        renderAheadOffset: 250
      }, l._layout = {
        height: 0,
        width: 0
      }, l._pendingScrollToOffset = null, l._tempDim = {
        height: 0,
        width: 0
      }, l._initialOffset = 0, l._scrollComponent = null, l._defaultItemAnimator = new O.BaseItemAnimator(), l.scrollToOffset = function (t, n, o) {
        void 0 === o && (o = !1), l._scrollComponent && (l.props.isHorizontal ? n = 0 : t = 0, l._scrollComponent.scrollTo(t, n, o));
      }, l._onSizeChanged = function (t) {
        if (l.props.canChangeSize || !l.props.layoutSize) {
          var n = l._layout.height !== t.height,
            o = l._layout.width !== t.width;
          if (l._layout.height = t.height, l._layout.width = t.width, 0 === t.height || 0 === t.width) throw new _.default(y.default.layoutException);
          l._initComplete ? n && o || n && l.props.isHorizontal || o && !l.props.isHorizontal ? l._checkAndChangeLayouts(l.props, !0) : l._refreshViewability() : (l._initComplete = !0, l._initTrackers(l.props), l._processOnEndReached());
        }
      }, l._renderStackWhenReady = function (t) {
        l._initStateIfRequired(t) || l.setState(function () {
          return {
            renderStack: t
          };
        });
      }, l._dataHasChanged = function (t, n) {
        return l.props.dataProvider.rowHasChanged(t, n);
      }, l._onViewContainerSizeChange = function (t, n) {
        var o = l._virtualRenderer.getLayoutManager();
        if (l.props.debugHandlers && l.props.debugHandlers.resizeDebugHandler) {
          var s = o.getLayouts()[n];
          l.props.debugHandlers.resizeDebugHandler.resizeDebug({
            width: s.width,
            height: s.height
          }, t, n);
        }
        o.overrideLayout(n, t) && (-1 === l._relayoutReqIndex ? l._relayoutReqIndex = n : l._relayoutReqIndex = Math.min(l._relayoutReqIndex, n), l._queueStateRefresh());
      }, l._onScroll = function (t, n, o) {
        l._virtualRenderer.updateOffset(t, n, !0, l._getWindowCorrection(t, n, l.props)), l.props.onScroll && l.props.onScroll(o, t, n), l._processOnEndReached();
      }, l._virtualRenderer = new C.default(l._renderStackWhenReady, function (t) {
        l._pendingScrollToOffset = t;
      }, function (t) {
        return l.props.dataProvider.getStableId(t);
      }, !n.disableRecycling), l._windowCorrection = {
        startCorrection: 0,
        endCorrection: 0,
        windowShift: 0
      }, l._getContextFromContextProvider(n), n.layoutSize ? (l._layout.height = n.layoutSize.height, l._layout.width = n.layoutSize.width, l._initComplete = !0, l._initTrackers(n)) : l.state = {
        internalSnapshot: {},
        renderStack: {}
      }, l;
    }
    return n(l, t), l.prototype.componentWillReceivePropsCompat = function (t) {
      if (this._assertDependencyPresence(t), this._checkAndChangeLayouts(t), t.onVisibleIndicesChanged || this._virtualRenderer.removeVisibleItemsListener(), t.onVisibleIndexesChanged) throw new _.default(y.default.usingOldVisibleIndexesChangedParam);
      t.onVisibleIndicesChanged && this._virtualRenderer.attachVisibleItemsListener(t.onVisibleIndicesChanged);
    }, l.prototype.componentDidUpdate = function () {
      this._processInitialOffset(), this._processOnEndReached(), this._checkAndChangeLayouts(this.props), 0 === this.props.dataProvider.getSize() && console.warn(R.Messages.WARN_NO_DATA);
    }, l.prototype.componentDidMount = function () {
      this._initComplete && (this._processInitialOffset(), this._processOnEndReached());
    }, l.prototype.componentWillUnmount = function () {
      if (this.props.contextProvider) {
        var t = this.props.contextProvider.getUniqueKey();
        if (t && (this.props.contextProvider.save(t + v.Constants.CONTEXT_PROVIDER_OFFSET_KEY_SUFFIX, this.getCurrentScrollOffset()), this.props.forceNonDeterministicRendering && this._virtualRenderer)) {
          var n = this._virtualRenderer.getLayoutManager();
          if (n) {
            var o = n.getLayouts();
            this.props.contextProvider.save(t + v.Constants.CONTEXT_PROVIDER_LAYOUT_KEY_SUFFIX, JSON.stringify({
              layoutArray: o
            }));
          }
        }
      }
    }, l.prototype.scrollToIndex = function (t, n) {
      var o = this._virtualRenderer.getLayoutManager();
      if (o) {
        var s = o.getOffsetForIndex(t);
        this.scrollToOffset(s.x, s.y, n);
      } else console.warn(R.Messages.WARN_SCROLL_TO_INDEX);
    }, l.prototype.scrollToItem = function (t, n) {
      for (var o = this.props.dataProvider.getSize(), s = 0; s < o; s++) if (this.props.dataProvider.getDataForIndex(s) === t) {
        this.scrollToIndex(s, n);
        break;
      }
    }, l.prototype.getLayout = function (t) {
      var n = this._virtualRenderer.getLayoutManager();
      return n ? n.getLayouts()[t] : void 0;
    }, l.prototype.scrollToTop = function (t) {
      this.scrollToOffset(0, 0, t);
    }, l.prototype.scrollToEnd = function (t) {
      var n = this.props.dataProvider.getSize() - 1;
      this.scrollToIndex(n, t);
    }, l.prototype.updateRenderAheadOffset = function (t) {
      var n = this._virtualRenderer.getViewabilityTracker();
      return !!n && (n.updateRenderAheadOffset(t), !0);
    }, l.prototype.getCurrentRenderAheadOffset = function () {
      var t = this._virtualRenderer.getViewabilityTracker();
      return t ? t.getCurrentRenderAheadOffset() : this.props.renderAheadOffset;
    }, l.prototype.getCurrentScrollOffset = function () {
      var t = this._virtualRenderer.getViewabilityTracker();
      return t ? t.getLastActualOffset() : 0;
    }, l.prototype.findApproxFirstVisibleIndex = function () {
      var t = this._virtualRenderer.getViewabilityTracker();
      return t ? t.findFirstLogicallyVisibleIndex() : 0;
    }, l.prototype.getRenderedSize = function () {
      return this._layout;
    }, l.prototype.getContentDimension = function () {
      return this._virtualRenderer.getLayoutDimension();
    }, l.prototype.forceRerender = function () {
      this.setState({
        internalSnapshot: {}
      });
    }, l.prototype.renderCompat = function () {
      var t = this;
      return h.createElement(P.default, o({
        ref: function (n) {
          return t._scrollComponent = n;
        }
      }, this.props, this.props.scrollViewProps, {
        onScroll: this._onScroll,
        onSizeChanged: this._onSizeChanged,
        contentHeight: this._initComplete ? this._virtualRenderer.getLayoutDimension().height : 0,
        contentWidth: this._initComplete ? this._virtualRenderer.getLayoutDimension().width : 0,
        renderAheadOffset: this.getCurrentRenderAheadOffset()
      }), this._generateRenderStack());
    }, l.prototype.getVirtualRenderer = function () {
      return this._virtualRenderer;
    }, l.prototype._processInitialOffset = function () {
      var t = this;
      if (this._pendingScrollToOffset) {
        var n = this._pendingScrollToOffset;
        this._pendingScrollToOffset = null, this.props.isHorizontal ? n.y = 0 : n.x = 0, setTimeout(function () {
          t.scrollToOffset(n.x, n.y, !1);
        }, 0);
      }
    }, l.prototype._getContextFromContextProvider = function (t) {
      if (t.contextProvider) {
        var n = t.contextProvider.getUniqueKey();
        if (n) {
          var o = t.contextProvider.get(n + v.Constants.CONTEXT_PROVIDER_OFFSET_KEY_SUFFIX);
          if ("number" == typeof o && o > 0 && (this._initialOffset = o, t.onRecreate && t.onRecreate({
            lastOffset: this._initialOffset
          }), t.contextProvider.remove(n + v.Constants.CONTEXT_PROVIDER_OFFSET_KEY_SUFFIX)), t.forceNonDeterministicRendering) {
            var s = t.contextProvider.get(n + v.Constants.CONTEXT_PROVIDER_LAYOUT_KEY_SUFFIX);
            s && "string" == typeof s && (this._cachedLayouts = JSON.parse(s).layoutArray, t.contextProvider.remove(n + v.Constants.CONTEXT_PROVIDER_LAYOUT_KEY_SUFFIX));
          }
        }
      }
    }, l.prototype._checkAndChangeLayouts = function (t, n) {
      if (this._params.isHorizontal = t.isHorizontal, this._params.itemCount = t.dataProvider.getSize(), this._virtualRenderer.setParamsAndDimensions(this._params, this._layout), this._virtualRenderer.setLayoutProvider(t.layoutProvider), t.dataProvider.hasStableIds() && this.props.dataProvider !== t.dataProvider && t.dataProvider.requiresDataChangeHandling() && this._virtualRenderer.handleDataSetChange(t.dataProvider, this.props.optimizeForInsertDeleteAnimations), this.props.layoutProvider !== t.layoutProvider || this.props.isHorizontal !== t.isHorizontal) this._virtualRenderer.setLayoutManager(t.layoutProvider.newLayoutManager(this._layout, t.isHorizontal)), t.layoutProvider.shouldRefreshWithAnchoring ? this._virtualRenderer.refreshWithAnchor() : this._virtualRenderer.refresh(), this._refreshViewability();else if (this.props.dataProvider !== t.dataProvider) {
        t.dataProvider.getSize() > this.props.dataProvider.getSize() && (this._onEndReachedCalled = !1), (s = this._virtualRenderer.getLayoutManager()) && (s.relayoutFromIndex(t.dataProvider.getFirstIndexToProcessInternal(), t.dataProvider.getSize()), this._virtualRenderer.refresh());
      } else if (n) {
        if (s = this._virtualRenderer.getLayoutManager()) {
          var o = s.getLayouts();
          this._virtualRenderer.setLayoutManager(t.layoutProvider.newLayoutManager(this._layout, t.isHorizontal, o)), this._refreshViewability();
        }
      } else if (this._relayoutReqIndex >= 0) {
        var s;
        if (s = this._virtualRenderer.getLayoutManager()) {
          var l = t.dataProvider.getSize();
          s.relayoutFromIndex(Math.min(Math.max(l - 1, 0), this._relayoutReqIndex), l), this._relayoutReqIndex = -1, this._refreshViewability();
        }
      }
    }, l.prototype._refreshViewability = function () {
      this._virtualRenderer.refresh(), this._queueStateRefresh();
    }, l.prototype._queueStateRefresh = function () {
      var t = this;
      this.refreshRequestDebouncer(function () {
        t.setState(function (t) {
          return t;
        });
      });
    }, l.prototype._initStateIfRequired = function (t) {
      return !this.state && (this.state = {
        internalSnapshot: {},
        renderStack: t
      }, !0);
    }, l.prototype._initTrackers = function (t) {
      if (this._assertDependencyPresence(t), t.onVisibleIndexesChanged) throw new _.default(y.default.usingOldVisibleIndexesChangedParam);
      t.onVisibleIndicesChanged && this._virtualRenderer.attachVisibleItemsListener(t.onVisibleIndicesChanged), this._params = {
        initialOffset: this._initialOffset ? this._initialOffset : t.initialOffset,
        initialRenderIndex: t.initialRenderIndex,
        isHorizontal: t.isHorizontal,
        itemCount: t.dataProvider.getSize(),
        renderAheadOffset: t.renderAheadOffset
      }, this._virtualRenderer.setParamsAndDimensions(this._params, this._layout);
      var n = t.layoutProvider.newLayoutManager(this._layout, t.isHorizontal, this._cachedLayouts);
      this._virtualRenderer.setLayoutManager(n), this._virtualRenderer.setLayoutProvider(t.layoutProvider), this._virtualRenderer.init();
      var o = this._virtualRenderer.getInitialOffset(),
        s = n.getContentDimension();
      o.y > 0 && s.height > this._layout.height || o.x > 0 && s.width > this._layout.width ? (this._pendingScrollToOffset = o, this._initStateIfRequired() || this.setState({})) : this._virtualRenderer.startViewabilityTracker(this._getWindowCorrection(o.x, o.y, t));
    }, l.prototype._getWindowCorrection = function (t, n, o) {
      return o.applyWindowCorrection && o.applyWindowCorrection(t, n, this._windowCorrection) || this._windowCorrection;
    }, l.prototype._assertDependencyPresence = function (t) {
      if (!t.dataProvider || !t.layoutProvider) throw new _.default(y.default.unresolvedDependenciesException);
    }, l.prototype._assertType = function (t) {
      if (!t && 0 !== t) throw new _.default(y.default.itemTypeNullException);
    }, l.prototype._renderRowUsingMeta = function (t) {
      var n = this.props.dataProvider.getSize(),
        o = t.dataIndex;
      if (!u.ObjectUtil.isNullOrUndefined(o) && o < n) {
        var s = this._virtualRenderer.getLayoutManager().getLayouts()[o],
          l = this.props.dataProvider.getDataForIndex(o),
          c = this.props.layoutProvider.getLayoutTypeForIndex(o),
          p = this._virtualRenderer.syncAndGetKey(o),
          f = this._virtualRenderer.getLayoutManager().getStyleOverridesForIndex(o);
        return this._assertType(c), this.props.forceNonDeterministicRendering || this._checkExpectedDimensionDiscrepancy(s, c, o), h.createElement(I.default, {
          key: p,
          data: l,
          dataHasChanged: this._dataHasChanged,
          x: s.x,
          y: s.y,
          layoutType: c,
          index: o,
          styleOverrides: f,
          layoutProvider: this.props.layoutProvider,
          forceNonDeterministicRendering: this.props.forceNonDeterministicRendering,
          isHorizontal: this.props.isHorizontal,
          onSizeChanged: this._onViewContainerSizeChange,
          childRenderer: this.props.rowRenderer,
          height: s.height,
          width: s.width,
          itemAnimator: u.Default.value(this.props.itemAnimator, this._defaultItemAnimator),
          extendedState: this.props.extendedState,
          internalSnapshot: this.state.internalSnapshot,
          onItemLayout: this.props.onItemLayout
        });
      }
      return null;
    }, l.prototype._checkExpectedDimensionDiscrepancy = function (t, n, o) {
      this.props.layoutProvider.checkDimensionDiscrepancy(t, n, o) && (-1 === this._relayoutReqIndex ? this._relayoutReqIndex = o : this._relayoutReqIndex = Math.min(this._relayoutReqIndex, o));
    }, l.prototype._generateRenderStack = function () {
      var t = [];
      for (var n in this.state.renderStack) this.state.renderStack.hasOwnProperty(n) && t.push(this._renderRowUsingMeta(this.state.renderStack[n]));
      return t;
    }, l.prototype._processOnEndReached = function () {
      if (this.props.onEndReached && this._virtualRenderer) {
        var t = this._virtualRenderer.getLayoutDimension(),
          n = this._virtualRenderer.getViewabilityTracker();
        if (n) (this.props.isHorizontal ? t.width - this._layout.width : t.height - this._layout.height) - (n ? n.getLastOffset() : 0) <= u.Default.value(this.props.onEndReachedThreshold, 0) ? this.props.onEndReached && !this._onEndReachedCalled && (this._onEndReachedCalled = !0, this.props.onEndReached()) : this._onEndReachedCalled = !1;
      }
    }, l.defaultProps = {
      canChangeSize: !1,
      disableRecycling: !1,
      initialOffset: 0,
      initialRenderIndex: 0,
      isHorizontal: !1,
      onEndReachedThreshold: 0,
      renderAheadOffset: x ? 1e3 : 250
    }, l.propTypes = {}, l;
  }(S.ComponentCompat);
e.default = b, b.propTypes = {
  layoutProvider: l.instanceOf(f.BaseLayoutProvider).isRequired,
  dataProvider: l.instanceOf(p.BaseDataProvider).isRequired,
  contextProvider: l.instanceOf(c.default),
  rowRenderer: l.func.isRequired,
  initialOffset: l.number,
  renderAheadOffset: l.number,
  isHorizontal: l.bool,
  onScroll: l.func,
  onRecreate: l.func,
  externalScrollView: l.func,
  onEndReached: l.func,
  onEndReachedThreshold: l.number,
  onVisibleIndexesChanged: l.func,
  onVisibleIndicesChanged: l.func,
  renderFooter: l.func,
  initialRenderIndex: l.number,
  layoutSize: l.object,
  scrollThrottle: l.number,
  canChangeSize: l.bool,
  useWindowScroll: l.bool,
  disableRecycling: l.bool,
  forceNonDeterministicRendering: l.bool,
  extendedState: l.object,
  itemAnimator: l.instanceOf(O.BaseItemAnimator),
  renderContentContainer: l.func,
  optimizeForInsertDeleteAnimations: l.bool,
  style: l.oneOfType([l.object, l.number]),
  scrollViewProps: l.object,
  applyWindowCorrection: l.func,
  onItemLayout: l.func
};
}
