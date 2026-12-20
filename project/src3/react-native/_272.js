/*!
 * module 272
 * deps: [25,26,245]
 */
export default function __module_272__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  l = r(d[2]),
  s = function () {
    function s(n, l) {
      t(this, s), this._delay = l, this._callback = n;
    }
    return n(s, [{
      key: "dispose",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          abort: !1
        };
        this._taskHandle && (this._taskHandle.cancel(), t.abort || this._callback(), this._taskHandle = null);
      }
    }, {
      key: "schedule",
      value: function () {
        var t = this;
        if (!this._taskHandle) {
          var n = setTimeout(function () {
            t._taskHandle = l.runAfterInteractions(function () {
              t._taskHandle = null, t._callback();
            });
          }, this._delay);
          this._taskHandle = {
            cancel: function () {
              return clearTimeout(n);
            }
          };
        }
      }
    }]), s;
  }();
m.exports = s;
}
