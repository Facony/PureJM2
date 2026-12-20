/*!
 * module 2072
 * deps: [2073]
 */
export default function __module_2072__(g,r,i,a,m,e,d) {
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
    function u() {
      this.constructor = o;
    }
    t(o, n), o.prototype = null === n ? Object.create(n) : (u.prototype = n.prototype, new u());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = r(d[0]),
  u = function () {
    return function () {
      this.shouldRefreshWithAnchoring = !0;
    };
  }();
e.BaseLayoutProvider = u;
var s = function (t) {
  function u(o, n) {
    var u = t.call(this) || this;
    return u._getLayoutTypeForIndex = o, u._setLayoutForType = n, u._tempDim = {
      height: 0,
      width: 0
    }, u;
  }
  return o(u, t), u.prototype.newLayoutManager = function (t, o, u) {
    return this._lastLayoutManager = new n.WrapGridLayoutManager(this, t, o, u), this._lastLayoutManager;
  }, u.prototype.getLayoutTypeForIndex = function (t) {
    return this._getLayoutTypeForIndex(t);
  }, u.prototype.setComputedLayout = function (t, o, n) {
    return this._setLayoutForType(t, o, n);
  }, u.prototype.checkDimensionDiscrepancy = function (t, o, n) {
    var u = t;
    this.setComputedLayout(o, this._tempDim, n);
    var s = this._tempDim;
    return this._lastLayoutManager && this._lastLayoutManager.setMaxBounds(s), u.height !== s.height || u.width !== s.width;
  }, u;
}(u);
e.LayoutProvider = s;

}
