/*!
 * module 2073
 * deps: [2074]
 */
export default function __module_2073__(g,r,i,a,m,e,d) {
"use strict";

var t,
  o = this && this.__extends || (t = function (o, h) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, o) {
      t.__proto__ = o;
    } || function (t, o) {
      for (var h in o) o.hasOwnProperty(h) && (t[h] = o[h]);
    })(o, h);
  }, function (o, h) {
    function n() {
      this.constructor = o;
    }
    t(o, h), o.prototype = null === h ? Object.create(h) : (n.prototype = h.prototype, new n());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var h = r(d[0]),
  n = function () {
    function t() {}
    return t.prototype.getOffsetForIndex = function (t) {
      var o = this.getLayouts();
      if (o.length > t) return {
        x: o[t].x,
        y: o[t].y
      };
      throw new h.default({
        message: "No layout available for index: " + t,
        type: "LayoutUnavailableException"
      });
    }, t.prototype.getStyleOverridesForIndex = function (t) {}, t;
  }();
e.LayoutManager = n;
var s = function (t) {
  function n(o, h, n, s) {
    void 0 === n && (n = !1);
    var u = t.call(this) || this;
    return u._layoutProvider = o, u._window = h, u._totalHeight = 0, u._totalWidth = 0, u._isHorizontal = !!n, u._layouts = s || [], u;
  }
  return o(n, t), n.prototype.getContentDimension = function () {
    return {
      height: this._totalHeight,
      width: this._totalWidth
    };
  }, n.prototype.getLayouts = function () {
    return this._layouts;
  }, n.prototype.getOffsetForIndex = function (t) {
    if (this._layouts.length > t) return {
      x: this._layouts[t].x,
      y: this._layouts[t].y
    };
    throw new h.default({
      message: "No layout available for index: " + t,
      type: "LayoutUnavailableException"
    });
  }, n.prototype.overrideLayout = function (t, o) {
    var h = this._layouts[t];
    return h && (h.isOverridden = !0, h.width = o.width, h.height = o.height), !0;
  }, n.prototype.setMaxBounds = function (t) {
    this._isHorizontal ? t.height = Math.min(this._window.height, t.height) : t.width = Math.min(this._window.width, t.width);
  }, n.prototype.relayoutFromIndex = function (t, o) {
    t = this._locateFirstNeighbourIndex(t);
    var h = 0,
      n = 0,
      s = 0,
      u = this._layouts[t];
    u && (h = u.x, n = u.y, this._pointDimensionsToRect(u));
    for (var l = this._layouts.length, _ = {
        height: 0,
        width: 0
      }, y = null, p = null, f = t; f < o; f++) {
      p = this._layouts[f];
      var c = this._layoutProvider.getLayoutTypeForIndex(f);
      for (p && p.isOverridden && p.type === c ? (_.height = p.height, _.width = p.width) : this._layoutProvider.setComputedLayout(c, _, f), this.setMaxBounds(_); !this._checkBounds(h, n, _, this._isHorizontal);) this._isHorizontal ? (h += s, n = 0, this._totalWidth += s) : (h = 0, n += s, this._totalHeight += s), s = 0;
      s = this._isHorizontal ? Math.max(s, _.width) : Math.max(s, _.height), f > l - 1 ? this._layouts.push({
        x: h,
        y: n,
        height: _.height,
        width: _.width,
        type: c
      }) : ((y = this._layouts[f]).x = h, y.y = n, y.type = c, y.width = _.width, y.height = _.height), this._isHorizontal ? n += _.height : h += _.width;
    }
    l > o && this._layouts.splice(o, l - o), this._setFinalDimensions(s);
  }, n.prototype._pointDimensionsToRect = function (t) {
    this._isHorizontal ? this._totalWidth = t.x : this._totalHeight = t.y;
  }, n.prototype._setFinalDimensions = function (t) {
    this._isHorizontal ? (this._totalHeight = this._window.height, this._totalWidth += t) : (this._totalWidth = this._window.width, this._totalHeight += t);
  }, n.prototype._locateFirstNeighbourIndex = function (t) {
    if (0 === t) return 0;
    for (var o = t - 1; o >= 0; o--) if (this._isHorizontal) {
      if (0 === this._layouts[o].y) break;
    } else if (0 === this._layouts[o].x) break;
    return o;
  }, n.prototype._checkBounds = function (t, o, h, n) {
    return n ? o + h.height <= this._window.height : t + h.width <= this._window.width;
  }, n;
}(n);
e.WrapGridLayoutManager = s;
}
