/*!
 * module 271
 * deps: [270,12,25,26,40,36,38,35,272,273,69,55,86,274,277,59,83,294,82,139,3,5,295]
 */
export default function __module_271__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = r(d[1]),
  n = r(d[2]),
  o = r(d[3]),
  l = r(d[4]),
  c = r(d[5]),
  h = r(d[6]),
  u = r(d[7]);
function p(t, s) {
  var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = f(t)) || s && t && "number" == typeof t.length) {
    n && (t = n);
    var o = 0;
    return function () {
      return o >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[o++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function f(t, s) {
  if (t) {
    if ("string" == typeof t) return _(t, s);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(t, s) : void 0;
  }
}
function _(t, s) {
  (null == s || s > t.length) && (s = t.length);
  for (var n = 0, o = new Array(s); n < s; n++) o[n] = t[n];
  return o;
}
function y(t) {
  var s = v();
  return function () {
    var n,
      o = u(t);
    if (s) {
      var l = u(this).constructor;
      n = Reflect.construct(o, arguments, l);
    } else n = o.apply(this, arguments);
    return h(this, n);
  };
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var C = r(d[8]),
  L = r(d[9]),
  b = r(d[10]),
  S = r(d[11]),
  I = r(d[12]),
  R = r(d[13]),
  x = r(d[14]),
  M = r(d[15]),
  k = r(d[16]),
  w = r(d[17]),
  E = (r(d[18]), r(d[19])),
  z = r(d[20]),
  T = (r(d[21]), r(d[22]).computeWindowedRenderLimits),
  K = !1,
  F = '',
  O = function (h) {
    c(f, h);
    var u = y(f);
    function f(t, o) {
      var c;
      n(this, f), (c = u.call(this, t, o))._getScrollMetrics = function () {
        return c._scrollMetrics;
      }, c._getOutermostParentListRef = function () {
        return c._isNestedWithSameOrientation() ? c.context.virtualizedList.getOutermostParentListRef() : l(c);
      }, c._getNestedChildState = function (t) {
        var s = c._nestedChildLists.get(t);
        return s && s.state;
      }, c._registerAsNestedChild = function (t) {
        var n = c._cellKeysToChildListKeys.get(t.cellKey) || new Set();
        n.add(t.key), c._cellKeysToChildListKeys.set(t.cellKey, n);
        var o = c._nestedChildLists.get(t.key);
        o && null !== o.ref && console.error("A VirtualizedList contains a cell which itself contains more than one VirtualizedList of the same orientation as the parent list. You must pass a unique listKey prop to each sibling list.\n\n" + N(s({}, t, {
          horizontal: !!t.ref.props.horizontal
        }))), c._nestedChildLists.set(t.key, {
          ref: t.ref,
          state: null
        }), c._hasInteracted && t.ref.recordInteraction();
      }, c._unregisterAsNestedChild = function (t) {
        c._nestedChildLists.set(t.key, {
          ref: null,
          state: t.state
        });
      }, c._onUpdateSeparators = function (t, s) {
        t.forEach(function (t) {
          var n = null != t && c._cellRefs[t];
          n && n.updateSeparatorProps(s);
        });
      }, c._averageCellLength = 0, c._cellKeysToChildListKeys = new Map(), c._cellRefs = {}, c._frames = {}, c._footerLength = 0, c._hasDoneInitialScroll = !1, c._hasInteracted = !1, c._hasMore = !1, c._hasWarned = {}, c._headerLength = 0, c._hiPriInProgress = !1, c._highestMeasuredFrameIndex = 0, c._indicesToKeys = new Map(), c._nestedChildLists = new Map(), c._offsetFromParentVirtualizedList = 0, c._prevParentOffset = 0, c._scrollMetrics = {
        contentLength: 0,
        dOffset: 0,
        dt: 10,
        offset: 0,
        timestamp: 0,
        velocity: 0,
        visibleLength: 0
      }, c._scrollRef = null, c._sentEndForContentLength = 0, c._totalCellLength = 0, c._totalCellsMeasured = 0, c._viewabilityTuples = [], c._captureScrollRef = function (t) {
        c._scrollRef = t;
      }, c._defaultRenderScrollComponent = function (t) {
        var n = t.onRefresh;
        return c._isNestedWithSameOrientation() ? S.createElement(k, t) : n ? (z('boolean' == typeof t.refreshing, '`refreshing` prop must be set as a boolean in order to use `onRefresh`, but got `' + JSON.stringify(t.refreshing) + '`'), S.createElement(x, s({}, t, {
          refreshControl: null == t.refreshControl ? S.createElement(R, {
            refreshing: t.refreshing,
            onRefresh: n,
            progressViewOffset: t.progressViewOffset
          }) : t.refreshControl
        }))) : S.createElement(x, t);
      }, c._onCellUnmount = function (t) {
        var n = c._frames[t];
        n && (c._frames[t] = s({}, n, {
          inLayout: !1
        }));
      }, c._onLayout = function (t) {
        c._isNestedWithSameOrientation() ? c.measureLayoutRelativeToContainingList() : c._scrollMetrics.visibleLength = c._selectLength(t.nativeEvent.layout), c.props.onLayout && c.props.onLayout(t), c._scheduleCellsToRenderUpdate(), c._maybeCallOnEndReached();
      }, c._onLayoutEmpty = function (t) {
        c.props.onLayout && c.props.onLayout(t);
      }, c._onLayoutFooter = function (t) {
        c._triggerRemeasureForChildListsInCell(c._getFooterCellKey()), c._footerLength = c._selectLength(t.nativeEvent.layout);
      }, c._onLayoutHeader = function (t) {
        c._headerLength = c._selectLength(t.nativeEvent.layout);
      }, c._onContentSizeChange = function (t, s) {
        t > 0 && s > 0 && null != c.props.initialScrollIndex && c.props.initialScrollIndex > 0 && !c._hasDoneInitialScroll && (c.scrollToIndex({
          animated: !1,
          index: c.props.initialScrollIndex
        }), c._hasDoneInitialScroll = !0), c.props.onContentSizeChange && c.props.onContentSizeChange(t, s), c._scrollMetrics.contentLength = c._selectLength({
          height: s,
          width: t
        }), c._scheduleCellsToRenderUpdate(), c._maybeCallOnEndReached();
      }, c._convertParentScrollMetrics = function (t) {
        var s = t.offset - c._offsetFromParentVirtualizedList,
          n = t.visibleLength,
          o = s - c._scrollMetrics.offset;
        return {
          visibleLength: n,
          contentLength: c._scrollMetrics.contentLength,
          offset: s,
          dOffset: o
        };
      }, c._onScroll = function (t) {
        c._nestedChildLists.forEach(function (s) {
          s.ref && s.ref._onScroll(t);
        }), c.props.onScroll && c.props.onScroll(t);
        var s = t.timeStamp,
          n = c._selectLength(t.nativeEvent.layoutMeasurement),
          o = c._selectLength(t.nativeEvent.contentSize),
          l = c._selectOffset(t.nativeEvent.contentOffset),
          h = l - c._scrollMetrics.offset;
        if (c._isNestedWithSameOrientation()) {
          if (0 === c._scrollMetrics.contentLength) return;
          var u = c._convertParentScrollMetrics({
            visibleLength: n,
            offset: l
          });
          n = u.visibleLength, o = u.contentLength, l = u.offset, h = u.dOffset;
        }
        var p = c._scrollMetrics.timestamp ? Math.max(1, s - c._scrollMetrics.timestamp) : 1,
          f = h / p;
        p > 500 && c._scrollMetrics.dt > 500 && o > 5 * n && !c._hasWarned.perf && (E("VirtualizedList: You have a large list that is slow to update - make sure your renderItem function renders components that follow React performance best practices like PureComponent, shouldComponentUpdate, etc.", {
          dt: p,
          prevDt: c._scrollMetrics.dt,
          contentLength: o
        }), c._hasWarned.perf = !0), c._scrollMetrics = {
          contentLength: o,
          dt: p,
          dOffset: h,
          offset: l,
          timestamp: s,
          velocity: f,
          visibleLength: n
        }, c._updateViewableItems(c.props.data), c.props && (c._maybeCallOnEndReached(), 0 !== f && c._fillRateHelper.activate(), c._computeBlankness(), c._scheduleCellsToRenderUpdate());
      }, c._onScrollBeginDrag = function (t) {
        c._nestedChildLists.forEach(function (s) {
          s.ref && s.ref._onScrollBeginDrag(t);
        }), c._viewabilityTuples.forEach(function (t) {
          t.viewabilityHelper.recordInteraction();
        }), c._hasInteracted = !0, c.props.onScrollBeginDrag && c.props.onScrollBeginDrag(t);
      }, c._onScrollEndDrag = function (t) {
        var s = t.nativeEvent.velocity;
        s && (c._scrollMetrics.velocity = c._selectOffset(s)), c._computeBlankness(), c.props.onScrollEndDrag && c.props.onScrollEndDrag(t);
      }, c._onMomentumScrollEnd = function (t) {
        c._scrollMetrics.velocity = 0, c._computeBlankness(), c.props.onMomentumScrollEnd && c.props.onMomentumScrollEnd(t);
      }, c._updateCellsToRender = function () {
        var t = c.props,
          s = t.data,
          n = t.getItemCount,
          o = t.onEndReachedThreshold,
          l = c._isVirtualizationDisabled();
        c._updateViewableItems(s), s && c.setState(function (t) {
          var h,
            u = c._scrollMetrics,
            f = u.contentLength,
            _ = u.offset,
            y = u.visibleLength;
          if (l) {
            var v = f - y - _ < o * y ? c.props.maxToRenderPerBatch : 0;
            h = {
              first: 0,
              last: Math.min(t.last + v, n(s) - 1)
            };
          } else y > 0 && f > 0 && (c.props.initialScrollIndex && !c._scrollMetrics.offset || (h = T(c.props, t, c._getFrameMetricsApprox, c._scrollMetrics)));
          if (h && c._nestedChildLists.size > 0) for (var C = h.first, L = h.last, b = C; b <= L; b++) {
            var S = c._indicesToKeys.get(b),
              I = S && c._cellKeysToChildListKeys.get(S);
            if (I) {
              for (var R, x = !1, M = p(I); !(R = M()).done;) {
                var k = R.value,
                  w = c._nestedChildLists.get(k);
                if (w && w.ref && w.ref.hasMore()) {
                  x = !0;
                  break;
                }
              }
              if (x) {
                h.last = b;
                break;
              }
            }
          }
          return null != h && h.first === t.first && h.last === t.last && (h = null), h;
        });
      }, c._createViewToken = function (t, s) {
        var n = c.props,
          o = n.data,
          l = n.getItem,
          h = n.keyExtractor,
          u = l(o, t);
        return {
          index: t,
          item: u,
          key: h(u, t),
          isViewable: s
        };
      }, c._getFrameMetricsApprox = function (t) {
        var s = c._getFrameMetrics(t);
        if (s && s.index === t) return s;
        var n = c.props.getItemLayout;
        return z(!n, 'Should not have to estimate frames when a measurement metrics function is provided'), {
          length: c._averageCellLength,
          offset: c._averageCellLength * t
        };
      }, c._getFrameMetrics = function (t) {
        var s = c.props,
          n = s.data,
          o = s.getItem,
          l = s.getItemCount,
          h = s.getItemLayout,
          u = s.keyExtractor;
        z(l(n) > t, 'Tried to get frame for out of range index ' + t);
        var p = o(n, t),
          f = p && c._frames[u(p, t)];
        return f && f.index === t || h && (f = h(n, t)), f;
      }, z(!t.onScroll || !t.onScroll.__isNative, "Components based on VirtualizedList must be wrapped with Animated.createAnimatedComponent to support native onScroll events with useNativeDriver"), z(t.windowSize > 0, 'VirtualizedList: The windowSize prop must be present and set to a value greater than 0.'), c._fillRateHelper = new L(c._getFrameMetrics), c._updateCellsToRenderBatcher = new C(c._updateCellsToRender, c.props.updateCellsBatchingPeriod), c.props.viewabilityConfigCallbackPairs ? c._viewabilityTuples = c.props.viewabilityConfigCallbackPairs.map(function (t) {
        return {
          viewabilityHelper: new w(t.viewabilityConfig),
          onViewableItemsChanged: t.onViewableItemsChanged
        };
      }) : c.props.onViewableItemsChanged && c._viewabilityTuples.push({
        viewabilityHelper: new w(c.props.viewabilityConfig),
        onViewableItemsChanged: c.props.onViewableItemsChanged
      });
      var h = {
        first: c.props.initialScrollIndex || 0,
        last: Math.min(c.props.getItemCount(c.props.data), (c.props.initialScrollIndex || 0) + c.props.initialNumToRender) - 1
      };
      if (c._isNestedWithSameOrientation()) {
        var _ = c.context.virtualizedList.getNestedChildState(c._getListKey());
        _ && (h = _, c.state = _, c._frames = _.frames);
      }
      return c.state = h, c;
    }
    return o(f, [{
      key: "scrollToEnd",
      value: function (t) {
        var s = !t || t.animated,
          n = this.props.getItemCount(this.props.data) - 1,
          o = this._getFrameMetricsApprox(n),
          l = Math.max(0, o.offset + o.length + this._footerLength - this._scrollMetrics.visibleLength);
        null != this._scrollRef && this._scrollRef.scrollTo(this.props.horizontal ? {
          x: l,
          animated: s
        } : {
          y: l,
          animated: s
        });
      }
    }, {
      key: "scrollToIndex",
      value: function (t) {
        var s = this.props,
          n = s.data,
          o = s.horizontal,
          l = s.getItemCount,
          c = s.getItemLayout,
          h = s.onScrollToIndexFailed,
          u = t.animated,
          p = t.index,
          f = t.viewOffset,
          _ = t.viewPosition;
        if (z(p >= 0 && p < l(n), "scrollToIndex out of range: requested index " + p + " but maximum is " + (l(n) - 1)), !c && p > this._highestMeasuredFrameIndex) return z(!!h, "scrollToIndex should be used in conjunction with getItemLayout or onScrollToIndexFailed, otherwise there is no way to know the location of offscreen indices or handle failures."), void h({
          averageItemLength: this._averageCellLength,
          highestMeasuredFrameIndex: this._highestMeasuredFrameIndex,
          index: p
        });
        var y = this._getFrameMetricsApprox(p),
          v = Math.max(0, y.offset - (_ || 0) * (this._scrollMetrics.visibleLength - y.length)) - (f || 0);
        null != this._scrollRef && this._scrollRef.scrollTo(o ? {
          x: v,
          animated: u
        } : {
          y: v,
          animated: u
        });
      }
    }, {
      key: "scrollToItem",
      value: function (t) {
        for (var n = t.item, o = this.props, l = o.data, c = o.getItem, h = (0, o.getItemCount)(l), u = 0; u < h; u++) if (c(l, u) === n) {
          this.scrollToIndex(s({}, t, {
            index: u
          }));
          break;
        }
      }
    }, {
      key: "scrollToOffset",
      value: function (t) {
        var s = t.animated,
          n = t.offset;
        null != this._scrollRef && this._scrollRef.scrollTo(this.props.horizontal ? {
          x: n,
          animated: s
        } : {
          y: n,
          animated: s
        });
      }
    }, {
      key: "recordInteraction",
      value: function () {
        this._nestedChildLists.forEach(function (t) {
          t.ref && t.ref.recordInteraction();
        }), this._viewabilityTuples.forEach(function (t) {
          t.viewabilityHelper.recordInteraction();
        }), this._updateViewableItems(this.props.data);
      }
    }, {
      key: "flashScrollIndicators",
      value: function () {
        null != this._scrollRef && this._scrollRef.flashScrollIndicators();
      }
    }, {
      key: "getScrollResponder",
      value: function () {
        if (this._scrollRef && this._scrollRef.getScrollResponder) return this._scrollRef.getScrollResponder();
      }
    }, {
      key: "getScrollableNode",
      value: function () {
        return this._scrollRef && this._scrollRef.getScrollableNode ? this._scrollRef.getScrollableNode() : I.findNodeHandle(this._scrollRef);
      }
    }, {
      key: "getScrollRef",
      value: function () {
        return this._scrollRef && this._scrollRef.getScrollRef ? this._scrollRef.getScrollRef() : this._scrollRef;
      }
    }, {
      key: "setNativeProps",
      value: function (t) {
        this._scrollRef && this._scrollRef.setNativeProps(t);
      }
    }, {
      key: "getChildContext",
      value: function () {
        return {
          virtualizedList: {
            getScrollMetrics: this._getScrollMetrics,
            horizontal: this.props.horizontal,
            getOutermostParentListRef: this._getOutermostParentListRef,
            getNestedChildState: this._getNestedChildState,
            registerAsNestedChild: this._registerAsNestedChild,
            unregisterAsNestedChild: this._unregisterAsNestedChild,
            debugInfo: this._getDebugInfo()
          }
        };
      }
    }, {
      key: "_getCellKey",
      value: function () {
        return this.context.virtualizedCell && this.context.virtualizedCell.cellKey || 'rootList';
      }
    }, {
      key: "_getListKey",
      value: function () {
        return this.props.listKey || this._getCellKey();
      }
    }, {
      key: "_getDebugInfo",
      value: function () {
        return {
          listKey: this._getListKey(),
          cellKey: this._getCellKey(),
          horizontal: !!this.props.horizontal,
          parent: this.context.virtualizedList ? this.context.virtualizedList.debugInfo : null
        };
      }
    }, {
      key: "hasMore",
      value: function () {
        return this._hasMore;
      }
    }, {
      key: "componentDidMount",
      value: function () {
        this._isNestedWithSameOrientation() && this.context.virtualizedList.registerAsNestedChild({
          cellKey: this._getCellKey(),
          key: this._getListKey(),
          ref: this,
          parentDebugInfo: this.context.virtualizedList.debugInfo
        });
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this._isNestedWithSameOrientation() && this.context.virtualizedList.unregisterAsNestedChild({
          key: this._getListKey(),
          state: {
            first: this.state.first,
            last: this.state.last,
            frames: this._frames
          }
        }), this._updateViewableItems(null), this._updateCellsToRenderBatcher.dispose({
          abort: !0
        }), this._viewabilityTuples.forEach(function (t) {
          t.viewabilityHelper.dispose();
        }), this._fillRateHelper.deactivateAndFlush();
      }
    }, {
      key: "_pushCells",
      value: function (t, s, n, o, l, c) {
        var h,
          u = this,
          p = this.props,
          f = p.CellRendererComponent,
          _ = p.ItemSeparatorComponent,
          y = p.data,
          v = p.getItem,
          C = p.getItemCount,
          L = p.horizontal,
          b = p.keyExtractor,
          I = this.props.ListHeaderComponent ? 1 : 0,
          R = C(y) - 1;
        l = Math.min(R, l);
        for (var x = function (o) {
            var l = v(y, o),
              p = b(l, o);
            u._indicesToKeys.set(o, p), n.has(o + I) && s.push(t.length), t.push(S.createElement(P, {
              CellRendererComponent: f,
              ItemSeparatorComponent: o < R ? _ : void 0,
              cellKey: p,
              fillRateHelper: u._fillRateHelper,
              horizontal: L,
              index: o,
              inversionStyle: c,
              item: l,
              key: p,
              prevCellKey: h,
              onUpdateSeparators: u._onUpdateSeparators,
              onLayout: function (t) {
                return u._onCellLayout(t, p, o);
              },
              onUnmount: u._onCellUnmount,
              parentProps: u.props,
              ref: function (t) {
                u._cellRefs[p] = t;
              }
            })), h = p;
          }, M = o; M <= l; M++) x(M);
      }
    }, {
      key: "_isVirtualizationDisabled",
      value: function () {
        return this.props.disableVirtualization || !1;
      }
    }, {
      key: "_isNestedWithSameOrientation",
      value: function () {
        var t = this.context.virtualizedList;
        return !(!t || !!t.horizontal != !!this.props.horizontal);
      }
    }, {
      key: "render",
      value: function () {
        var n = this,
          o = this.props,
          l = o.ListEmptyComponent,
          c = o.ListFooterComponent,
          h = o.ListHeaderComponent,
          u = this.props,
          p = u.data,
          f = u.horizontal,
          _ = this._isVirtualizationDisabled(),
          y = this.props.inverted ? this.props.horizontal ? A.horizontallyInverted : A.verticallyInverted : null,
          v = [],
          C = new Set(this.props.stickyHeaderIndices),
          L = [];
        if (h) {
          C.has(0) && L.push(0);
          var b = S.isValidElement(h) ? h : S.createElement(h, null);
          v.push(S.createElement(V, {
            cellKey: this._getCellKey() + '-header',
            key: "$header"
          }, S.createElement(k, {
            onLayout: this._onLayoutHeader,
            style: M.compose(y, this.props.ListHeaderComponentStyle)
          }, b)));
        }
        var I = this.props.getItemCount(p);
        if (I > 0) {
          K = !1, F = '';
          var R = f ? 'width' : 'height',
            x = this.props.initialScrollIndex ? -1 : this.props.initialNumToRender - 1,
            w = this.state,
            E = w.first,
            z = w.last;
          this._pushCells(v, L, C, 0, x, y);
          var T = Math.max(x + 1, E);
          if (!_ && E > x + 1) {
            var O = !1;
            if (C.size > 0) for (var P = h ? 1 : 0, N = T - 1; N > x; N--) if (C.has(N + P)) {
              var D = this._getFrameMetricsApprox(x),
                B = this._getFrameMetricsApprox(N),
                H = B.offset - D.offset - (this.props.initialScrollIndex ? 0 : D.length);
              v.push(S.createElement(k, {
                key: "$sticky_lead",
                style: t({}, R, H)
              })), this._pushCells(v, L, C, N, N, y);
              var U = this._getFrameMetricsApprox(E).offset - (B.offset + B.length);
              v.push(S.createElement(k, {
                key: "$sticky_trail",
                style: t({}, R, U)
              })), O = !0;
              break;
            }
            if (!O) {
              var W = this._getFrameMetricsApprox(x),
                $ = this._getFrameMetricsApprox(E).offset - (W.offset + W.length);
              v.push(S.createElement(k, {
                key: "$lead_spacer",
                style: t({}, R, $)
              }));
            }
          }
          if (this._pushCells(v, L, C, T, z, y), !this._hasWarned.keys && K && (console.warn("VirtualizedList: missing keys for items, make sure to specify a key or id property on each item or provide a custom keyExtractor.", F), this._hasWarned.keys = !0), !_ && z < I - 1) {
            var j = this._getFrameMetricsApprox(z),
              q = this.props.getItemLayout ? I - 1 : Math.min(I - 1, this._highestMeasuredFrameIndex),
              Y = this._getFrameMetricsApprox(q),
              J = Y.offset + Y.length - (j.offset + j.length);
            v.push(S.createElement(k, {
              key: "$tail_spacer",
              style: t({}, R, J)
            }));
          }
        } else if (l) {
          var X = S.isValidElement(l) ? l : S.createElement(l, null);
          v.push(S.cloneElement(X, {
            key: '$empty',
            onLayout: function (t) {
              n._onLayoutEmpty(t), X.props.onLayout && X.props.onLayout(t);
            },
            style: M.compose(y, X.props.style)
          }));
        }
        if (c) {
          var G = S.isValidElement(c) ? c : S.createElement(c, null);
          v.push(S.createElement(V, {
            cellKey: this._getFooterCellKey(),
            key: "$footer"
          }, S.createElement(k, {
            onLayout: this._onLayoutFooter,
            style: M.compose(y, this.props.ListFooterComponentStyle)
          }, G)));
        }
        var Q = s({}, this.props, {
          onContentSizeChange: this._onContentSizeChange,
          onLayout: this._onLayout,
          onScroll: this._onScroll,
          onScrollBeginDrag: this._onScrollBeginDrag,
          onScrollEndDrag: this._onScrollEndDrag,
          onMomentumScrollEnd: this._onMomentumScrollEnd,
          scrollEventThrottle: this.props.scrollEventThrottle,
          invertStickyHeaders: void 0 !== this.props.invertStickyHeaders ? this.props.invertStickyHeaders : this.props.inverted,
          stickyHeaderIndices: L,
          style: y ? [y, this.props.style] : this.props.style
        });
        this._hasMore = this.state.last < this.props.getItemCount(this.props.data) - 1;
        var Z = S.cloneElement((this.props.renderScrollComponent || this._defaultRenderScrollComponent)(Q), {
          ref: this._captureScrollRef
        }, v);
        return this.props.debug ? S.createElement(k, {
          style: A.debug
        }, Z, this._renderDebugOverlay()) : Z;
      }
    }, {
      key: "componentDidUpdate",
      value: function (t) {
        var s = this.props,
          n = s.data,
          o = s.extraData;
        n === t.data && o === t.extraData || this._viewabilityTuples.forEach(function (t) {
          t.viewabilityHelper.resetViewableIndices();
        });
        var l = this._hiPriInProgress;
        this._scheduleCellsToRenderUpdate(), l && (this._hiPriInProgress = !1);
      }
    }, {
      key: "_computeBlankness",
      value: function () {
        this._fillRateHelper.computeBlankness(this.props, this.state, this._scrollMetrics);
      }
    }, {
      key: "_onCellLayout",
      value: function (t, s, n) {
        var o = t.nativeEvent.layout,
          l = {
            offset: this._selectOffset(o),
            length: this._selectLength(o),
            index: n,
            inLayout: !0
          },
          c = this._frames[s];
        c && l.offset === c.offset && l.length === c.length && n === c.index ? this._frames[s].inLayout = !0 : (this._totalCellLength += l.length - (c ? c.length : 0), this._totalCellsMeasured += c ? 0 : 1, this._averageCellLength = this._totalCellLength / this._totalCellsMeasured, this._frames[s] = l, this._highestMeasuredFrameIndex = Math.max(this._highestMeasuredFrameIndex, n), this._scheduleCellsToRenderUpdate()), this._triggerRemeasureForChildListsInCell(s), this._computeBlankness(), this._updateViewableItems(this.props.data);
      }
    }, {
      key: "_triggerRemeasureForChildListsInCell",
      value: function (t) {
        var s = this._cellKeysToChildListKeys.get(t);
        if (s) for (var n, o = p(s); !(n = o()).done;) {
          var l = n.value,
            c = this._nestedChildLists.get(l);
          c && c.ref && c.ref.measureLayoutRelativeToContainingList();
        }
      }
    }, {
      key: "measureLayoutRelativeToContainingList",
      value: function () {
        var t = this;
        try {
          if (!this._scrollRef) return;
          this._scrollRef.measureLayout(this.context.virtualizedList.getOutermostParentListRef().getScrollRef(), function (s, n, o, l) {
            t._offsetFromParentVirtualizedList = t._selectOffset({
              x: s,
              y: n
            }), t._scrollMetrics.contentLength = t._selectLength({
              width: o,
              height: l
            });
            var c = t._convertParentScrollMetrics(t.context.virtualizedList.getScrollMetrics());
            t._scrollMetrics.visibleLength = c.visibleLength, t._scrollMetrics.offset = c.offset;
          }, function (t) {
            console.warn("VirtualizedList: Encountered an error while measuring a list's offset from its containing VirtualizedList.");
          });
        } catch (t) {
          console.warn('measureLayoutRelativeToContainingList threw an error', t.stack);
        }
      }
    }, {
      key: "_getFooterCellKey",
      value: function () {
        return this._getCellKey() + '-footer';
      }
    }, {
      key: "_renderDebugOverlay",
      value: function () {
        for (var t = this._scrollMetrics.visibleLength / (this._scrollMetrics.contentLength || 1), s = [], n = this.props.getItemCount(this.props.data), o = 0; o < n; o++) {
          var l = this._getFrameMetricsApprox(o);
          l.inLayout && s.push(l);
        }
        var c = this._getFrameMetricsApprox(this.state.first).offset,
          h = this._getFrameMetricsApprox(this.state.last),
          u = h.offset + h.length - c,
          p = this._scrollMetrics.offset,
          f = this._scrollMetrics.visibleLength;
        return S.createElement(k, {
          style: [A.debugOverlayBase, A.debugOverlay]
        }, s.map(function (s, n) {
          return S.createElement(k, {
            key: 'f' + n,
            style: [A.debugOverlayBase, A.debugOverlayFrame, {
              top: s.offset * t,
              height: s.length * t
            }]
          });
        }), S.createElement(k, {
          style: [A.debugOverlayBase, A.debugOverlayFrameLast, {
            top: c * t,
            height: u * t
          }]
        }), S.createElement(k, {
          style: [A.debugOverlayBase, A.debugOverlayFrameVis, {
            top: p * t,
            height: f * t
          }]
        }));
      }
    }, {
      key: "_selectLength",
      value: function (t) {
        return this.props.horizontal ? t.width : t.height;
      }
    }, {
      key: "_selectOffset",
      value: function (t) {
        return this.props.horizontal ? t.x : t.y;
      }
    }, {
      key: "_maybeCallOnEndReached",
      value: function () {
        var t = this.props,
          s = t.data,
          n = t.getItemCount,
          o = t.onEndReached,
          l = t.onEndReachedThreshold,
          c = this._scrollMetrics,
          h = c.contentLength,
          u = c.visibleLength,
          p = h - u - c.offset,
          f = l ? l * u : 0;
        o && this.state.last === n(s) - 1 && p < f && this._scrollMetrics.contentLength !== this._sentEndForContentLength ? (this._sentEndForContentLength = this._scrollMetrics.contentLength, o({
          distanceFromEnd: p
        })) : p > f && (this._sentEndForContentLength = 0);
      }
    }, {
      key: "_scheduleCellsToRenderUpdate",
      value: function () {
        var t = this.state,
          s = t.first,
          n = t.last,
          o = this._scrollMetrics,
          l = o.offset,
          c = o.visibleLength,
          h = o.velocity,
          u = this.props.getItemCount(this.props.data),
          p = !1,
          f = this.props.onEndReachedThreshold * c / 2;
        if (s > 0) {
          var _ = l - this._getFrameMetricsApprox(s).offset;
          p = p || _ < 0 || h < -2 && _ < f;
        }
        if (n < u - 1) {
          var y = this._getFrameMetricsApprox(n).offset - (l + c);
          p = p || y < 0 || h > 2 && y < f;
        }
        if (p && (this._averageCellLength || this.props.getItemLayout) && !this._hiPriInProgress) return this._hiPriInProgress = !0, this._updateCellsToRenderBatcher.dispose({
          abort: !0
        }), void this._updateCellsToRender();
        this._updateCellsToRenderBatcher.schedule();
      }
    }, {
      key: "_updateViewableItems",
      value: function (t) {
        var s = this,
          n = this.props.getItemCount;
        this._viewabilityTuples.forEach(function (o) {
          o.viewabilityHelper.onUpdate(n(t), s._scrollMetrics.offset, s._scrollMetrics.visibleLength, s._getFrameMetrics, s._createViewToken, o.onViewableItemsChanged, s.state);
        });
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function (t, s) {
        var n = t.data,
          o = t.getItemCount,
          l = t.maxToRenderPerBatch;
        return {
          first: Math.max(0, Math.min(s.first, o(n) - 1 - l)),
          last: Math.max(0, Math.min(s.last, o(n) - 1))
        };
      }
    }]), f;
  }(S.PureComponent);
O.defaultProps = {
  disableVirtualization: !1,
  horizontal: !1,
  initialNumToRender: 10,
  keyExtractor: function (t, s) {
    return null != t.key ? t.key : null != t.id ? t.id : (K = !0, t.type && t.type.displayName && (F = t.type.displayName), String(s));
  },
  maxToRenderPerBatch: 10,
  onEndReachedThreshold: 2,
  scrollEventThrottle: 50,
  updateCellsBatchingPeriod: 50,
  windowSize: 21
}, O.contextTypes = {
  virtualizedCell: b.shape({
    cellKey: b.string
  }),
  virtualizedList: b.shape({
    getScrollMetrics: b.func,
    horizontal: b.bool,
    getOutermostParentListRef: b.func,
    getNestedChildState: b.func,
    registerAsNestedChild: b.func,
    unregisterAsNestedChild: b.func,
    debugInfo: b.shape({
      listKey: b.string,
      cellKey: b.string
    })
  })
}, O.childContextTypes = {
  virtualizedList: b.shape({
    getScrollMetrics: b.func,
    horizontal: b.bool,
    getOutermostParentListRef: b.func,
    getNestedChildState: b.func,
    registerAsNestedChild: b.func,
    unregisterAsNestedChild: b.func
  })
};
var P = function (t) {
  c(h, t);
  var l = y(h);
  function h() {
    var t;
    n(this, h);
    for (var s = arguments.length, o = new Array(s), c = 0; c < s; c++) o[c] = arguments[c];
    return (t = l.call.apply(l, [this].concat(o))).state = {
      separatorProps: {
        highlighted: !1,
        leadingItem: t.props.item
      }
    }, t._separators = {
      highlight: function () {
        var s = t.props,
          n = s.cellKey,
          o = s.prevCellKey;
        t.props.onUpdateSeparators([n, o], {
          highlighted: !0
        });
      },
      unhighlight: function () {
        var s = t.props,
          n = s.cellKey,
          o = s.prevCellKey;
        t.props.onUpdateSeparators([n, o], {
          highlighted: !1
        });
      },
      updateProps: function (s, n) {
        var o = t.props,
          l = o.cellKey,
          c = o.prevCellKey;
        t.props.onUpdateSeparators(['leading' === s ? c : l], n);
      }
    }, t;
  }
  return o(h, [{
    key: "getChildContext",
    value: function () {
      return {
        virtualizedCell: {
          cellKey: this.props.cellKey
        }
      };
    }
  }, {
    key: "updateSeparatorProps",
    value: function (t) {
      this.setState(function (n) {
        return {
          separatorProps: s({}, n.separatorProps, t)
        };
      });
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      this.props.onUnmount(this.props.cellKey);
    }
  }, {
    key: "_renderElement",
    value: function (t, s, n, o) {
      return t && s && console.warn("VirtualizedList: Both ListItemComponent and renderItem props are present. ListItemComponent will take precedence over renderItem."), s ? S.createElement(s, {
        item: n,
        index: o,
        separators: this._separators
      }) : t ? t({
        item: n,
        index: o,
        separators: this._separators
      }) : void z(!1, 'VirtualizedList: Either ListItemComponent or renderItem props are required but none were found.');
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = t.CellRendererComponent,
        o = t.ItemSeparatorComponent,
        l = t.fillRateHelper,
        c = t.horizontal,
        h = t.item,
        u = t.index,
        p = t.inversionStyle,
        f = t.parentProps,
        _ = f.renderItem,
        y = f.getItemLayout,
        v = f.ListItemComponent,
        C = this._renderElement(_, v, h, u),
        L = !y || f.debug || l.enabled() ? this.props.onLayout : void 0,
        b = o && S.createElement(o, this.state.separatorProps),
        I = p ? c ? [A.rowReverse, p] : [A.columnReverse, p] : c ? [A.row, p] : p;
      return n ? S.createElement(n, s({}, this.props, {
        style: I,
        onLayout: L
      }), C, b) : S.createElement(k, {
        style: I,
        onLayout: L
      }, C, b);
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function (t, n) {
      return {
        separatorProps: s({}, n.separatorProps, {
          leadingItem: t.item
        })
      };
    }
  }]), h;
}(S.Component);
P.childContextTypes = {
  virtualizedCell: b.shape({
    cellKey: b.string
  })
};
var V = function (t) {
  c(l, t);
  var s = y(l);
  function l() {
    return n(this, l), s.apply(this, arguments);
  }
  return o(l, [{
    key: "getChildContext",
    value: function () {
      return {
        virtualizedCell: {
          cellKey: this.props.cellKey
        }
      };
    }
  }, {
    key: "render",
    value: function () {
      return this.props.children;
    }
  }]), l;
}(S.Component);
function N(t) {
  for (var s = "VirtualizedList trace:\n  Child (" + (t.horizontal ? 'horizontal' : 'vertical') + "):\n    listKey: " + t.key + "\n    cellKey: " + t.cellKey, n = t.parentDebugInfo; n;) s += "\n  Parent (" + (n.horizontal ? 'horizontal' : 'vertical') + "):\n    listKey: " + n.listKey + "\n    cellKey: " + n.cellKey, n = n.parent;
  return s;
}
V.childContextTypes = {
  virtualizedCell: b.shape({
    cellKey: b.string
  })
};
var A = M.create({
  verticallyInverted: {
    transform: [{
      scaleY: -1
    }]
  },
  horizontallyInverted: {
    transform: [{
      scaleX: -1
    }]
  },
  row: {
    flexDirection: 'row'
  },
  rowReverse: {
    flexDirection: 'row-reverse'
  },
  columnReverse: {
    flexDirection: 'column-reverse'
  },
  debug: {
    flex: 1
  },
  debugOverlayBase: {
    position: 'absolute',
    top: 0,
    right: 0
  },
  debugOverlay: {
    bottom: 0,
    width: 20,
    borderColor: 'blue',
    borderWidth: 1
  },
  debugOverlayFrame: {
    left: 0,
    backgroundColor: 'orange'
  },
  debugOverlayFrameLast: {
    left: 0,
    borderColor: 'green',
    borderWidth: 2
  },
  debugOverlayFrameVis: {
    left: 0,
    borderColor: 'red',
    borderWidth: 2
  }
});
m.exports = O;
}
