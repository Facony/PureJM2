/*!
 * module 2086
 * deps: [58,2087,2074,2083,2088,2069,2090]
 */
export default function __module_2086__(g,r,i,a,m,e,d) {
"use strict";

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = r(d[1]),
  n = r(d[2]),
  l = r(d[3]),
  o = r(d[4]),
  h = r(d[5]),
  _ = r(d[6]),
  y = function () {
    function y(t, s, n, l) {
      var o = this;
      this._layoutProvider = _.default.cast(null), this._recyclePool = _.default.cast(null), this._layoutManager = null, this._viewabilityTracker = null, this._onVisibleItemsChanged = function (t, s, n) {
        o.onVisibleItemsChanged && o.onVisibleItemsChanged(t, s, n);
      }, this._onEngagedItemsChanged = function (t, s, n) {
        var l,
          _ = n.length,
          y = 0;
        if (o._isRecyclingEnabled) for (var c = 0; c < _; c++) y = n[c], delete o._engagedIndexes[y], o._params && y < o._params.itemCount && (l = o._stableIdToRenderKeyMap[o._fetchStableId(y)], h.ObjectUtil.isNullOrUndefined(l) || o._recyclePool.putRecycledObject(o._layoutProvider.getLayoutTypeForIndex(y), l.key));
        o._updateRenderStack(s) && o._renderStackChanged(o._renderStack);
      }, this._renderStack = {}, this._fetchStableId = n, this._stableIdToRenderKeyMap = {}, this._engagedIndexes = {}, this._renderStackChanged = t, this._scrollOnNextUpdate = s, this._dimensions = null, this._params = null, this._isRecyclingEnabled = l, this._isViewTrackerRunning = !1, this._markDirty = !1, this._startKey = 0, this.onVisibleItemsChanged = null;
    }
    return y.prototype.getLayoutDimension = function () {
      return this._layoutManager ? this._layoutManager.getContentDimension() : {
        height: 0,
        width: 0
      };
    }, y.prototype.updateOffset = function (t, s, n, l) {
      if (this._viewabilityTracker) {
        var o = this._params && this._params.isHorizontal ? t : s;
        this._isViewTrackerRunning || (n && this._viewabilityTracker.setActualOffset(o), this.startViewabilityTracker(l)), this._viewabilityTracker.updateOffset(o, n, l);
      }
    }, y.prototype.attachVisibleItemsListener = function (t) {
      this.onVisibleItemsChanged = t;
    }, y.prototype.removeVisibleItemsListener = function () {
      this.onVisibleItemsChanged = null, this._viewabilityTracker && (this._viewabilityTracker.onVisibleRowsChanged = null);
    }, y.prototype.getLayoutManager = function () {
      return this._layoutManager;
    }, y.prototype.setParamsAndDimensions = function (t, s) {
      this._params = t, this._dimensions = s;
    }, y.prototype.setLayoutManager = function (t) {
      this._layoutManager = t, this._params && this._layoutManager.relayoutFromIndex(0, this._params.itemCount);
    }, y.prototype.setLayoutProvider = function (t) {
      this._layoutProvider = t;
    }, y.prototype.getViewabilityTracker = function () {
      return this._viewabilityTracker;
    }, y.prototype.refreshWithAnchor = function () {
      if (this._viewabilityTracker) {
        var t = this._viewabilityTracker.findFirstLogicallyVisibleIndex();
        this._prepareViewabilityTracker();
        var s = 0;
        if (this._layoutManager && this._params) {
          t = Math.min(this._params.itemCount - 1, t);
          var n = this._layoutManager.getOffsetForIndex(t);
          this._scrollOnNextUpdate(n), s = this._params.isHorizontal ? n.x : n.y;
        }
        this._viewabilityTracker.forceRefreshWithOffset(s);
      }
    }, y.prototype.refresh = function () {
      this._viewabilityTracker && (this._prepareViewabilityTracker(), this._viewabilityTracker.forceRefresh() && (this._params && this._params.isHorizontal ? this._scrollOnNextUpdate({
        x: this._viewabilityTracker.getLastActualOffset(),
        y: 0
      }) : this._scrollOnNextUpdate({
        x: 0,
        y: this._viewabilityTracker.getLastActualOffset()
      })));
    }, y.prototype.getInitialOffset = function () {
      var t = {
        x: 0,
        y: 0
      };
      if (this._params) {
        var s = h.Default.value(this._params.initialRenderIndex, 0);
        s > 0 && this._layoutManager ? (t = this._layoutManager.getOffsetForIndex(s), this._params.initialOffset = this._params.isHorizontal ? t.x : t.y) : this._params.isHorizontal ? (t.x = h.Default.value(this._params.initialOffset, 0), t.y = 0) : (t.y = h.Default.value(this._params.initialOffset, 0), t.x = 0);
      }
      return t;
    }, y.prototype.init = function () {
      this.getInitialOffset(), this._recyclePool = new s.default(), this._params ? this._viewabilityTracker = new o.default(h.Default.value(this._params.renderAheadOffset, 0), h.Default.value(this._params.initialOffset, 0)) : this._viewabilityTracker = new o.default(0, 0), this._prepareViewabilityTracker();
    }, y.prototype.startViewabilityTracker = function (t) {
      this._viewabilityTracker && (this._isViewTrackerRunning = !0, this._viewabilityTracker.init(t));
    }, y.prototype.syncAndGetKey = function (t, s, n) {
      var l = s || this._fetchStableId,
        o = n || this._renderStack,
        _ = this._stableIdToRenderKeyMap[l(t)],
        y = _ ? _.key : void 0;
      if (h.ObjectUtil.isNullOrUndefined(y)) {
        var c = this._layoutProvider.getLayoutTypeForIndex(t);
        if (y = this._recyclePool.getRecycledObject(c), h.ObjectUtil.isNullOrUndefined(y)) o[y = l(t)] && (y = this._getCollisionAvoidingKey()), o[y] = {
          dataIndex: t
        };else {
          var u = o[y];
          if (u) {
            var f = u.dataIndex;
            u.dataIndex = t, h.ObjectUtil.isNullOrUndefined(f) || f === t || delete this._stableIdToRenderKeyMap[l(f)];
          } else o[y] = {
            dataIndex: t
          };
        }
        this._markDirty = !0, this._stableIdToRenderKeyMap[l(t)] = {
          key: y,
          type: c
        };
      }
      h.ObjectUtil.isNullOrUndefined(this._engagedIndexes[t]) || this._recyclePool.removeFromPool(y);
      var p = o[y];
      return p && p.dataIndex !== t && console.warn("Possible stableId collision @", t), y;
    }, y.prototype.handleDataSetChange = function (s, n) {
      var l = s.getStableId,
        o = s.getSize() - 1,
        _ = {},
        y = {};
      for (var c in this._renderStack) if (this._renderStack.hasOwnProperty(c)) {
        var u = this._renderStack[c].dataIndex;
        if (!h.ObjectUtil.isNullOrUndefined(u)) if (u <= o) _[l(u)] = 1;
      }
      for (var f = Object.keys(this._stableIdToRenderKeyMap), p = f.length, b = 0; b < p; b++) {
        if (!_[c = f[b]]) {
          if (!n && this._isRecyclingEnabled) {
            var v = this._stableIdToRenderKeyMap[c];
            v && this._recyclePool.putRecycledObject(v.type, v.key);
          }
          delete this._stableIdToRenderKeyMap[c];
        }
      }
      for (var c in this._renderStack) if (this._renderStack.hasOwnProperty(c)) {
        u = this._renderStack[c].dataIndex;
        if (!h.ObjectUtil.isNullOrUndefined(u) && u <= o) {
          var k = this.syncAndGetKey(u, l, y),
            I = y[k];
          if (I) {
            if (I.dataIndex !== u) {
              var w = this._getCollisionAvoidingKey();
              y[w] = {
                dataIndex: u
              }, this._stableIdToRenderKeyMap[l(u)] = {
                key: w,
                type: this._layoutProvider.getLayoutTypeForIndex(u)
              };
            }
          } else y[k] = {
            dataIndex: u
          };
        }
        delete this._renderStack[c];
      }
      for (var c in t(this._renderStack, y), this._renderStack) if (this._renderStack.hasOwnProperty(c)) {
        u = this._renderStack[c].dataIndex;
        if (!h.ObjectUtil.isNullOrUndefined(u) && h.ObjectUtil.isNullOrUndefined(this._engagedIndexes[u])) {
          var O = this._layoutProvider.getLayoutTypeForIndex(u);
          this._recyclePool.putRecycledObject(O, c);
        }
      }
    }, y.prototype._getCollisionAvoidingKey = function () {
      return "#" + this._startKey++ + "_rlv_c";
    }, y.prototype._prepareViewabilityTracker = function () {
      if (!(this._viewabilityTracker && this._layoutManager && this._dimensions && this._params)) throw new n.default(l.default.initializationException);
      this._viewabilityTracker.onEngagedRowsChanged = this._onEngagedItemsChanged, this.onVisibleItemsChanged && (this._viewabilityTracker.onVisibleRowsChanged = this._onVisibleItemsChanged), this._viewabilityTracker.setLayouts(this._layoutManager.getLayouts(), this._params.isHorizontal ? this._layoutManager.getContentDimension().width : this._layoutManager.getContentDimension().height), this._viewabilityTracker.setDimensions({
        height: this._dimensions.height,
        width: this._dimensions.width
      }, h.Default.value(this._params.isHorizontal, !1));
    }, y.prototype._updateRenderStack = function (t) {
      this._markDirty = !1;
      for (var s = t.length, n = 0, l = !1, o = 0; o < s; o++) n = t[o], this._engagedIndexes[n] = 1, this.syncAndGetKey(n), l = this._markDirty;
      return this._markDirty = !1, l;
    }, y;
  }();
e.default = y;
}
