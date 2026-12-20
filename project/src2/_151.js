/*!
 * module 151
 * deps: [8,25,26,36,38,35,152,134,136]
 */
export default function __module_151__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  u = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6]));
function f() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[7]);
var h = 0,
  y = 1,
  _ = 2,
  p = function (t) {
    (0, s.default)(R, t);
    var p,
      v,
      b = (p = R, v = f(), function () {
        var t,
          n = (0, l.default)(p);
        if (v) {
          var o = (0, l.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function R() {
      var t;
      return (0, n.default)(this, R), (t = b.call(this)).EMPTY = h, t.LOADING = y, t.DONE = _, t._aborted = !1, t._subscriptions = [], t._reset(), t;
    }
    return (0, o.default)(R, [{
      key: "_reset",
      value: function () {
        this._readyState = h, this._error = null, this._result = null;
      }
    }, {
      key: "_clearSubscriptions",
      value: function () {
        this._subscriptions.forEach(function (t) {
          return t.remove();
        }), this._subscriptions = [];
      }
    }, {
      key: "_setReadyState",
      value: function (t) {
        this._readyState = t, this.dispatchEvent({
          type: 'readystatechange'
        }), t === _ && (this._aborted ? this.dispatchEvent({
          type: 'abort'
        }) : this._error ? this.dispatchEvent({
          type: 'error'
        }) : this.dispatchEvent({
          type: 'load'
        }), this.dispatchEvent({
          type: 'loadend'
        }));
      }
    }, {
      key: "readAsArrayBuffer",
      value: function () {
        throw new Error('FileReader.readAsArrayBuffer is not implemented');
      }
    }, {
      key: "readAsDataURL",
      value: function (t) {
        var n = this;
        if (this._aborted = !1, null == t) throw new TypeError("Failed to execute 'readAsDataURL' on 'FileReader': parameter 1 is not of type 'Blob'");
        c.default.readAsDataURL(t.data).then(function (t) {
          n._aborted || (n._result = t, n._setReadyState(_));
        }, function (t) {
          n._aborted || (n._error = t, n._setReadyState(_));
        });
      }
    }, {
      key: "readAsText",
      value: function (t) {
        var n = this,
          o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'UTF-8';
        if (this._aborted = !1, null == t) throw new TypeError("Failed to execute 'readAsText' on 'FileReader': parameter 1 is not of type 'Blob'");
        c.default.readAsText(t.data, o).then(function (t) {
          n._aborted || (n._result = t, n._setReadyState(_));
        }, function (t) {
          n._aborted || (n._error = t, n._setReadyState(_));
        });
      }
    }, {
      key: "abort",
      value: function () {
        this._aborted = !0, this._readyState !== h && this._readyState !== _ && (this._reset(), this._setReadyState(_)), this._reset();
      }
    }, {
      key: "readyState",
      get: function () {
        return this._readyState;
      }
    }, {
      key: "error",
      get: function () {
        return this._error;
      }
    }, {
      key: "result",
      get: function () {
        return this._result;
      }
    }]), R;
  }(r(d[8]).apply(void 0, ['abort', 'error', 'load', 'loadstart', 'loadend', 'progress']));
p.EMPTY = h, p.LOADING = y, p.DONE = _, m.exports = p;
}
