/*!
 * module 134
 * deps: [25,26,132]
 */
export default function __module_134__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  s = function () {
    function s() {
      var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        o = arguments.length > 1 ? arguments[1] : void 0;
      t(this, s);
      var u = r(d[2]);
      this.data = u.createFromParts(n, o).data;
    }
    return n(s, [{
      key: "data",
      get: function () {
        if (!this._data) throw new Error('Blob has been closed and is no longer available');
        return this._data;
      },
      set: function (t) {
        this._data = t;
      }
    }, {
      key: "slice",
      value: function (t, n) {
        var s = r(d[2]),
          o = this.data,
          u = o.offset,
          l = o.size;
        return 'number' == typeof t && (t > l && (t = l), u += t, l -= t, 'number' == typeof n && (n < 0 && (n = this.size + n), l = n - t)), s.createFromOptions({
          blobId: this.data.blobId,
          offset: u,
          size: l
        });
      }
    }, {
      key: "close",
      value: function () {
        r(d[2]).release(this.data.blobId), this.data = null;
      }
    }, {
      key: "size",
      get: function () {
        return this.data.size;
      }
    }, {
      key: "type",
      get: function () {
        return this.data.type || '';
      }
    }]), s;
  }();
m.exports = s;
}
