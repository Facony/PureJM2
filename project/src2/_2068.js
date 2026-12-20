/*!
 * module 2068
 * deps: [2069]
 */
export default function __module_2068__(g,r,i,a,m,e,d) {
var t,
  n = this && this.__extends || (t = function (n, s) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var s in n) n.hasOwnProperty(s) && (t[s] = n[s]);
    })(n, s);
  }, function (n, s) {
    function o() {
      this.constructor = n;
    }
    t(n, s), n.prototype = null === s ? Object.create(s) : (o.prototype = s.prototype, new o());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var s = r(d[0]),
  o = function () {
    function t(t, n) {
      this._firstIndexToProcess = 0, this._size = 0, this._data = [], this._hasStableIds = !1, this._requiresDataChangeHandling = !1, this.rowHasChanged = t, n ? (this.getStableId = n, this._hasStableIds = !0) : this.getStableId = function (t) {
        return t.toString();
      };
    }
    return t.prototype.getDataForIndex = function (t) {
      return this._data[t];
    }, t.prototype.getAllData = function () {
      return this._data;
    }, t.prototype.getSize = function () {
      return this._size;
    }, t.prototype.hasStableIds = function () {
      return this._hasStableIds;
    }, t.prototype.requiresDataChangeHandling = function () {
      return this._requiresDataChangeHandling;
    }, t.prototype.getFirstIndexToProcessInternal = function () {
      return this._firstIndexToProcess;
    }, t.prototype.cloneWithRows = function (t, n) {
      var o = this.newInstance(this.rowHasChanged, this.getStableId),
        h = t.length,
        u = Math.min(this._size, h);
      if (s.ObjectUtil.isNullOrUndefined(n)) {
        var c = 0;
        for (c = 0; c < u && !this.rowHasChanged(this._data[c], t[c]); c++);
        o._firstIndexToProcess = c;
      } else o._firstIndexToProcess = Math.max(Math.min(n, this._data.length), 0);
      return o._firstIndexToProcess !== this._data.length && (o._requiresDataChangeHandling = !0), o._data = t, o._size = h, o;
    }, t;
  }();
e.BaseDataProvider = o;
var h = function (t) {
  function s() {
    return null !== t && t.apply(this, arguments) || this;
  }
  return n(s, t), s.prototype.newInstance = function (t, n) {
    return new s(t, n);
  }, s;
}(o);
e.default = h;

}
