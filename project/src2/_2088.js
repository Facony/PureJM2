/*!
 * module 2088
 * deps: [2089]
 */
export default function __module_2088__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = r(d[0]),
  n = function () {
    function n(t, n) {
      var s = this;
      this._layouts = [], this._valueExtractorForBinarySearch = function (t) {
        var n = s._layouts[t];
        return s._setRelevantBounds(n, s._relevantDim), s._relevantDim.end;
      }, this._currentOffset = Math.max(0, n), this._maxOffset = 0, this._actualOffset = 0, this._renderAheadOffset = t, this._visibleWindow = {
        start: 0,
        end: 0
      }, this._engagedWindow = {
        start: 0,
        end: 0
      }, this._isHorizontal = !1, this._windowBound = 0, this._visibleIndexes = [], this._engagedIndexes = [], this.onVisibleRowsChanged = null, this.onEngagedRowsChanged = null, this._relevantDim = {
        start: 0,
        end: 0
      }, this._defaultCorrection = {
        startCorrection: 0,
        endCorrection: 0,
        windowShift: 0
      };
    }
    return n.prototype.init = function (t) {
      this._doInitialFit(this._currentOffset, t);
    }, n.prototype.setLayouts = function (t, n) {
      this._layouts = t, this._maxOffset = n;
    }, n.prototype.setDimensions = function (t, n) {
      this._isHorizontal = n, this._windowBound = n ? t.width : t.height;
    }, n.prototype.forceRefresh = function () {
      var t = this._currentOffset >= this._maxOffset - this._windowBound;
      return this.forceRefreshWithOffset(this._currentOffset), t;
    }, n.prototype.forceRefreshWithOffset = function (t) {
      this._currentOffset = -1, this.updateOffset(t, !1, this._defaultCorrection);
    }, n.prototype.updateOffset = function (t, n, s) {
      var o = t;
      if (n && (this._actualOffset = t, o = Math.min(this._maxOffset, Math.max(0, t + (s.windowShift + s.startCorrection)))), this._currentOffset !== o) {
        this._currentOffset = o, this._updateTrackingWindows(t, s);
        var f = 0;
        this._visibleIndexes.length > 0 && (f = this._visibleIndexes[0]), this._fitAndUpdate(f);
      }
    }, n.prototype.getLastOffset = function () {
      return this._currentOffset;
    }, n.prototype.getLastActualOffset = function () {
      return this._actualOffset;
    }, n.prototype.getEngagedIndexes = function () {
      return this._engagedIndexes;
    }, n.prototype.findFirstLogicallyVisibleIndex = function () {
      for (var t = this._findFirstVisibleIndexUsingBS(.001), n = t, s = t - 1; s >= 0; s--) if (this._isHorizontal) {
        if (this._layouts[t].x !== this._layouts[s].x) break;
        n = s;
      } else {
        if (this._layouts[t].y !== this._layouts[s].y) break;
        n = s;
      }
      return n;
    }, n.prototype.updateRenderAheadOffset = function (t) {
      this._renderAheadOffset = Math.max(0, t), this.forceRefreshWithOffset(this._currentOffset);
    }, n.prototype.getCurrentRenderAheadOffset = function () {
      return this._renderAheadOffset;
    }, n.prototype.setActualOffset = function (t) {
      this._actualOffset = t;
    }, n.prototype._findFirstVisibleIndexOptimally = function () {
      var t = 0;
      return this._currentOffset > 5e3 ? t = this._findFirstVisibleIndexUsingBS() : this._currentOffset > 0 && (t = this._findFirstVisibleIndexLinearly()), t;
    }, n.prototype._fitAndUpdate = function (t) {
      var n = [],
        s = [];
      this._fitIndexes(n, s, t, !0), this._fitIndexes(n, s, t + 1, !1), this._diffUpdateOriginalIndexesAndRaiseEvents(n, s);
    }, n.prototype._doInitialFit = function (t, n) {
      t = Math.min(this._maxOffset, Math.max(0, t)), this._updateTrackingWindows(t, n);
      var s = this._findFirstVisibleIndexOptimally();
      this._fitAndUpdate(s);
    }, n.prototype._findFirstVisibleIndexLinearly = function () {
      for (var t = this._layouts.length, n = null, s = {
          start: 0,
          end: 0
        }, o = 0; o < t; o++) if (n = this._layouts[o], this._setRelevantBounds(n, s), this._itemIntersectsVisibleWindow(s.start, s.end)) return o;
      return 0;
    }, n.prototype._findFirstVisibleIndexUsingBS = function (n) {
      void 0 === n && (n = 0);
      var s = this._layouts.length;
      return t.default.findClosestHigherValueIndex(s, this._visibleWindow.start + n, this._valueExtractorForBinarySearch);
    }, n.prototype._fitIndexes = function (t, n, s, o) {
      var f = this._layouts.length,
        h = {
          start: 0,
          end: 0
        },
        u = 0,
        _ = !1;
      if (s < f) if (o) {
        for (u = s; u >= 0; u--) if (this._checkIntersectionAndReport(u, !0, h, t, n)) _ = !0;else if (_) break;
      } else for (u = s; u < f; u++) if (this._checkIntersectionAndReport(u, !1, h, t, n)) _ = !0;else if (_) break;
    }, n.prototype._checkIntersectionAndReport = function (t, n, s, o, f) {
      var h = this._layouts[t],
        u = !1;
      return this._setRelevantBounds(h, s), this._itemIntersectsVisibleWindow(s.start, s.end) ? (n ? (o.splice(0, 0, t), f.splice(0, 0, t)) : (o.push(t), f.push(t)), u = !0) : this._itemIntersectsEngagedWindow(s.start, s.end) && (n ? f.splice(0, 0, t) : f.push(t), u = !0), u;
    }, n.prototype._setRelevantBounds = function (t, n) {
      this._isHorizontal ? (n.end = t.x + t.width, n.start = t.x) : (n.end = t.y + t.height, n.start = t.y);
    }, n.prototype._isItemInBounds = function (t, n) {
      return t.start < n && t.end > n;
    }, n.prototype._isItemBoundsBeyondWindow = function (t, n, s) {
      return t.start >= n && t.end <= s;
    }, n.prototype._isZeroHeightEdgeElement = function (t, n, s) {
      return n - s == 0 && (t.start === n || t.end === s);
    }, n.prototype._itemIntersectsWindow = function (t, n, s) {
      return this._isItemInBounds(t, n) || this._isItemInBounds(t, s) || this._isItemBoundsBeyondWindow(t, n, s) || this._isZeroHeightEdgeElement(t, n, s);
    }, n.prototype._itemIntersectsEngagedWindow = function (t, n) {
      return this._itemIntersectsWindow(this._engagedWindow, t, n);
    }, n.prototype._itemIntersectsVisibleWindow = function (t, n) {
      return this._itemIntersectsWindow(this._visibleWindow, t, n);
    }, n.prototype._updateTrackingWindows = function (t, n) {
      var s = n.windowShift + n.startCorrection,
        o = n.windowShift + n.endCorrection,
        f = t + s,
        h = t + this._windowBound + o;
      this._engagedWindow.start = Math.max(0, f - this._renderAheadOffset), this._engagedWindow.end = h + this._renderAheadOffset, this._visibleWindow.start = f, this._visibleWindow.end = h;
    }, n.prototype._diffUpdateOriginalIndexesAndRaiseEvents = function (t, n) {
      this._diffArraysAndCallFunc(t, this._visibleIndexes, this.onVisibleRowsChanged), this._diffArraysAndCallFunc(n, this._engagedIndexes, this.onEngagedRowsChanged), this._visibleIndexes = t, this._engagedIndexes = n;
    }, n.prototype._diffArraysAndCallFunc = function (t, n, s) {
      if (s) {
        var o = this._calculateArrayDiff(t, n),
          f = this._calculateArrayDiff(n, t);
        (o.length > 0 || f.length > 0) && s(t.slice(), o, f);
      }
    }, n.prototype._calculateArrayDiff = function (n, s) {
      for (var o = n.length, f = [], h = 0; h < o; h++) -1 === t.default.findIndexOf(s, n[h]) && f.push(n[h]);
      return f;
    }, n;
  }();
e.default = n;
}
