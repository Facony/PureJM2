/*!
 * module 2076
 * deps: [2073]
 */
export default function __module_2076__(g,r,i,a,m,e,d) {
var t,
  o = this && this.__extends || (t = function (o, n) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, o) {
      t.__proto__ = o;
    } || function (t, o) {
      for (var n in o) o.hasOwnProperty(n) && (t[n] = o[n]);
    })(o, n);
  }, function (o, n) {
    function h() {
      this.constructor = o;
    }
    t(o, n), o.prototype = null === n ? Object.create(n) : (h.prototype = n.prototype, new h());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = function (t) {
  function n(o, n, h, s, u, c, l) {
    var p = t.call(this, o, n, c, l) || this;
    if (p._getSpan = h, p._isGridHorizontal = c, p._renderWindowSize = n, u < 0) throw new Error("acceptableRelayoutDelta cannot be less than 0");
    if (p._acceptableRelayoutDelta = u, s <= 0) throw new Error("Max Column Span cannot be less than or equal to 0");
    return p._maxSpan = s, p;
  }
  return o(n, t), n.prototype.overrideLayout = function (o, n) {
    var h = this.getLayouts()[o],
      s = Math.abs(n.height - h.height),
      u = Math.abs(n.width - h.width);
    if (h) if (this._isGridHorizontal) {
      if (s < this._acceptableRelayoutDelta) {
        if (0 === u) return !1;
        n.height = h.height;
      }
    } else if (u < this._acceptableRelayoutDelta) {
      if (0 === s) return !1;
      n.width = h.width;
    }
    return t.prototype.overrideLayout.call(this, o, n);
  }, n.prototype.getStyleOverridesForIndex = function (t) {
    var o = this._getSpan(t);
    return this._isGridHorizontal ? {
      height: this._renderWindowSize.height / this._maxSpan * o
    } : {
      width: this._renderWindowSize.width / this._maxSpan * o
    };
  }, n;
}(r(d[0]).WrapGridLayoutManager);
e.GridLayoutManager = n;

}
