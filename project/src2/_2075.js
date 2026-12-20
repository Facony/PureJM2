/*!
 * module 2075
 * deps: [2072,2076]
 */
export default function __module_2075__(g,r,i,a,m,e,d) {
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
    function h() {
      this.constructor = n;
    }
    t(n, o), n.prototype = null === o ? Object.create(o) : (h.prototype = o.prototype, new h());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o = r(d[0]),
  h = r(d[1]),
  s = function (t) {
    function o(n, o, h, s, _) {
      var u = t.call(this, o, function (t, n, o) {
        u.setLayout(n, o);
      }) || this;
      return u._getHeightOrWidth = s, u._getSpan = h, u._maxSpan = n, u._acceptableRelayoutDelta = void 0 === _ || null === _ ? 1 : _, u;
    }
    return n(o, t), o.prototype.newLayoutManager = function (t, n, o) {
      return this._isHorizontal = n, this._renderWindowSize = t, new h.GridLayoutManager(this, t, this._getSpan, this._maxSpan, this._acceptableRelayoutDelta, this._isHorizontal, o);
    }, o.prototype.setLayout = function (t, n) {
      var o = this._maxSpan,
        h = this._getSpan(n);
      if (h > o) throw new Error("Item span for index " + n + " is more than the max span");
      if (!this._renderWindowSize) throw new Error("setLayout called before layoutmanager was created, cannot be handled");
      this._isHorizontal ? (t.width = this._getHeightOrWidth(n), t.height = this._renderWindowSize.height / o * h) : (t.height = this._getHeightOrWidth(n), t.width = this._renderWindowSize.width / o * h);
    }, o;
  }(o.LayoutProvider);
e.GridLayoutProvider = s;
}
